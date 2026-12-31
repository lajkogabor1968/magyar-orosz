import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export const gitBlobSha=text=>createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
const bankText=readFileSync(new URL('./a2-grammar-primary-prefixes.json',import.meta.url),'utf8');
assert.equal(gitBlobSha(bankText),'a81b31c5aaaed31ea4819dd66be6f653ac47bff8','Reviewed prefix bank changed');
export const primaryBank=JSON.parse(bankText);
assert.equal(primaryBank.sourceBlob,'04a2e3065ee3739cf3b360713b0d7a6f659b2861');
export const oldRenderer="  target.append(heading,...examples.map(([hu,ru,explanation])=>a2Pair(hu,ru,explanation)));\n  const tableLessonId=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;";
export const newRenderer=`  const tableLessonId=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;
  // Reviewed #56 primary models. Exact row comparison fails open if the curriculum changes.
  const primaryRows=${JSON.stringify(primaryBank.rows)};
  const original=primaryRows[tableLessonId];
  const count=Array.isArray(original)&&JSON.stringify(examples.slice(0,original.length))===JSON.stringify(original)?original.length:examples.length;
  target.append(heading,...examples.slice(0,count).map(([hu,ru,explanation])=>a2Pair(hu,ru,explanation)));
  if(count<examples.length){
   const extra=el('details',undefined,'lesson-reference');extra.id='a2AdditionalGrammarExamples';extra.lang='ru';
   const summary=el('summary','Дополнительные примеры (по желанию) · '+(examples.length-count)),indicator=el('span','Открыть');
   indicator.setAttribute('aria-hidden','true');summary.append(indicator);
   const body=el('div',undefined,'lesson-reference-content');
   body.append(...examples.slice(count).map(([hu,ru,explanation])=>a2Pair(hu,ru,explanation)));
   extra.append(summary,body);target.append(extra);
  }`;
export function applyA2GrammarExamples(source,expected){
 assert.equal(gitBlobSha(source),expected,'Shared source changed; re-audit before applying');
 assert.equal(expected,'5fa442250ab64218e10c497102b2d9c82b609469','Apply after four prior pinned book recipes');
 const at=source.indexOf(oldRenderer);
 assert(at>=0&&source.indexOf(oldRenderer,at+oldRenderer.length)<0,'Unique grammar examples renderer changed');
 return source.slice(0,at)+newRenderer+source.slice(at+oldRenderer.length);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [input,output,expected]=process.argv.slice(2);
 assert(input&&output&&expected&&resolve(input)!==resolve(output),'Provide distinct input/output and exact input blob SHA');
 const result=applyA2GrammarExamples(readFileSync(input,'utf8'),expected);
 writeFileSync(output,result,{flag:'wx'});
 console.log('PASS: exact original A2 prefix, optional appended models; candidate '+gitBlobSha(result));
}
