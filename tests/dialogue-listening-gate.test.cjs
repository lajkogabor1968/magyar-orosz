const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const {join}=require('node:path');
const window={};
vm.runInNewContext(fs.readFileSync(join(process.cwd(),'dialogue-feedback.js'),'utf8'),{window});
function setup() {
 const gate=window.DialoguePracticeUI.listeningGate(), requests=[], status=[];
 const hooks={
  speak(text,done,error){requests.push({text,done,error});return true},
  onProgress(i,n){status.push(i+'/'+n)},
  onComplete(){status.push('complete')},
  onError(){status.push('error')}
 };
 return {gate,requests,hooks,status};
}
test('only all utterances from the current playback unlock listening',()=>{
 const {gate,requests,hooks,status}=setup();
 assert.equal(gate.ready(),false);
 gate.play(['a','b','c'],hooks);
 for(let i=0;i<3;i++){assert.equal(gate.ready(),false);requests[i].done();requests[i].done()}
 assert.equal(gate.ready(),true);assert.deepEqual(status,['1/3','2/3','3/3','complete']);
});
test('stop or changing mode invalidates old callbacks',()=>{
 const {gate,requests,hooks,status}=setup();
 gate.play(['a','b'],hooks);requests[0].done();gate.reset();
 requests[1].done();requests[1].error();
 assert.equal(gate.ready(),false);assert.deepEqual(status,['1/2','2/2']);
});
test('lesson switch and replacement playback ignore the previous lesson',()=>{
 const {gate,requests,hooks,status}=setup();
 gate.play(['a'],hooks);gate.play(['new'],hooks);
 requests[0].done();assert.equal(gate.ready(),false);
 requests[1].done();assert.equal(gate.ready(),true);
 assert.deepEqual(status,['1/1','1/1','complete']);
});
test('no audio, thrown errors, interrupted audio and empty lessons never unlock',()=>{
 const {gate,requests,hooks,status}=setup();
 gate.play([],hooks);assert.equal(gate.ready(),false);
 gate.play(['a'],{...hooks,speak:()=>false});assert.equal(gate.ready(),false);
 gate.play(['a'],{...hooks,speak:()=>{throw new Error('device')}});assert.equal(gate.ready(),false);
 gate.play(['a','b'],hooks);requests[0].done();requests[1].error();requests[1].done();
 assert.equal(gate.ready(),false);
 assert.equal(status.filter(s=>s==='error').length,4);
});
