import {reviewedReadingWritingSource} from './a2-integrated-test-source.mjs';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {applyA2WritingModelsReview,gitBlobSha} from './a2-writing-models-januari-review.mjs';
const actual=reviewedReadingWritingSource(readFileSync(new URL('./lesson-book.js',import.meta.url),'utf8'));
const approved=[process.env.A2_WRITING_MODELS_BASE_SHA||'086676a370ebf19d8f33ca80678e007c5d078848','e7bb1b099377ef0801b8cabfa20991cadc29cef0'];
const oldHint=" hints.textContent=level==='A2'?'Примеры начала предложений:':'Примеры начала предложений: '+l.composition[2];";
const newHint=" hints.textContent=level==='A2'?'Анна: 1. Попробуйте написать текст самостоятельно. 2. Если нужно, откройте примеры. 3. Сравните с ними свой текст.':'Примеры начала предложений: '+l.composition[2];";
const oldModel="  const models=el('div');models.id='a2WritingModels';";
const newModel="  const models=el('details');models.id='a2WritingModels';\n  models.append(el('summary','Показать примеры (по желанию)'));";
const source=actual.replace(newHint,oldHint).replace(newModel,oldModel);
const sha=gitBlobSha(source);
if(approved.includes(sha)){
 const candidate=applyA2WritingModelsReview(source,sha);
 assert(actual===source||actual===candidate,'Only exact baseline/candidate is valid');
 assert.notEqual(candidate,source);
 assert.throws(()=>applyA2WritingModelsReview(source+' ',sha),/Shared source changed/);
 assert.throws(()=>applyA2WritingModelsReview(candidate,gitBlobSha(candidate)),/Unique/);
 assert.equal(candidate.replace(newHint,oldHint).replace(newModel,oldModel),source,'Only two A2-only presentation changes permitted');
 console.log('PASS: pinned recipe source; exactly two A2-only changes.');
}else{
 // Scope the invariant to the exact reviewed #65 presentation block.
 // The technical draft/score checkpoint code may have changed elsewhere.
 const presentation=actual.match(/ const hints=\$\('integratedCompositionHints'\),old=\$\('a2WritingModels'\);[\s\S]*?\n  hints\.after\(models\);\n \}/)?.[0];
 assert(presentation&&gitBlobSha(presentation)==='b46e1f6f5a62fd34b4c3a5c934786527c07c56f1','Re-audit changed A2 presentation');
 assert(presentation.includes(newHint)&&presentation.includes(newModel));
 assert.doesNotMatch(presentation,/\.open\s*=|localStorage|saveCheckpoint|testCorrect/);
 console.log('PASS: exact reviewed #65 A2 model presentation with optional closed disclosure; unrelated technical runtime edits do not invalidate this invariant.');
}
assert(!newModel.includes('.open='));
