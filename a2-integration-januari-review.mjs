// Reproducible, review-only combined A2 shared-book candidate.
// No publishing, no in-place edits, no Git branch changes.
// Usage: node a2-integration-januari-review.mjs <fresh original> <new output> <expected Git blob SHA>
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import {applyCoreReview} from './a2-core-januari-review.mjs';
import {applyDialogueReview} from './a2-dialogue-januari-review.mjs';
import {applyListeningStopReview} from './a2-listening-stop-januari-review.mjs';
import {applyBestScoreReview} from './a2-best-score-januari-review.mjs';
import {applyGrammarFeedbackReview} from './a2-grammar-feedback-januari-review.mjs';
import {applyHousingCheckpointReview} from './a2-housing-checkpoint-januari-review.mjs';
export const gitBlobSha=source=>{
 const bytes=Buffer.from(source,'utf8');
 return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
};
export function applyA2IntegrationReview(source,expectedSha){
 assert.match(expectedSha,/^[0-9a-f]{40}$/,'Use the freshly verified original file Git blob SHA');
 assert.equal(gitBlobSha(source),expectedSha,'Original source differs from the verified blob. Review fresh main; do not overwrite.');
 let candidate=source;
 for(const recipe of [applyCoreReview,applyDialogueReview,applyListeningStopReview,applyBestScoreReview,applyGrammarFeedbackReview,applyHousingCheckpointReview]){
  const next=recipe(candidate);assert.notEqual(next,candidate,recipe.name+' must create an explicit change');
  candidate=next;
 }
 return candidate;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 assert.equal(process.argv.length,5,'Specify original, new output, expected verified Git blob SHA');
 assert.notEqual(resolve(process.argv[2]),resolve(process.argv[3]),'Never overwrite source');
 const source=readFileSync(process.argv[2],'utf8'),candidate=applyA2IntegrationReview(source,process.argv[4]);
 writeFileSync(process.argv[3],candidate,{flag:'wx'});
 console.log('Original Git blob '+gitBlobSha(source)+'; review candidate '+gitBlobSha(candidate)+'. No runtime source overwritten.');
}
