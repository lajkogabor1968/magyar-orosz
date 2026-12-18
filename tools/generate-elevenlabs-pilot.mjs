import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { clean, model, narration, spokenAliases, tracks, voices, voiceSettings, words } from './elevenlabs-pilot-catalog.mjs';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
// The 2026-12-18 Család request explicitly authorizes this small additional batch only.
const youtubeQueuePath = 'tools/a1a2-priority-audio-queue.json';
const youtubeBatchId = process.argv[2] === 'a1a2' ? JSON.parse(readFileSync(youtubeQueuePath, 'utf8')).batchId : '';
const youtubeRetake = youtubeBatchId === 'a1-youtube-clear-retake-20261218';
const youtubeBatch = youtubeBatchId === 'a1-youtube-csalad-20261218' || youtubeRetake;
const cap = youtubeBatch ? 101000 : 100000;
const output = 'audio/elevenlabs';
const ledgerPath = 'audio/elevenlabs-pilot-usage.json';
const manifestPath = 'audio/elevenlabs-pilot.js';
const outputFormat = 'mp3_44100_64';
const trialFormat = 'mp3_44100_128';
const command = process.argv[2] || 'estimate';
if (!['estimate', 'generate', 'level', 'culture', 'culture-estimate', 'labs', 'labs-estimate', 'reading', 'reading-estimate', 'grammar7', 'grammar7-estimate', 'mondatmento', 'mondatmento-estimate', 'youngstars', 'youngstars-estimate', 'grade68', 'grade68-estimate', 'thematic', 'thematic-estimate', 'a1a2'].includes(command) || process.argv.length > (command.startsWith('thematic') ? 4 : 3)) {
  throw new Error('Használat: node tools/generate-elevenlabs-pilot.mjs [estimate|generate|level|culture|culture-estimate|labs|labs-estimate|reading|reading-estimate|grammar7|grammar7-estimate|mondatmento|mondatmento-estimate|youngstars|youngstars-estimate|grade68|grade68-estimate]');
}
const emptyLedger = { reservedCredits: 0 };
const ledger = existsSync(ledgerPath) ? JSON.parse(readFileSync(ledgerPath, 'utf8')) : emptyLedger;
if (!Number.isSafeInteger(ledger.reservedCredits) || ledger.reservedCredits < 0) {
  throw new Error('Érvénytelen kreditnapló.');
}
const key = (role, text) => JSON.stringify([role, text]);
const digest = (data) => createHash('sha256').update(JSON.stringify(data)).digest('hex').slice(0, 32);
const pathFor = (data) => output + '/' + digest(data) + '.mp3';
const clips = new Map();
const oldManifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath,'utf8').replace(/^window\.TanuloElevenLabsPilot\s*=\s*/, '').trim().replace(/;$/, '')) : { clips: {}, tracks: {} };
const culture = command.startsWith('culture');
const labs = command.startsWith('labs');
const targetedA1A2 = command === 'a1a2';
const reading = targetedA1A2 || command.startsWith('reading');
const mondatmento = command.startsWith('mondatmento');
const youngstars = command.startsWith('youngstars');
const grade68 = command.startsWith('grade68');
const grammar7 = command.startsWith('grammar7');
const thematic = command.startsWith('thematic');
const thematicPlan = thematic ? JSON.parse(readFileSync('tools/thematic-a1-a2-audio-plan.json','utf8')) : null;
const thematicBatch = thematic ? Number(process.argv[3] || '1') : 0;
const thematicTexts = thematic ? thematicPlan.batches?.find(b => b.id === thematicBatch)?.texts : null;
if(thematic && (!Number.isInteger(thematicBatch)||!Array.isArray(thematicTexts)||thematicTexts.length<1||thematicTexts.length>80||thematicTexts.some(t=>typeof t!=='string'||!t.trim()||t.length>1500||/[\u0400-\u04ff]/u.test(t))||thematicTexts.reduce((n,t)=>n+t.length,0)>14000))throw new Error('Érvénytelen A1–A2 tematikus hangcsomag.');
const cultureTexts = culture ? JSON.parse(readFileSync('tools/culture-audio-queue.json','utf8')) : null;
if (culture && (!Array.isArray(cultureTexts?.texts) || cultureTexts.texts.length < 1 ||
    cultureTexts.texts.length > 1500 || cultureTexts.texts.some(t => typeof t !== 'string' || !t.trim() || t.length > 2000))) {
  throw new Error('Érvénytelen kulturális hanglista.');
}
const labTexts=labs?JSON.parse(readFileSync('tools/communication-audio-queue.json','utf8')).texts:null;
if(labs&&(!Array.isArray(labTexts)||labTexts.length<1||labTexts.length>85||
  labTexts.some(t=>typeof t!=='string'||!t.trim()||t.length>1500||/[\u0400-\u04ff]/u.test(t))||
  labTexts.reduce((total,t)=>total+t.length,0)>8000))throw new Error('Érvénytelen magyar A2/B1 hanglista.');
const readingTexts=reading?JSON.parse(readFileSync(targetedA1A2?'tools/a1a2-priority-audio-queue.json':'tools/long-reading-audio-queue.json','utf8')).texts:null;
if(reading&&(!Array.isArray(readingTexts)||readingTexts.length<1||readingTexts.length>(youtubeBatch?90:85)||
  readingTexts.some(t=>typeof t!=='string'||!t.trim()||t.length>1500||/[\u0400-\u04ff]/u.test(t))||
  readingTexts.reduce((total,t)=>total+t.length,0)>14500))throw new Error('Érvénytelen magyar olvasáskaland-hanglista.');
const grammar7Texts=grammar7?JSON.parse(readFileSync('tools/grammar7-audio-queue.json','utf8')).texts:null;
if(grammar7&&(!Array.isArray(grammar7Texts)||grammar7Texts.length<1||grammar7Texts.length>150||
  grammar7Texts.some(t=>typeof t!=='string'||!t.trim()||t.length>1500||/[\u0400-\u04ff]/u.test(t))||
  grammar7Texts.reduce((total,t)=>total+t.length,0)>11000))throw new Error('Érvénytelen magyar munkafüzet-hanglista.');
const mondatmentoTexts=mondatmento?JSON.parse(readFileSync('tools/mondatmento-audio-queue.json','utf8')).texts:null;
if(mondatmento&&(!Array.isArray(mondatmentoTexts)||mondatmentoTexts.length<1||mondatmentoTexts.length>170||
  mondatmentoTexts.some(t=>typeof t!=='string'||!t.trim()||t.length>1500||/[\u0400-\u04ff]/u.test(t))||
  mondatmentoTexts.reduce((total,t)=>total+t.length,0)>12500))throw new Error('Érvénytelen magyar Mondatmentő-hanglista.');
const youngstarsTexts=youngstars?JSON.parse(readFileSync('tools/young-stars-audio-queue.json','utf8')).texts:null;
if(youngstars&&(!Array.isArray(youngstarsTexts)||youngstarsTexts.length<1||youngstarsTexts.length>90||
  youngstarsTexts.some(t=>typeof t!=='string'||!t.trim()||t.length>1500||/[\u0400-\u04ff]/u.test(t))||
  youngstarsTexts.reduce((total,t)=>total+t.length,0)>4000))throw new Error('Érvénytelen magyar Young Stars-hanglista.');
const grade68Texts=grade68?JSON.parse(readFileSync('tools/grade68-audio-queue.json','utf8')).texts:null;
if(grade68&&(!Array.isArray(grade68Texts)||grade68Texts.length<1||grade68Texts.length>135||
  grade68Texts.some(t=>typeof t!=='string'||!t.trim()||t.length>1500||/[\u0400-\u04ff]/u.test(t))||
  grade68Texts.reduce((total,t)=>total+t.length,0)>12000))throw new Error('Érvénytelen magyar hatodikos és nyolcadikos-hanglista.');
const phrases = thematic ? thematicTexts.map(t=>['female',t]) : grade68 ? grade68Texts.map(t=>['female',t]) : youngstars ? youngstarsTexts.map(t=>['female',t]) : mondatmento ? mondatmentoTexts.map(t=>['female',t]) : grammar7 ? grammar7Texts.map(t=>['female',t]) : reading ? readingTexts.map(t=>['female',t]) : labs ? labTexts.map(t=>['female',t]) : culture ? cultureTexts.texts.map(t => ['female',t]) : [
  ...tracks.flatMap(({ lines }) => lines),
  ...[...words].map((word) => ['female', word]),
  ...narration,
];
for (const [role, text] of phrases) {
  const phrase = clean(text);
  const format = outputFormat;
  const original = youtubeRetake ? { text: phrase, model_id: 'eleven_multilingual_v2', voice_settings: {...voiceSettings, stability: 0.75, style: 0, use_speaker_boost: true}, previous_text: 'Figyelj, és ismételd meg a szót!', next_text: 'Most következik a következő szó.' } : { text: phrase, model_id: model, language_code: 'hu', voice_settings: voiceSettings };
  const request = phrase === 'hóember' ? { ...original, text: 'hó-ember' } : { ...original, text: spokenAliases.get(phrase) ?? phrase };
  const path = pathFor([voices.female, format, request]);
  const previous = youtubeRetake || phrase === 'hóember' ? null : [oldManifest.clips?.[key('female', phrase)], request.text === phrase ? null : pathFor([voices.female, format, original])].filter(p => typeof p === 'string' && /^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(p)).find(existsSync) ?? null;
  clips.set(key(role, phrase), { role: 'female', request, path, previous, format, cost: request.text.length });
}
// Replace previously published male clips before producing unrelated new material.
const missing = [...new Map([...clips.values()].filter(({ path, previous }) => !existsSync(path) && !previous).map(c => [c.path,c])).values()];
const characters = missing.reduce((sum, { cost }) => sum + cost, 0);
if (youtubeRetake && (characters > 60 || readingTexts.length > 6)) throw new Error('Újrafelvétel: legfeljebb 60 karakter és 6 hang.');
if (youtubeBatch && characters > 1000) throw new Error('A Család videóhoz engedélyezett legfeljebb 1000 kredit túllépése.');
const lowerEstimate = missing.reduce((sum, { cost }) => sum + Math.ceil(cost / 2), 0);
const estimate = [
  culture ? '### ElevenLabs – Magyar kulturális ismeretek' : '### ElevenLabs – Tanműhely hanganyag',
  '',
  '- Párbeszédek: ' + tracks.length,
  '- A szószedetek egyedi magyar elemei: ' + words.size,
  '- Olvasmányok, hallásértési szövegek és diktált mondatok: ' + narration.length,
  '- Új hangkérések: ' + missing.length + ' / ' + clips.size,
  '- Új női felvételek: ' + lowerEstimate + '–' + characters + ' becsült kredit (Flash v2.5, hangfelár nélkül).',
  '- A gyártásban már elszámolt vagy fenntartott keret: ' + ledger.reservedCredits + ' / ' + cap + ' kredit.',
  '- A korábban elkészült hangok és a mondatok összefűzése: 0 új kredit.',
].join('\n');
console.log(estimate);
if (process.env.GITHUB_STEP_SUMMARY) writeFileSync(process.env.GITHUB_STEP_SUMMARY, estimate + '\n', { flag: 'a' });
if (command === 'estimate' || command === 'culture-estimate' || command === 'labs-estimate' || command === 'reading-estimate' || command === 'grammar7-estimate' || command === 'mondatmento-estimate' || command === 'youngstars-estimate' || command === 'grade68-estimate' || command === 'thematic-estimate') process.exit(0);
if((thematic||labs||reading||grammar7||mondatmento||youngstars||grade68)&&ledger.reservedCredits+characters>cap)throw new Error('A teljes csomaghoz nincs elég a jóváhagyott keretből.');

const apiKey = process.env.ELEVENLABS_API_KEY;
if ((targetedA1A2 || command === 'generate' || command === 'culture' || command === 'labs' || command === 'reading' || command === 'grammar7' || command === 'mondatmento' || command === 'youngstars' || command === 'grade68' || command === 'thematic') && missing.length && !apiKey) throw new Error('A GitHub Actions ELEVENLABS_API_KEY titka hiányzik.');
if (targetedA1A2 && missing.length) {
  // Read only quota counters; never log subscription records or credentials.
  const quota = await fetch('https://api.elevenlabs.io/v1/user/subscription', {
    headers: { 'xi-api-key': apiKey, accept: 'application/json' },
    redirect: 'error', signal: AbortSignal.timeout(15000),
  });
  if (!quota.ok) {
    // Only this expressly authorized batch may use a fresh, directly observed account balance.
    // The TTS credential must still have normal TTS permission; no other API refusal is overridden.
    const manual = youtubeBatch ? JSON.parse(readFileSync(youtubeQueuePath,'utf8')).manualBalance : null;
    const age = manual ? Date.now() - Date.parse(manual.checkedAtUTC) : Infinity;
    if (quota.status !== 401 || !manual || !Number.isFinite(age) || age < 0 || age > 15*60*1000 ||
        manual.minimumVerifiedCredits !== 6000 || characters > 1000 || manual.minimumVerifiedCredits < characters + 5000) {
      throw new Error('ElevenLabs keret nem ellenőrizhető (HTTP ' + quota.status + '). Nem indult hanggyártás.');
    }
    console.log('Kizárólag a Család-csomaghoz: közvetlenül ellenőrzött előfizetési egyenleg; legfeljebb ' + characters + ' meglévő kredit.');
  } else {
    const {character_count: used, character_limit: limit} = await quota.json();
    if (!Number.isSafeInteger(used) || !Number.isSafeInteger(limit) || used < 0 || limit - used < characters) {
      throw new Error('A teljes csomaghoz nincs igazolt, díjmentes ElevenLabs-keret. Nem indult hanggyártás.');
    }
    console.log('Szolgáltatói keret ellenőrizve; a csomag legfeljebb ' + characters + ' meglévő kreditet tartalékol.');
  }
}
mkdirSync(output, { recursive: true });

function saveLedger() {
  writeFileSync(ledgerPath + '.tmp', JSON.stringify(ledger, null, 2) + '\n');
  renameSync(ledgerPath + '.tmp', ledgerPath);
}

function mediaCommand(program, args, stream = 'stdout') {
  const result = spawnSync(program, args, { encoding: 'utf8' });
  if (result.status !== 0) throw new Error(program + ' hiba: ' + (result.stderr || result.error?.message));
  return result[stream].trim();
}

function checkMp3(path) {
  const report = mediaCommand('ffprobe', ['-v', 'error', '-select_streams', 'a:0',
    '-show_entries', 'stream=codec_name:format=duration', '-of', 'json', path]);
  const { streams, format } = JSON.parse(report);
  if (streams[0]?.codec_name !== 'mp3' || !(Number(format?.duration) > 0.1)) {
    throw new Error('Érvénytelen MP3: ' + path);
  }
  mediaCommand('ffmpeg', ['-v', 'error', '-xerror', '-i', path, '-f', 'null', '-']);
}

function normalizeVolume(path, destination, bitrate = '64k') {
  const report = mediaCommand('ffmpeg', ['-hide_banner', '-nostats', '-i', path,
    '-af', 'loudnorm=print_format=json', '-f', 'null', '-'], 'stderr');
  const data = report.match(/\{\s*"input_i"[^{}]+\}/u);
  if (!data) throw new Error('Nem mérhető az MP3 hangereje: ' + path);
  const levels = JSON.parse(data[0]);
  const peak = Number(levels.input_tp);
  if (!Number.isFinite(peak)) throw new Error('Az MP3 nem tartalmaz hallható jelet: ' + path);
  const loudness = Number(levels.input_i);
  const targetGain = Number.isFinite(loudness) ? -21 - loudness : -9 - peak;
  const gain = Math.min(targetGain, -2 - peak, 24);
  if (Math.abs(gain) < 0.5) copyFileSync(path, destination);
  else mediaCommand('ffmpeg', ['-v', 'error', '-y', '-i', path, '-af',
    'volume=' + gain.toFixed(2) + 'dB', '-ar', '44100', '-c:a', 'libmp3lame', '-b:a', bitrate, destination]);
  checkMp3(destination);
}

function levelExistingClips() {
  if (ledger.clipVolumeVersion === 1) return;
  const paths = [...new Set([...clips.values()].map(({ path }) => path))].filter(existsSync);
  if (!paths.length) return;
  for (const path of paths) normalizeVolume(path, path + '.level.tmp.mp3');
  for (const path of paths) renameSync(path + '.level.tmp.mp3', path);
  ledger.clipVolumeVersion = 1;
  saveLedger();
  console.log('Kiegyenlített hangerejű MP3-ak:', paths.length);
}

async function generate(clip) {
  const { role, request, cost, path, format } = clip;
  ledger.reservedCredits += cost;
  saveLedger();
  const response = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + voices[role]
    + '?output_format=' + format, {
    method: 'POST',
    redirect: 'error',
    headers: { 'xi-api-key': apiKey, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(45_000),
  });
  if (!response.ok) {
    // Definitive refusals did not generate audio. Keep the reservation for ambiguous failures.
    if ([400, 401, 403, 404, 422, 429].includes(response.status)) {
      ledger.reservedCredits -= cost;
      saveLedger();
    }
    const detail = await response.json().catch(() => ({}));
    const code = typeof detail.detail?.status === 'string' ? detail.detail.status.replace(/[^a-zA-Z0-9_-]/g, '').slice(0,100) : 'unknown';
    throw new Error('ElevenLabs ' + role + ': HTTP ' + response.status + ' (' + code + '). A gyártás leállt.');
  }
  // Prefer the provider's cost when returned; otherwise keep the full-character reservation.
  const reported = response.headers.get('character-cost');
  if (reported && /^\d+$/.test(reported) && Number.isSafeInteger(Number(reported))) {
    ledger.reservedCredits += Number(reported) - cost;
    saveLedger();
  }
  if (!response.headers.get('content-type')?.toLowerCase().startsWith('audio/')) {
    throw new Error('Az ElevenLabs válasza nem hangfájl.');
  }
  const temp = path + '.tmp.mp3';
  writeFileSync(temp, Buffer.from(await response.arrayBuffer()));
  const leveled = path + '.level.tmp.mp3';
  if (youtubeRetake) {
    const raw = mediaCommand('ffmpeg', ['-hide_banner','-nostats','-i',temp,'-af','loudnorm=print_format=json','-f','null','-'],'stderr');
    const report = JSON.parse(raw.match(/\{\s*"input_i"[^{}]+\}/u)[0]);
    console.log('Új felvétel nyers hangerő:', request.text, report.input_i, 'LUFS; peak', report.input_tp);
    // Preserve the new articulation; only bring the level into the normal vocabulary range.
    if (!Number.isFinite(Number(report.input_i))) throw new Error('Nem hallható új felvétel: '+request.text);
    const gain = Math.max(0, -16 - Number(report.input_i));
    mediaCommand('ffmpeg',['-v','error','-y','-i',temp,'-af','volume='+gain.toFixed(2)+'dB,alimiter=limit=0.76:attack=5:release=40:level=false:latency=true','-ar','44100','-c:a','libmp3lame','-b:a','64k',leveled]);
    checkMp3(leveled);
  } else normalizeVolume(temp, leveled, format === trialFormat ? '128k' : '64k');
  renameSync(leveled, path);
  rmSync(temp);
  if (ledger.reservedCredits > cap) throw new Error('A szolgáltató a vártnál több kreditet jelzett.');
}

function compileTrack(paths, path) {
  const filter = paths.slice(0, -1).map((_, index) =>
    '[' + index + ':a]apad=pad_dur=0.28[p' + index + '];').join('')
    + paths.map((_, index) => index === paths.length - 1 ? '[' + index + ':a]' : '[p' + index + ']').join('')
    + 'concat=n=' + paths.length + ':v=0:a=1[a]';
  const temp = path + '.tmp.mp3';
  mediaCommand('ffmpeg', ['-v', 'error', '-y', ...paths.flatMap((source) => ['-i', source]),
    '-filter_complex', filter, '-map', '[a]', '-c:a', 'libmp3lame', '-b:a', '64k', temp]);
  checkMp3(temp);
  renameSync(temp, path);
}

function publishManifest() {
  const manifest = { voiceMode: 'female-only', clips: {...oldManifest.clips}, tracks: {...oldManifest.tracks} };
  for (const [name, { path, previous }] of clips) {
    if (existsSync(path)) manifest.clips[name] = path;
    else if (previous && existsSync(previous)) manifest.clips[name] = previous;
  }
  for (const { id, lines } of (thematic || culture || labs || reading || grammar7 || mondatmento || youngstars || grade68 ? [] : tracks)) {
    // Keep an intact old dialogue until all of its male turns use the new voice.
    const paths = lines.map(([role, text]) => manifest.clips[key(role, text)]);
    if (!paths.every(Boolean)) continue;
    const path = pathFor(['dialogue', ledger.clipVolumeVersion === 1 ? 2 : 1, paths]);
    if (!existsSync(path)) compileTrack(paths, path);
    manifest.tracks[id] = { path, lines: JSON.stringify(lines) };
  }
  writeFileSync(manifestPath, 'window.TanuloElevenLabsPilot = ' + JSON.stringify(manifest) + ';\n');
  console.log('Elérhető mondatok és szavak:', Object.keys(manifest.clips).length,
    '| Összefűzött párbeszédek:', Object.keys(manifest.tracks).length);
}

if (command === 'level') {
  levelExistingClips();
  publishManifest();
  process.exit(0);
}

try {
  if (culture) {
    let next = 0;
    while (next < missing.length) {
      const batch = [];
      while (batch.length < 2 && next < missing.length && ledger.reservedCredits + missing[next].cost <= cap) {
        batch.push(generate(missing[next++]));
      }
      if (!batch.length) break;
      const settled = await Promise.allSettled(batch);
      const failure = settled.find(x => x.status === 'rejected');
      if (failure) throw failure.reason;
    }
    if (next < missing.length) throw new Error('A fennmaradó tételekhez már nincs keret: ' + (missing.length - next));
  } else {
    for (const clip of missing) {
      if (ledger.reservedCredits + clip.cost > cap) {
        console.log('Elértük a gyártási keretet. A hátralévő tételekhez új becslés szükséges.');
        break;
      }
      await generate(clip);
    }
  }
} finally {
  publishManifest();
  console.log('Elszámolt vagy fenntartott kreditek:', ledger.reservedCredits, '/', cap);
}
