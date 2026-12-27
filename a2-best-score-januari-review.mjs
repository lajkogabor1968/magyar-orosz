// Separate integration candidate: retain A2 best score as well as latest
// first-attempt result, following the existing A1 shape and display.
// Not loaded by the application; generate an independent copy.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
function exact(source,from,to){
 const at=source.indexOf(from);
 assert.ok(at>=0&&source.indexOf(from,at+from.length)<0,'Shared file changed; review manually: '+from.slice(0,100));
 return source.slice(0,at)+to+source.slice(at+from.length);
}
export function applyBestScoreReview(source){
 let s=exact(source,"if(level==='A1'){\n // Keep the highest verified vocabulary score",
 "if(level==='A1'||level==='A2'){\n // Keep the highest verified vocabulary score");
 s=exact(s,"finished.bestMax>0&&level==='A1'?Math.round(finished.bestScore/finished.bestMax*100)",
 "finished.bestMax>0&&(level==='A1'||level==='A2')?Math.round(finished.bestScore/finished.bestMax*100)");
 s=exact(s,"(level==='A1'&&Number.isFinite(prev.bestScore)&&Number.isFinite(prev.bestMax)&&prev.bestMax>0?",
 "((level==='A1'||level==='A2')&&Number.isFinite(prev.bestScore)&&Number.isFinite(prev.bestMax)&&prev.bestMax>0?");
 return s;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 assert.equal(process.argv.length,4,'Specify input and new output');
 assert.notEqual(resolve(process.argv[2]),resolve(process.argv[3]),'Never overwrite source');
 writeFileSync(process.argv[3],applyBestScoreReview(readFileSync(process.argv[2],'utf8')),{flag:'wx'});
 console.log('Separate A2 best-score candidate created.');
}
