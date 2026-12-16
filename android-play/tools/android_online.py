"""Public course smoke in a debug Android WebView; does not use a real account."""
from base64 import b64encode
from hashlib import sha1
import json
import os
import socket
import struct
import time
from urllib.request import build_opener, ProxyHandler
from urllib.parse import urlparse, parse_qs

CATALOG = '/magyar-orosz/tananyag-utvonalak.html'
MAP = '/magyar-orosz/tanulasi-terkep.html'
OPEN = '/magyar-orosz/'
HOST = 'lajkogabor1968.github.io'
_http = build_opener(ProxyHandler({}))

class DevTools:
    """Small standard-library client for the loopback-only emulator test socket."""
    def __init__(self, port, path):
        nonce = b64encode(os.urandom(16)).decode()
        self.sock = socket.create_connection(('127.0.0.1', port), 12)
        self.sock.settimeout(12)
        self.stream = self.sock.makefile('rb')
        self.counter = 0
        self.sock.sendall((f'GET {path} HTTP/1.1\r\nHost: 127.0.0.1:{port}\r\n'
                           f'Upgrade: websocket\r\nConnection: Upgrade\r\n'
                           f'Sec-WebSocket-Key: {nonce}\r\nSec-WebSocket-Version: 13\r\n\r\n').encode())
        assert b' 101 ' in self.stream.readline(), 'WebView debugging socket refused the handshake'
        headers = {}
        for header in iter(self.stream.readline, b'\r\n'):
            if not header:
                raise RuntimeError('WebView debugging handshake ended early')
            k, _, v = header.partition(b':')
            headers[k.lower()] = v.strip()
        signature = b64encode(sha1((nonce + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').encode()).digest())
        assert headers.get(b'sec-websocket-accept') == signature
    def close(self):
        self.stream.close()
        self.sock.close()
    def send(self, payload, opcode=1):
        mask = os.urandom(4)
        n = len(payload)
        count = bytes([0x80 | n]) if n < 126 else (b'\xfe' + struct.pack('!H', n) if n < 65536 else b'\xff' + struct.pack('!Q', n))
        self.sock.sendall(bytes([0x80 | opcode]) + count + mask + bytes(v ^ mask[i % 4] for i,v in enumerate(payload)))
    def receive(self):
        chunks = []
        while True:
            header = self.stream.read(2)
            if len(header) != 2:
                raise RuntimeError('WebView debugging socket closed')
            fin, opcode, size = header[0] & 0x80, header[0] & 0xf, header[1] & 0x7f
            if size == 126:
                size, = struct.unpack('!H', self.stream.read(2))
            if size == 127:
                size, = struct.unpack('!Q', self.stream.read(8))
            payload = self.stream.read(size)
            if opcode == 8:
                raise RuntimeError('WebView debugging socket closed')
            if opcode == 9:
                self.send(payload, 10)
                continue
            if opcode == 10:
                continue
            chunks.append(payload)
            if fin:
                return json.loads(b''.join(chunks))
    def call(self, method, **params):
        self.counter += 1
        self.send(json.dumps(dict(id=self.counter, method=method, params=params)).encode())
        while True:
            info = self.receive()
            if info.get('id') == self.counter:
                if 'error' in info:
                    raise RuntimeError(info['error'])
                return info['result']
    def js(self, code):
        result = self.call('Runtime.evaluate', expression=code, returnByValue=True)
        if 'exceptionDetails' in result:
            raise RuntimeError(result['exceptionDetails'].get('text'))
        return result['result'].get('value')
    def click(self, selector):
        pos = self.js(f"""(()=>{{
          const button=document.querySelector({json.dumps(selector)});
          if(!button) return null;
          button.scrollIntoView({{block:'center',inline:'nearest'}});
          const r=button.getBoundingClientRect();
          return r.width&&r.height ? [r.x+r.width/2,r.y+r.height/2] : null;
        }})()""")
        assert pos is not None, f'Visible WebView control required: {selector}'
        x,y = pos
        self.call('Input.dispatchMouseEvent', type='mousePressed', x=x, y=y, button='left', clickCount=1)
        self.call('Input.dispatchMouseEvent', type='mouseReleased', x=x, y=y, button='left', clickCount=1)

def until(fn, description, timeout=50):
    deadline = time.monotonic() + timeout
    last = None
    while time.monotonic() < deadline:
        try:
            last = fn()
            if last:
                return last
        except (OSError, RuntimeError, ValueError) as err:
            last = str(err)
        time.sleep(.5)
    raise AssertionError(f'Android online check timed out: {description}; last result: {last!r}')

def smoke_online(adb, shell, pkg, log, native_open, native_home, native_resume, read_last, counted_study_ms, native_anna):
    native_anna()
    pid = shell('pidof', pkg).decode().split()[0]
    port = int(adb('forward','tcp:0',f'localabstract:webview_devtools_remote_{pid}').decode().strip())
    def page_target():
        with _http.open(f'http://127.0.0.1:{port}/json/list', timeout=4) as response:
            targets = json.load(response)
        return next((target for target in targets if urlparse(target.get('url','')).hostname == HOST),None)
    target=until(page_target,'canonical WebView (no external browser)',timeout=65)
    cdp = DevTools(port,urlparse(target['webSocketDebuggerUrl']).path)
    try:
        until(lambda: cdp.js("""location.pathname==='/magyar-orosz/kezdes.html' &&
             document.querySelector('.phrase[lang=hu]')?.textContent==='Szia!' &&
             document.querySelectorAll('#anna-plan li').length===3
        """),'native Anna opens the shared zero-start route',timeout=65)
        until(lambda: '/kezdes.html' in read_last(),'beginner lesson saved for native Continue')
        # A closed native <details> can retain layout boxes for its content in
        # Android WebView. Test the disclosure state before and after the learner tap.
        assert cdp.js("document.querySelector('.translation').open === false"), 'Translation disclosure starts open'
        cdp.click('.translation summary')
        until(lambda: cdp.js("""document.querySelector('.translation').open &&
             document.querySelector('.translation p').textContent==='Привет!'"""),'Russian translation is revealed independently')
        cdp.click('#play')
        until(lambda: cdp.js("""document.querySelector('#clip').ended &&
             document.querySelector('#clip').currentSrc.includes('/audio/elevenlabs/')"""),
             'first Hungarian recording completes in the Android WebView',timeout=35)
        cdp.click('#actions button')
        until(lambda: cdp.js("document.querySelector('.phrase')?.textContent==='Jó napot kívánok!'"),'second phrase reached')
        native_home()
        native_resume()
        until(lambda: cdp.js("""location.pathname==='/magyar-orosz/kezdes.html' &&
             document.querySelector('.phrase')?.textContent==='Jó napot kívánok!'"""),
             'native Continue resumes the second starter phrase',timeout=60)
        log('PASS Android Anna entry uses the shared zero-start route, Russian translation, Hungarian recording and saved second phrase')
        native_open()
        until(lambda: cdp.js('location.pathname')==CATALOG and cdp.js("!!document.querySelector('a[href^=\"tanulasi-terkep.html?level=A2\"]')"),'shared catalogue')
        assert 'lesson=4' not in read_last(), 'Fresh emulator unexpectedly has that lesson saved before opening it'
        cdp.click('a[href^="tanulasi-terkep.html?level=A2"]')
        until(lambda: cdp.js('location.pathname')==MAP and cdp.js("""!!document.querySelector('#lessons a[href*="lesson=4"]')"""),'A2 roadmap')
        # The unified A2 map hides free-access lessons inside a disclosure.
        # Open it as a learner would instead of hitting an invisible row.
        if not cdp.js("document.querySelector('#free-course').open"):
            cdp.click('#free-course > summary')
        until(lambda: cdp.js("document.querySelector('#free-course').open"),'A2 free practice opened')
        cdp.click('#lessons a[href*="lesson=4"]')
        def lesson_ready():
            current = urlparse(cdp.js('location.href') or '')
            return (current.path==OPEN and parse_qs(current.query).get('lesson')==['4'] and
                    cdp.js("""document.querySelector('#integratedLessonHeading')?.textContent.includes('Получение посылки') &&
                             !document.querySelector('#integratedLessonView').hidden"""))
        until(lesson_ready,'lesson 4 inside the app',timeout=65)
        until(lambda: 'lesson=4' in read_last(),'native last lesson stored')
        until(lambda: cdp.js("!document.querySelector('#integratedFlashcard').hidden && document.querySelector('#integratedCardHungarian').textContent.trim()==='csomag'"),'first Hungarian flashcard')
        assert cdp.js("document.querySelector('#integratedCardRussian').hidden"),'Russian was visible before a learner tap'
        cdp.click('#integratedCardFlip')
        until(lambda: cdp.js("""!document.querySelector('#integratedCardRussian').hidden &&
           document.querySelector('#integratedCardRussian').textContent.includes('посылка') &&
           JSON.parse(localStorage.getItem('magyarorosz.lesson-checkpoint.v1')||'{}')['A2:3']?.flipped?.includes(0)"""),'Russian disclosure and local checkpoint')
        log('PASS app → shared catalogue → A2 map → Csomagátvétel, Hungarian first and Russian on tap')
        cdp.js("""window.qaRecorded = null;
                   document.addEventListener('ended', event=>{
                     const media=event.target;
                     if(media instanceof HTMLAudioElement && media.currentSrc)
                       window.qaRecorded={src:media.currentSrc, duration:media.duration, ended:media.ended};
                   },true);
                   const play=HTMLMediaElement.prototype.play;
                   HTMLMediaElement.prototype.play=function(...args){
                     if(this instanceof HTMLAudioElement)this.addEventListener('ended',()=>{
                       window.qaRecorded={src:this.currentSrc,duration:this.duration,ended:this.ended};
                     },{once:true});
                     return play.apply(this,args);
                   };
                   true""")
        cdp.click('#integratedCardSpeak')
        clip=until(lambda:cdp.js('window.qaRecorded'),'an existing Hungarian recording reached media ended',timeout=43)
        assert clip['ended'] and clip['duration']>0 and urlparse(clip['src']).hostname==HOST and urlparse(clip['src']).path.startswith('/magyar-orosz/audio/'),clip
        log('PASS existing Hungarian recording completes in WebView (media ended, no physical speaker check)')
        shell('input','keyevent','4')
        until(lambda: cdp.js('location.pathname')==MAP and cdp.js("""!!document.querySelector('#lessons a[href*="lesson=4"]')"""),'native Back returns to A2 map')
        assert 'lesson=4' in read_last(),'A2 map replaced the last lesson'
        before=counted_study_ms()
        time.sleep(16)
        assert counted_study_ms()==before,'A2 navigation was incorrectly counted as study'
        native_home()
        native_resume()
        until(lesson_ready,'native Continue returns to Csomagátvétel')
        assert cdp.js("""JSON.parse(localStorage.getItem('magyarorosz.lesson-checkpoint.v1')||'{}')['A2:3']?.flipped?.includes(0)"""),'translation checkpoint was lost'
        log('PASS native Back/Continue preserve the actual lesson and checkpoint; map does not add study time')
        last_lesson=read_last()
        native_open()
        selector='a[href="hangparok.html"]'
        until(lambda: cdp.js('location.pathname')==CATALOG and cdp.js(
            f'!!document.querySelector({json.dumps(selector)})'), 'shared catalogue links to sound-pair practice')
        cdp.click(selector)
        until(lambda: cdp.js("""location.pathname==='/magyar-orosz/hangparok.html' &&
             document.readyState==='complete' && document.querySelector('#mode')?.disabled===false
        """), 'sound-pair trainer inside the WebView', timeout=65)
        assert read_last()==last_lesson, 'Sound-pair practice replaced the last lesson'
        cdp.click('#mode')
        until(lambda: cdp.js("!document.querySelector('#study').hidden"),'unscored sound comparison')
        assert cdp.js("document.querySelector('#round').hidden && document.querySelector('#result').hidden")
        cdp.click('#studyWords .word-row button')
        until(lambda: cdp.js("document.querySelector('#studyStatus').textContent==='Запись закончилась.'"),
              'sound-pair recording completes in WebView',timeout=40)
        assert read_last()==last_lesson, 'Audio practice replaced the last lesson'
        native_home()
        native_resume()
        until(lesson_ready,'native Continue still returns to Csomagátvétel after sound pairs')
        assert cdp.js("""JSON.parse(localStorage.getItem('magyarorosz.lesson-checkpoint.v1')||'{}')['A2:3']?.flipped?.includes(0)"""),'translation checkpoint was lost after sound-pair practice'
        log('PASS Android sound-pair comparison plays a recording and Continue preserves the original A2 lesson and checkpoint')
        # Follow the public B2 daily entry as a learner. Seed only this emulator's
        # completed news lesson so the test focuses on the native handoff, not scoring.
        native_open()
        daily = 'a[href="a1-mission.html?level=B2&start=1"]'
        until(lambda: cdp.js('location.pathname')==CATALOG and cdp.js(
            f'!!document.querySelector({json.dumps(daily)})'), 'shared catalogue links to B2 daily practice')
        cdp.click(daily)
        mission_key = 'magyarorosz.b2-daily-mission.v1'
        def daily_ready():
            current = urlparse(cdp.js('location.href') or '')
            return (current.path=='/magyar-orosz/a1-mission.html' and
                    parse_qs(current.query).get('level')==['B2'] and
                    cdp.js("!!document.querySelector('#screen h2')"))
        until(daily_ready,'B2 daily lesson inside the WebView',timeout=65)
        until(lambda: '/a1-mission.html?level=B2' in read_last(),'B2 daily lesson saved',timeout=25)
        b2_lesson=read_last()
        cdp.js("""(()=>{
          const d=new Date(),day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
          localStorage.setItem('magyarorosz.b2-daily-mission.v1',JSON.stringify({
            version:1,next:2,doneDays:1,mistakes:{},mission:{day,index:1,cursor:5,answers:[0,0,0,0,0],variant:2}
          }));
          return true;
        })()""")
        cdp.call('Page.reload')
        writing='a[href*="task=verify-before-sharing"][href*="origin=daily"]'
        until(lambda: daily_ready() and cdp.js(f'!!document.querySelector({json.dumps(writing)})'),
              'completed news lesson provides a matching writing exercise',timeout=65)
        result=cdp.js(f'localStorage.getItem({json.dumps(mission_key)})')
        cdp.click('#screen details.sample > summary')
        cdp.click(writing)
        submit='#writing button[type="submit"]:enabled'
        until(lambda: cdp.js("location.pathname==='/magyar-orosz/mondatiras.html'") and
              cdp.js(f'!!document.querySelector({json.dumps(submit)})'),
              'B2 writing opened inside the WebView',timeout=65)
        assert read_last()==b2_lesson,'Optional writing replaced the native last lesson'
        assert cdp.js("document.querySelector('#model').hidden"),'Writing answer leaked before submission'
        def answer(text, outcome):
            cdp.js("""(()=>{
              const a=document.querySelector('#answer');a.focus();a.select();
              return document.activeElement===a;
            })()""")
            cdp.call('Input.insertText',text=text)
            until(lambda: cdp.js("document.querySelector('#answer').value") == text,'writing input entered')
            cdp.click(submit)
            until(lambda: cdp.js("document.querySelector('#feedback').dataset.state") == outcome,'writing feedback '+outcome)
        answer('Addig nem küldöm tovább a hírt, amikor nem találok független megerősítést.','known')
        assert cdp.js("document.querySelector('#feedback').textContent.includes('границу ожидания')")
        answer('Addig nem küldöm tovább a hírt, amíg nem találok független megerősítést.','correct')
        assert cdp.js(f'localStorage.getItem({json.dumps(mission_key)})')==result,'Writing altered the daily result'
        assert read_last()==b2_lesson,'Finishing writing replaced the native last lesson'
        # Dismiss the emulator keyboard before tapping the native toolbar.
        cdp.js("document.activeElement?.blur()")
        native_home()
        native_resume()
        until(lambda: daily_ready() and cdp.js(f'!!document.querySelector({json.dumps(writing)})'),
              'native Continue returns to the completed B2 daily lesson',timeout=65)
        assert cdp.js(f'localStorage.getItem({json.dumps(mission_key)})')==result
        log('PASS Android B2 optional writing gives Russian feedback; native Continue preserves the daily result')
    finally:
        cdp.close()
        adb('forward','--remove',f'tcp:{port}')
