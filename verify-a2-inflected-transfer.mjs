import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "appointment": {
    "tail": 4,
    "rows": [
      [
        "A városházán kérelmet adok be; előtte kitöltök egy nyomtatványt.",
        "В мэрии я подам заявление; перед этим заполню бланк.",
        "kérelmet adok be — подам заявление; kitöltök egy nyomtatványt — неопределённое спряжение."
      ],
      [
        "Az ügyintéző azt kéri, hogy mutassam be a hiányzó dokumentumot, és írjam alá a nyomtatványt.",
        "Сотрудник учреждения просит предъявить недостающий документ и подписать бланк.",
        "kéri, hogy + повелительная форма; mutassam be / írjam alá — определённые формы, приставка после глагола."
      ]
    ]
  },
  "train": {
    "tail": 4,
    "rows": [
      [
        "Biztos késik a busz, mert már tíz perce várunk.",
        "Автобус наверняка опаздывает, ведь мы ждём уже десять минут.",
        "biztos здесь разговорное «наверняка» (также biztosan); mert — причина; tíz perce — уже десять минут."
      ]
    ]
  },
  "technology": {
    "tail": 4,
    "rows": [
      [
        "A nyomtató nem működik. Kikapcsolom, majd újra bekapcsolom, mert szeretnék nyomtatni.",
        "Принтер не работает. Я выключу его, затем снова включу, потому что хочу распечатать кое-что.",
        "nyomtató — принтер; kikapcsolom / bekapcsolom — определённое спряжение; szeretnék + инфинитив."
      ]
    ]
  },
  "clothing-description": {
    "tail": 4,
    "rows": [
      [
        "A két kabát közül egyik sem kényelmes; a két pulóver közül mindkettő megfelel.",
        "Ни одно из двух пальто не сидит удобно, а оба свитера подходят.",
        "egyik sem — ни один; mindkettő — оба; после közül сравниваем варианты; сказуемое в ед. числе."
      ]
    ]
  },
  "moving-home": {
    "tail": 4,
    "rows": [
      [
        "A nappaliban a falhoz teszem a porszívót. A dobozokat a polcra rakom.",
        "В гостиной я поставлю пылесос к стене. Коробки положу на полку.",
        "nappaliban — где? falhoz, polcra — куда? teszem / rakom — определённое спряжение."
      ]
    ]
  },
  "course-enrolment": {
    "tail": 3,
    "rows": [
      [
        "A tanár felírja a táblára a házi feladatot; én otthon lefordítom a mondatokat.",
        "Преподаватель записывает домашнее задание на доске; дома я переведу предложения.",
        "felírja / lefordítom — определённое спряжение, házi feladatot — домашнее задание."
      ]
    ]
  },
  "phone-message": {
    "tail": 2,
    "rows": [
      [
        "Próbálok telefonon időpontot kérni, de nem hallom jól az ügyintézőt. Megkérhetem, hogy lassabban beszéljen?",
        "Пытаюсь записаться на приём по телефону, но плохо слышу сотрудника. Могу попросить его говорить медленнее?",
        "próbálok + инфинитив — пытаюсь, не примеряю (felpróbál); nem hallom jól — плохо слышу; megkérhetem — могу попросить."
      ]
    ]
  },
  "shopping-online": {
    "tail": 2,
    "rows": [
      [
        "Lejár a kártyám, ezért az online rendelést banki átutalással fizetem ki.",
        "Срок действия моей карты истекает, поэтому я оплачу онлайн-заказ банковским переводом.",
        "lejár a kártyám — срок действия карты истекает; banki átutalással — способ оплаты; fizetem ki — определённое спряжение."
      ]
    ]
  }
};
const prompts={
  "clothes": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите, сколько стоит пальто и какие способы оплаты принимают в магазине. Сверьтесь с уроком 6.",
  "weekend-future": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, предложите другу сходить на театральное представление и скажите, что любите слушать музыку. Сверьтесь с уроком 17."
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
assert.equal(Object.keys(prompts).length,2);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_INFLECTED_BASE){
 const prev=load(process.env.A2_INFLECTED_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only nine new models and two RU recall prompts may differ');
}
console.log('PASS: nine new model rows, two earlier-to-later recall prompts, full prior data invariant.');
