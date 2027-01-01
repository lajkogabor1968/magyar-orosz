import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "parcel": {
    "tail": 4,
    "rows": [
      [
        "A postás levelet hozott. A nevem szokatlan lehet, ezért szívesen betűzöm.",
        "Почтальон принёс письмо. Моё имя может показаться непривычным, поэтому я охотно произнесу его по буквам.",
        "levelet — письмо; a nevem — моё имя; betűzöm — произношу по буквам."
      ],
      [
        "Az azonosítószámot pontosan megadom. Ezzel az értesítővel átvehetem a küldeményt?",
        "Я назову точный идентификационный номер. С этим извещением могу получить отправление?",
        "azonosítószámot — номер как объект; pontosan — точно; ezzel — с этим."
      ]
    ]
  },
  "repair": {
    "tail": 4,
    "rows": [
      [
        "Nincs áram a konyhában, és a kávéfőző sem működik. Megcsinálná a gépet?",
        "На кухне нет электричества, и кофеварка тоже не работает. Не могли бы вы починить аппарат?",
        "áram — электричество; a kávéfőző sem működik — кофеварка тоже не работает; megcsinálná — не могли бы починить."
      ],
      [
        "Festéket vettem, mert a fal csúnya. A szerelő szerint egyszerű a javítás.",
        "Я купил(а) краску, потому что стена некрасивая. По словам мастера, ремонт несложный.",
        "festéket — краску; csúnya — некрасивый; egyszerű — простой."
      ]
    ]
  },
  "lost": {
    "tail": 4,
    "rows": [
      [
        "Egy szemüveges, szakállas fiatalember talált egy táskát. Talán az enyém.",
        "Молодой человек в очках и с бородой нашёл сумку. Возможно, она моя.",
        "szemüveges — в очках; szakállas — бородатый; talán — возможно."
      ],
      [
        "Furcsa, de a táskában csak egy üres üveg és egy magazin volt. Egy szőke nő mindenhonnan összegyűjtötte az elveszett tárgyakat.",
        "Странно, но в сумке были только пустая бутылка и журнал. Светловолосая женщина собрала потерянные вещи из разных мест.",
        "üres — пустой; magazin — журнал; mindenhonnan — отовсюду."
      ]
    ]
  },
  "emotions": {
    "tail": 4,
    "rows": [
      [
        "Sajnos ma borzasztóan fáradt vagyok, és egyáltalán nem tudok figyelni.",
        "К сожалению, сегодня я ужасно устал(а) и совсем не могу сосредоточиться.",
        "sajnos — к сожалению; borzasztóan — ужасно (наречие); egyáltalán nem — совсем не."
      ],
      [
        "Ugye nem haragszol rám? Csak vicceltem. Nyugi, nincs semmi gond!",
        "Ты ведь не сердишься на меня? Я просто пошутил(а). Не волнуйся, всё в порядке!",
        "haragszik valakire — сердиться на кого-либо; vicceltem — пошутил(а); ugye — ведь, не так ли?"
      ]
    ]
  },
  "technology": {
    "tail": 5,
    "rows": [
      [
        "A képernyő előtt ülök, éppen internetezem. Mindjárt megírom az e-mailt.",
        "Я сижу перед экраном и сейчас пользуюсь интернетом. Сейчас напишу письмо.",
        "éppen — именно сейчас; mindjárt — вот-вот; megírom — напишу (конкретное письмо)."
      ],
      [
        "A mai prezentációhoz egy táblázatot és egy rövid videót készítek.",
        "Для сегодняшней презентации я готовлю таблицу и короткое видео.",
        "mai — сегодняшний; prezentációhoz — для презентации; táblázatot — таблицу."
      ]
    ]
  },
  "wishes": {
    "tail": 4,
    "rows": [
      [
        "Szeretnék valahova elmenni, de ma dolgom van. Nemsokára több szabadidőm lesz.",
        "Я хотел(а) бы куда-нибудь сходить, но сегодня у меня дела. Скоро будет больше свободного времени.",
        "valahova — куда-нибудь; elmenni — уйти, пойти; dolgom van — у меня дела."
      ],
      [
        "Szeretnék legalább néhányszor lovagolni a nyáron. Kíváncsi vagyok, milyen érzés.",
        "Мне хотелось бы хотя бы несколько раз покататься верхом летом. Мне интересно, каково это.",
        "legalább — хотя бы; néhányszor — несколько раз; kíváncsi vagyok — мне интересно."
      ]
    ]
  },
  "memorable-day": {
    "tail": 3,
    "rows": [
      [
        "Képzeld el, hajnalban indultunk! Éjjel hirtelen elromlott az autó, és majdnem lekéstük a vonatot.",
        "Представь себе, мы выехали на рассвете! Ночью внезапно сломалась машина, и мы чуть не опоздали на поезд.",
        "hajnalban — на рассвете; hirtelen — внезапно; majdnem — почти, чуть не."
      ],
      [
        "A rendőrautó már ott állt, amikor odaértünk. Szerencsések voltunk, senki sem sérült meg.",
        "Полицейская машина уже стояла там, когда мы приехали. Нам повезло, никто не пострадал.",
        "rendőrautó — полицейская машина; szerencsések voltunk — нам повезло; senki sem — никто не."
      ]
    ]
  },
  "city-village": {
    "tail": 3,
    "rows": [
      [
        "A hegy alatt folyó van, a parton zöld fű nő. Szép időben sokan jönnek ide.",
        "У подножия горы течёт река, на берегу растёт зелёная трава. В хорошую погоду сюда приезжает много людей.",
        "hegy alatt — у подножия горы; folyó — река; fű — трава."
      ],
      [
        "A parlament épülete mellett egy régi torony áll. A külföldi turisták az idegenvezetővel odamennek.",
        "Рядом со зданием парламента стоит старая башня. Иностранные туристы идут туда с экскурсоводом.",
        "parlament — парламент; torony — башня; odamennek — идут туда."
      ]
    ]
  },
  "course-enrolment": {
    "tail": 4,
    "rows": [
      [
        "A tanteremben magyarul tanít a tanár. A mai órán a jelen idő és a ragozás a téma.",
        "В аудитории преподаватель учит на венгерском. На сегодняшнем уроке тема — настоящее время и спряжение.",
        "tanteremben — в аудитории; tanít — преподаёт; jelen idő — настоящее время; ragozás — спряжение."
      ],
      [
        "A papírboltban veszek egy radírt és füzetet. A következő szünetben megrajzolom a táblázatot.",
        "В магазине канцтоваров куплю ластик и тетрадь. На следующем перерыве нарисую таблицу.",
        "papírboltban — в магазине канцтоваров; radírt — ластик; szünetben — на перерыве."
      ]
    ]
  },
  "directions": {
    "tail": 3,
    "rows": [
      [
        "Menjen fel az első emeletre, majd jöjjön vissza és menjen le a földszintre.",
        "Поднимитесь на второй этаж (венгерский первый этаж над входом), затем вернитесь и спуститесь на уровень входа.",
        "felmegy — подниматься; lemegy — спускаться; menjen fel / menjen le — повелительные формы. Első emelet — этаж над földszint."
      ],
      [
        "A téren keresztül megyünk, onnan pedig busszal haza. A barátom a várostól délre lakik.",
        "Мы идём через площадь, а оттуда на автобусе домой. Мой друг живёт к югу от города.",
        "keresztül — через; onnan — оттуда; haza — домой (направление); délre — к югу."
      ]
    ]
  },
  "help-neighbour": {
    "tail": 2,
    "rows": [
      [
        "Ha nem baj, most becsöngetek a szomszédhoz. Megkérdezem tőle, hogy bejön-e hozzám.",
        "Если вы не против, сейчас позвоню соседу в дверь. Спрошу, зайдёт ли он ко мне.",
        "ha nem baj — если не против; becsöngetek — звоню в дверь; bejön — входит сюда."
      ],
      [
        "A szomszéd néni sokáig beteg volt. Most már egészen jól érzi magát, és reméli, hogy hamarosan meggyógyul.",
        "Пожилая соседка долго болела. Теперь она чувствует себя вполне хорошо и надеется скоро выздороветь.",
        "beteg — больной (прилагательное); jól érzi magát — хорошо себя чувствует; meggyógyul — выздоровеет."
      ]
    ]
  }
};
const prompts={
  "appointment": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, назовите своё имя и произнесите его по буквам; затем назовите идентификационный номер (вымышленный). Сверьтесь с грамматическими моделями урока 4.",
  "gift": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, куда хотите сходить, когда у вас будет свободное время, и почему сегодня у вас дела. Сверьтесь с грамматическими моделями урока 21.",
  "rules": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, в какой аудитории проходит занятие и когда будет перерыв. Сверьтесь с грамматическими моделями урока 38."
};
assert.equal(Object.keys(expected).length,11);
let count=0;
for(const [id,{tail,rows}] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-tail-rows.length,-tail),rows);
 count+=rows.length;
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
assert.equal(count,22);
assert.equal(Object.keys(prompts).length,3);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_COMMON_BASE){
 const prev=load(process.env.A2_COMMON_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only twenty-two new models and three RU recall prompts may differ');
}
console.log('PASS: twenty-two new models, three earlier-to-later recall prompts, full prior data invariant.');
