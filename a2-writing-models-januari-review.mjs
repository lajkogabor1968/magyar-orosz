import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

export function gitBlobSha(source) {
 const bytes=Buffer.from(source,'utf8');
 return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
}

// Integration candidate ONLY: do not directly update the shared lesson-book.js.
export function applyA2WritingModelsReview(source,expectedSha) {
 assert.match(expectedSha,/^[0-9a-f]{40}$/,'Pass verified integration blob SHA');
 assert.equal(gitBlobSha(source),expectedSha,'Shared source changed; re-audit before applying');
 const hint=" hints.textContent=level==='A2'?'Примеры начала предложений:':'Примеры начала предложений: '+l.composition[2];";
 const model="  const models=el('div');models.id='a2WritingModels';";
 assert.equal(source.split(hint).length,2,'Unique A2 composition hint required');
 assert.equal(source.split(model).length,2,'Unique A2 model renderer required');
 assert(source.includes("if(old)old.remove();\n writingBridge(hints);"));
 assert(source.includes("if(level==='A2'){\n"+model));
 const hintAfter=" hints.textContent=level==='A2'?'Анна: 1. Попробуйте написать текст самостоятельно. 2. Если нужно, откройте примеры. 3. Сравните с ними свой текст.':'Примеры начала предложений: '+l.composition[2];";
 const modelAfter="  const models=el('details');models.id='a2WritingModels';\n  models.append(el('summary','Показать примеры (по желанию)'));";
 return source.replace(hint,hintAfter).replace(model,modelAfter);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [, ,input,output,expectedSha]=process.argv;
 assert(input&&output&&expectedSha,'Usage: node a2-writing-models-januari-review.mjs input.js output.js 40-char-verified-blob-SHA');
 assert.notEqual(resolve(input),resolve(output),'Do not overwrite shared source; write a candidate');
 const candidate=applyA2WritingModelsReview(readFileSync(input,'utf8'),expectedSha);
 writeFileSync(output,candidate);
 console.log('PASS: shared source pinned; A2-only initially concealed writing models; candidate blob '+gitBlobSha(candidate));
}
