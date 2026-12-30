// SHA-guarded candidate only: do not directly overwrite the shared lesson book.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
const blob=text=>createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
const [input,output,expected]=process.argv.slice(2);
assert(input&&output&&expected&&resolve(input)!==resolve(output),'Provide distinct input/output and exact input blob SHA');
const source=readFileSync(input,'utf8');
assert.equal(blob(source),expected,'Shared source changed; re-audit before applying');
assert(['086676a370ebf19d8f33ca80678e007c5d078848','93b9aa530b3c3c40ceed3be8aba0289874cadfb4'].includes(expected),'Not a reviewed baseline');
function replace(s,from,to){const at=s.indexOf(from);assert(at>=0&&s.indexOf(from,at+from.length)<0,'Ambiguous or changed source: '+from.slice(0,100));return s.slice(0,at)+to+s.slice(at+from.length);}
let result=replace(source,
 " if(step!==2)window.TanmuhelyStopA2Roleplay?.();",
 " if(step!==2){window.TanmuhelyStopA2Roleplay?.();if(level==='A2')a2ListeningStopIfActive?.();}");
result=replace(result,
 "let a2ListeningStopCleanup=null;\nfunction renderA2Listening(){\n a2ListeningStopCleanup?.();a2ListeningStopCleanup=null;",
 "let a2ListeningStopCleanup=null,a2ListeningStopIfActive=null;\nfunction renderA2Listening(){\n a2ListeningStopCleanup?.();a2ListeningStopCleanup=null;a2ListeningStopIfActive=null;");
result=replace(result,
 " const globalStop=()=>{if(panel.isConnected&&play.disabled&&!stop.disabled)stopped();};\n window.addEventListener('tanulo-audio-stopped',globalStop);\n a2ListeningStopCleanup=()=>window.removeEventListener('tanulo-audio-stopped',globalStop);",
 " const stopIfActive=()=>{if(panel.isConnected&&play.disabled&&!stop.disabled)stopped();};\n a2ListeningStopIfActive=stopIfActive;\n window.addEventListener('tanulo-audio-stopped',stopIfActive);\n a2ListeningStopCleanup=()=>{stopIfActive();window.removeEventListener('tanulo-audio-stopped',stopIfActive);};");
result=replace(result,
 " retry.onclick=reset;panel.addEventListener('toggle',()=>{if(!panel.open)cancel();});",
 " retry.onclick=reset;panel.addEventListener('toggle',()=>{if(!panel.open)stopIfActive();});");
// The existing A2 dialogue line buttons use say(). Release only the
// independent A2 player before a different lesson utterance starts.
result=replace(result,
 "function say(text,callbacks={}){try{if(window.tanmuhelyActiveTeacherReading)",
 "function say(text,callbacks={}){try{if(level==='A2'&&!callbacks.a2IndependentListening)a2ListeningStopIfActive?.();if(window.tanmuhelyActiveTeacherReading)");
result=replace(result,
 "if(!say(item.text,{onend:()=>finish(true),onerror:()=>finish(false)}))finish(false);",
 "if(!say(item.text,{a2IndependentListening:true,onend:()=>finish(true),onerror:()=>finish(false)}))finish(false);");
writeFileSync(output,result,{flag:'wx'});
console.log('PASS: A2-only listening navigation/close cleanup, candidate '+blob(result));
