// Integration-only fix: do not reinterpret newly saved A2 housing indices
// as duplicate stairs/lift entries from a historical card layout.
// Save schema marker only for A2:1, keep other levels and completed scores intact.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export function applyHousingCheckpointReview(source){
 const saveAnchor="sentence:$('lessonSentenceInput').value,...(level==='A1'?{a1CheckedBatches:[...checkedBatches]}:{})";
 const restoreAnchor="const restoreIndices=indices=>(indices||[]).map(i=>lessonKey()==='A2:1'&&[8,9].includes(i)?i-3:i);";
 for(const marker of [saveAnchor,restoreAnchor])assert.ok(source.includes(marker)&&source.indexOf(marker)===source.lastIndexOf(marker),'Shared checkpoint changed; review manually.');
 return source
  .replace(saveAnchor,"sentence:$('lessonSentenceInput').value,...(level==='A1'?{a1CheckedBatches:[...checkedBatches]}:{}),...(lessonKey()==='A2:1'?{a2HousingRowsVersion:2}:{})")
  .replace(restoreAnchor,"const restoreIndices=indices=>(indices||[]).map(i=>lessonKey()==='A2:1'&&c.a2HousingRowsVersion!==2&&[8,9].includes(i)?i-3:i);");
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 assert.equal(process.argv.length,4,'Specify input and new output');
 assert.notEqual(resolve(process.argv[2]),resolve(process.argv[3]),'Never overwrite source');
 writeFileSync(process.argv[3],applyHousingCheckpointReview(readFileSync(process.argv[2],'utf8')),{flag:'wx'});
}
