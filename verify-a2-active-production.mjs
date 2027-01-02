import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "weekend-future": [
    [
      "Ha napos az idő, a tó mellett napozunk.",
      "Если будет солнечная погода, мы позагораем у озера.",
      "ha + настоящее; a tó mellett — у озера, послелог после существительного."
    ],
    [
      "Ha erős szél fúj, nem alszunk sátorban.",
      "Если будет дуть сильный ветер, мы не будем спать в палатке.",
      "erős szél — сильный ветер; hol? sátorban."
    ],
    [
      "Vasárnap a Tisza-parton pihenünk.",
      "В воскресенье мы отдохнём на берегу Тисы.",
      "vasárnap — день, Tisza-parton — место на -on."
    ]
  ],
  "travel-personal": [
    [
      "A repülőtéren meg kell mutatnom az útlevelemet és a beszállókártyámat.",
      "В аэропорту мне нужно предъявить заграничный паспорт и посадочный талон.",
      "kell + личный инфинитив mutatnom; два определённых дополнения на -t."
    ],
    [
      "A biztonsági ellenőrzés után fel kell szállnunk a buszra.",
      "После досмотра нам нужно сесть в автобус.",
      "után — после; fel kell szállnunk a buszra — нам нужно сесть в автобус."
    ],
    [
      "A végállomáson le kell szállnunk a buszról.",
      "На конечной остановке нам нужно выйти из автобуса.",
      "Hol? végállomáson; Honnan? buszról; le kell szállnunk — нам выйти."
    ]
  ],
  "professions-role": [
    [
      "A munkaszerződést alá kell írnom, de előbb elolvasom az összes oldalt.",
      "Мне нужно подписать трудовой договор, но сначала я прочитаю все страницы.",
      "alá kell írnom — мне подписать; az összes oldalt — все страницы, существительное в единственном числе."
    ],
    [
      "Programozóként egész nap számítógép előtt dolgozom.",
      "Я работаю программистом и весь день провожу за компьютером.",
      "-ként — профессия; számítógép előtt — за компьютером."
    ],
    [
      "A fizetési napon az ebédszünetben beszélek a főnökömmel.",
      "В день выплаты зарплаты я поговорю с начальником в обеденный перерыв.",
      "fizetési napon, ebédszünetben — время; főnökömmel — с моим начальником."
    ]
  ],
  "family-possessive": [
    [
      "Gyakran látogatjuk a nyugdíjas nagyszüleinket.",
      "Мы часто навещаем наших бабушку и дедушку, которые на пенсии.",
      "látogatjuk — определённое спряжение; nagyszüleinket — наши бабушка и дедушка как объект."
    ],
    [
      "A sógorom, a nővérem férje, óvodába viszi a kisgyerekeit.",
      "Мой зять, муж моей старшей сестры, отвозит своих маленьких детей в детский сад.",
      "sógorom — муж сестры в этой ситуации; óvodába — направление; viszi — везёт."
    ],
    [
      "A babáink nagyon aranyosak, de néha éjjel sírnak.",
      "Наши малыши очень милые, но иногда плачут ночью.",
      "babáink — наши малыши; aranyosak — именная часть сказуемого во множественном числе."
    ]
  ],
  "memorable-day": [
    [
      "Egy baleset miatt megállt a busz, ezért azonnal felhívtam a barátomat.",
      "Из-за аварии автобус остановился, поэтому я сразу позвонил(а) другу.",
      "miatt — причина после существительного; ezért — следствие; megállt — прошедшее время."
    ],
    [
      "Másnap megint elkéstem, mert nem hallottam az ébresztőt.",
      "На следующий день я снова опоздал(а), потому что не услышал(а) будильник.",
      "másnap — на следующий день; elkéstem — опоздал(а); mert — причина."
    ],
    [
      "Végül megkérdeztem egy rendőrt, mert nem találtam a múzeumot.",
      "В конце концов я спросил(а) полицейского, потому что не нашёл/нашла музей.",
      "megkérdez valakit — спросить кого-либо; rendőrt — объект на -t."
    ]
  ],
  "restaurant-order": [
    [
      "A pincérnőtől szalvétát és villát kérek.",
      "Я попрошу у официантки салфетку и вилку.",
      "-tól/-től — у кого; kérek + неопределённые дополнения на -t."
    ],
    [
      "Főtt krumplit rendelek, a sült krumplit a barátom kéri.",
      "Я заказываю варёный картофель, а жареный картофель просит мой друг.",
      "rendelek — неопределённое; a sült krumplit kéri — определённое спряжение."
    ],
    [
      "Szénsavmentes vizet kérek, a barátom szénsavas vizet kér.",
      "Мне негазированную воду, пожалуйста, а мой друг просит газированную.",
      "Прилагательные перед существительным не изменяются; vizet — объект."
    ]
  ],
  "city-village": [
    [
      "A falunkban kisebb a tér, mint a belvárosban, de a templom régebbi.",
      "В нашей деревне площадь меньше, чем в центре города, но церковь старше.",
      "-bb + mint — сравнение; falunkban — в нашей деревне; régebbi — старше."
    ],
    [
      "A belvárosban nehezebb parkolni, ezért a garázsban hagyom az autót.",
      "В центре города парковаться труднее, поэтому я оставляю машину в гараже.",
      "nehezebb + инфинитив; Hol? garázsban; ezért — следствие."
    ],
    [
      "A trolin több turista utazik, mint a buszon.",
      "В троллейбусе едет больше туристов, чем в автобусе.",
      "több + единственное число turista; trolin и buszon — в транспорте."
    ]
  ],
  "clothing-description": [
    [
      "Fekete szandálokat keresek, de a papucsok olcsóbbak.",
      "Я ищу чёрные сандалии, но тапочки дешевле.",
      "fekete перед существительным без множественного окончания; papucsok olcsóbbak — оба во множественном числе."
    ],
    [
      "A vastag sálak melegebbek, mint a vékony sálak.",
      "Толстые шарфы теплее тонких.",
      "vastag/vékony перед существительным без -k; melegebbek — сказуемое во множественном числе."
    ],
    [
      "A férfiak öltönyben vannak, a gyerekek sportos ruhába öltöznek.",
      "Мужчины в костюмах, дети одеваются в спортивную одежду.",
      "öltönyben — состояние, ruhába — во что одеваются; sportos — определение."
    ]
  ],
  "hotel-planning": [
    [
      "A szobában piszkos a törölköző, ezért kérek egy tisztát.",
      "В номере грязное полотенце, поэтому я попрошу чистое.",
      "piszkos — сказуемое; egy tisztát — прилагательное вместо существительного с -t."
    ],
    [
      "A szobában nincs klíma, de van elektromos ventilátor.",
      "В номере нет кондиционера, но есть электрический вентилятор.",
      "nincs — отсутствие; van — наличие, без окончания -t."
    ],
    [
      "A mosdóban van egy nagy tükör.",
      "В ванной комнате есть большое зеркало.",
      "Hol? mosdóban; van + существительное без -t."
    ]
  ],
  "unexpected-meeting": [
    [
      "Körülbelül két éve nem találkoztunk; azóta sok minden megváltozott.",
      "Мы не виделись около двух лет; с тех пор многое изменилось.",
      "körülbelül két éve — около двух лет; azóta — с тех пор."
    ],
    [
      "Mióta élsz itt? Tavaly költöztem ide.",
      "С каких пор ты здесь живёшь? Я переехал(а) сюда в прошлом году.",
      "Mióta? — с каких пор, tavaly — в прошлом году."
    ],
    [
      "Azóta magyarul tanulok, és már megszoktam a városi életet.",
      "С тех пор я учу венгерский и уже привык(ла) к городской жизни.",
      "megszok valamit — привыкать к чему-либо, объект на -t; megszoktam — определённое спряжение."
    ]
  ]
};
const recall={
  "life-experience": "Дополнительная проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите собеседника, с каких пор он здесь живёт, и расскажите, что вы начали учиться венгерскому в прошлом году. Сравните с грамматическими моделями урока 33.",
  "weather-change": "Дополнительная проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что вы планировали ночевать в палатке, но отказались от этого из-за сильного ветра. Сравните с грамматическими моделями урока 24.",
  "directions": "Дополнительная проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните дорогу: нужно пройти через площадь, а затем повернуть у церкви. Сравните с грамматическими моделями урока 30."
};
assert.equal(Object.keys(expected).length,10);
for(const [id,rows] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-3),rows);
 assert.equal(rows.length,3);assert.equal(new Set(rows.map(r=>r[0])).size,3);
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
for(const [id,prompt] of Object.entries(recall)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_ACTIVE_BASE){
 const prev=load(process.env.A2_ACTIVE_BASE);
 for(const id of Object.keys(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-3);
 for(const [id,prompt] of Object.entries(recall)){
  const u=data.A2Units.find(u=>u.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only new optional model rows and RU recall prompts may differ from baseline');
}
console.log('PASS: 30 original optional active models, 3 recall prompts; previous audio, score and data preserved.');
