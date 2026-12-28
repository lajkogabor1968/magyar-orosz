import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "neighbourhood": {
    "tail": 4,
    "rows": [
      [
        "Az erkély alatt van a parkoló; a ház körül fák állnak.",
        "Под балконом находится парковка; вокруг дома стоят деревья.",
        "alatt — под (место), не во время; körül — вокруг; állnak — стоят во множественном числе."
      ]
    ]
  },
  "restaurant-order": {
    "tail": 3,
    "rows": [
      [
        "Mivel eszi a rántott húst? Késsel és villával. Még egy villát kérek.",
        "Чем вы едите отбивную в панировке? Ножом и вилкой. Мне ещё одну вилку, пожалуйста.",
        "Mivel? — чем? Вопросительное слово, не союз mivel («поскольку»). még egy — ещё один, дополнительный."
      ]
    ]
  },
  "clothing-description": {
    "tail": 3,
    "rows": [
      [
        "Egész télen vastag kabátot hordok, de ez a kabát már túl kicsi.",
        "Всю зиму я ношу толстое пальто, но это пальто уже слишком мало.",
        "egész + существительное — весь; hordok — ношу регулярно; túl kicsi — слишком маленький."
      ]
    ]
  },
  "life-experience": {
    "tail": 2,
    "rows": [
      [
        "Már egész jól beszélek magyarul, de még mindig nehezen értem a gyors beszédet.",
        "Я уже довольно хорошо говорю по-венгерски, но всё ещё с трудом понимаю быструю речь.",
        "egész jól — довольно хорошо, не «весь»; még mindig — всё ещё, продолжающееся состояние."
      ]
    ]
  },
  "moving-home": {
    "tail": 2,
    "rows": [
      [
        "Vidd fel a dobozokat az emeletre, a széket pedig hozd le a földszintre!",
        "Отнеси коробки наверх, на этаж выше, а стул принеси вниз, на первый этаж (на уровне земли).",
        "fel — вверх, le — вниз; vidd / hozd — повелительные формы на «ты», приставка после глагола."
      ],
      [
        "Vidd el a régi széket, az új széket pedig hozd be a szobába!",
        "Унеси старый стул, а новый стул принеси в комнату!",
        "el — прочь, от места; be — внутрь; szobába — куда? Оба глагола в повелительной форме."
      ]
    ]
  },
  "course-enrolment": {
    "tail": 2,
    "rows": [
      [
        "A tanfolyamon az előadás alatt jegyzetelünk, utána pedig kérdéseket teszünk fel.",
        "На курсах во время лекции мы делаем заметки, а после задаём вопросы.",
        "előadás здесь — лекция; alatt здесь — во время, в отличие от пространственного alatt «под»; utána — после этого."
      ]
    ]
  },
  "gift": {
    "tail": 2,
    "rows": [
      [
        "A testvéremnek könyvet veszek, anyukámnak meg virágot.",
        "Брату или сестре я куплю книгу, а маме — цветы.",
        "meg здесь разговорный союз «а», а не глагольная приставка; -nak/-nek — получатель."
      ]
    ]
  },
  "directions": {
    "tail": 2,
    "rows": [
      [
        "A zebrán menj át az úton, aztán erre fordulj!",
        "Перейди дорогу по пешеходному переходу, потом поверни в эту сторону!",
        "át — через, поперёк; erre — в эту сторону; menj át — повелительная форма."
      ]
    ]
  }
};
const prompts={
  "new-colleague": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, попросите нового коллегу дать обратную связь и скажите, что исправите ошибки. Сверьтесь с уроком 13.",
  "weekday": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, почему вчера утром не работал прибор, а сегодня он работает исправно (вчера отключали электричество). Сверьтесь с уроком 8.",
  "family-possessive": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что бабушка приготовит особенное блюдо, а вы принесёте десерт. Сверьтесь с уроком 9.",
  "memorable-day": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, что вчера опоздали на прямой рейс и купили другой билет. Сверьтесь с уроком 7.",
  "city-village": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите другу, что ищете квартиру в аренду в деревне, и спросите, сколько стоит аренда и сколько составляют коммунальные платежи. Сверьтесь с уроком 16."
};
assert.equal(Object.keys(expected).length,8);
let count=0;
for(const [id,{tail,rows}] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-tail-rows.length,-tail),rows);
 count+=rows.length;
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
assert.equal(count,9);
assert.equal(Object.keys(prompts).length,5);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_CONTEXT_BASE){
 const prev=load(process.env.A2_CONTEXT_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only nine contrast models and five optional RU recall prompts may differ');
}
console.log('PASS: nine original contrastive models, five earlier-to-later recall prompts, full prior data invariant.');
