'use strict';
const SCENES=[
  {
    "id": "appointment",
    "title": "Új időpont",
    "ru": "Перенести запись",
    "context": "У вас запись в парикмахерскую. Во вторник после 16:00 вы работаете. Нужно договориться о другом времени.",
    "transcript": "Jó napot! A keddi, fél ötös időpontja miatt hívom. Szerdán háromkor vagy csütörtökön fél hatkor tudunk új időpontot adni. Melyik lenne jobb önnek?",
    "tr": "Добрый день! Звоню насчёт вашей записи во вторник на 16:30. Мы можем предложить среду в 15:00 или четверг в 17:30. Что вам больше подходит?",
    "listen": [
      "Какое время предлагают в четверг?",
      "17:30",
      "18:30",
      "15:00",
      "Fél hatkor — в половине шестого, то есть в 17:30. В венгерском fél относится к следующему часу."
    ],
    "choose": [
      "Вы свободны в четверг, но в среду не можете. Какая реплика подходит?",
      "A szerda nem jó, de csütörtökön fél hatkor ráérek.",
      "Szerdán háromkor ráérek, de a csütörtök nem jó.",
      "Csütörtökön hatkor ráérek, ha lehet.",
      "Первый вариант выбирает предложенное время и объясняет, почему среда не подходит. Hatkor — в 18:00, а не в 17:30."
    ],
    "build": {
      "cue": "Соберите: «Я не могу прийти во вторник, потому что работаю». Возможны разные порядки слов.",
      "tiles": [
        "kedden",
        "nem tudok",
        "elmenni",
        ", mert",
        "dolgozom"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3,
          4
        ],
        [
          1,
          2,
          0,
          3,
          4
        ],
        [
          1,
          0,
          2,
          3,
          4
        ]
      ],
      "note": "Оба порядка естественны: Kedden nem tudok elmenni, mert dolgozom. / Nem tudok elmenni kedden, mert dolgozom."
    },
    "write": [
      "Напишите короткое сообщение в салон. Объясните, почему не придёте во вторник, предложите четверг в 17:30 и попросите подтвердить новую запись.",
      [
        "Названа причина: вы работаете.",
        "Предложено новое время: четверг, 17:30.",
        "Есть просьба подтвердить запись."
      ],
      "Jó napot kívánok! Kedden nem tudok elmenni, mert dolgozom. Jó lenne a csütörtöki, fél hatos időpont. Kérem, erősítsék meg, hogy ez megfelel. Köszönöm!",
      "Добрый день! Во вторник не смогу прийти, потому что работаю. Подошло бы время в четверг в 17:30. Пожалуйста, подтвердите, что это возможно. Спасибо!"
    ]
  },
  {
    "id": "order",
    "title": "Másik rendelést kaptam",
    "ru": "Получен не тот заказ",
    "context": "Вы заказали два чёрных чехла для телефона. Прислали один синий. Вы хотите получить заказанные товары, а не возврат денег.",
    "transcript": "Sajnálom a tévedést. Ha cserét szeretne, küldje el a rendelési számot és egy fényképet a csomagról. Ha inkább visszakéri a pénzét, jelezze az üzenetben.",
    "tr": "Извините за ошибку. Если хотите обмен, отправьте номер заказа и фото посылки. Если предпочитаете вернуть деньги, напишите об этом.",
    "listen": [
      "Что просят прислать для обмена?",
      "Номер заказа и фотографию посылки.",
      "Только фотографию чехла.",
      "Номер банковской карты и фотографию посылки.",
      "Rendelési szám — номер заказа, fénykép a csomagról — фотография посылки."
    ],
    "choose": [
      "Как сказать, что вы хотите обмен, а не возврат денег?",
      "Nem kérem vissza a pénzt, inkább cserét szeretnék.",
      "Nem kérek cserét, inkább visszakérem a pénzt.",
      "Megkaptam, amit rendeltem, köszönöm.",
      "Inkább cserét szeretnék указывает, что вы предпочитаете обмен."
    ],
    "build": {
      "cue": "Соберите фразу: «Я заказал(а) два чёрных чехла, а получил(а) один синий».",
      "tiles": [
        "két fekete tokot",
        "rendeltem",
        ", de",
        "egy kéket",
        "kaptam"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3,
          4
        ],
        [
          1,
          0,
          2,
          3,
          4
        ],
        [
          0,
          1,
          2,
          4,
          3
        ],
        [
          1,
          0,
          2,
          4,
          3
        ]
      ],
      "note": "После két слово tok остаётся в единственном числе, а -t отмечает дополнение. Egy kéket означает «один синий [чехол]»."
    },
    "write": [
      "Напишите в магазин 2–3 предложения: что заказывали, что пришло и чего вы хотите теперь. Не вводите реальный номер заказа.",
      [
        "Два чёрных чехла в исходном заказе.",
        "Один синий чехол в полученной посылке.",
        "Просьба об обмене, не о возврате."
      ],
      "Két fekete tokot rendeltem, de egy kéket kaptam. Kérem, cseréljék ki a kéket, és küldjék el a két fekete tokot. Köszönöm!",
      "Я заказал(а) два чёрных чехла, но получил(а) один синий. Пожалуйста, замените синий и пришлите два чёрных чехла. Спасибо!"
    ]
  },
  {
    "id": "rental",
    "title": "Üzenet a tulajdonosnak",
    "ru": "Сообщение владельцу квартиры",
    "context": "С утра в квартире нет горячей воды. Вы хотите сообщить об этом владельцу. Завтра вы дома только после 17:00.",
    "transcript": "Köszönöm, hogy szólt. Holnap délután három és öt között tudna jönni a szerelő. Ha az nem jó, péntek reggel nyolckor is ráér.",
    "tr": "Спасибо, что сообщили. Завтра мастер мог бы прийти с трёх до пяти дня. Если это не подходит, он также свободен в пятницу в восемь утра.",
    "listen": [
      "Когда мастер сможет прийти в пятницу?",
      "В 8:00 утра.",
      "Между 15:00 и 17:00.",
      "В 20:00.",
      "Péntek reggel nyolckor — в пятницу в восемь утра. Завтра между тремя и пятью — другой вариант."
    ],
    "choose": [
      "Завтра дома только после 17:00, а в пятницу утром можете. Как ответить?",
      "Holnap csak öt után vagyok otthon. Pénteken reggel nyolckor jó.",
      "Holnap délután háromkor otthon vagyok. Jöjjön akkor!",
      "Pénteken csak este nyolc után érek rá.",
      "Csak öt után — только после пяти. Reggel nyolckor — в восемь утра, не вечером."
    ],
    "build": {
      "cue": "Соберите: «С сегодняшнего утра в квартире нет горячей воды».",
      "tiles": [
        "ma reggel óta",
        "nincs",
        "meleg víz",
        "a lakásban"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3
        ],
        [
          3,
          0,
          1,
          2
        ],
        [
          0,
          3,
          1,
          2
        ],
        [
          1,
          2,
          3,
          0
        ],
        [
          3,
          1,
          2,
          0
        ],
        [
          1,
          2,
          0,
          3
        ]
      ],
      "note": "Óta обозначает начальный момент состояния: ma reggel óta — с сегодняшнего утра. Nincs meleg víz — нет горячей воды."
    },
    "write": [
      "Напишите владельцу: когда началась проблема и какой из двух предложенных вариантов визита подходит. Добавьте вежливую просьбу подтвердить время.",
      [
        "Горячей воды нет с утра.",
        "Подходит пятница, 08:00.",
        "Есть просьба подтвердить время."
      ],
      "Ma reggel óta nincs meleg víz a lakásban. Nekem jó a péntek reggel nyolc óra. Meg tudná erősíteni, hogy akkor jön a szerelő?",
      "С утра в квартире нет горячей воды. Мне подходит пятница, восемь утра. Не могли бы вы подтвердить, что мастер придёт в это время?"
    ]
  },
  {
    "id": "transfer",
    "title": "Átszállás a pályaudvaron",
    "ru": "Пересадка на вокзале",
    "context": "Вы едете в Дьёр. Нужно прибыть до 11:00. На вокзале объявили об изменении.",
    "transcript": "Figyelem! A Győrbe tartó, kilenc óra tíz perces vonat húsz percet késik. A második vágány helyett a negyedik vágányról indul. A következő járat tíz óra öt perckor indul, és tizenegy óra húsz perckor érkezik Győrbe.",
    "tr": "Внимание! Поезд в Дьёр на 9:10 опаздывает на 20 минут. Он отправится с четвёртого пути вместо второго. Следующий рейс отправляется в 10:05 и прибывает в Дьёр в 11:20.",
    "listen": [
      "С какого пути отправится поезд, который задержан?",
      "С четвёртого.",
      "Со второго.",
      "С третьего.",
      "A második helyett a negyedikről — с четвёртого вместо второго. Helyett указывает, что заменили."
    ],
    "choose": [
      "Следующий поезд прибывает в 11:20. Что спросить, чтобы понять, успеете ли вы на задержанном поезде до 11:00?",
      "A késés ellenére megérkezik a vonat Győrbe tizenegy előtt?",
      "A következő vonat tíz óra öt perckor indul?",
      "A vonat a második vágányról indul?",
      "В объявлении не сказано, когда первый поезд прибудет. Megérkezik … tizenegy előtt? — прибудет ли до одиннадцати?"
    ],
    "build": {
      "cue": "Соберите: «Поезд отправляется с четвёртого пути вместо второго».",
      "tiles": [
        "a vonat",
        "a második vágány helyett",
        "a negyedikről",
        "indul"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3
        ],
        [
          1,
          2,
          3,
          0
        ],
        [
          1,
          0,
          2,
          3
        ],
        [
          0,
          2,
          3,
          1
        ],
        [
          2,
          3,
          0,
          1
        ]
      ],
      "note": "A második vágány helyett — вместо второго пути; a negyedikről — с четвёртого. Стандартный порядок выделяет новую информацию перед indul."
    },
    "write": [
      "Напишите коллеге, который ждёт вас в Дьёре. Сообщите о задержке в 20 минут и скажите, что пока не знаете точное время прибытия.",
      [
        "Указана задержка в 20 минут.",
        "Не придумано точное время прибытия.",
        "Сообщение короткое и адресовано коллеге."
      ],
      "Szia! A győri vonat húsz percet késik. Még nem tudom, pontosan mikor érkezem. Írok, ha már tudom.",
      "Привет! Поезд в Дьёр задерживается на двадцать минут. Пока не знаю, когда точно приеду. Напишу, когда узнаю."
    ]
  },
  {
    "id": "pharmacy",
    "title": "A gyógyszertárban",
    "ru": "В аптеке",
    "context": "Вам нужен пластырь. Вы хотите купить небольшую упаковку и узнать цену.",
    "transcript": "Jó napot kívánok! Van kisebb és nagyobb csomag sebtapaszunk. A kisebb csomagban tíz darab van, az ára nyolcszáz forint. A nagyobb csomag húsz darabos, ezerkétszáz forintba kerül.",
    "tr": "Добрый день! У нас есть маленькая и большая упаковки пластырей. В маленькой десять штук, она стоит восемьсот форинтов. В большой двадцать штук, она стоит тысячу двести форинтов.",
    "listen": [
      "Сколько пластырей в маленькой упаковке?",
      "Десять.",
      "Двадцать.",
      "Восемь.",
      "Tíz darab — десять штук."
    ],
    "choose": [
      "Как вежливо попросить маленькую упаковку?",
      "A kisebb csomagot kérem.",
      "A nagyobb csomagot kérem.",
      "Nem kérek sebtapaszt.",
      "Kisebb — меньший; kérem — пожалуйста, мне (при выборе товара)."
    ],
    "build": {
      "cue": "Соберите фразу: «Я хотел(а) бы купить маленькую упаковку».",
      "tiles": [
        "szeretnék",
        "egy kisebb csomagot",
        "venni"
      ],
      "orders": [
        [
          0,
          1,
          2
        ],
        [
          0,
          2,
          1
        ]
      ],
      "note": "Szeretnék egy kisebb csomagot venni. / Szeretnék venni egy kisebb csomagot."
    },
    "write": [
      "Напишите короткое сообщение в аптеку. Спросите, есть ли маленькая упаковка пластырей, сколько она стоит и когда открывается аптека.",
      [
        "Есть вопрос о наличии.",
        "Есть вопрос о цене.",
        "Есть вопрос о времени открытия."
      ],
      "Jó napot kívánok! Van kisebb csomag sebtapaszuk? Mennyibe kerül? Hány órakor nyitnak? Köszönöm szépen!",
      "Добрый день! У вас есть маленькая упаковка пластырей? Сколько она стоит? Во сколько вы открываетесь? Большое спасибо!"
    ]
  },
  {
    "id": "library",
    "title": "Könyvet hosszabbítok",
    "ru": "Продлить срок возврата книги",
    "context": "Вы взяли книгу в библиотеке. Завтра нужно вернуть её, но вы ещё не дочитали. Хотите продлить срок на неделю.",
    "transcript": "A könyvet holnap kell visszahoznia. Ha még senki sem vár rá, egy héttel meghosszabbíthatjuk a határidőt. Ehhez szükségem van az olvasójegye számára.",
    "tr": "Книгу нужно вернуть завтра. Если её ещё никто не ждёт, мы можем продлить срок на неделю. Для этого мне нужен номер вашего читательского билета.",
    "listen": [
      "Что нужно сообщить для продления срока?",
      "Номер читательского билета.",
      "Номер телефона.",
      "Адрес библиотеки.",
      "Az olvasójegy száma — номер читательского билета."
    ],
    "choose": [
      "Вы ещё не дочитали книгу. Как об этом сказать?",
      "Még nem olvastam végig a könyvet.",
      "Már visszahoztam a könyvet.",
      "Holnap veszek egy könyvet.",
      "Még nem + múlt idő: действие ещё не завершено."
    ],
    "build": {
      "cue": "Соберите: «Я хотел(а) бы продлить срок на неделю».",
      "tiles": [
        "egy héttel",
        "szeretném",
        "meghosszabbítani",
        "a határidőt"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3
        ],
        [
          1,
          2,
          3,
          0
        ],
        [
          1,
          0,
          2,
          3
        ]
      ],
      "note": "Egy héttel szeretném meghosszabbítani a határidőt. / Szeretném meghosszabbítani a határidőt egy héttel."
    },
    "write": [
      "Напишите в библиотеку: книгу нужно вернуть завтра, вы ещё не дочитали её и хотите продлить срок на неделю.",
      [
        "Назван срок возврата.",
        "Объяснена причина.",
        "Есть просьба о продлении на неделю."
      ],
      "Jó napot kívánok! Holnap kell visszavinnem a könyvet, de még nem olvastam végig. Szeretném egy héttel meghosszabbítani a határidőt. Lehetséges? Köszönöm!",
      "Добрый день! Завтра мне нужно вернуть книгу, но я ещё не дочитал(а) её. Хотелось бы продлить срок на неделю. Это возможно? Спасибо!"
    ]
  }
];

const root=document.getElementById('lab'), steps=['Понимаю на слух','Выбираю ответ','Составляю фразу','Пишу сам(а)'];
let scene=null, step=0, stats=[], messageAccepted=false, draft='', slow=false;
let playing=null, listeningResult=null;
const listeningLabels={
 audio:'после полного воспроизведения',
 text:'с опорой на текст',
 unavailable:'звук недоступен, полного воспроизведения не было',
 unconfirmed:'до окончания воспроизведения',
 unplayed:'без прослушивания'
};
function el(tag, label='', parent=root, className=''){
 const e=document.createElement(tag);e.textContent=label;if(className)e.className=className;parent.append(e);return e;
}
function btn(label,fn,parent=root,primary=false){
 const e=el('button',label,parent,primary?'primary':'');e.type='button';e.addEventListener('click',fn);return e;
}
function hungarian(tag,content,parent){const n=el(tag,content,parent);n.lang='hu';return n;}
function clear(){
 stopSpeech();root.replaceChildren();
}
function focus(n){n.tabIndex=-1;n.focus();}
function stopSpeech(){
 const old=playing;playing=null;
 if(old&&typeof old.pause==='function')old.pause();
 window.speechSynthesis?.cancel();
}
function femaleClip(text){
 const phrase=text.normalize('NFC').replace(/\s+/gu,' ').trim();
 const m=window.TanuloElevenLabsPilot;
 const path=m?.clips?.[JSON.stringify(['female',phrase])]
  ??(m?.voiceMode==='female-only'?m.clips?.[JSON.stringify(['male',phrase])]:null);
 return typeof path==='string'&&/^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(path)?path:null;
}
function audioFor(text,parent,onPlayback=()=>{}){
 const row=el('div','',parent,'actions');
 const feedback=el('p','',parent,'muted');feedback.setAttribute('role','status');
 const button=btn('🔊 Прослушать',()=>{
  const path=femaleClip(text);
  if(path&&typeof window.Audio==='function'){
   stopSpeech();
   const a=new window.Audio(path);playing=a;a.playbackRate=slow?0.8:1;
   const fail=()=>{
    if(playing!==a)return;
    playing=null;a.pause();onPlayback('unavailable');
    feedback.textContent='Не удалось загрузить запись ElevenLabs. Повторите попытку или откройте текст.';
   };
   a.onerror=fail;
   a.onended=()=>{
    if(playing!==a)return;
    playing=null;feedback.textContent='Запись ElevenLabs прозвучала до конца.';onPlayback('audio');
   };
   feedback.textContent=slow?'ElevenLabs · медленно…':'ElevenLabs · воспроизведение…';
   onPlayback('unconfirmed');
   try{a.play()?.catch(fail);}catch{fail();}
   return;
  }
  if(!('speechSynthesis' in window)||typeof window.SpeechSynthesisUtterance!=='function'){
   onPlayback('unavailable');feedback.textContent='На этом устройстве озвучка недоступна. Ниже можно прочитать текст.';return;
  }
  const voice=window.speechSynthesis.getVoices().find(v=>/^hu(?:[-_]|$)/i.test(v.lang));
  if(!voice){onPlayback('unavailable');feedback.textContent='На устройстве пока нет венгерского голоса. Откройте текст или включите венгерский голос в настройках устройства.';return;}
  stopSpeech();const u=new window.SpeechSynthesisUtterance(text);playing=u;
  u.lang='hu-HU';u.voice=voice;u.rate=slow ? 0.8 : 1;
  u.onend=()=>{if(playing===u){feedback.textContent='Запись прозвучала до конца.';playing=null;onPlayback('audio');}};
  u.onerror=()=>{if(playing===u){feedback.textContent='Не удалось воспроизвести звук. Можно прочитать текст.';playing=null;onPlayback('unavailable');}};
  feedback.textContent=slow?'Запись ElevenLabs пока недоступна. Голос устройства: медленно…':'Запись ElevenLabs пока недоступна. Используется голос устройства…';
  onPlayback('unconfirmed');
  try{window.speechSynthesis.speak(u);}catch{u.onerror();}
 },row);
 const tempo=btn(slow?'Темп: медленный':'Темп: обычный',()=>{
  slow=!slow;tempo.textContent=slow?'Темп: медленный':'Темп: обычный';
  tempo.setAttribute('aria-pressed',String(slow));
 },row);
 tempo.setAttribute('aria-pressed',String(slow));
 return button;
}
function formatTiles(tiles,order){
 const groups=order.map(i=>tiles[i]);
 const line=groups.join(' ').replace(/\s+([,.!?])/gu,'$1');
 if(!line)return '';
 return line[0].toLocaleUpperCase('hu-HU')+line.slice(1)+(groups.length===tiles.length?'.':'');
}
function shuffled(list){
 const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;
}
function showMenu(){
 clear();
 const h=el('h2','Выберите ситуацию');
 el('p','Послушайте собеседника, ответьте в нужной ситуации и напишите короткое сообщение.');
 const cards=el('div','',root,'options scenes');
 for(const item of SCENES){
  const b=btn(item.ru,()=>start(item),cards);
  hungarian('small',item.title,b);el('small',item.context,b);
 }
 el('p','Четыре задания на ситуацию. Регистрация не нужна. Текст сообщения не отправляется и не сохраняется после выхода.',root,'muted');
 focus(h);
}
function start(s){scene=s;step=0;stats=[];listeningResult=null;messageAccepted=false;draft='';showStep();}
function next(parent){
 const b=btn(step===3?'Результат':'Дальше →',()=>{step++;if(step===4)showResult();else showStep();},parent,true);
 focus(b);
}
function showStep(){
 clear();const h=el('h2',scene.ru);
 el('p',scene.context,root,'context');
 el('p','Шаг '+(step+1)+' из 4 · '+steps[step],root,'muted');
 const bar=el('progress');bar.max=4;bar.value=step;bar.setAttribute('aria-label','Выполнено шагов');
 if(step===0)askChoice(scene.listen,true);
 else if(step===1)askChoice(scene.choose,false);
 else if(step===2)askTiles();
 else askMessage();
 const footer=el('div','',root,'actions');btn('Выбрать другую ситуацию',()=>{if(window.confirm('Выйти из этой ситуации? Текущие ответы не сохранятся.'))showMenu();},footer);
 focus(h);
}
const sentenceTranslations={
  "appointment": [
    [
      "Jó napot!",
      "Добрый день!"
    ],
    [
      "A keddi, fél ötös időpontja miatt hívom.",
      "Звоню насчёт вашей записи во вторник на 16:30."
    ],
    [
      "Szerdán háromkor vagy csütörtökön fél hatkor tudunk új időpontot adni.",
      "Мы можем предложить среду в 15:00 или четверг в 17:30."
    ],
    [
      "Melyik lenne jobb önnek?",
      "Что вам больше подходит?"
    ]
  ],
  "order": [
    [
      "Sajnálom a tévedést.",
      "Извините за ошибку."
    ],
    [
      "Ha cserét szeretne, küldje el a rendelési számot és egy fényképet a csomagról.",
      "Если хотите обмен, отправьте номер заказа и фото посылки."
    ],
    [
      "Ha inkább visszakéri a pénzét, jelezze az üzenetben.",
      "Если предпочитаете вернуть деньги, напишите об этом."
    ]
  ],
  "rental": [
    [
      "Köszönöm, hogy szólt.",
      "Спасибо, что сообщили."
    ],
    [
      "Holnap délután három és öt között tudna jönni a szerelő.",
      "Завтра мастер мог бы прийти с трёх до пяти дня."
    ],
    [
      "Ha az nem jó, péntek reggel nyolckor is ráér.",
      "Если это не подходит, он также свободен в пятницу в восемь утра."
    ]
  ],
  "transfer": [
    [
      "Figyelem!",
      "Внимание!"
    ],
    [
      "A Győrbe tartó, kilenc óra tíz perces vonat húsz percet késik.",
      "Поезд в Дьёр на 9:10 опаздывает на 20 минут."
    ],
    [
      "A második vágány helyett a negyedik vágányról indul.",
      "Он отправится с четвёртого пути вместо второго."
    ],
    [
      "A következő járat tíz óra öt perckor indul, és tizenegy óra húsz perckor érkezik Győrbe.",
      "Следующий рейс отправляется в 10:05 и прибывает в Дьёр в 11:20."
    ]
  ],
  "pharmacy": [
    [
      "Jó napot kívánok!",
      "Добрый день!"
    ],
    [
      "Van kisebb és nagyobb csomag sebtapaszunk.",
      "У нас есть маленькая и большая упаковки пластырей."
    ],
    [
      "A kisebb csomagban tíz darab van, az ára nyolcszáz forint.",
      "В маленькой десять штук, она стоит восемьсот форинтов."
    ],
    [
      "A nagyobb csomag húsz darabos, ezerkétszáz forintba kerül.",
      "В большой двадцать штук, она стоит тысячу двести форинтов."
    ]
  ],
  "library": [
    [
      "A könyvet holnap kell visszahoznia.",
      "Книгу нужно вернуть завтра."
    ],
    [
      "Ha még senki sem vár rá, egy héttel meghosszabbíthatjuk a határidőt.",
      "Если её ещё никто не ждёт, мы можем продлить срок на неделю."
    ],
    [
      "Ehhez szükségem van az olvasójegye számára.",
      "Для этого мне нужен номер вашего читательского билета."
    ]
  ]
};
function renderSentencePairs(parent,pairs){
 for(const [hu,ru] of pairs){
  const row=el('div','',parent,'sentence-pair');
  hungarian('p',hu,row);
  const translation=el('details','',row,'sentence-translation');
  el('summary','Показать русский перевод',translation).lang='ru';
  el('p',ru,translation).lang='ru';
 }
}
function renderTranscriptLines(parent,scene){renderSentencePairs(parent,sentenceTranslations[scene.id]);}
function renderModelLines(parent,model,translation){
 const split=text=>text.trim().split(/(?<=[.!?])\s+/u);
 const hu=split(model),ru=split(translation);
 // Never pair unrelated sentences if a future author changes one language only.
 if(hu.length!==ru.length){renderSentencePairs(parent,[[model,translation]]);return;}
 renderSentencePairs(parent,hu.map((sentence,index)=>[sentence,ru[index]]));
}
function askChoice(card,listen){
 const [question,answer,w1,w2,note]=card;let errors=0,done=false,usedText=false,playback='unplayed',firstSource=null;
 const prompt=el('h3',question);prompt.id='task-question';
 if(listen){
  el('p','Чтобы получить балл за аудирование, дослушайте запись до конца и ответьте с первого раза, не открывая текст.',root,'muted');
  audioFor(scene.transcript,root,state=>{if(!done&&playback!=='audio')playback=state;});
 }
 const d=el('details');el('summary',listen?'Открыть текст и перевод':'Вспомнить реплику собеседника',d);
 renderTranscriptLines(d,scene);
 if(listen)d.addEventListener('toggle',()=>{if(d.open&&!done)usedText=true;});
 const row=el('div','',root,'options');row.setAttribute('aria-labelledby','task-question');
 const feedback=el('div','',root,'feedback');feedback.setAttribute('role','status');
 let choices=[];
 for(const text of shuffled([answer,w1,w2])){
  const b=btn(text,()=>{
   if(done)return;
   if(listen&&firstSource===null)firstSource=usedText||d.open?'text':playback;
   if(text===answer){
    done=true;
    if(listen){
     const point=!errors&&firstSource==='audio';
     listeningResult={source:firstSource,point,retry:errors>0};
     stats.push(point);
     feedback.textContent='Верно. '+(errors?'После подсказки: балл за аудирование не начислен. ':
      'Первый ответ: '+listeningLabels[firstSource]+'. ')+note;
    }else{
     stats.push(!errors);
     feedback.textContent='Верно. '+note;
    }
    b.classList.add('correct');choices.forEach(x=>x.disabled=true);
    next(root);
   }else{
    errors++;b.disabled=true;feedback.textContent='Пока не подходит. '+note+' Выберите ещё раз.';
    choices.find(x=>!x.disabled)?.focus();
   }
  },row);
  if(!listen)b.lang='hu';choices.push(b);
 }
}
function askTiles(){
 const {cue,tiles,orders,note}=scene.build;
 el('h3',cue);
 let state=[], errors=0,done=false;
 const line=hungarian('p','',root);line.className='assembled';line.setAttribute('aria-live','polite');
 const row=el('div','',root,'tiles');
 const buttons=[];
 function render(){
  line.textContent=formatTiles(tiles,state);
  buttons.forEach(([i,b])=>b.disabled=state.includes(i)||done);
 }
 const feedback=el('div','',root,'feedback');feedback.setAttribute('role','status');
 const tools=el('div','',root,'actions');
 const undo=btn('Убрать последнюю карточку',()=>{state.pop();feedback.textContent='';render();},tools);
 const reset=btn('Начать заново',()=>{state=[];feedback.textContent='';render();},tools);
 const check=btn('Проверить фразу',()=>{
  if(done)return;
  if(state.length!==tiles.length){feedback.textContent='Используйте все карточки.';return;}
  if(orders.some(order=>order.every((n,i)=>n===state[i]))){
   done=true;stats.push(errors===0);feedback.textContent='Подходит. '+note;
   check.disabled=undo.disabled=reset.disabled=show.disabled=true;render();
   audioFor(line.textContent,root);next(root);
  }else{
   errors++;feedback.textContent='Этот порядок не совпал с вариантами задания. '+note+' Можно переставить карточки или посмотреть образец.';
  }
 },tools,true);
 const show=btn('Показать образец',()=>{
  if(done)return;
  done=true;stats.push(false);state=[...orders[0]];render();
  check.disabled=undo.disabled=reset.disabled=show.disabled=true;
  feedback.textContent='Один из вариантов. '+note;
  audioFor(line.textContent,root);next(root);
 },tools);
 for(const i of shuffled(tiles.map((_,j)=>j))){
  const b=btn(tiles[i],()=>{if(done||state.includes(i))return;state.push(i);feedback.textContent='';render();if(state.length===tiles.length)check.focus();else buttons.find(([,other])=>!other.disabled)?.[1].focus();},row);
  b.lang='hu';buttons.push([i,b]);
 }
}
function askMessage(){
 const [question,criteria,model,tr]=scene.write;
 el('h3',question);
 const label=el('label','Ваше сообщение на венгерском:');label.htmlFor='message';
 const input=el('textarea');input.id='message';input.lang='hu';input.maxLength=800;
 const accents=el('div','',root,'actions accents');accents.setAttribute('aria-label','Венгерские буквы');
 for(const c of 'áéíóöőúüű')btn(c,()=>{
  if(input.readOnly)return;
  const from=input.selectionStart??input.value.length, to=input.selectionEnd??from;
  if(input.value.length-(to-from)>=800)return;
  input.setRangeText(c,from,to,'end');input.focus();
 },accents);
 const feedback=el('div','',root,'feedback');feedback.setAttribute('role','status');
 const check=btn('Сравнить с образцом',()=>{
  if(!input.value.trim()){feedback.textContent='Сначала попробуйте написать хотя бы одну фразу.';input.focus();return;}
  reveal(true);
 },root,true);
 const skip=btn('Пока только посмотреть образец',()=>reveal(false));
 function reveal(attempted){
  if(check.disabled)return;
  messageAccepted=attempted;draft=attempted?input.value.trim():'';input.readOnly=true;check.disabled=skip.disabled=true;
  for(const b of accents.querySelectorAll('button'))b.disabled=true;
  feedback.textContent='Открыт образец. Ваш вариант может отличаться. Проверьте, все ли детали вы передали.';
  const group=el('div','',root,'checklist');group.setAttribute('aria-label','Самопроверка');
  for(const item of criteria){
   const label=el('label','',group);const box=el('input','',label);box.type='checkbox';el('span',item,label);
  }
  const block=el('blockquote','',root,'model-reading');renderModelLines(block,model,tr);
  audioFor(model,root);next(root);
 }
}
function showResult(){
 clear();
 const h=el('h2','Ситуация завершена');
 el('p',scene.ru,root,'muted');
 if(listeningResult){
  const {source,point,retry}=listeningResult;
  el('p','Аудирование: '+(point?'1 / 1':'0 / 1')+'. Первый ответ: '+listeningLabels[source]+(retry?'; задание завершено после подсказки.':'.'));
 }
 el('p','Остальные задания, решённые с первого раза: '+stats.slice(1).filter(Boolean).length+' / 2.');
 el('p',messageAccepted?'Свободное сообщение: вы сравнили свой ответ с образцом.':'Свободное сообщение: вы посмотрели образец без своего ответа.');
 el('p','Свободное сообщение не оценивается автоматически. Можно также произнести фразы вслух для тренировки.');
 if(draft){const review=el('details');el('summary','Снова посмотреть свой текст и образец',review);el('h3','Ваш текст',review);hungarian('p',draft,review);el('h3','Один из возможных вариантов',review);renderModelLines(el('div','',review,'model-review'),scene.write[2],scene.write[3]);}
 const row=el('div','',root,'actions');const current=scene;
 btn('Выбрать другую ситуацию',showMenu,row,true);btn('Повторить эту ситуацию',()=>start(current),row);focus(h);
}
const current=SCENES.find(s=>s.id===new URLSearchParams(location.search).get('scene'));
if(current)start(current);else showMenu();
