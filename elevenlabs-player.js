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
  let maleRate = 0.55;

  function stop() {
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
    speech.rate = Math.max(0.35, Math.min(0.88, rate * 0.88));
    status.textContent = 'Запись недоступна: используется синтезированный голос устройства.';
    speech.onend = () => {
      if (token !== generation) return;
      status.textContent = 'Готово. Использован голос устройства.';
      done?.();
    };
    speech.onerror = () => {
      if (token === generation) status.textContent = 'Не удалось воспроизвести. Проверьте венгерский голос.';
    };
    engine.speak(speech);
  }

  function play(path, text, status, rate = 1, done) {
    stop();
    if (!path) {
      deviceSpeech(text, status, rate, done);
      return;
    }
    const token = generation;
    const player = new Audio(path);
    playing = player;
    player.preservesPitch = true;
    player.defaultPlaybackRate = rate;
    player.playbackRate = rate;
    player.addEventListener('loadedmetadata', () => { player.playbackRate = rate; }, { once: true });
    status.textContent = 'ElevenLabs · Скорость: ' + Math.round(rate * 100) + '%';
    function failed() {
      if (token !== generation || playing !== player) return;
      playing = null;
      player.pause();
      deviceSpeech(text, status, rate, done);
    }
    player.onended = () => {
      if (token !== generation) return;
      playing = null;
      status.textContent = 'Готово.';
      done?.();
    };
    player.onerror = failed;
    player.play().catch(failed);
  }

  function line(text, role, status, rate = 1, done) {
    play(source(manifest.clips[JSON.stringify([role, clean(text)])]), text, status, rate * (role === 'male' ? maleRate : 1), done);
  }

  function track(id, lines, status, rate = 1, playEachLine = false) {
    const entry = manifest.tracks[id];
    const path = entry?.lines === JSON.stringify(lines) ? source(entry.path) : null;
    if (playEachLine) {
      function next(index) {
        const [role, text] = lines[index];
        line(text, role, status, rate, index + 1 < lines.length ? () => { const token = generation; pauseTimer = setTimeout(() => { if (token === generation) next(index + 1); }, 700); } : undefined);
      }
      if (lines.length) next(0);
    } else {
      play(path, lines.map(([, text]) => text).join(' '), status, rate);
    }
  }

  window.addEventListener('pagehide', stop);
  window.TanuloPilotPlayer = {
    stop, line, track, linesFor,
    setMaleRate(value) { maleRate = Math.max(0.4, Math.min(1, Number(value) || 0.55)); },
    liveTopic(title, texts) {
      const [id, first, second] = Object.hasOwn(liveTopics, title) ? liveTopics[title] : [];
      return { id, lines: linesFor(texts, first, second) };
    },
  };
})();
