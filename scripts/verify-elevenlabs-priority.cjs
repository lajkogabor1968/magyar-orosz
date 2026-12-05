'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'speech.js','utf8');
const clip='audio/elevenlabs/'+'1'.repeat(32)+'.mp3';
const alias='audio/elevenlabs/'+'2'.repeat(32)+'.mp3';
const gabor='audio/gabor/a1/greeting.mp3';
function mount({voiceMode='female-only',manifest,recordings={'Szia!':gabor}}={}){
 let device=0, notice='',played=[];
 const box={style:{},setAttribute(){},set textContent(v){notice=v;}};
 const window={TanuloElevenLabsPilot:{voiceMode,clips:manifest||{'["female","Szia!"]':clip,'["male","Szia!"]':alias,'["male","Köszönöm!"]':alias}},TanuloApprovedGaborManifest:recordings,TanuloA1Audio:{'Szia!':'piper.mp3'},addEventListener(){},SpeechSynthesisUtterance:class{},
 speechSynthesis:{getVoices:()=>[{lang:'hu-HU'}],cancel(){},speak(){device++;}}};
 const document={documentElement:{lang:'hu'},querySelector:()=>null,getElementById:()=>box,body:{}};
 class Audio{constructor(path){this.path=path;played.push(this);}play(){return Promise.resolve();}pause(){}removeAttribute(){}}
 vm.runInNewContext(script,{window,document,Audio,SpeechSynthesisUtterance:window.SpeechSynthesisUtterance,setTimeout:()=>0,clearTimeout(){}});
 return {tts:window.TanuloTTS,played,device:()=>device,notice:()=>notice};
}
const p=mount();
const greeting={text:'  Szia!  ',voiceRole:'male',rate:.8};
assert.equal(p.tts.sourceFor(greeting),'elevenlabs');
assert.equal(p.tts.speak(greeting),true);
assert.equal(p.played[0].path,clip);assert.equal(p.played[0].playbackRate,.8);assert.equal(p.device(),0);
let final=0;p.tts.speak({...greeting,onend:()=>final++});p.played[0].onended();assert.equal(final,0);p.played[1].onended();assert.equal(final,1);
assert.equal(p.tts.sourceFor({text:'Köszönöm!'}),'elevenlabs');
p.tts.speak({text:'Köszönöm!'});assert.equal(p.played.at(-1).path,alias);
let q=mount({voiceMode:'mixed'});assert.notEqual(q.tts.sourceFor({text:'Köszönöm!'}),'elevenlabs');
q=mount({manifest:{'["female","Szia!"]':'https://external.example/file.mp3'}});assert.equal(q.tts.sourceFor(greeting),'gabor');q.tts.speak(greeting);assert.equal(q.played[0].path,gabor);q.played[0].onplaying();assert.match(q.notice(),/még nincs ElevenLabs/);
console.log('PASS: selected ElevenLabs voice overrides legacy recordings; female alias, fallback label, stale callbacks and speed verified.');
