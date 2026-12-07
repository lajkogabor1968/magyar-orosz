/* Playback for the veterinary and Christmas pilot. All recorded audio is local. */
(() => {
  const manifest = window.TanuloElevenLabsPilot || { clips: {}, tracks: {} };
  const clean = (text) => text.normalize('NFC').replace(/\s+/gu, ' ').trim();
  const liveTopics = {
    'Állatorvosnál': ['vet', 'male', 'female'],
    'Állatorvosnál – oltás és megelőzés': ['dog-care', 'female', 'male'],
    'Kutyasétáltatás a mindennapokban': ['kutyasetaltatas', 'female', 'male'],
    'Karácsonyi menü – a boltban': ['christmas-menu', 'female', 'male'],
    'Ajándékvásárlás': ['christmas-gifts', 'male', 'female'],
    'Vendégség karácsonykor': ['christmas-visit', 'female', 'male'],
  };
  const linesFor = (texts, first = 'female', second = 'male') =>
    texts.map((text, index) => [index % 2 ? second : first, clean(text)]);
  const source = (path) =>
    typeof path === 'string' && /^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(path) ? path : null;
  let playing = null;
  let generation = 0;
  let pauseTimer = null;
  const maleRate = 1; // Play generated male recordings at their original speed.
  let audioContext = null;
  function amplifyVocabulary(player) {
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      audioContext ||= new Context();
      audioContext.resume().catch(()=>{});
      const input = audioContext.createMediaElementSource(player);
      const gain = audioContext.createGain();
      gain.gain.value = 1.8;
      const limiter = audioContext.createDynamicsCompressor();
      limiter.threshold.value = -3; limiter.knee.value = 0; limiter.ratio.value = 20; limiter.attack.value = 0.003; limiter.release.value = 0.12;
      input.connect(gain).connect(limiter).connect(audioContext.destination);
      const release = () => { input.disconnect(); gain.disconnect(); limiter.disconnect(); };
      player.addEventListener('ended',release,{once:true});
      player.addEventListener('pause',release,{once:true});
    } catch (_) { /* Native playback remains available. */ }
  }

  let stopControl;
  function showStop(visible,status){
    if(!stopControl&&visible){
      stopControl=document.createElement('button');stopControl.type='button';stopControl.id='elevenlabs-stop-floating';
      stopControl.textContent='■ Стоп / Leállítás';
      Object.assign(stopControl.style,{position:'fixed',bottom:'12px',right:'12px',zIndex:'10001',background:'#913b30',color:'#fff',border:'2px solid #fff',borderRadius:'12px',padding:'12px 16px',fontWeight:'700',minHeight:'48px',boxShadow:'0 2px 10px #0003'});
      document.body.append(stopControl);
    }
    if(stopControl){stopControl.hidden=!visible;stopControl.onclick=()=>{stop();if(status)status.textContent='Остановлено. / Leállítva.'};}
  }
  function stop() {
    showStop(false);
    generation++;
    clearTimeout(pauseTimer);
    pauseTimer = null;
    if (playing) {
      playing.pause();
      playing = null;
    }
    window.speechSynthesis?.cancel();
  }

  function deviceSpeech(text, status, rate, done) {
    const engine = window.speechSynthesis;
    const voice = engine?.getVoices().find((item) => item.lang.toLowerCase().startsWith('hu'));
    const availableVoices = engine?.getVoices() || [];
    if (!engine || !window.SpeechSynthesisUtterance || !voice) {
      status.textContent = 'Для озвучивания нужен венгерский голос на устройстве.';
      return;
    }
    const token = generation;
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'hu-HU';
    if (voice) speech.voice = voice;
    speech.rate = Math.max(0.5, Math.min(1.5, rate));
    showStop(true,status);
    status.textContent = 'Запись недоступна: используется синтезированный голос устройства.';
    speech.onend = () => {
      if (token !== generation) return;
      showStop(false);
      status.textContent = 'Готово. Использован голос устройства.';
      done?.();
    };
    speech.onerror = () => {
      if (token === generation) {showStop(false);status.textContent = 'Не удалось воспроизвести. Проверьте венгерский голос.';}
    };
    engine.speak(speech);
  }

  function play(path, text, status, rate = 1, done, vocabulary = false, recordedOnly = false) {
    stop();
    if (!path) {
      if (vocabulary || recordedOnly) { status.textContent = 'Запись ElevenLabs пока недоступна.'; return; }
      deviceSpeech(text, status, rate, done);
      return;
    }
    const token = generation;
    const player = new Audio(path);
    playing = player;
    player.volume = 1;
    if (vocabulary) amplifyVocabulary(player);
    player.preservesPitch = true;
    player.defaultPlaybackRate = rate;
    player.playbackRate = rate;
    player.addEventListener('loadedmetadata', () => { player.playbackRate = rate; }, { once: true });
    showStop(true,status);
    status.textContent = 'ElevenLabs · Скорость: ' + Math.round(rate * 100) + '%';
    function failed() {
      if (token !== generation || playing !== player) return;
      playing = null;
      showStop(false);
      player.pause();
      if (vocabulary || recordedOnly) { status.textContent = 'Не удалось загрузить запись ElevenLabs. Повторите попытку.'; return; }
      deviceSpeech(text, status, rate, done);
    }
    player.onended = () => {
      if (token !== generation) return;
      playing = null;
      showStop(false);
      status.textContent = 'Готово. Для продолжения нажмите следующую кнопку.';
      done?.();
    };
    player.onerror = failed;
    player.play().catch(failed);
  }

  function line(text, role, status, rate = 1, done) {
    const phrase = clean(text);
    const path = manifest.clips[JSON.stringify(['female', phrase])] || (manifest.voiceMode === 'female-only' ? manifest.clips[JSON.stringify([role, phrase])] : null);
    play(source(path), text, status, rate, done, false, true);
  }

  // Study mode: never substitute a longer recording for the requested sentence.
  // Missing individual clips may use clearly labelled device speech.
  function studyLine(text, role, status, rate=1, done) {
    const phrase=clean(text);
    const path=manifest.clips[JSON.stringify(['female',phrase])] || (manifest.voiceMode==='female-only'?manifest.clips[JSON.stringify([role,phrase])]:null);
    play(source(path),text,status,rate,done,false,false);
  }
  function track(id, lines, status, rate = 1, playEachLine = false) {
    const entry = manifest.tracks[id];
    const path = entry?.lines === JSON.stringify(lines) ? source(entry.path) : null;
    if (playEachLine || manifest.voiceMode !== 'female-only') {
      function next(index) {
        const [role, text] = lines[index];
        line(text, role, status, rate, index + 1 < lines.length ? () => { const token = generation; pauseTimer = setTimeout(() => { if (token === generation) next(index + 1); }, 700); } : undefined);
      }
      if (lines.length) next(0);
    } else {
      play(path, lines.map(([, text]) => text).join(' '), status, rate, undefined, false, true);
    }
  }

  window.addEventListener('pagehide', stop);
  window.TanuloPilotPlayer = {
    stop, line, studyLine, track, linesFor, isPlaying:()=>!!playing||!!window.speechSynthesis?.speaking,
    word(text,status) { play(source(manifest.clips[JSON.stringify(['female',clean(text)])]), text, status, 0.8, undefined, true); },
    liveTopic(title, texts) {
      const [id, first, second] = Object.hasOwn(liveTopics, title) ? liveTopics[title] : [];
      return { id, lines: linesFor(texts, first, second) };
    },
  };
})();
