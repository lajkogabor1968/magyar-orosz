import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "appointment": {
    "tail": 6,
    "rows": [
      [
        "A háziorvoshoz szeretnék időpontot kérni. A doktornő mikor fogad felnőtt betegeket?",
        "Я хотел(а) бы записаться к семейному врачу. Когда доктор принимает взрослых пациентов?",
        "háziorvoshoz — к врачу, направление; fogad felnőtt betegeket — принимает взрослых пациентов."
      ]
    ]
  },
  "train": {
    "tail": 5,
    "rows": [
      [
        "Beszállok a taxiba, és megkérdezem a sofőrt, mennyibe kerül az út.",
        "Я сажусь в такси и спрашиваю водителя, сколько стоит поездка.",
        "beszállok a taxiba — сажусь в такси; a sofőrt — у водителя, объект на -t."
      ]
    ]
  },
  "pharmacy": {
    "tail": 4,
    "rows": [
      [
        "Már bevettem a gyógyszert, de még hányingerem van. Ezt szeretném elmondani az orvosnak.",
        "Я уже принял(а) лекарство, но меня всё ещё тошнит. Я хочу сказать об этом врачу.",
        "bevettem a gyógyszert — уже принял(а); hányingerem van — у меня тошнота; это описание состояния, не медицинский совет."
      ],
      [
        "Száraz a torkom, és bedugult az orrom. Ezt mondom el a gyógyszerésznek.",
        "У меня сухость в горле и заложен нос. Я рассказываю об этом фармацевту.",
        "száraz a torkom — горло сухое; bedugult az orrom — нос заложен; венгерский притяжательный суффикс."
      ]
    ]
  },
  "workhelp": {
    "tail": 4,
    "rows": [
      [
        "Az irodavezető megkért, hogy továbbítsam az e-mailt az igazgatónak.",
        "Руководитель офиса попросил меня переслать электронное письмо директору.",
        "megkért, hogy + повелительная форма; az igazgatónak — кому?; továbbítsam — перешлю по просьбе."
      ]
    ]
  },
  "new-colleague": {
    "tail": 4,
    "rows": [
      [
        "A férjem közgazdász, én újságíróként keresek pénzt.",
        "Мой муж экономист, а я зарабатываю журналистикой.",
        "-ként — в качестве; pénzt keres — зарабатывает деньги, не ищет деньги; közgazdász — экономист."
      ]
    ]
  },
  "doctor": {
    "tail": 4,
    "rows": [
      [
        "Tegnap óta fáj a hasam és a hátam, ma pedig gyengének érzem magam.",
        "Со вчерашнего дня у меня болят живот и спина, а сегодня я чувствую слабость.",
        "a hasam és a hátam — мой живот и спина; gyengének érzem magam — чувствую себя слабым/слабой."
      ],
      [
        "A beteg arra panaszkodik, hogy éjjel köhögési rohamai vannak, és fájdalmat érez a mellkasában.",
        "Пациент жалуется, что ночью у него приступы кашля и он чувствует боль в груди.",
        "panaszkodik arra, hogy — жалуется на то, что; fájdalmat érez — чувствует боль. Это вымышленное описание симптомов."
      ],
      [
        "Lázam van, 38 fokot mértem, és fázom. A doktornő szerint torokgyulladásom van.",
        "У меня температура, я измерил(а) 38 градусов, и меня знобит. По словам врача, у меня воспаление горла.",
        "lázam van — у меня температура; fokot — градус как объект; szerint — по словам. Это вымышленный диалог, не диагноз."
      ]
    ]
  },
  "travel-personal": {
    "tail": 3,
    "rows": [
      [
        "Az autópályán útlezárás van, ezért kerülőúton megyünk a szállodába.",
        "На автомагистрали перекрыта дорога, поэтому мы едем в гостиницу объездным путём.",
        "autópályán — где?; útlezárás — перекрытие дороги; kerülőúton — по объездной дороге."
      ],
      [
        "A pályaudvarnál kiszállunk a taxiból; a csomagtartóból kivesszük a bőröndöket.",
        "У вокзала мы выходим из такси; из багажника достаём чемоданы.",
        "kiszállunk a taxiból — выходим из такси; -ból/-ből — откуда?"
      ]
    ]
  },
  "professions-role": {
    "tail": 3,
    "rows": [
      [
        "A titkárnő a konferencia előtt egyeztet az irodavezetővel.",
        "Перед конференцией секретарь согласовывает детали с руководителем офиса.",
        "előtt — до; egyeztet valakivel — согласовывает с кем-либо; -val/-vel."
      ]
    ]
  },
  "life-experience": {
    "tail": 3,
    "rows": [
      [
        "Már nyitottam bankszámlát, és tudok készpénzt felvenni.",
        "Я уже открыл(а) банковский счёт и умею снимать наличные.",
        "bankszámlát nyit — открыть банковский счёт; tudok + инфинитив; készpénzt felvenni — снять наличные."
      ],
      [
        "Már fizettem be pénzt a számlámra. Az ügyintéző elkérte az aláírásomat.",
        "Я уже вносил(а) деньги на свой счёт. Сотрудник попросил мою подпись.",
        "fizettem be pénzt — внес(ла) деньги; számlámra — на мой счёт; az aláírásomat — мою подпись."
      ]
    ]
  },
  "sports": {
    "tail": 2,
    "rows": [
      [
        "Futás közben megfájdult a bokám és a térdem, ezért leültem.",
        "Во время бега у меня заболели лодыжка и колено, поэтому я сел(а).",
        "közben — во время; bokám, térdem — мои части тела; ezért — поэтому."
      ],
      [
        "Torna közben a karomat és a lábfejemet mozgatom, de a combom fáj.",
        "Во время гимнастики я двигаю рукой и стопой, но у меня болит бедро.",
        "torna — гимнастика; a karomat / a lábfejemet — объекты; a combom fáj — болит бедро."
      ]
    ]
  },
  "phone-message": {
    "tail": 3,
    "rows": [
      [
        "Azt mondta, hogy mentőt hívott, mert valaki rosszul érezte magát.",
        "Он(а) сказал(а), что вызвал(а) скорую помощь, потому что кто-то плохо себя чувствовал.",
        "hívott — вызвал; mentőt — скорую помощь; valaki — кто-то. Это вымышленная передача сообщения."
      ]
    ]
  },
  "shopping-online": {
    "tail": 3,
    "rows": [
      [
        "Elveszett a kártyám. Hol tudom letiltani a bankkártyámat?",
        "Я потерял(а) карту. Где я могу заблокировать банковскую карту?",
        "elveszett — потерялась; tudom letiltani — могу заблокировать конкретную карту. Учебная ситуация, без реальных данных."
      ],
      [
        "Átutalás előtt megadom a számlaszámot, a közlemény rovatba pedig beírom a rendelési számot.",
        "Перед переводом я укажу номер счёта, а в поле назначения платежа впишу номер заказа.",
        "megadom a számlaszámot — укажу номер счёта; rovatba — в поле, куда?; это вымышленная языковая ситуация."
      ]
    ]
  }
};
const prompts={
  "lost": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, где вы сели в такси, и попросите водителя помочь найти сумку. Сверьтесь с грамматической моделью урока 7.",
  "workhelp": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, попросите нового коллегу заполнить бланк и подписать его. Сверьтесь с грамматическими моделями урока 5.",
  "wishes": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что хотите работать экономистом или журналистом. Назовите обе профессии. Сверьтесь с грамматической моделью урока 14."
};
assert.equal(Object.keys(expected).length,12);
let count=0;
for(const [id,{tail,rows}] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-tail-rows.length,-tail),rows);
 count+=rows.length;
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
assert.equal(count,19);
assert.equal(Object.keys(prompts).length,3);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_HEALTH_BASE){
 const prev=load(process.env.A2_HEALTH_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only nineteen new models and three RU recall prompts may differ');
}
console.log('PASS: nineteen new models, three earlier-to-later recall prompts, full prior data invariant.');
