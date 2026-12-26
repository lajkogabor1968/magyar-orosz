// Separate integration candidate: restore the A2 listening UI when the shared
// ElevenLabs global stop control cancels playback without an end callback.
// Apply only to a separate copy of the current shared book.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
function exact(source,from,to){
 const at=source.indexOf(from);
 assert.ok(at>=0&&source.indexOf(from,at+from.length)<0,'Shared file changed; review manually: '+from.slice(0,100));
 return source.slice(0,at)+to+source.slice(at+from.length);
}
export function applyListeningStopReview(source){
 let s=exact(source,"function renderA2Listening(){\n $('a2IndependentListening')?.remove();",
 "let a2ListeningStopCleanup=null;\nfunction renderA2Listening(){\n a2ListeningStopCleanup?.();a2ListeningStopCleanup=null;\n $('a2IndependentListening')?.remove();");
 s=exact(s," stop.onclick=()=>{cancel();feedback.textContent='Остановлено. Можно прослушать снова.';};",
 " const stopped=()=>{cancel();feedback.textContent='Остановлено. Можно прослушать снова.';};\n stop.onclick=stopped;\n const globalStop=()=>{if(panel.isConnected&&play.disabled&&!stop.disabled)stopped();};\n window.addEventListener('tanulo-audio-stopped',globalStop);\n a2ListeningStopCleanup=()=>window.removeEventListener('tanulo-audio-stopped',globalStop);");
 s=exact(s,"Послушайте новый текст и выберите ответ. Можно слушать повторно; текст откроется после ответа.","Послушайте новый текст и выберите ответ. Это тренировка без баллов. Текст откроется после ответа или при недоступном звуке для чтения.");
 s=exact(s,"const request=++token;play.disabled=true;stop.disabled=false;feedback.textContent='Воспроизведение…';",
 "if(!done){heard=false;enable();transcript.hidden=true;transcript.open=false;}\n  const request=++token;play.disabled=true;stop.disabled=false;feedback.textContent='Воспроизведение…';");
 return s;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 assert.equal(process.argv.length,4,'Specify input and new output');
 assert.notEqual(resolve(process.argv[2]),resolve(process.argv[3]),'Never overwrite source');
 writeFileSync(process.argv[3],applyListeningStopReview(readFileSync(process.argv[2],'utf8')),{flag:'wx'});
 console.log('Separate A2 listening stop candidate created.');
}
