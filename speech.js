/* Shared speech playback for the Magyar–orosz Tanulóműhely.
   Prefer the selected ElevenLabs female recordings, with clearly labeled legacy fallback. */
(() => {
  'use strict';
  if (window.TanuloTTS) return;

  const engine = window.speechSynthesis;
  const available = Boolean(engine && window.SpeechSynthesisUtterance);
  let voices = [];
  let generation = 0;
  let active = null;
  let activeAudio = null;
  let noticeTimer = null;
  let ttsNoticeShown = false;

  function refreshVoices() {
    if (!available) return;
    try { voices = engine.getVoices() || []; } catch { voices = []; }
  }

  function voiceFor(language) {
    refreshVoices();
    const lang = String(language || 'hu-HU').toLowerCase();
    const short = lang.split('-')[0];
    return voices.find(v => v.lang.toLowerCase() === lang && v.localService)
      || voices.find(v => v.lang.toLowerCase() === lang)
      || voices.find(v => v.lang.toLowerCase().split('-')[0] === short && v.localService)
      || voices.find(v => v.lang.toLowerCase().split('-')[0] === short)
      || null;
  }

  function message(text) {
    if (!document.body) return;
    let box = document.getElementById('tanulo-tts-message');
    if (!box) {
      box = document.createElement('div');
      box.id = 'tanulo-tts-message';
      box.setAttribute('role', 'status');
      box.setAttribute('aria-live', 'polite');
      Object.assign(box.style, {
        pointerEvents: 'none', position: 'fixed', left: '12px', right: '12px', bottom: '12px',
        zIndex: '10000', maxWidth: '540px', margin: '0 auto',
        padding: '13px 16px', borderRadius: '12px',
        color: '#173d3c', background: '#fff4d8',
        border: '2px solid #e6af46', boxShadow: '0 4px 18px #0002',
        font: '15px/1.4 system-ui, sans-serif'
      });
      document.body.appendChild(box);
    }
    const [russian, hungarian] = text.split(' / ');
    box.textContent = document.documentElement.lang === 'hu' && hungarian ? hungarian : russian;
    box.hidden = false;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { box.hidden = true; }, 16000);
  }

  function chunks(text) {
    const words = String(text).replace(/\s+/g, ' ').trim().split(' ');
    const output = [];
    let part = '';
    for (const word of words) {
      if (part && (part.length + word.length + 1 > 170)) {
        output.push(part);
        part = '';
      }
      if (word.length > 170) {
        for (let i = 0; i < word.length; i += 170) output.push(word.slice(i, i + 170));
      } else {
        part = part ? part + ' ' + word : word;
      }
    }
    if (part) output.push(part);
    return output;
  }

  let stopControl;
  function showStop(visible){
    if(!stopControl&&visible&&document.body){
      stopControl=document.createElement('button');stopControl.type='button';stopControl.id='tanulo-tts-stop';
      stopControl.textContent='■ Стоп / Leállítás';
      Object.assign(stopControl.style,{position:'fixed',bottom:'12px',right:'12px',zIndex:'10001',background:'#913b30',color:'#fff',border:'2px solid #fff',borderRadius:'12px',padding:'12px 16px',fontWeight:'700',minHeight:'48px',boxShadow:'0 2px 10px #0003'});
      document.body.appendChild(stopControl);
      stopControl.onclick=()=>{cancel();window.dispatchEvent(new Event('tanulo-audio-stopped'))};
    }
    if(stopControl)stopControl.hidden=!visible;
  }
  function cancel() {
    showStop(false);
    generation++;
    active = null;
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.removeAttribute('src');
      activeAudio = null;
    }
    if (available) {
      try { engine.cancel(); } catch { /* No active playback. */ }
    }
  }

  function approvedClipFor(utterance) {
    if (!String(utterance?.lang || 'hu-HU').toLowerCase().startsWith('hu')) return null;
    const phrase = String(utterance?.text || '').normalize('NFC').replace(/\s+/g, ' ').trim();
    const key = String(utterance?.recordingKey || '');
    const recordings = window.TanuloApprovedGaborManifest || {};
    const source = key ? recordings[key] : recordings[phrase];
    return typeof source === 'string' &&
      /^audio\/gabor\/(a1|a2)\/[a-z0-9][a-z0-9._-]*\.(mp3|wav|ogg)$/i.test(source)
      ? source : null;
  }

  function pilotClipFor(utterance) {
    // The HeyGen pilot is an explicitly opt-in experiment, never a default voice.
    if (!String(utterance?.lang || 'hu-HU').toLowerCase().startsWith('hu')) return null;
    const phrase = String(utterance?.text || '').normalize('NFC').replace(/\s+/g, ' ').trim();
    if (!window.TanuloVoicePilotKeys?.includes(phrase)) return null;
    const source = window.TanuloAudioManifest?.[phrase];
    return typeof source === 'string' &&
      /^https:\/\/resource2\.heygen\.ai\/text_to_speech\/[a-z0-9]+\/[a-z0-9]+\/id=[a-z0-9]+\.wav$/i.test(source)
      ? source : null;
  }

  function a1ClipFor(utterance) {
    if (!window.TanuloA1Audio || !String(utterance.lang || 'hu-HU').toLowerCase().startsWith('hu')) return null;
    const level = document.querySelector('.welcome .level.active')?.dataset.level;
    if (level && level !== 'A1' && !document.querySelector('#conversationDialog[open], #a1RecallDialog[open], #a1ListeningDialog[open]')) return null;
    const phrase = String(utterance.text).normalize('NFC').replace(/\s+/g, ' ').trim();
    const url = window.TanuloA1Audio[phrase];
    return typeof url === 'string' ? url : null;
  }

  function elevenLabsClipFor(utterance) {
    if (!String(utterance?.lang || 'hu-HU').toLowerCase().startsWith('hu')) return null;
    const phrase = String(utterance?.text || '').normalize('NFC').replace(/\s+/g, ' ').trim();
    const manifest = window.TanuloElevenLabsPilot;
    const clips = manifest?.clips;
    const source = clips?.[JSON.stringify(['female', phrase])];
    return typeof source === 'string' && /^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(source) ? source : null;
  }

  function femaleOnly(utterance) {
    return String(utterance?.lang || 'hu-HU').toLowerCase().startsWith('hu') && window.TanuloElevenLabsPilot?.voiceMode === 'female-only' && !utterance?.allowLegacyVoice;
  }
  function sourceFor(utterance) {
    if (elevenLabsClipFor(utterance)) return 'elevenlabs';
    if (femaleOnly(utterance)) return 'unavailable';
    if (approvedClipFor(utterance)) return 'gabor';
    if (pilotClipFor(utterance)) return 'pilot';
    if (a1ClipFor(utterance)) return 'piper';
    return available && (!String(utterance?.lang || 'hu-HU').toLowerCase().startsWith('hu') || voiceFor(utterance.lang || 'hu-HU')) ? 'tts' : 'unavailable';
  }

  function speak(utterance, skipRecording = false, skipPiper = skipRecording) {
    if (!utterance || !String(utterance.text || '').trim()) return false;
    const lang = String(utterance.lang || 'hu-HU').toLowerCase();
    // Legacy MP3s without Gábor approval must not be presented as his voice.
    // The optional, labelled Gábor trial is kept for ?voicepilot=1 reviews.
    const approvedClip = skipRecording ? null : approvedClipFor(utterance);
    const pilotClip = !skipRecording && !approvedClip ? pilotClipFor(utterance) : null;
    const syntheticClip = !skipPiper && a1ClipFor(utterance);
    const elevenClip = !skipRecording && elevenLabsClipFor(utterance);
    const femaleRequired = femaleOnly(utterance);
    const clip = elevenClip || (femaleRequired ? null : approvedClip || pilotClip || syntheticClip);
    if(femaleRequired && !elevenClip){cancel();message('Запись выбранного женского голоса ElevenLabs ещё не готова. / A kiválasztott női ElevenLabs-hangfelvétel még nem készült el.');return false;}
    if (utterance.requireRecording && !clip) return false;
    if (clip) {
      cancel();
      const token = generation;
      const player = new Audio(clip);
      activeAudio = player;
      showStop(true);
      player.preload = 'auto';
      player.playbackRate = Math.max(0.5, Math.min(2, Number(utterance.rate) || 1));
      player.onplaying = event => {
        if (token !== generation) return;
        if (elevenClip) {
          // The selected voice is the normal case: avoid an overlay on every flashcard.
        } else if (approvedClip || pilotClip) message(pilotClip
          ?'Запись ElevenLabs пока недоступна. Звучит пробная запись Габора. / Ehhez még nincs ElevenLabs-hang. Gábor kísérleti hangpróbája szól.'
          :'Запись ElevenLabs пока недоступна. Звучит запись Габора. / Ehhez még nincs ElevenLabs-hang. Gábor saját felvétele szól.');
        else if (syntheticClip) message('Запись ElevenLabs пока недоступна. Звучит запасная запись. / Ehhez még nincs ElevenLabs-hang. Tartalékfelvétel szól.');
        if (typeof utterance.onstart === 'function') utterance.onstart(event);
      };
      player.onended = event => {
        if (token !== generation) return;
        activeAudio = null;
        showStop(false);
        if (typeof utterance.onend === 'function') utterance.onend(event);
      };
      // A missing/broken MP3 must not stop a whole dialogue.
      // Retry once using device speech without selecting the failed recording again.
      function recordingFailed(event) {
        if (token !== generation || activeAudio !== player) return;
        player.onerror = null;
        player.onended = null;
        player.pause();
        activeAudio = null;
        showStop(false);
        if(femaleRequired){message('Не удалось загрузить женскую запись ElevenLabs. Повторите попытку. / A női ElevenLabs-felvétel nem tölthető be. Próbáld újra.');utterance.onerror?.(event);return;}
        if (!skipRecording && (approvedClip || pilotClip || elevenClip) && syntheticClip) {
          if (!speak(utterance, true, false)) utterance.onerror?.(event);
        } else if (available && !utterance.requireRecording) {
          message('Запись недоступна. Пробуем венгерский компьютерный голос. / A felvétel nem érhető el. A készülék magyar géphangjával próbálkozunk.');
          if (!speak(utterance, true, true)) utterance.onerror?.(event);
        } else {
          message(utterance.requireRecording ? 'Запись недоступна. Повторите попытку или пропустите задание. / A hangfelvétel nem érhető el. Próbáld újra vagy ugord át a feladatot.' : 'Запись недоступна. Устройство не поддерживает синтез речи. / Az MP3 nem játszható le, és ezen a készüléken nincs beszédszintézis.');
          if (typeof utterance.onerror === 'function') utterance.onerror(event);
        }
      }
      player.onerror = recordingFailed;
      player.play().catch(recordingFailed);
      return true;
    }
    if (!available) {
      message('Синтез речи недоступен. Попробуйте другой браузер. / Ez a böngésző nem támogatja a felolvasást. Nyisd meg az alkalmazást a telefon Chrome böngészőjében.');
      return false;
    }
    cancel();
    const parts = chunks(utterance.text);
    const token = generation;
    const originalEnd = utterance.onend;
    const originalStart = utterance.onstart;
    const originalError = utterance.onerror;
    const selectedVoice = voiceFor(utterance.lang);
    if (!selectedVoice && lang.startsWith('hu')) {
      message('На устройстве не найден венгерский голос. Проверьте настройки синтеза речи. / Nem található magyar beszédhang a készüléken. Androidon a Szövegfelolvasó kimenet beállításainál töltsd le a magyar hangot.');
      return false;
    }
    if (!ttsNoticeShown && lang.startsWith('hu')) {
      ttsNoticeShown = true;
      message('Запись ElevenLabs пока недоступна. Используется голос устройства. / Ehhez még nincs ElevenLabs-hang. A készülék géphangja szól.');
    }
    let index = 0;

    function next() {
      if (token !== generation) return;
      const u = new SpeechSynthesisUtterance(parts[index]);
      u.lang = utterance.lang || 'hu-HU';
      u.rate = utterance.rate ?? 1;
      u.pitch = utterance.pitch ?? 1;
      u.volume = utterance.volume ?? 1;
      if (selectedVoice) u.voice = selectedVoice;
      let started = false;
      let finished = false;
      active = u;
      showStop(true);
      const timeout = setTimeout(() => {
        if (token === generation && active === u && !started && !finished && !engine.speaking) {
          message('Звук не запустился. Проверьте венгерский голос в настройках синтеза речи. / Nem indult el a hang. Androidon próbáld Chrome-ban, és ellenőrizd a Beállítások → Szövegfelolvasó kimenet menüben a magyar hangot.');
          finished = true; cancel();
          if (typeof originalError === 'function') originalError.call(utterance, {error:'start-timeout'});
        }
      }, 2800);

      u.onstart = event => {
        started = true;
        clearTimeout(timeout);
        if (token !== generation) return;
        if (index === 0 && typeof originalStart === 'function') originalStart.call(utterance, event);
      };
      u.onend = event => {
        finished = true;
        clearTimeout(timeout);
        if (token !== generation) return;
        index++;
        if (index < parts.length) next();
        else {
          active = null;
          showStop(false);
          if (typeof originalEnd === 'function') originalEnd.call(utterance, event);
        }
      };
      u.onerror = event => {
        finished = true;
        clearTimeout(timeout);
        if (token !== generation) return;
        active = null;
        showStop(false);
        message('Не удалось озвучить текст. Проверьте настройки венгерского голоса. / A felolvasás nem sikerült. Androidon ellenőrizd a magyar beszédhangot, vagy próbáld a Chrome böngészőt.');
        if (typeof originalError === 'function') originalError.call(utterance, event);
      };
      try {
        // Keep this call in the user's tap/click handler: mobile browsers
        // often require a real user gesture to start audio playback.
        engine.speak(u);
        if (engine.paused) engine.resume();
      } catch (error) {
        clearTimeout(timeout);
        active = null;
        showStop(false);
        message('Не удалось запустить звук. Проверьте настройки браузера и синтеза речи. / A készülék nem tudta elindítani a hangot. Ellenőrizd a böngésző és a szövegfelolvasó beállításait.');
        if (typeof originalError === 'function') originalError.call(utterance, { error: 'synthesis-failed' });
      }
    }
    next();
    return true;
  }

  if (available) {
    refreshVoices();
    if (engine.addEventListener) engine.addEventListener('voiceschanged', refreshVoices);
    window.addEventListener('pageshow', refreshVoices);
  }
  window.addEventListener('pagehide',cancel);
  window.TanuloTTS = { speak, cancel, sourceFor, isPlaying:()=>!!(active||activeAudio), getVoices: () => { refreshVoices(); return voices.slice(); } };
})();
