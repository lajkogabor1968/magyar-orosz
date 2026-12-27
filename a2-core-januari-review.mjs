// A2 core lessons: a review-only, scoped proposal for the shared-file integrator.
// Not imported by the learner application. No in-place edit.
// Usage: node a2-core-januari-review.mjs <fresh lesson-book.js> <candidate.js>
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const proposals=[
 {
  title:'Общение и планы',
  bridge:'Вспомните A1: Mikor? — «Когда?», Hol? — «Где?», holnap — «завтра». Цель: договориться с другом о плане, времени и месте.',
  composition:['Планы на завтра','Напишите пять реплик короткого разговора с другом: спросите, есть ли минутка, назовите тему, предложите занятие, спросите время и предложите место встречи. По желанию, устно: 1) начните разговор; 2) предложите план; 3) уточните время и место.','Van egy perced? / A holnapi programról szeretnék beszélgetni. / Szeretnék sétálni a parkban. / Mikor találkozzunk? / Találkozzunk tízkor a park előtt!'],
  ru:['У тебя есть минутка?','Я хотел(а) бы поговорить о завтрашних планах.','Я хотел(а) бы погулять в парке.','Когда встретимся?','Давай встретимся в десять перед парком!']
 },
 {
  title:'Жильё и переезд',
  bridge:'Вспомните A1: Hol van? — «Где находится?», a szobában — «в комнате». Цель: описать переезд, местонахождение и исходную точку движения. При знакомстве с новым соседом можно сказать: Egyidősek vagyunk. — Мы ровесники.',
  composition:['Переезд в новую квартиру','Представьте вымышленный переезд. Напишите пять предложений: куда переезжаете, где сейчас, откуда переносите вещи, на каком этаже квартира и есть ли лифт. По желанию, устно: 1) ответьте на Hová?; 2) на Hol?; 3) на Honnan? Обратите внимание на венгерский счёт этажей.','Egy új lakásba költözöm. / Most a régi lakásban vagyok. / A régi lakásból hozom a dobozokat. / Az új lakás a második emeleten van. / A házban van lift.'],
  ru:['Я переезжаю в новую квартиру.','Сейчас я в старой квартире.','Я несу коробки из старой квартиры.','Новая квартира на втором этаже по венгерскому счёту (на третьем по российскому).','В доме есть лифт.']
 },
 {
  title:'Вчера и сегодня: прошедшее время',
  bridge:'Вспомните A1: Ma tanulok — «Сегодня я учусь», Este olvasok — «Вечером я читаю». Цель: спросить собеседника о вчерашнем дне и рассказать о своём.',
  composition:['Вчера и сегодня','Напишите пять реплик: спросите собеседника, что он делал вчера, назовите два вчерашних занятия, задайте вопрос о сегодняшнем дне и ответьте на него. По желанию, устно: 1) задайте вопрос с tegnap; 2) ответьте в прошедшем времени; 3) сравните с ma.','Mit csináltál tegnap? / Tegnap reggel tanultam. / Este olvastam. / És mit csinálsz ma? / Ma dolgozom.'],
  ru:['Что ты делал(а) вчера?','Вчера утром я учился(-лась).','Вечером я читал(а).','А что ты делаешь сегодня?','Сегодня я работаю.']
 }
];
function exactReplace(s,oldValue,newValue){
 assert.ok(s.includes(oldValue),'Expected original text missing: '+oldValue.slice(0,100));
 assert.equal(s.indexOf(oldValue),s.lastIndexOf(oldValue),'Expected unique original text');
 return s.replace(oldValue,newValue);
}
export function applyCoreReview(source){
 const courseMatch=source.match(/const courses=(\{[\s\S]*?\});\nconst dialogueTranslations=/);
 assert.ok(courseMatch,'Courses block missing');
 const courses=JSON.parse(courseMatch[1]), original=structuredClone(courses);
 assert.equal(JSON.stringify(courses),courseMatch[1],'Original serialization not canonical: manual review required');
 assert.equal(courses.A2.length,3,'Expected just three core lessons in literal');
 for(const [i,p] of proposals.entries()){
  const l=courses.A2[i];assert.equal(l.title,p.title);
  l.bridge=p.bridge;l.composition=p.composition;
 }
 const [plan,home,past]=courses.A2;
 plan.grammar[1]=exactReplace(plan.grammar[1],'Здесь szeretnél — вежливая форма выражения желания','Здесь szeretnél — форма условного наклонения при обращении на ты; она выражает желание мягче, чем akarsz');
 plan.grammar[1]+=' Для конкретной договорённости: Mikor találkozzunk? — когда нам встретиться? Találkozzunk tízkor! — давай встретимся в десять.';
 home.grammar[1]=exactReplace(home.grammar[1],'Lakásba — «в квартиру» (конечная -a удлиняется до -á).','Lakásba — «в квартиру»: к lakás прибавляется -ba; á в основе уже долгая. В слове szoba конечное a удлиняется перед этим суффиксом: szobába — «в комнату».');
 home.grammar[1]=exactReplace(home.grammar[1],'a másodikon — «на втором».','a másodikon — «на втором» по венгерскому счёту: földszint — уровень земли (в России обычно первый этаж), első emelet — следующий этаж, második emelet — ещё этажом выше.');
 assert.equal(home.reading.lines[3][0],'A másodikon.');
 assert.equal(home.reading.lines[3][1],'На втором.');
 home.reading.lines[3][1]='На втором этаже по венгерскому счёту (на третьем по российскому).';
 home.reading.q=exactReplace(home.reading.q,'На каком этаже квартира?','На каком этаже квартира по венгерскому счёту?');
 past.grammar[1]+=' Mit csináltál? — вопрос к собеседнику о прошлом; Tegnap tanultam. — ответ от первого лица. Mit csinálsz ma? — вопрос о настоящем.';
 for(const key of Object.keys(courses))if(key!=='A2')assert.deepEqual(courses[key],original[key]);
 for(const [i,l] of courses.A2.entries()){
  const b=original.A2[i];for(const k of Object.keys(b))if(!['bridge','composition','grammar','reading'].includes(k))assert.deepEqual(l[k],b[k],k);
  assert.deepEqual(l.reading.lines.map(r=>r[0]),b.reading.lines.map(r=>r[0]));
  assert.deepEqual(l.reading.options,b.reading.options);assert.equal(l.reading.answer,b.reading.answer);
  assert.equal(l.composition[2].split(' / ').length,proposals[i].ru.length);assert.equal(l.min,b.min);
 }
 let candidate=exactReplace(source,courseMatch[1],JSON.stringify(courses));
 const dialogueMatch=candidate.match(/const dialogueTranslations=(\{[^\n]*\});/);
 assert.ok(dialogueMatch);const dialogues=JSON.parse(dialogueMatch[1]),before=structuredClone(dialogues);
 assert.equal(JSON.stringify(dialogues),dialogueMatch[1]);
 assert.equal(dialogues[home.title][3],'На втором.');
 dialogues[home.title][3]=home.reading.lines[3][1];
 for(const k of Object.keys(before))if(k!==home.title)assert.deepEqual(dialogues[k],before[k]);
 candidate=exactReplace(candidate,dialogueMatch[1],JSON.stringify(dialogues));
 candidate=exactReplace(candidate,` ['В свободное время я …','Завтра я гуляю / буду гулять в парке.'],\n ['Я живу в городе …','Моя квартира …'],\n ['Сегодня я учусь.','Вчера я учился / училась.','Вчера я читал(а).','Вечером я работал(а).'],`,proposals.map(p=>' '+JSON.stringify(p.ru)+',').join('\n'));
 return candidate;
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const [, ,input,output]=process.argv;assert.ok(input&&output&&resolve(input)!==resolve(output),'Provide distinct input and output files');
 const source=readFileSync(input,'utf8');const candidate=applyCoreReview(source);
 writeFileSync(output,candidate,{flag:'wx'});
 console.log('PASS: A2-only core data candidate; A1, all original Hungarian scored/recorded texts, options, keys, IDs and minima preserved');
}
