// A2 title-collision integration candidate; not loaded by the application.
// Usage: node a2-dialogue-januari-review.mjs <fresh lesson-book.js> <separate-output.js>
// Can be applied after a2-core-januari-review.mjs. Never writes in place.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
function exact(source,from,to){
 const at=source.indexOf(from);
 assert.ok(at>=0&&source.indexOf(from,at+from.length)<0,'Shared file changed; review manually: '+from.slice(0,100));
 return source.slice(0,at)+to+source.slice(at+from.length);
}
export function applyDialogueReview(source){
 // Keep the original A1 title table and preserve the original A2 core entries
 // before importing any A1 continuation. Store A2 extensions by course index.
 let s=exact(source,
 "for(const {lesson,translations,check} of window.A2Units||[]){\n checks['A2:'+courses.A2.length]=check;\n dialogueTranslations[lesson.title]=translations;\n courses.A2.push(lesson);\n}",
 "const a2DialogueTranslations=courses.A2.map(lesson=>dialogueTranslations[lesson.title]);\nfor(const {lesson,translations,check} of window.A2Units||[]){\n checks['A2:'+courses.A2.length]=check;\n a2DialogueTranslations.push(translations);\n courses.A2.push(lesson);\n}\nfunction currentDialogueTranslations(){\n return (level==='A2'?a2DialogueTranslations[lessonIndex]:dialogueTranslations[lesson().title])||[];\n}");
 const old='const lines=lesson().dialogue,translations=dialogueTranslations[lesson().title];';
 assert.equal(s.split(old).length-1,2,'Unexpected dialogue consumers');
 s=s.replaceAll(old,'const lines=lesson().dialogue,translations=currentDialogueTranslations();');
 s=exact(s,"$('lessonSentenceTranslation').textContent=dialogueTranslations[lesson().title][i];","$('lessonSentenceTranslation').textContent=currentDialogueTranslations()[i]||'';");
 s=exact(s,'const translatedLine=dialogueTranslations[l.title]?.[i];','const translatedLine=currentDialogueTranslations()[i];');
 assert.equal(s.split('dialogueTranslations[lesson().title]').length-1,1);
 return s;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 assert.equal(process.argv.length,4,'Specify input and new output');
 assert.notEqual(resolve(process.argv[2]),resolve(process.argv[3]),'Never overwrite source');
 writeFileSync(process.argv[3],applyDialogueReview(readFileSync(process.argv[2],'utf8')),{flag:'wx'});
 console.log('Separate A2 dialogue integration candidate created. No source overwrite.');
}
