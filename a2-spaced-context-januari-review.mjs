import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

export function gitBlobSha(source) {
 const bytes=Buffer.from(source,'utf8');
 return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
}

// Integration recipe, not a change to the shared course-review.js in this PR.
export function applyA2SpacedContextReview(source,expectedSha) {
 assert.match(expectedSha,/^[0-9a-f]{40}$/,'Pass the verified integration blob SHA');
 assert.equal(gitBlobSha(source),expectedSha,'Shared source changed; re-audit before applying');
 const anchor="    const tokens=[...example.matchAll(/\\p{L}+/gu)];";
 assert.equal(source.split(anchor).length,2,'Unique context-token anchor required');
 assert.match(source,/if\(!\/\^book:A2:\\d\+:word:\/\.test\(id\)\|\|step<2\|\|!task\?\.context\)return task;/);
 const insertion=[
  "    // A2-only teacher-reviewed inflected forms for the existing late recall.",
  "    const reviewed=window.A2ReviewedSpacedForms?.variant(id,task,step);",
  "    if(reviewed)return reviewed;"
 ].join('\n')+'\n';
 assert(!source.includes('window.A2ReviewedSpacedForms'),'Adapter already present');
 return source.replace(anchor,insertion+anchor);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [, ,input,output,expectedSha]=process.argv;
 assert(input&&output&&expectedSha,'Usage: node a2-spaced-context-januari-review.mjs input.js output.js 40-char-verified-blob-SHA');
 assert.notEqual(resolve(input),resolve(output),'Do not overwrite shared source; write a candidate');
 const source=readFileSync(input,'utf8');
 const candidate=applyA2SpacedContextReview(source,expectedSha);
 writeFileSync(output,candidate);
 console.log('PASS: shared source pinned; A2-only reviewed contextual form adapter; candidate blob '+gitBlobSha(candidate));
}
