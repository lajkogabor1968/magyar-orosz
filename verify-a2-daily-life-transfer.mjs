import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "market": {
    "tail": 4,
    "rows": [
      [
        "A kosaramba teszek meggyet, cseresznyét és egy üveg almalevet.",
        "Я кладу в корзину вишню, черешню и бутылку яблочного сока.",
        "meggyet — вишню; cseresznyét — черешню; kosaramba — в мою корзину."
      ],
      [
        "A húsboltban marhahúst, kolbászt és egy kevés szalámit kérek.",
        "В мясном магазине я прошу говядину, колбасу и немного салями.",
        "húsboltban — в мясном магазине; egy kevés + винительный падеж; kérek — прошу."
      ]
    ]
  },
  "invitation": {
    "tail": 4,
    "rows": [
      [
        "Szombaton átjöttök hozzánk? Vagy inkább mi menjünk hozzátok?",
        "В субботу придёте к нам? Или лучше нам прийти к вам?",
        "hozzánk — к нам; hozzátok — к вам (к нескольким людям); mi menjünk — нам пойти."
      ],
      [
        "Éjfélig kártyázunk, vagy gitározunk és zenélünk.",
        "До полуночи мы играем в карты или на гитаре и музицируем.",
        "éjfélig — до полуночи; kártyázunk — играем в карты; zenélünk — музицируем."
      ]
    ]
  },
  "weekday": {
    "tail": 4,
    "rows": [
      [
        "Hétkor felébredek és tusolok. Reggeli után felállok az asztaltól, és megkeresem a fésűmet.",
        "В семь я просыпаюсь и принимаю душ. После завтрака встаю из-за стола и ищу свою расчёску.",
        "felébredek — просыпаюсь; felállok — встаю на ноги; tusolok — принимаю душ; fésűm — моя расчёска."
      ],
      [
        "Este hazamegyek a boltból, kimegyek a kertbe, majd itthon tévézem, aztán hamar elalszom.",
        "Вечером я возвращаюсь домой из магазина, выхожу в сад, затем дома смотрю телевизор и быстро засыпаю.",
        "kimegyek — выхожу наружу; hazamegyek — иду домой; itthon — дома; elalszom — засыпаю."
      ]
    ]
  },
  "culture-leisure": {
    "tail": 4,
    "rows": [
      [
        "A fesztiválon egy énekes és egy zenész lép fel. A műsor végén gitáron játszanak.",
        "На фестивале выступают певец и музыкант. В конце программы они играют на гитаре.",
        "fellép — выступает; műsor végén — в конце программы; gitáron — на гитаре."
      ],
      [
        "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
        "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры.",
        "ecsettel — кистью; festő — художник; festményeket — картины; szobrokat — скульптуры."
      ],
      [
        "Szabadidőmben krimit olvasok, de a magyar irodalom is érdekel. Egy magyar költő versét szeretném elolvasni.",
        "В свободное время я читаю детективы, но меня интересует и венгерская литература. Хочу прочитать стихотворение венгерского поэта.",
        "krimit — детектив; irodalom — литература; egy költő versét — стихотворение одного поэта."
      ]
    ]
  },
  "market-quantity": {
    "tail": 4,
    "rows": [
      [
        "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
        "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог.",
        "-hoz/-hez/-höz — для; a hűtőben — в холодильнике; lisztet, mézet — винительный падеж."
      ],
      [
        "Kérek egy fél görögdinnyét, két sárgadinnyét és egy cső kukoricát.",
        "Дайте, пожалуйста, половину арбуза, две дыни и один початок кукурузы.",
        "fél — половина; egy cső kukorica — один початок кукурузы; после количества существительное в единственном числе."
      ]
    ]
  },
  "family-possessive": {
    "tail": 3,
    "rows": [
      [
        "A nagymamámnak van egy háziállata, egy papagáj. A testvéremnek két egere van.",
        "У моей бабушки есть домашний питомец — попугай. У моего брата или сестры две мыши.",
        "nagymamámnak van — у моей бабушки есть; háziállata — её питомец; két egere — две мыши."
      ],
      [
        "A bátyám felesége, a sógornőm mesélte, hogy az idős édesapja tavaly nyugdíjba ment. Most több ideje van a családjára.",
        "Жена моего старшего брата рассказала, что её пожилой отец в прошлом году вышел на пенсию. Теперь у него больше времени на семью.",
        "sógornő — жена брата или сестра супруга/супруги; idős — пожилой; nyugdíjba ment — вышел на пенсию."
      ]
    ]
  },
  "restaurant-order": {
    "tail": 4,
    "rows": [
      [
        "A büfében sajtos melegszendvicset és egy üdítőt kérek. A barátom sonkásat kér.",
        "В буфете я заказываю горячий бутерброд с сыром и безалкогольный напиток. Мой друг заказывает бутерброд с ветчиной.",
        "sajtos — с сыром; sonkásat — вариант с ветчиной (подразумевается бутерброд); üdítő — безалкогольный напиток."
      ],
      [
        "A szakács csirkepörköltet készít, a vegetáriánus vendég pedig spenótot választ.",
        "Повар готовит куриное пёркёльт, а гость-вегетарианец выбирает шпинат.",
        "szakács — повар; vegetáriánus vendég — гость-вегетарианец; választ — выбирает."
      ]
    ]
  },
  "clothing-description": {
    "tail": 5,
    "rows": [
      [
        "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
        "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое.",
        "felveszem — надеваю; leveszem — снимаю; bent — внутри; mind a kettőt — оба предмета."
      ],
      [
        "A cipőboltban divatosan öltözött eladót látok. Munka után átöltözik, és kényelmes cipőt vesz fel.",
        "В обувном магазине я вижу модно одетого продавца. После работы он переодевается и надевает удобную обувь.",
        "cipőboltban — в обувном магазине; divatosan — модно; átöltözik — переодевается; cipőt vesz fel — надевает обувь."
      ]
    ]
  },
  "moving-home": {
    "tail": 5,
    "rows": [
      [
        "Az ebédlőben van egy asztal, fölötte egy lámpa. A teraszon áll a seprű.",
        "В столовой стоит стол, над ним лампа. На террасе стоит метла.",
        "ebédlőben — в столовой; fölötte — над ним; teraszon — на террасе."
      ],
      [
        "Becsukom az ablakot, lekapcsolom a villanyt, és bezárom az ajtót. Kint hagyom a szemetet a kukában.",
        "Я закрываю окно, выключаю свет и запираю дверь. Оставляю мусор на улице в контейнере.",
        "becsukom — закрываю; bezárom — запираю; kint — снаружи; villany — электрический свет."
      ]
    ]
  },
  "sports": {
    "tail": 4,
    "rows": [
      [
        "Hetente kétszer jógázom, szombaton pedig kosárlabdázom. A hétvégén focimeccset nézek.",
        "Два раза в неделю занимаюсь йогой, а в субботу играю в баскетбол. На выходных смотрю футбольный матч.",
        "jógázom — занимаюсь йогой; kosárlabdázom — играю в баскетбол; focimeccset — футбольный матч."
      ],
      [
        "A medencében úszom, a gyerekek labdáznak. Ne felejtsd el a fürdőruhádat!",
        "Я плаваю в бассейне, дети играют в мяч. Не забудь свой купальный костюм!",
        "medencében — в бассейне; labdáznak — играют в мяч; fürdőruhádat — твой купальный костюм."
      ]
    ]
  }
};
const prompts={
  "neighbourhood": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, во сколько вы просыпаетесь и когда принимаете душ. Сверьтесь с грамматическими моделями урока 15.",
  "emotions": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, почему вам понравился фестиваль, и что вы думаете о программе. Сверьтесь с грамматическими моделями урока 17.",
  "hotel-planning": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что на улице вы надеваете перчатки, а в гостинице снимаете их. Сверьтесь с грамматическими моделями урока 31."
};
assert.equal(Object.keys(expected).length,10);
let count=0;
for(const [id,{tail,rows}] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-tail-rows.length,-tail),rows);
 count+=rows.length;
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
assert.equal(count,21);
assert.equal(Object.keys(prompts).length,3);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_DAILY_BASE){
 const prev=load(process.env.A2_DAILY_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only twenty-one new models and three RU recall prompts may differ');
}
console.log('PASS: twenty-one new models, three earlier-to-later recall prompts, full prior data invariant.');
