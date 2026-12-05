'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'b1-communication-lab.js','utf8');
let total=0;
function launch(search,voice=true,recorded={}){
 let document, lastAudio;
 class Node {
  constructor(tag){this.tagName=tag.toUpperCase();this.nodes=[];this._text='';this.value='';this.disabled=false;this.attrs={};this.className='';
   this.classList={add:(c)=>{this.className+=' '+c}};
  }
  set textContent(value){this._text=String(value);this.nodes=[];}
  get textContent(){return this._text+this.nodes.map(n=>n.textContent).join('');}
  append(n){this.nodes.push(n);}
  replaceChildren(){this.nodes=[];}
  setAttribute(k,v){this.attrs[k]=String(v);}
  addEventListener(k,f){this['on'+k]=f;}
  focus(){document.activeElement=this;}
  click(){assert(!this.disabled,'Disabled: '+this._text);this.onclick?.();}
  querySelectorAll(tag){return this.nodes.flatMap(x=>[...(x.tagName===tag.toUpperCase()?[x]:[]),...x.querySelectorAll(tag)]);}
  setRangeText(value,from,to){this.value=this.value.slice(0,from)+value+this.value.slice(to);this.selectionStart=this.selectionEnd=from+value.length;}
 }
 const root=new Node('div');
 document={getElementById:()=>root,createElement:n=>new Node(n)};
 const speechSynthesis={cancel(){},getVoices:()=>voice?[{lang:'hu-HU'}]:[{lang:'ru-RU'}],speak:u=>{lastAudio=u;}};
 const window={TanuloElevenLabsPilot:{voiceMode:'female-only',clips:recorded},Audio:class{constructor(path){this.path=path;lastAudio=this;}pause(){this.paused=true;}play(){return Promise.resolve();}},speechSynthesis,SpeechSynthesisUtterance:class{constructor(t){this.text=t;}},confirm:()=>true};
 const ctx=vm.createContext({document,window,URLSearchParams,location:{search}});
 vm.runInContext(script,ctx);
 const b=label=>{const n=root.querySelectorAll('button').find(x=>x._text===label);assert(n,'Missing button '+label+' in '+root.textContent.slice(0,240));return n;};
 const click=label=>b(label).click();
 const expect=value=>{assert(root.textContent.includes(value),'Missing: '+value);total++;};
 return {root,click,expect,ctx,played:()=>lastAudio,eval:x=>vm.runInContext(x,ctx)};
}

const ids=['shift','course','community','pickup'];
for(const id of ids){
 const page=launch('?scene='+id),scene=page.eval('scene');
 page.expect('Шаг 1 из 5');
 page.click('Темп: обычный');page.click('🔊 Прослушать');
 assert.equal(page.played().rate,.8);assert.equal(page.played().text,scene.transcript);assert.equal(page.played().voice.lang,'hu-HU');
 page.played().onend();page.expect('Запись прозвучала до конца.');
 page.click(scene.listen[1]);page.expect(scene.listen[4]);page.click('Дальше →');
 page.expect('Шаг 2 из 5');assert(page.root.querySelectorAll('details')[0].open);
 page.click(scene.infer[2]);page.expect('Пока не подходит');page.click(scene.infer[1]);page.expect(scene.infer[4]);page.click('Дальше →');
 page.expect('Шаг 3 из 5');page.click(scene.choose[1]);page.expect(scene.choose[4]);page.click('Дальше →');
 page.expect('Шаг 4 из 5');page.click('Проверить фразу');page.expect('Используйте все карточки');
 const order=scene.build.orders.at(-1);
 page.click(scene.build.tiles[order[0]]);page.click('Убрать последнюю карточку');
 for(const item of order)page.click(scene.build.tiles[item]);
 page.click('Проверить фразу');page.expect('Подходит.');
 assert.equal(page.eval('stats.filter(Boolean).length'),3);
 page.click('Дальше →');page.expect('Шаг 5 из 5');page.click('Сравнить с образцом');page.expect('Сначала попробуйте');
 const area=page.root.querySelectorAll('textarea')[0];area.value='Saját magyar válasz.';area.oninput();page.expect('Слов: 3');
 area.value='Köszön';page.click('ö');assert.equal(area.value,'Köszönö');
 const words=scene.write[2].match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu).length;
 assert(words>=50&&words<=70,scene.id+' sample: '+words);
 area.value='A saját próbaüzenetem.';
 page.click('Сравнить с образцом');page.expect(scene.write[2]);for(const c of scene.write[1])page.expect(c);
 page.click('Результат');page.expect('Аудирование: 1 / 1');page.expect('2 / 3');page.expect('вы сравнили свой ответ');page.expect('не оценивается автоматически');
 page.expect(area.value);page.expect(scene.follow[0]);page.expect(scene.follow[1]);
 page.click('Выбрать другую ситуацию');page.expect('Выберите ситуацию');
}
const noVoice=launch('?scene=shift',false);
noVoice.click('🔊 Прослушать');noVoice.expect('нет венгерского голоса');
noVoice.root.querySelectorAll('details')[0].open=true;
noVoice.click(noVoice.eval('scene.listen[1]'));noVoice.expect('с опорой на текст');
noVoice.click('Дальше →');noVoice.click(noVoice.eval('scene.infer[1]'));
noVoice.click('Дальше →');noVoice.click(noVoice.eval('scene.choose[1]'));noVoice.click('Дальше →');
noVoice.click('Показать образец');noVoice.click('Дальше →');noVoice.click('Пока только посмотреть образец');noVoice.click('Результат');
noVoice.expect('Аудирование: 0 / 1. Первый ответ: с опорой на текст');noVoice.expect('2 / 3');noVoice.expect('без своего ответа');
const menu=launch('?scene=constructor');
menu.expect('Выберите ситуацию');
for(const title of menu.eval('SCENES.map(s=>s.ru)'))menu.expect(title);
menu.click('Договориться о замене на работе');menu.click('Выбрать другую ситуацию');menu.expect('Выберите ситуацию');
for(const [state,tune] of [
 ['unplayed',()=>{}],
 ['unconfirmed',p=>p.click('🔊 Прослушать')],
 ['unavailable',p=>{p.click('🔊 Прослушать');p.played().onerror();}],
 ['text',p=>{p.click('🔊 Прослушать');p.played().onend();const d=p.root.querySelectorAll('details')[0];d.open=true;d.ontoggle();d.open=false;d.ontoggle();}],
 ['audio',p=>{p.click('🔊 Прослушать');p.played().onend();p.click('🔊 Прослушать');}]
]){
 const p=launch('');
 p.click(p.eval('SCENES[0].ru'));
 tune(p);
 p.click(p.eval('scene.listen[1]'));
 assert.equal(p.eval('listeningResult.source'),state);
 assert.equal(p.eval('listeningResult.point'),state==='audio');
 if(state==='unconfirmed'){
  p.played().onend();
  assert.equal(p.eval('listeningResult.point'),false);
 }
}
const retry=launch('');
retry.click(retry.eval('SCENES[0].ru'));
retry.click('🔊 Прослушать');retry.played().onend();
retry.click(retry.eval('scene.listen[2]'));retry.click(retry.eval('scene.listen[1]'));
assert.equal(retry.eval('listeningResult.retry'),true);
assert.equal(retry.eval('listeningResult.point'),false);
const unavailable=launch('',false);
unavailable.click(unavailable.eval('SCENES[0].ru'));
unavailable.click('🔊 Прослушать');unavailable.click(unavailable.eval('scene.listen[1]'));
assert.equal(unavailable.eval('listeningResult.source'),'unavailable');
assert.equal(unavailable.eval('listeningResult.point'),false);
const recScene=launch('').eval('SCENES[0]');
const recPath='audio/elevenlabs/'+'1'.repeat(32)+'.mp3';
const rec=launch('?scene='+recScene.id,false,{[JSON.stringify(['female',recScene.transcript])]:recPath});
rec.click('Темп: обычный');rec.click('🔊 Прослушать');
assert.equal(rec.played().path,recPath);assert.equal(rec.played().playbackRate,.8);
rec.expect('ElevenLabs');rec.played().onended();
rec.click(recScene.listen[1]);assert.equal(rec.eval('listeningResult.point'),true);
const fault=launch('?scene='+recScene.id,true,{[JSON.stringify(['female',recScene.transcript])]:recPath});
fault.click('🔊 Прослушать');fault.played().onerror();fault.expect('Не удалось загрузить запись ElevenLabs');
fault.click(recScene.listen[1]);assert.equal(fault.eval('listeningResult.point'),false);
console.log('PASS: all four B1 scenarios; inference, register, accepted order, audio fallback, word count, writing and speaking extension ('+total+' assertions)');
