import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export function gitBlobSha(source) {
 const bytes=Buffer.from(source,'utf8');
 return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
}
// Integration candidate only, not a change to the shared lesson-book.js in this PR.
export function applyA2CoreReadingReview(source,expectedSha) {
 assert.match(expectedSha,/^[0-9a-f]{40}$/,'Pass verified integration blob SHA');
 assert.equal(gitBlobSha(source),expectedSha,'Shared source changed; re-audit before applying');
 const anchor=" const id=window.A2Units?.[lessonIndex-3]?.id;\n const reading=window.A2IndependentReading?.[id];";
 const replacement=" const id=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;\n const reading=window.A2IndependentReading?.[id];";
 assert.equal(source.split(anchor).length,2,'Unique independent-reading selector required');
 assert(source.includes("if(level!=='A2'||!feedback)return;\n"+anchor),'A2 guard required');
 return source.replace(anchor,replacement);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [, ,input,output,expectedSha]=process.argv;
 assert(input&&output&&expectedSha,'Usage: node a2-core-reading-januari-review.mjs input.js output.js 40-char-verified-blob-SHA');
 assert.notEqual(resolve(input),resolve(output),'Do not overwrite shared source; write a candidate');
 const candidate=applyA2CoreReadingReview(readFileSync(input,'utf8'),expectedSha);
 writeFileSync(output,candidate);
 console.log('PASS: shared source pinned; A2-only independent-reading IDs; candidate blob '+gitBlobSha(candidate));
}
