import assert from 'node:assert/strict';
import {gitBlobSha,oldRenderer,newRenderer} from './a2-grammar-examples-januari-review.mjs';
import {oldCompositionStart,newCompositionStart} from './a2-writing-instructions-januari-review.mjs';
// Release-candidate test helper only. Reconstruct the earlier exact intermediate
// so recipe unit tests remain strict even after all five book recipes are installed.
export function reviewedReadingWritingSource(actual){
 if(gitBlobSha(actual)!=='41cf57b94e1d2de8a9ecafc31e8dced82491e397')return actual;
 const one=(s,after,before)=>{assert.equal(s.split(after).length,2,'Unique inverse anchor');return s.replace(after,before);};
 let s=one(actual,newRenderer,oldRenderer);
 assert.equal(gitBlobSha(s),'5fa442250ab64218e10c497102b2d9c82b609469');
 s=one(s,newCompositionStart,oldCompositionStart);
 assert.equal(gitBlobSha(s),'c307fa251e527dbbbb842a0b555c1a75692c5201');
 const pairs=[
 [" if(step!==2){window.TanmuhelyStopA2Roleplay?.();if(level==='A2')a2ListeningStopIfActive?.();}"," if(step!==2)window.TanmuhelyStopA2Roleplay?.();"],
 ["let a2ListeningStopCleanup=null,a2ListeningStopIfActive=null;\nfunction renderA2Listening(){\n a2ListeningStopCleanup?.();a2ListeningStopCleanup=null;a2ListeningStopIfActive=null;","let a2ListeningStopCleanup=null;\nfunction renderA2Listening(){\n a2ListeningStopCleanup?.();a2ListeningStopCleanup=null;"],
 [" const stopIfActive=()=>{if(panel.isConnected&&play.disabled&&!stop.disabled)stopped();};\n a2ListeningStopIfActive=stopIfActive;\n window.addEventListener('tanulo-audio-stopped',stopIfActive);\n a2ListeningStopCleanup=()=>{stopIfActive();window.removeEventListener('tanulo-audio-stopped',stopIfActive);};"," const globalStop=()=>{if(panel.isConnected&&play.disabled&&!stop.disabled)stopped();};\n window.addEventListener('tanulo-audio-stopped',globalStop);\n a2ListeningStopCleanup=()=>window.removeEventListener('tanulo-audio-stopped',globalStop);"],
 [" retry.onclick=reset;panel.addEventListener('toggle',()=>{if(!panel.open)stopIfActive();});"," retry.onclick=reset;panel.addEventListener('toggle',()=>{if(!panel.open)cancel();});"],
 ["function say(text,callbacks={}){try{if(level==='A2'&&!callbacks.a2IndependentListening)a2ListeningStopIfActive?.();if(window.tanmuhelyActiveTeacherReading)","function say(text,callbacks={}){try{if(window.tanmuhelyActiveTeacherReading)"],
 ["if(!say(item.text,{a2IndependentListening:true,onend:()=>finish(true),onerror:()=>finish(false)}))finish(false);","if(!say(item.text,{onend:()=>finish(true),onerror:()=>finish(false)}))finish(false);"]
 ];
 for(const [after,before] of pairs)s=one(s,after,before);
 assert.equal(gitBlobSha(s),'93b9aa530b3c3c40ceed3be8aba0289874cadfb4','Exact prior reading and writing source recovered');
 return s;
}
