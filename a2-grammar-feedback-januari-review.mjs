// Separate integration-only renderer for optional A2 contrast repair metadata.
// Does not alter the main question, required correct answer, score or A1 repair.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export function applyGrammarFeedbackReview(source){
 const marker=" if(topic?.rule&&topic.rule!==check.why)body.append(el('p',topic.rule));\n if(level==='A1'){";
 assert.ok(source.includes(marker)&&source.indexOf(marker)===source.lastIndexOf(marker),'Shared renderer changed; review manually.');
 return source.replace(marker,` if(topic?.rule&&topic.rule!==check.why)body.append(el('p',topic.rule));
 const repair=level==='A2'?check.a2Repair?.[wrongIndex]:null;
 if(repair&&Array.isArray(repair.answers)&&repair.answers.length){
  const practice=el('section');practice.id='a2ContrastRepair';
  const label=el('label','Введите слово или целую фразу по-венгерски');
  const input=el('input');input.type='text';input.lang='hu';input.autocomplete='off';input.spellcheck=false;label.append(input);
  const submit=el('button','Проверить');submit.type='button';
  const status=el('p');status.setAttribute('role','status');
  const verify=()=>{
   if(submit.disabled)return;
   const got=norm(input.value);
   if(!got){status.textContent='Введите ответ.';return;}
   if(repair.answers.some(a=>norm(a)===got)){
    input.readOnly=true;submit.disabled=true;status.textContent='✓ Верно! '+repair.why+' Теперь вернитесь к основному вопросу.';
    return;
   }
   // Match a taught wrong form in the same explicitly accepted sentence patterns.
   const target=norm(repair.answers[0]);
   const common=Object.entries(repair.common||{}).find(([form])=>{
    const wrong=norm(form);
    return repair.answers.some(answer=>norm(answer).split(' ').map(word=>word===target?wrong:word).join(' ')===got);
   });
   const accent=hungarianAccentFeedback(got,norm(repair.answers[0]));
   status.textContent=common?common[1]+' '+repair.why:accent||'Форма не совпала с проверенными образцами. Возможны другие верные фразы. Сравните с образцом: '+repair.answers[0]+'. '+repair.why;
  };
  submit.onclick=verify;input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();verify();}});
  practice.append(el('h4','Почему этот вариант не подходит'),el('p',repair.reason),el('h4','Попробуйте похожее задание'),el('p',repair.q),el('p','По желанию. Это тренировка без баллов.'),label,submit,status);
  body.append(practice);
 }
 if(level==='A1'){`);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 assert.equal(process.argv.length,4,'Specify input and new output');
 assert.notEqual(resolve(process.argv[2]),resolve(process.argv[3]),'Never overwrite source');
 writeFileSync(process.argv[3],applyGrammarFeedbackReview(readFileSync(process.argv[2],'utf8')),{flag:'wx'});
 console.log('Separate A2 contrast feedback candidate created.');
}
