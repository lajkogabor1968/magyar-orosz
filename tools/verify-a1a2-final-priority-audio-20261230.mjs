import fs from 'node:fs';
import vm from 'node:vm';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
const root=new URL('../',import.meta.url),file=p=>new URL(p,root);
const env={window:{}};
vm.runInNewContext(fs.readFileSync(file('audio/elevenlabs-pilot.js'),'utf8'),env);
const manifest=env.window.TanuloElevenLabsPilot;
assert.equal(manifest.voiceMode,'female-only');
const rows=JSON.parse(fs.readFileSync(file('tools/a1a2-final-priority-audio-20261230.json'),'utf8'));
assert.equal(rows.length,360);assert.equal(new Set(rows.map(r=>r.text)).size,360);
const mapped=new Set();
for(const r of rows){
 assert.equal(manifest.clips[JSON.stringify(['female',r.text])],r.path);
 assert.match(r.path,/^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/);
 const buf=fs.readFileSync(file(r.path));assert(buf.length>1000);
 assert.equal(crypto.createHash('sha1').update('blob '+buf.length+'\0').update(buf).digest('hex'),r.sha);
 assert(r.mean>-30&&r.mean<-14&&r.peak<=-0.8&&r.duration>0.18);mapped.add(r.path);
}
assert.equal(mapped.size,360);
console.log('PASS: 360 A1-A2 priority female exact manifest links, MP3 size, SHA and recorded signal bounds.');
