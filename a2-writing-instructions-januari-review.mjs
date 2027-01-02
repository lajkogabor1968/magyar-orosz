import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
export const gitBlobSha=text=>createHash('sha1').update('blob '+Buffer.byteLength(text)+'\0').update(text).digest('hex');
export const oldCompositionStart="function composition(){const l=lesson(),key=level+':'+lessonIndex;$('integratedCompositionPrompt').textContent=l.composition[0]+'. '+l.composition[1];const hints=$('integratedCompositionHints'),old=$('a2WritingModels');";
export const newCompositionStart=`function composition(){const l=lesson(),key=level+':'+lessonIndex,prompt=$('integratedCompositionPrompt'),raw=l.composition[1];
 prompt.textContent=l.composition[0]+'. '+raw;
 $('a2CompositionOptional')?.remove();
 if(level==='A2'){
  const at=raw.indexOf(' По желанию, устно:');
  if(at>=0){
   prompt.textContent=l.composition[0]+'. '+raw.slice(0,at);
   const optional=el('details',undefined,'lesson-reference');optional.id='a2CompositionOptional';optional.lang='ru';
   const summary=el('summary','Дополнительно: устная практика и повторение (по желанию)'),indicator=el('span','Открыть');
   indicator.setAttribute('aria-hidden','true');summary.append(indicator);
   optional.append(summary,el('p',raw.slice(at+1),'lesson-reference-content'));
   prompt.after(optional);
  }
 }
 const hints=$('integratedCompositionHints'),old=$('a2WritingModels');`;
export function applyA2WritingInstructions(source,expected){
 assert.equal(gitBlobSha(source),expected,'Shared source changed; re-audit before applying');
 assert.equal(expected,'c307fa251e527dbbbb842a0b555c1a75692c5201','Apply after the three prior pinned book recipes');
 const at=source.indexOf(oldCompositionStart);
 assert(at>=0&&source.indexOf(oldCompositionStart,at+oldCompositionStart.length)<0,'Unique composition renderer changed');
 return source.slice(0,at)+newCompositionStart+source.slice(at+oldCompositionStart.length);
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [input,output,expected]=process.argv.slice(2);
 assert(input&&output&&expected&&resolve(input)!==resolve(output),'Provide distinct input/output and exact input blob SHA');
 const result=applyA2WritingInstructions(readFileSync(input,'utf8'),expected);
 writeFileSync(output,result,{flag:'wx'});
 console.log('PASS: A2-only required/optional production instructions; candidate '+gitBlobSha(result));
}
