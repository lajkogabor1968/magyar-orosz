import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "invitation": {
    "tail": 8,
    "rows": [
      [
        "Van otthon valami kaja? Vágok két szelet kenyeret, ha éhes vagy.",
        "Дома есть что-нибудь поесть? Я отрежу два ломтика хлеба, если ты голоден (голодна).",
        "kaja — разговорное «еда»; в нейтральной речи étel. vágok — режу / отрежу."
      ],
      [
        "A süteménybe egy kis vaníliát teszek. Kérsz belőle?",
        "Я добавлю немного ванили в выпечку. Хочешь попробовать?",
        "vaníliát — винительный падеж; belőle — из этого / немного этого."
      ]
    ]
  },
  "workhelp": {
    "tail": 7,
    "rows": [
      [
        "Még gondolkodom a válaszon. Megbeszélhetnénk holnap?",
        "Я ещё обдумываю ответ. Не могли бы мы обсудить это завтра?",
        "gondolkodni valamin — размышлять над чем-либо; meg- в meg-beszélhetnénk выражает завершённость обсуждения."
      ]
    ]
  },
  "neighbourhood": {
    "tail": 7,
    "rows": [
      [
        "A szomszéd kijön a házból, és köszön. Az utcán senki sem kiabál.",
        "Сосед выходит из дома и здоровается. На улице никто не кричит.",
        "kijön — выходить наружу, в сторону говорящего; kiabál — кричать; senki sem — никто не."
      ]
    ]
  },
  "culture-leisure": {
    "tail": 9,
    "rows": [
      [
        "A modern művészet érdekel. A kiállítás végén még beszélgethetünk a képekről.",
        "Меня интересует современное искусство. В конце выставки мы ещё можем поговорить о картинах.",
        "a művészet — искусство; a kiállítás végén — в конце выставки."
      ],
      [
        "Régen gyakran jártam diszkóba. Most inkább a barátaimmal szórakozom egy koncerten.",
        "Раньше я часто ходил(а) на дискотеку. Сейчас предпочитаю веселиться с друзьями на концерте.",
        "diszkóba — на дискотеку (направление); szórakozom — развлекаюсь."
      ],
      [
        "A film eleje unalmas, de aztán a főszereplő nagyon vicces történeteket mesél. A kedvenc viccemet is elmondja.",
        "Начало фильма скучное, но потом главный герой рассказывает очень смешные истории. Он рассказывает и мой любимый анекдот.",
        "unalmas — скучный; vicces — смешной; vicc — шутка, анекдот."
      ]
    ]
  },
  "doctor": {
    "tail": 7,
    "rows": [
      [
        "Az egyik lábujjam és a jobb kezem egyik ujja fáj. Mikor tudja megnézni az orvos?",
        "У меня болят один палец на ноге и один палец правой руки. Когда врач сможет меня осмотреть?",
        "lábujj — палец ноги, ujj — палец руки. Боль: fáj + то, что болит."
      ],
      [
        "Az orvos vért vesz, és meghallgatja, hogyan ver a szívem.",
        "Врач берёт кровь и слушает, как бьётся моё сердце.",
        "vért vesz — берёт кровь; szívem — моё сердце."
      ],
      [
        "A beteg már jobban van, de lassan gyógyul. Még segítségre van szüksége.",
        "Пациенту уже лучше, но он выздоравливает медленно. Ему ещё нужна помощь.",
        "gyógyul — выздоравливает; szüksége van valamire — ему / ей что-то нужно."
      ],
      [
        "Mostanában egészségesebben étkezem, és figyelek arra, hogy elegendő folyadékot igyak. A testsúlyom változik: lassan fogyok.",
        "В последнее время я питаюсь здоровее и слежу за тем, чтобы пить достаточно жидкости. Мой вес меняется: я постепенно худею.",
        "egészségesebben étkezem — питаюсь здоровее; elegendő folyadékot — достаточно жидкости; fogyok — худею. Это описание привычек, а не медицинский совет."
      ]
    ]
  },
  "emotions": {
    "tail": 8,
    "rows": [
      [
        "Normális, hogy néha izgulok. Nem vagyok lusta, csak ma nagyon fáradt vagyok.",
        "Нормально, что я иногда волнуюсь. Я не ленюсь, просто сегодня очень устал(а).",
        "normális — нормальный / нормально; lusta — ленивый; nem ... csak ... — не ..., просто ..."
      ],
      [
        "Okos ötlet volt megkérdezni a kollégát. Például ő tudja, hol van a dokumentum.",
        "Разумно было спросить коллегу. Например, он знает, где документ.",
        "okos — умный, разумный; például — например."
      ]
    ]
  },
  "weekend-future": {
    "tail": 5,
    "rows": [
      [
        "A hétvégén egy gazdaságba megyünk, ahol disznókat is tartanak. Ha beteg az állat, állatorvoshoz viszik.",
        "На выходных мы поедем на ферму, где держат в том числе свиней. Если животное болеет, его отвозят к ветеринару.",
        "disznókat — свиней (множественное число + винительный); állatorvoshoz — к ветеринару."
      ],
      [
        "A menhelyen láttunk egy nagyon sovány macskát. A gondozó megmutatta, hol lakik.",
        "В приюте мы увидели очень худую кошку. Сотрудник приюта показал, где она живёт.",
        "sovány — худой, тощий; láttunk — мы увидели."
      ]
    ]
  },
  "travel-personal": {
    "tail": 8,
    "rows": [
      [
        "Párizsban megnéztük az Eiffel-tornyot. Gyönyörű volt a kilátás a városra.",
        "В Париже мы посмотрели на Эйфелеву башню. Вид на город был великолепный.",
        "Eiffel-torony → Eiffel-tornyot (винительный падеж); gyönyörű — великолепный."
      ],
      [
        "Sydney Ausztráliában van, New York pedig az USA-ban. Szeretnék egyszer körbeutazni a világot.",
        "Сидней находится в Австралии, а Нью-Йорк — в США. Я хотел(а) бы когда-нибудь объехать весь мир.",
        "Sydney — Сидней; az USA-ban — в США; a világot — мир (винительный)."
      ]
    ]
  },
  "professions-role": {
    "tail": 4,
    "rows": [
      [
        "Az üzletember gyakran utazik a munkája miatt. Ma ő vezet, a kollégája mellette ül.",
        "Бизнесмен часто ездит в командировки. Сегодня он за рулём, его коллега сидит рядом.",
        "üzletember — бизнесмен; vezet — водит машину / ведёт; здесь: за рулём."
      ]
    ]
  },
  "memorable-day": {
    "tail": 5,
    "rows": [
      [
        "Úristen, szörnyű volt a tegnapi vihar! Tűz ütött ki egy üres épületben, és hamar megérkezett a tűzoltóautó.",
        "Боже мой, вчерашняя буря была ужасной! В пустом здании начался пожар, и вскоре приехала пожарная машина.",
        "Úristen! — Боже мой! (эмоциональное восклицание); tűz ütött ki — начался пожар; tűzoltóautó — пожарная машина."
      ],
      [
        "Egy helikopter szállt a város fölött, aztán eltűnt a felhők között.",
        "Над городом летел вертолёт, потом он исчез среди облаков.",
        "helikopter — вертолёт; szállt — летел, прошедшее время от száll."
      ]
    ]
  },
  "restaurant-order": {
    "tail": 8,
    "rows": [
      [
        "Kérek egy alkoholmentes gyümölcskoktélt. A barátom steaket választ a menüről.",
        "Мне, пожалуйста, безалкогольный фруктовый коктейль. Мой друг выбирает стейк из меню.",
        "gyümölcskoktélt — фруктовый коктейль (винительный); steaket — стейк."
      ],
      [
        "A pálinka erős magyar szeszes ital; a szilvapálinka szilvából készül. Ebben a desszertben nincs alkohol?",
        "Палинка — крепкий венгерский алкогольный напиток, сливовую палинку делают из слив. В этом десерте нет алкоголя?",
        "pálinka, szilvapálinka — названия напитков; alkohol — алкоголь; nincs + подлежащее — нет."
      ]
    ]
  },
  "city-village": {
    "tail": 5,
    "rows": [
      [
        "Szerintem ronda ez az üres épület, de a mellette lévő parkot szeretem.",
        "По-моему, это пустое здание некрасивое, но парк рядом с ним мне нравится.",
        "ronda — некрасивый, безобразный (сильная оценка); о людях лучше избегать этого слова."
      ]
    ]
  },
  "clothing-description": {
    "tail": 7,
    "rows": [
      [
        "Kérjük, utcai cipőben ne lépjen a tornaterembe! Az edzőcipőt bent vegye fel.",
        "Пожалуйста, не входите в спортзал в уличной обуви! Наденьте спортивную обувь в помещении.",
        "utcai — уличный; cipőben — в обуви (форма -ban/-ben); ne lépjen — не входите."
      ]
    ]
  },
  "life-experience": {
    "tail": 5,
    "rows": [
      [
        "Még sosem láttam ilyen jól a Holdat. A múzeumban a Földről és a Napról is tanultunk.",
        "Я ещё никогда не видел(а) Луну так хорошо. В музее мы также узнали о Земле и Солнце.",
        "Hold — Луна, Föld — Земля как планета: имена небесных тел с прописной буквы; föld — земля, почва."
      ]
    ]
  },
  "course-enrolment": {
    "tail": 8,
    "rows": [
      [
        "A tanfolyamon egy rövid dialógust írunk a párommal, majd hangosan elolvassuk.",
        "На курсе мы с партнёром пишем короткий диалог, затем читаем его вслух.",
        "dialógust — диалог (винительный); majd — затем."
      ]
    ]
  },
  "rules": {
    "tail": 4,
    "rows": [
      [
        "Az étteremben tilos cigarettázni. Az épület más részein sem szabad dohányozni; a bejáratnál ne dobj el cigarettacsikket.",
        "В ресторане запрещено курить сигареты. В других частях здания тоже нельзя курить; не бросай окурки у входа.",
        "cigarettázni — курить сигареты; dohányozni — курить; cigarettacsikk — окурок."
      ],
      [
        "A cigaretta nem való a játszótérre. A táblán ez áll: itt tilos a dohányzás.",
        "Сигарете не место на детской площадке. На табличке написано: здесь курение запрещено.",
        "cigaretta — сигарета; dohányzás — курение; tilos — запрещено."
      ],
      [
        "A teraszon néhány vendég sörözik. A részeg vendég ne üljön volán mögé; kérjen taxit.",
        "На террасе несколько гостей пьют пиво. Пьяному посетителю не следует садиться за руль; пусть вызовет такси.",
        "sörözik — пьёт пиво; részeg — пьяный; ne üljön — не садитесь / пусть не садится."
      ]
    ]
  },
  "help-neighbour": {
    "tail": 4,
    "rows": [
      [
        "Az egyesület a szegény családokat támogatja. Egy gazdag vállalkozó is segített az adománygyűjtésben.",
        "Организация поддерживает бедные семьи. В сборе пожертвований помог и состоятельный предприниматель.",
        "szegény — бедный; gazdag — богатый, состоятельный. О людях говорим уважительно."
      ]
    ]
  }
};
const prompts={
  "unexpected-meeting": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите знакомому, чем вы любите заниматься в свободное время, и опишите один смешной и один скучный фильм. Сверьтесь с грамматическими моделями урока 17.",
  "shopping-online": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, представьте, что заказываете открытки в интернет-магазине. Назовите Сидней и Эйфелеву башню и объясните продавцу, где находятся эти места. Сверьтесь с грамматическими моделями урока 25.",
  "help-neighbour": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите соседу, что его питомец медленно выздоравливает и что ему ещё нужна помощь. Сверьтесь с грамматическими моделями урока 18."
};
assert.equal(Object.keys(expected).length,17);
let count=0;
for(const [id,{tail,rows}] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-tail-rows.length,-tail),rows);
 count+=rows.length;
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
assert.equal(count,30);
assert.equal(Object.keys(prompts).length,3);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_FINAL_DISTINCT_BASE){
 const prev=load(process.env.A2_FINAL_DISTINCT_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only thirty new models and three RU recall prompts may differ');
}
console.log('PASS: thirty new models, three earlier-to-later recall prompts, full prior data invariant.');
