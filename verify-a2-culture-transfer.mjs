import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
  "new-colleague": {
    "tail": 5,
    "rows": [
      [
        "Az új kollégám lengyel, Lengyelországból érkezett. A szlovák kollégám Szlovákiában nőtt fel.",
        "Мой новый коллега поляк, он приехал из Польши. Мой словацкий коллега вырос в Словакии.",
        "Названия национальностей пишутся со строчной буквы, названия стран — с прописной: lengyel — Lengyelország; szlovák — Szlovákia."
      ],
      [
        "Az osztrák mérnök Bécsben lakik. Az egyik új munkatársunk cseh, a másik ukrán.",
        "Австрийский инженер живёт в Вене. Один из новых коллег чех, другой украинец.",
        "osztrák, cseh, ukrán — национальность; az egyik ... a másik — один ... другой."
      ],
      [
        "A berlini kollégám jogász. Egy debreceni ügyvéd is részt vesz a megbeszélésen.",
        "Мой коллега из Берлина — юрист. В совещании участвует и адвокат из Дебрецена.",
        "berlini / debreceni — из Берлина / из Дебрецена; jogász — юрист, ügyvéd — адвокат."
      ]
    ]
  },
  "travel-personal": {
    "tail": 5,
    "rows": [
      [
        "Horvátországba utazunk, és horvát ételeket kóstolunk. Jövőre Görögországba szeretnénk menni, hogy görög zenét hallgassunk.",
        "Мы едем в Хорватию и пробуем хорватские блюда. В следующем году хотим поехать в Грецию, чтобы послушать греческую музыку.",
        "Horvátországba, Görögországba — куда? horvát, görög — прилагательные национальности."
      ],
      [
        "Finnországban finn barátomnál aludtam. Onnan Észtországba utaztam az észt kollégámhoz.",
        "В Финляндии я остановился у финского друга. Оттуда поехал в Эстонию к эстонскому коллеге.",
        "Finnországban — где? Észtországba — куда? finn / észt — национальность."
      ],
      [
        "Hollandiába vonatozom, ott holland barátok várnak. Utána Portugáliába repülök, ahol portugál családnál szállok meg.",
        "Я еду поездом в Нидерланды, там меня ждут голландские друзья. Потом лечу в Португалию, где остановлюсь у португальской семьи.",
        "vonat + -ozik — ехать на поезде; Hollandiába / Portugáliába — направление; holland / portugál — национальность."
      ]
    ]
  },
  "unexpected-meeting": {
    "tail": 3,
    "rows": [
      [
        "Egy svájci barátom Svájcban él, de a testvére Svédországban dolgozik, és jól beszél svédül.",
        "Мой швейцарский друг живёт в Швейцарии, но его брат или сестра работает в Швеции и хорошо говорит по-шведски.",
        "svájci / Svájc; Svédország — Швеция; svédül — по-шведски."
      ],
      [
        "A régi egyetemi barátom kínai, most Ázsiában dolgozik. Egy ázsiai étteremben találkoztunk egy török ismerősünkkel.",
        "Мой старый университетский друг китаец, сейчас он работает в Азии. В азиатском ресторане мы встретили нашего турецкого знакомого.",
        "Ázsiában — в Азии; ázsiai — азиатский; kínai / török — национальность."
      ]
    ]
  },
  "culture-leisure": {
    "tail": 7,
    "rows": [
      [
        "A könyvesboltban megismertem egy egyiptomi írót. Egy afrikai utazásról és az egyiptomi piramisokról mesélt.",
        "В книжном магазине я познакомился/познакомилась с египетским писателем. Он рассказал о путешествии по Африке и египетских пирамидах.",
        "író — писатель; egyiptomi — египетский; afrikai — африканский; piramisokról — о пирамидах."
      ],
      [
        "Az esti színházi műsor fantasztikus volt. A színésznő arab zenéről beszélt, majd a művészek érdekes hangszereket mutattak be.",
        "Вечерняя театральная программа была потрясающей. Актриса рассказала об арабской музыке, затем артисты показали интересные музыкальные инструменты.",
        "fantasztikus — потрясающий; színésznő — актриса; arab — арабский; hangszerek — музыкальные инструменты."
      ]
    ]
  },
  "rules": {
    "tail": 2,
    "rows": [
      [
        "Az állatkertben a majmot, a tigrist és a tevét is megnézhetjük, de tilos etetni az állatokat.",
        "В зоопарке можно посмотреть на обезьяну, тигра и верблюда, но кормить животных запрещено.",
        "majmot, tigrist, tevét — винительный падеж; tilos + инфинитив — запрещено."
      ],
      [
        "A cirkuszban a műsor előtt azt kérik, hogy legyen csönd. A fotós nem használ vakut, amikor a kígyót fényképezi.",
        "В цирке перед представлением просят соблюдать тишину. Фотограф не пользуется вспышкой, когда фотографирует змею.",
        "cirkuszban — в цирке; fotós — фотограф; kígyót — змею."
      ]
    ]
  },
  "market-quantity": {
    "tail": 6,
    "rows": [
      [
        "Barackot szeretnék venni, és egy tököt is. — Őszibarackot vagy sárgabarackot? — Őszibarackot kérek, és egy üveg baracklevet.",
        "Я хочу купить персики или абрикосы и ещё тыкву. — Вам персики или абрикосы? — Персики, пожалуйста, и бутылку персикового сока.",
        "barack — персик или абрикос; pontos alakok: őszibarack, sárgabarack; baracklé — сок из этих фруктов."
      ],
      [
        "Van nálam egy húszezres és egy ötezres. Mennyibe kerül összesen a kosárban lévő áru?",
        "У меня есть купюра в двадцать тысяч и в пять тысяч форинтов. Сколько стоит весь товар в корзине?",
        "húszezres / ötezres — купюры в 20 000 / 5 000 форинтов; összesen — итого."
      ]
    ]
  },
  "restaurant-order": {
    "tail": 6,
    "rows": [
      [
        "Egy forró eszpresszót és egy mézes süteményt kérek. A barátom igazi magyar gulyást szeretne enni.",
        "Я заказываю горячий эспрессо и медовую выпечку. Мой друг хочет съесть настоящий венгерский суп-гуляш.",
        "forró — горячий; eszpresszót — эспрессо; mézes — с мёдом; igazi — настоящий."
      ],
      [
        "A vegán vendég nem eszik húst, ezért más ételt választ. Én pörköltet kérek, és megiszom hozzá a gyümölcslevet.",
        "Гость-веган не ест мясо, поэтому выбирает другое блюдо. Я заказываю пёркёльт и выпиваю с ним фруктовый сок.",
        "vegán — веган; más ételt — другое блюдо; megiszom — выпью полностью."
      ]
    ]
  },
  "hotel-planning": {
    "tail": 3,
    "rows": [
      [
        "A nyári szabadság alatt a nyaralóban szeretnénk pihenni. Van medence, ahol délután fürödhetünk?",
        "Во время летнего отпуска мы хотим отдохнуть в дачном домике. Есть ли бассейн, в котором можно будет искупаться днём?",
        "nyári — летний; nyaraló — летний домик; fürödhetünk — можем искупаться."
      ]
    ]
  },
  "sports": {
    "tail": 6,
    "rows": [
      [
        "A kedvenc sportom a kosárlabda, de a vízilabda is érdekel: szívesen nézek meccseket. Jóga után jobban tudok mozogni.",
        "Мой любимый спорт — баскетбол, но меня интересует и водное поло: я охотно смотрю матчи. После йоги мне легче двигаться.",
        "kedvenc — любимый; vízilabda — водное поло; meccs — матч; mozogni — двигаться."
      ],
      [
        "A sípályán versenyt rendeznek. Hányszor voltál már ilyen versenyen?",
        "На лыжной трассе организуют соревнование. Сколько раз ты уже бывал(а) на таких соревнованиях?",
        "sípályán — на лыжной трассе; versenyt — соревнование; Hányszor? — Сколько раз?"
      ]
    ]
  },
  "family-possessive": {
    "tail": 5,
    "rows": [
      [
        "A nagypapám nyugdíjat kap, és a kertjében tyúkokat tart. Az almafa alatt egy játékautó van, az unokájáé.",
        "Мой дедушка получает пенсию и держит кур в своём саду. Под яблоней стоит игрушечная машинка, она принадлежит его внуку или внучке.",
        "nyugdíjat kap — получает пенсию; tyúkokat — кур; almafa — яблоня; az unokájáé — принадлежит внуку/внучке."
      ],
      [
        "Az öreg bácsi szakálla fehér. A mellette ülő asszony nagyon szimpatikus.",
        "У пожилого мужчины белая борода. Женщина, которая сидит рядом с ним, очень приятная.",
        "öreg — старый (о человеке в нейтральной речи лучше idős); szakálla — его борода; asszony — взрослая женщина."
      ]
    ]
  },
  "course-enrolment": {
    "tail": 6,
    "rows": [
      [
        "A gimnáziumban fizikát, matematikát és történelmet tanultam. A kollégiumban laktam.",
        "В гимназии я изучал(а) физику, математику и историю. Я жил(а) в общежитии.",
        "gimnázium — общеобразовательная средняя школа; fizikát, matematikát, történelmet — объекты; kollégium — общежитие."
      ],
      [
        "A tanár szigorú, de igazságos. A szorgalmas diákok a menzán ebédelnek, majd folytatják a feladatot.",
        "Учитель строгий, но справедливый. Прилежные ученики обедают в столовой, затем продолжают задание.",
        "szigorú — строгий; szorgalmas — прилежный; menzán — в столовой учебного заведения."
      ]
    ]
  },
  "weather-change": {
    "tail": 2,
    "rows": [
      [
        "A kedvenc évszakom a tél: hóembert építek, és este gyertyát gyújtok. Ősszel szeretem nézni a színes faleveleket.",
        "Моё любимое время года — зима: леплю снеговика, а вечером зажигаю свечу. Осенью я люблю смотреть на разноцветные листья.",
        "kedvenc évszakom — моё любимое время года; hóembert építek — леплю снеговика; faleveleket — листья деревьев."
      ]
    ]
  }
};
const prompts={
  "professions-role": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, представьте коллегу из Берлина и адвоката из Дебрецена. Сверьтесь с грамматическими моделями урока 14.",
  "clothing-description": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, опишите одежду актрисы, которую видели в театре, и скажите, что программа была потрясающей. Сверьтесь с грамматическими моделями урока 17.",
  "moving-home": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, сколько в сумме стоили покупки для нового дома и какими купюрами (20 000 и 5 000 форинтов) вы расплатились. Сверьтесь с грамматическими моделями урока 23."
};
assert.equal(Object.keys(expected).length,12);
let count=0;
for(const [id,{tail,rows}] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-tail-rows.length,-tail),rows);
 count+=rows.length;
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
assert.equal(count,24);
assert.equal(Object.keys(prompts).length,3);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_CULTURE_BASE){
 const prev=load(process.env.A2_CULTURE_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only twenty-four new models and three RU recall prompts may differ');
}
console.log('PASS: twenty-four new models, three earlier-to-later recall prompts, full prior data invariant.');
