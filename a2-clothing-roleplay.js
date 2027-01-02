(() => {
  'use strict';
  const lines = [
    ['Ezt a kéket ajánlom. Most akciós.','Рекомендую вот эту синюю модель. Сейчас она со скидкой.','3be1abd849c0786f27d872f43472eb85'],
    ['Felpróbálhatom?','Можно примерить?','08480577fac7a78ab75a30dd132aa5dd'],
    ['Persze, a próbafülke ott van jobbra.','Конечно, примерочная справа.','60bc00d981a3418e4447b25eb68ae77b'],
    ['Sajnos egy kicsit szűk. Van nagyobb méret?','К сожалению, немного тесно. Есть размер побольше?','5c9f343221c1c1cd8d690fb9812f980e'],
    ['Igen, itt a negyvennégyes.','Да, вот 44-й размер.','4286555bc7adaa3be3a44e0681417144'],
    ['Nem, köszönöm.','Нет, спасибо.','75bff52935e2c6ae3026166bf4d326f7'],
    ['Rendben, megveszem. Kártyával fizethetek?','Хорошо, я куплю. Можно оплатить картой?','556a724961f76002591d54d8b0539c71'],
    ['Természetesen. Tessék, itt a blokk.','Конечно. Вот ваш чек.','6d1047b4b66d48bf277b1f2172ed44b9']
  ];
  const scenes = [
    {title:'Продавец предлагает вещь', lines:[[0,'Продавец']], choices:[[1,1],[5,4]]},
    {title:'После примерки', lines:[[1,'Вы'],[2,'Продавец']], hint:'Вещь тесная. Попросите размер побольше или откажитесь.', choices:[[3,2],[5,4]]},
    {title:'Размер подошёл?', lines:[[3,'Вы'],[4,'Продавец']], hint:'Решите, купить вещь или отказаться.', choices:[[6,3],[5,4]]},
    {title:'Покупка завершена', lines:[[6,'Вы'],[7,'Продавец']], hint:'Вы попросили другой размер и вежливо спросили, можно ли оплатить картой.'},
    {title:'Вы вежливо отказались', lines:[[5,'Вы']], hint:'Отказ — тоже удачный исход разговора. Вы ничего не обязаны покупать.'}
  ];
  const parcelLines = [
    ['Szeretnék átvenni egy csomagot.','Я хотел(а) бы забрать посылку.','b950ffa631037e45af32a56e45540ba5'],
    ['Megmutatná a kódot?','Не могли бы вы показать код?','a4b5848ed446bd6036863f0724e79e6e'],
    ['Mutatom az üzenetet.','Я покажу сообщение.','3c2aa3854a358fabecbc36d83de98923'],
    ['Elég a telefonomon megmutatni?','Достаточно показать на телефоне?','76ca9ffe47727e6b2a89e0edfde40831'],
    ['Igen, utána itt írjon alá.','Да, потом распишитесь здесь.','d2f71848a01889c0474b336a15e70d93'],
    ['Itt írok alá.','Я распишусь здесь.','9720263bec82d319bb77788384a8ec78'],
    ['Köszönöm szépen.','Большое спасибо.','e1fd36effa445b206d0af89d50e11c63']
  ];
  const parcelScenes = [
    {title:'Сотрудник просит показать код', lines:[[0,'Вы'],[1,'Сотрудник']], hint:'Можно показать сообщение или сначала уточнить, достаточно ли экрана телефона.', choices:[[2,1],[3,2]], next:['Выберите одну из двух реплик.','Válassz a két válasz közül.']},
    {title:'Сообщение показано', lines:[[2,'Вы'],[4,'Сотрудник']], hint:'Вы показали код. В этой сцене осталось расписаться.', choices:[[5,3]], next:['Выберите фразу о подписи.','Válaszd az aláírásról szóló mondatot.']},
    {title:'Сотрудник ответил на ваш вопрос', lines:[[3,'Вы'],[4,'Сотрудник']], hint:'В этой сцене код можно показать на телефоне. Покажите сообщение.', choices:[[2,1]], next:['Выберите фразу о сообщении.','Válaszd az üzenet megmutatásáról szóló mondatot.']},
    {title:'Посылка получена', lines:[[5,'Вы'],[6,'Вы']], hint:'Вы показали код и расписались. Попробуйте другой путь: показать сообщение сразу или сперва задать вопрос.', next:['Если хотите, сыграйте другой вариант.','Ha szeretnéd, próbáld ki a másik változatot.']}
  ];
  const appointmentLines = [
    ['Módosíthatjuk a keddi időpontot?','Можем перенести встречу, назначенную на вторник?','dc082889d86f8daf199bfb3fa501e702'],
    ['Mikor ér rá szerdán?','Когда вы свободны в среду?','0a2f7bf0f4213e99ca00259e8a027a94'],
    ['Kettőtől négyig ráérek.','Я свободен (свободна) с двух до четырёх.','7c12bbd856f758bceb066de050880f4c'],
    ['Délután ráérek.','После обеда я свободен (свободна).','0d9f544fd1e7f0b56883cd0f40ec1fe7'],
    ['Mikor?','А когда именно?','81d2ff7d4d1fd1f294e089309f2e8c6d'],
    ['Akkor találkozzunk háromkor!','Тогда встретимся в три!','6dbdd3e04e3af6d14a25253a226d60e3'],
    ['Rendben.','Хорошо.','57452f34dc80e0c640eee6d6ce204671']
  ];
  const appointmentScenes = [
    {title:'Переносим встречу со вторника на среду',lines:[[0,'Вы'],[1,'Собеседник']],hint:'Назовите точный интервал или скажите, что свободны после обеда.',choices:[[2,1],[3,2]],next:['Выберите, как сообщить, когда вы свободны.','Válaszd ki, hogyan mondanád meg, mikor érsz rá.']},
    {title:'Предложено точное время встречи',lines:[[2,'Вы'],[5,'Собеседник']],hint:'Три часа входят в ваш интервал с двух до четырёх. Подтвердите время встречи.',choices:[[6,3]],next:['Подтвердите встречу в три часа.','Erősítsd meg a háromórás találkozót.']},
    {title:'Собеседник просит уточнить время',lines:[[3,'Вы'],[4,'Собеседник']],hint:'«После обеда» — это ещё не точное время. Назовите интервал, когда вы свободны.',choices:[[2,1]],next:['Выберите фразу «с двух до четырёх».','Válaszd a „kettőtől négyig” kifejezést.']},
    {title:'Договорились: в среду в три',lines:[[6,'Вы']],hint:'Kettőtől négyig — интервал «с двух до четырёх», háromkor — точное время «в три». Это разные ответы на вопросы «когда вы свободны?» и «во сколько встречаемся?».',next:['Если хотите, попробуйте другой путь.','Ha szeretnéd, próbáld ki a másik utat.']}
  ];
  const roleplays={
    clothes:{panelId:'a2ClothingRoleplay',lines,scenes,label:'в магазине одежды',goal:'Примерьте вещь, спросите размер и примите решение.'},
    parcel:{panelId:'a2ParcelRoleplay',lines:parcelLines,scenes:parcelScenes,label:'получение посылки',goal:'Покажите код или уточните, можно ли показать его на телефоне.'},
    appointment:{panelId:'a2AppointmentRoleplay',lines:appointmentLines,scenes:appointmentScenes,label:'перенос встречи',goal:'Перенесите встречу на среду и договоритесь о точном времени.'}
  };
  const make=(tag,text,lang)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(lang)e.lang=lang;return e};
  const action=(text,fn,lang)=>{const b=make('button',text,lang);b.type='button';b.onclick=fn;b.style.cssText='min-height:44px;max-width:100%;white-space:normal;overflow-wrap:anywhere';return b};
  // Short, delayed productive retrieval: previous lexical choice/context → new situation.
  // Existing lesson gates, roleplay/audio, scoring and learner storage are untouched.
  const transferRecall = {
  "new-colleague": {
    "lesson": 14,
    "title": "Знакомство на новой работе",
    "prompt": "Коллега объясняет, как оформить документы. Спросите, когда принимают посетителей и что нужно сделать сначала: взять талон или заполнить бланк.",
    "hu": "Mikor van ügyfélfogadás? Előbb sorszámot kell húznom, vagy ki kell töltenem az űrlapot?",
    "ru": "Когда принимают посетителей? Мне сначала нужно взять талон электронной очереди или заполнить бланк?",
    "why": "Уточните порядок действий; kell + инфинитив, а при личной необходимости — húznom / töltenem.",
    "anchors": [
      [
        1015,
        5,
        "ügyfélfogadás",
        "ügyfélfogadás"
      ],
      [
        1016,
        5,
        "sorszámot húz",
        "sorszámot kell húznom"
      ],
      [
        1017,
        5,
        "űrlapot kitölt",
        "ki kell töltenem az űrlapot"
      ]
    ]
  },
  "neighbourhood": {
    "lesson": 16,
    "title": "Перед заселением",
    "prompt": "Вы осматриваете съёмную квартиру. Узнайте, можно ли посмотреть договор аренды, договориться о дате заселения и уточнить ежемесячную плату за содержание дома.",
    "hu": "Megnézhetem a lakásbérleti szerződést? Megbeszélhetnénk a beköltözési dátumot? Mennyi a közös költség havonta?",
    "ru": "Могу я посмотреть договор аренды квартиры? Не могли бы мы договориться о дате заселения? Сколько составляет ежемесячная плата за содержание дома?",
    "why": "Три вежливых вопроса. szerződést, dátumot — винительный падеж; közös költség — не обязательно коммунальные расходы.",
    "anchors": [
      [
        1044,
        2,
        "lakásbérleti szerződés",
        "lakásbérleti szerződést"
      ],
      [
        1049,
        2,
        "beköltözési dátum",
        "beköltözési dátumot"
      ],
      [
        1050,
        2,
        "közös költség",
        "közös költség"
      ]
    ]
  },
  "technology": {
    "lesson": 20,
    "title": "Уточнение данных в онлайн-форме",
    "prompt": "Вы не уверены, правильно ли поняли вопрос в анкете. Сообщите, что, возможно, неправильно его поняли, и попросите уточнить один пункт.",
    "hu": "Nem vagyok benne biztos, hogy jól értettem. Lehet, hogy félreértettem a kérdést. Szeretnék pontosítani egy adatot.",
    "ru": "Я не уверен(а), что правильно понял(а). Возможно, я неправильно понял(а) вопрос. Я хотел(а) бы уточнить один пункт.",
    "why": "nem vagyok benne biztos — выражение неуверенности; félre- указывает на ошибку понимания; szeretnék + инфинитив.",
    "anchors": [
      [
        1194,
        1,
        "nem vagyok benne biztos",
        "Nem vagyok benne biztos"
      ],
      [
        1180,
        13,
        "félreért valamit",
        "félreértettem a kérdést"
      ],
      [
        1181,
        13,
        "pontosít egy adatot",
        "pontosítani egy adatot"
      ]
    ]
  },
  "travel-personal": {
    "lesson": 25,
    "title": "Рассказ о дороге",
    "prompt": "Расскажите попутчику, что из-за пробки вы поздно приехали на вокзал, но успели на поезд. Скажите, что показали контролёру билет на телефоне.",
    "hu": "A forgalmi dugó miatt későn értem a vasútállomásra, de elértem a vonatot. A jegyellenőrnek a telefonomon mutattam meg a jegyemet.",
    "ru": "Из-за пробки я поздно приехал(а) на железнодорожный вокзал, но успел(а) на поезд. Я показал(а) контролёру билет на телефоне.",
    "why": "miatt — из-за; vasútállomásra — направление; jegyellenőrnek — кому показали билет.",
    "anchors": [
      [
        1088,
        7,
        "forgalmi dugó",
        "forgalmi dugó"
      ],
      [
        908,
        7,
        "vasútállomás",
        "vasútállomásra"
      ],
      [
        1085,
        7,
        "jegyellenőr",
        "jegyellenőrnek"
      ]
    ]
  },
  "professions-role": {
    "lesson": 26,
    "title": "Собеседование",
    "prompt": "На собеседовании скажите, что для вас важен гибкий график, и вежливо спросите о месячной зарплате.",
    "hu": "Fontos nekem a rugalmas munkaidő. Mennyi a havi fizetés ennél a cégnél?",
    "ru": "Для меня важен гибкий график. Какая месячная зарплата в этой компании?",
    "why": "fontos nekem — важно для меня; fizetés здесь зарплата, не оплата покупки.",
    "anchors": [
      [
        249,
        2,
        "fontos",
        "Fontos"
      ],
      [
        1132,
        14,
        "rugalmas munkaidő",
        "rugalmas munkaidő"
      ],
      [
        235,
        14,
        "fizetés",
        "fizetés"
      ]
    ]
  },
  "restaurant-order": {
    "lesson": 29,
    "title": "Выбираем обед",
    "prompt": "Перед заказом скажите официанту, что не любите острую еду. Спросите, свежий ли салат, и можно ли попробовать суп.",
    "hu": "Nem szeretem az erős ételeket. Friss a saláta? Megkóstolhatom a levest?",
    "ru": "Я не люблю острые блюда. Салат свежий? Можно попробовать суп?",
    "why": "erős об еде — острый; megkóstolhatom — могу попробовать именно этот суп (определённое спряжение).",
    "anchors": [
      [
        177,
        23,
        "erős",
        "erős ételeket"
      ],
      [
        261,
        6,
        "friss",
        "Friss"
      ],
      [
        455,
        6,
        "kóstol",
        "Megkóstolhatom"
      ]
    ]
  },
  "hotel-planning": {
    "lesson": 32,
    "title": "В гостинице после перелёта",
    "prompt": "Вы приехали в гостиницу после перелёта. Сообщите, что вчера забронировали номер; большой чемодан сдали в багаж, с собой только ручная кладь.",
    "hu": "Tegnap foglaltam egy szobát. A nagy poggyászt feladtam, csak a kézipoggyászom van nálam.",
    "ru": "Вчера я забронировал(а) номер. Большой багаж я сдал(а), у меня с собой только ручная кладь.",
    "why": "foglaltam — прошедшее время; poggyászt felad — сдавать багаж; nálam van — у меня с собой.",
    "anchors": [
      [
        242,
        3,
        "foglal",
        "foglaltam"
      ],
      [
        1096,
        25,
        "poggyászt felad",
        "poggyászt feladtam"
      ],
      [
        1097,
        25,
        "kézipoggyász",
        "kézipoggyászom"
      ]
    ]
  },
  "library": {
    "lesson": 35,
    "title": "Вход в личный кабинет библиотеки",
    "prompt": "Чтобы продлить книгу, вам нужно войти в электронный кабинет. Скажите, что хотите восстановить забытый пароль, и спросите, нужно ли загрузить файл и обновить приложение.",
    "hu": "Szeretném visszaállítani az elfelejtett jelszavamat. Fel kell töltenem egy fájlt? Előbb frissítsem az alkalmazást?",
    "ru": "Я хотел(а) бы восстановить забытый пароль. Мне нужно загрузить файл? Сначала обновить приложение?",
    "why": "При kell приставка fel отделяется; frissítsem — вопрос, следует ли мне обновить конкретное приложение.",
    "anchors": [
      [
        1154,
        20,
        "elfelejtett jelszó",
        "elfelejtett jelszavamat"
      ],
      [
        1152,
        20,
        "fájlt feltölt",
        "Fel kell töltenem egy fájlt"
      ],
      [
        1160,
        20,
        "alkalmazást frissít",
        "frissítsem az alkalmazást"
      ]
    ]
  },
  "moving-home": {
    "lesson": 37,
    "title": "Свет в новой квартире",
    "prompt": "После переезда включили свет на кухне, но в прихожей он не работает. Сообщите, что перед выходом выключите свет на кухне и позвоните электрику.",
    "hu": "Felkapcsoltam a villanyt a konyhában, de az előszobában nem működik a világítás. Indulás előtt lekapcsolom a konyhai villanyt, és felhívom a villanyszerelőt.",
    "ru": "Я включил(а) свет на кухне, но в прихожей освещение не работает. Перед выходом выключу свет на кухне и позвоню электрику.",
    "why": "felkapcsol — включить; lekapcsol — выключить. Ситуация языковая: ремонт выполняет специалист.",
    "anchors": [
      [
        214,
        8,
        "felkapcsolja (kapcsol) a villanyt",
        "Felkapcsoltam a villanyt"
      ],
      [
        495,
        15,
        "lekapcsolja (kapcsol) a villanyt",
        "lekapcsolom a konyhai villanyt"
      ],
      [
        932,
        8,
        "villanyszerelő",
        "villanyszerelőt"
      ]
    ]
  },
  "course-enrolment": {
    "lesson": 38,
    "title": "Онлайн-занятие",
    "prompt": "Расскажите преподавателю, что ходите на курсы два раза в неделю. Попросите поделиться экраном и объяснить пример ещё раз.",
    "hu": "Hetente kétszer járok tanfolyamra. Meg tudná osztani a képernyőt? Elmagyarázná még egyszer a példát?",
    "ru": "Я хожу на курсы два раза в неделю. Не могли бы вы поделиться экраном? Не могли бы вы ещё раз объяснить пример?",
    "why": "jár valahová — регулярно ходить куда-либо; meg tudná osztani и elmagyarázná — вежливые просьбы.",
    "anchors": [
      [
        375,
        14,
        "jár",
        "járok tanfolyamra"
      ],
      [
        1157,
        20,
        "képernyőt megoszt",
        "Meg tudná osztani a képernyőt"
      ],
      [
        1176,
        11,
        "elmagyaráz valamit",
        "Elmagyarázná még egyszer a példát"
      ]
    ]
  },
  "directions": {
    "lesson": 41,
    "title": "Успеть на поезд",
    "prompt": "Вы уже забронировали билет, но поезд отправляется раньше, чем ожидали. Скажите, что вам нужно спешить, и спросите, в какой стороне третий путь.",
    "hu": "Már lefoglaltam a jegyet, de a vonat hamarabb indul, mint gondoltam. Sietnem kell. Merre van a harmadik vágány?",
    "ru": "Я уже забронировал(а) билет, но поезд отправляется раньше, чем я думал(а). Мне нужно спешить. В какой стороне третий путь?",
    "why": "hamarabb — раньше; sietnem kell — мне нужно спешить; lefoglaltam — забронировал(а) конкретный билет.",
    "anchors": [
      [
        490,
        25,
        "lefoglal (foglal)",
        "lefoglaltam a jegyet"
      ],
      [
        303,
        28,
        "hamarabb",
        "hamarabb"
      ],
      [
        734,
        28,
        "siet",
        "Sietnem"
      ]
    ]
  },
  "rules": {
    "lesson": 43,
    "title": "Условия аренды",
    "prompt": "Прежде чем подписать договор, уточните размер ежемесячной арендной платы и коммунальных расходов. Спросите, где находятся счётчики.",
    "hu": "Mielőtt aláírom a szerződést, szeretném tudni, mennyi a havi bérleti díj és a rezsiköltség. Hol vannak a közműórák?",
    "ru": "Прежде чем подписать договор, я хотел(а) бы знать, сколько составляют ежемесячная арендная плата и коммунальные расходы. Где находятся счётчики?",
    "why": "bérleti díj — арендная плата, rezsiköltség — коммунальные расходы; közműórák — счётчики (множественное число).",
    "anchors": [
      [
        1045,
        37,
        "szerződést aláír",
        "aláírom a szerződést"
      ],
      [
        1046,
        37,
        "havi bérleti díj",
        "havi bérleti díj"
      ],
      [
        1047,
        37,
        "rezsiköltség",
        "rezsiköltség"
      ],
      [
        1051,
        37,
        "közműóra",
        "közműórák"
      ]
    ]
  },
  "shopping-online": {
    "lesson": 44,
    "title": "Отправка посылки",
    "prompt": "Вы хотите отправить подарок. Узнайте стоимость ускоренной доставки, можно ли здесь указать адрес доставки и когда доставят посылку.",
    "hu": "Csomagot szeretnék feladni. Mennyibe kerül a gyorsított szállítás? Megadhatom itt a kézbesítési címet? Mikor kézbesítik a csomagot?",
    "ru": "Я хотел(а) бы отправить посылку. Сколько стоит ускоренная доставка? Можно здесь указать адрес доставки? Когда доставят посылку?",
    "why": "feladni — отправлять, kézbesíteni — доставлять получателю. Не путайте эти действия; címet — винительный падеж.",
    "anchors": [
      [
        982,
        4,
        "csomagot felad",
        "Csomagot szeretnék feladni"
      ],
      [
        983,
        4,
        "gyorsított szállítás",
        "gyorsított szállítás"
      ],
      [
        1039,
        4,
        "kézbesítési cím",
        "kézbesítési címet"
      ],
      [
        1040,
        4,
        "csomagot kézbesít",
        "kézbesítik a csomagot"
      ]
    ]
  },
  "help-neighbour": {
    "lesson": 45,
    "title": "Просьба о помощи с заказом",
    "prompt": "Сосед помогает вам позвонить в службу поддержки. Попросите помочь с звонком; затем подайте жалобу и вежливо попросите сотрудника предложить решение.",
    "hu": "Segítenél felhívni az ügyfélszolgálatot? Panaszt szeretnék tenni. Tudna megoldást javasolni?",
    "ru": "Ты мог(ла) бы помочь мне позвонить в службу поддержки? Я хотел(а) бы подать жалобу. Не могли бы вы предложить решение?",
    "why": "Segítenél — обращение к соседу на ты; tudna — вежливое обращение к сотруднику. panaszt tenni — подать жалобу.",
    "anchors": [
      [
        1072,
        42,
        "ügyfélszolgálatot felhív",
        "felhívni az ügyfélszolgálatot"
      ],
      [
        1073,
        42,
        "panaszt tesz",
        "Panaszt szeretnék tenni"
      ],
      [
        1074,
        42,
        "megoldást javasol",
        "megoldást javasolni"
      ]
    ]
  },
  "a2-recap": {
    "lesson": 46,
    "title": "Обсуждение курса",
    "prompt": "На встрече группы вы хотите высказать мнение о курсе. Согласитесь с предложением и объясните почему: вам нужно больше разговорной практики.",
    "hu": "Szeretnék véleményt mondani. Egyetértek a javaslattal, és meg is tudom indokolni a válaszomat: több beszédgyakorlatra van szükségünk.",
    "ru": "Я хотел(а) бы высказать мнение. Я согласен (согласна) с предложением и могу обосновать свой ответ: нам нужно больше разговорной практики.",
    "why": "egyetért valamivel — соглашаться с чем-либо (-val/-vel); a válaszomat — мой ответ в винительном падеже.",
    "anchors": [
      [
        1169,
        38,
        "véleményt mond",
        "véleményt mondani"
      ],
      [
        1170,
        38,
        "egyetért valamivel",
        "Egyetértek a javaslattal"
      ],
      [
        1168,
        38,
        "választ megindokol",
        "meg is tudom indokolni a válaszomat"
      ]
    ]
  },
  "repair": {
    "lesson": 8,
    "title": "Запись мастера",
    "prompt": "В квартире сломался кран, поэтому вам нужно вызвать мастера. Спросите, есть ли свободное время сегодня, и скажите, что можете прийти домой сразу.",
    "hu": "Elromlott a csap, ezért szerelőt kell hívnom. Van ma szabad időpont? Rögtön haza tudok menni.",
    "ru": "Сломался кран, поэтому мне нужно вызвать мастера. Есть свободное время сегодня? Я могу сразу пойти домой.",
    "why": "ezért — поэтому (следствие); rögtön — сразу; szabad időpont — свободное время для записи.",
    "anchors": [
      [
        193,
        4,
        "ezért",
        "ezért"
      ],
      [
        1012,
        5,
        "szabad időpont",
        "szabad időpont"
      ],
      [
        714,
        4,
        "rögtön",
        "Rögtön"
      ]
    ]
  },
  "workhelp": {
    "lesson": 13,
    "title": "Чьи вещи?",
    "prompt": "Коллега спрашивает, чей ноутбук и чья папка. Скажите, что ноутбук ваш, папка его, а ключ общий.",
    "hu": "A laptop az enyém, a mappa a tiéd, a kulcs pedig a miénk.",
    "ru": "Ноутбук мой, папка твоя, а ключ наш.",
    "why": "enyém, tiéd, miénk — самостоятельные притяжательные местоимения, после предмета используется определённый артикль.",
    "anchors": [
      [
        169,
        10,
        "enyém",
        "enyém"
      ],
      [
        838,
        10,
        "tied",
        "tiéd"
      ],
      [
        575,
        10,
        "miénk",
        "miénk"
      ]
    ]
  },
  "culture-leisure": {
    "lesson": 17,
    "title": "Праздник у друзей",
    "prompt": "Пригласите друга на вечеринку в честь именин и скажите, что принесёте шоколадный торт.",
    "hu": "Szombaton névnapi bulit rendezünk. Én viszek egy csokitortát. Eljössz?",
    "ru": "В субботу мы устраиваем вечеринку в честь именин. Я принесу шоколадный торт. Придёшь?",
    "why": "névnap → névnapi — относящийся к именинам; bulit и csokitortát — винительный падеж.",
    "anchors": [
      [
        614,
        9,
        "névnap",
        "névnapi"
      ],
      [
        69,
        9,
        "buli",
        "bulit"
      ],
      [
        92,
        9,
        "csokitorta",
        "csokitortát"
      ]
    ]
  },
  "doctor": {
    "lesson": 18,
    "title": "Визит к стоматологу",
    "prompt": "Скажите, что у вас болит зуб и вы хотите записаться к стоматологу. Спросите, какую зубную пасту он рекомендует.",
    "hu": "Fáj az egyik fogam. Szeretnék időpontot kérni a fogorvoshoz. Milyen fogkrémet ajánl?",
    "ru": "У меня болит один из зубов. Я хотел(а) бы записаться к стоматологу. Какую зубную пасту вы рекомендуете?",
    "why": "fogam — мой зуб; fogorvoshoz — к стоматологу; fogkrémet — винительный. Это языковая тренировка.",
    "anchors": [
      [
        239,
        11,
        "fog",
        "fogam"
      ],
      [
        243,
        11,
        "fogorvos",
        "fogorvoshoz"
      ],
      [
        241,
        11,
        "fogkrém",
        "fogkrémet"
      ]
    ]
  },
  "emotions": {
    "lesson": 19,
    "title": "Разобрались в недоразумении",
    "prompt": "Успокойте друга: теперь всё понятно, это не такая большая проблема.",
    "hu": "Most már világos, mi történt. Ne aggódj, ez nem olyan nagy dolog.",
    "ru": "Теперь понятно, что произошло. Не волнуйся, это не такая большая проблема.",
    "why": "világos — понятно; olyan — такой; dolog — здесь дело, ситуация, а не физическая вещь.",
    "anchors": [
      [
        928,
        13,
        "világos",
        "világos"
      ],
      [
        633,
        16,
        "olyan",
        "olyan"
      ],
      [
        118,
        16,
        "dolog",
        "dolog"
      ]
    ]
  },
  "wishes": {
    "lesson": 21,
    "title": "Планы на следующую неделю",
    "prompt": "Скажите, что на следующей неделе хотите уехать и планируете короткую поездку.",
    "hu": "Jövő héten szeretnék elutazni. Egy rövid kirándulást tervezek.",
    "ru": "На следующей неделе я хотел(а) бы уехать. Я планирую короткую поездку за город.",
    "why": "jövő héten — на следующей неделе (без артикля); szeretnék + инфинитив; tervezek — планирую.",
    "anchors": [
      [
        385,
        1,
        "jövő hét",
        "Jövő héten"
      ],
      [
        164,
        3,
        "elutazik (utazik)",
        "elutazni"
      ],
      [
        834,
        1,
        "tervez",
        "tervezek"
      ]
    ]
  },
  "lost-past": {
    "lesson": 22,
    "title": "Где искали ключ?",
    "prompt": "Вы потеряли ключ. Сообщите, из какого здания вышли, что прошли через лестничную клетку, и предложите начать поиски отсюда.",
    "hu": "Ebből az épületből jöttem ki. A lépcsőházon keresztül mentem. Innen kezdjük a keresést!",
    "ru": "Я вышел (вышла) из этого здания. Прошёл (прошла) через лестничную клетку. Начнём поиски отсюда!",
    "why": "épületből — из здания; lépcsőház — лестничная клетка; innen — отсюда.",
    "anchors": [
      [
        172,
        16,
        "épület",
        "épületből"
      ],
      [
        500,
        2,
        "lépcsőház",
        "lépcsőházon"
      ],
      [
        364,
        16,
        "innen",
        "Innen"
      ]
    ]
  },
  "market-quantity": {
    "lesson": 23,
    "title": "Другой покупатель на рынке",
    "prompt": "Расскажите другу о покупках на рынке: покупатель перед вами купил грецкие орехи, а вы хотите купить полкилограмма грибов.",
    "hu": "Az előttem álló vásárló diót vett. Én fél kiló gombát szeretnék venni.",
    "ru": "Покупатель передо мной купил грецкие орехи. А я хотел(а) бы купить полкилограмма грибов.",
    "why": "vásárló — покупатель; előttem álló — стоящий передо мной; gombát, diót — винительный падеж.",
    "anchors": [
      [
        905,
        6,
        "vásárló",
        "vásárló"
      ],
      [
        276,
        6,
        "gomba",
        "gombát"
      ],
      [
        108,
        6,
        "dió",
        "diót"
      ]
    ]
  },
  "weekend-future": {
    "lesson": 24,
    "title": "Музыкальные выходные",
    "prompt": "Расскажите, что друг играет на гитаре, вы поёте, а вечером вместе послушаете классическую музыку.",
    "hu": "A barátom gitározik, én pedig énekelek. Este klasszikus zenét hallgatunk.",
    "ru": "Мой друг играет на гитаре, а я пою. Вечером мы послушаем классическую музыку.",
    "why": "gitározik — играет на гитаре; énekelek — пою; классическая музыка в винительном падеже: klasszikus zenét.",
    "anchors": [
      [
        275,
        17,
        "gitározik",
        "gitározik"
      ],
      [
        167,
        17,
        "énekel",
        "énekelek"
      ],
      [
        438,
        17,
        "klasszikus zene",
        "klasszikus zenét"
      ]
    ]
  },
  "memorable-day": {
    "lesson": 28,
    "title": "Потерянный телефон",
    "prompt": "Расскажите, что оставили телефон где-то в кафе, возможно положили на стол и потом нигде его не нашли.",
    "hu": "Valahol a kávézóban hagytam a telefonomat. Talán az asztalra tettem le, de aztán sehol sem találtam.",
    "ru": "Я оставил(а) телефон где-то в кафе. Возможно, я положил(а) его на стол, но потом нигде не нашёл (не нашла).",
    "why": "valahol — где-то; tettem le — положил(а), приставка после глагола; sehol sem — нигде не.",
    "anchors": [
      [
        894,
        22,
        "valahol",
        "Valahol"
      ],
      [
        297,
        22,
        "hagy",
        "hagytam"
      ],
      [
        503,
        22,
        "letesz (tesz) valamit",
        "tettem le"
      ],
      [
        727,
        22,
        "sehol",
        "sehol sem"
      ]
    ]
  },
  "city-village": {
    "lesson": 30,
    "title": "Прогулка за городом",
    "prompt": "Опишите, что от деревни примерно за десять минут можно доехать на велосипеде до леса, и предложите там погулять.",
    "hu": "A faluból biciklivel körülbelül tíz perc alatt el lehet jutni az erdőbe. Ott kirándulhatunk.",
    "ru": "Из деревни до леса на велосипеде можно добраться примерно за десять минут. Там мы можем прогуляться.",
    "why": "körülbelül — примерно; erdőbe — в лес (направление); kirándulhatunk — можем отправиться на прогулку.",
    "anchors": [
      [
        463,
        16,
        "körülbelül",
        "körülbelül"
      ],
      [
        173,
        24,
        "erdő",
        "erdőbe"
      ],
      [
        433,
        24,
        "kirándul",
        "kirándulhatunk"
      ]
    ]
  },
  "clothing-description": {
    "lesson": 31,
    "title": "Одежда для встречи",
    "prompt": "Опишите элегантный модный пиджак, но сообщите, что он порван, и попросите другой.",
    "hu": "Ez a zakó elegáns és divatos, de sajnos szakadt. Kérhetek egy másikat?",
    "ru": "Этот пиджак элегантный и модный, но, к сожалению, порван. Можно другой?",
    "why": "elegáns, divatos, szakadt — здесь сказуемые, форма единственного числа; egy másikat — другой предмет в винительном.",
    "anchors": [
      [
        149,
        12,
        "elegáns",
        "elegáns"
      ],
      [
        111,
        12,
        "divatos",
        "divatos"
      ],
      [
        762,
        12,
        "szakadt",
        "szakadt"
      ]
    ]
  },
  "life-experience": {
    "lesson": 34,
    "title": "Летний отпуск",
    "prompt": "Расскажите, что в прошлом году отдыхали за границей, на побережье моря.",
    "hu": "Tavaly külföldön nyaraltam. A tengerparton töltöttem egy hetet.",
    "ru": "В прошлом году я отдыхал(а) за границей. Я провёл (провела) неделю на морском побережье.",
    "why": "külföldön — за границей; nyaraltam — прошедшее время от nyaral; tengerparton — на побережье.",
    "anchors": [
      [
        474,
        21,
        "külföldön",
        "külföldön"
      ],
      [
        616,
        21,
        "nyaral",
        "nyaraltam"
      ],
      [
        825,
        21,
        "tengerpart",
        "tengerparton"
      ]
    ]
  },
  "weather-change": {
    "lesson": 36,
    "title": "Изменили планы из-за погоды",
    "prompt": "Предскажите, что завтра будет ветер, поэтому вы не отправитесь в путь утром, а решите, когда поехать позже.",
    "hu": "Holnap erős szél fog fújni, ezért reggel nem indulunk el. Később döntünk a kirándulásról.",
    "ru": "Завтра будет сильный ветер, поэтому утром мы не отправимся. Позже решим, что делать с поездкой.",
    "why": "fog + инфинитив выражает будущее; после nem приставка el стоит после глагола.",
    "anchors": [
      [
        240,
        24,
        "fog",
        "fog fújni"
      ],
      [
        154,
        28,
        "elindul (indul)",
        "indulunk el"
      ]
    ]
  },
  "gift": {
    "lesson": 39,
    "title": "Обмен подарка",
    "prompt": "Вы подарили другу одежду, но носить её неудобно. Спросите, можно ли заменить её на другую.",
    "hu": "A barátom szívesen viselné ezt a ruhát, de kényelmetlen. Ki lehet cserélni egy másikra?",
    "ru": "Мой друг с удовольствием носил бы эту одежду, но она неудобная. Можно обменять её на другую?",
    "why": "viselné — носил(а) бы; kényelmetlen — неудобный; ki lehet cserélni — можно обменять.",
    "anchors": [
      [
        934,
        31,
        "visel",
        "viselné"
      ],
      [
        402,
        31,
        "kényelmetlen",
        "kényelmetlen"
      ],
      [
        422,
        31,
        "kicserél (cserél)",
        "Ki lehet cserélni"
      ]
    ]
  },
  "sports": {
    "lesson": 40,
    "title": "Новая привычка",
    "prompt": "Расскажите, что начали заниматься спортом, не бросили даже через три месяца и чувствуете, что у вас всё получается.",
    "hu": "Elkezdtem sportolni, és három hónap után sem hagytam abba az edzést. Sikeresnek érzem magam.",
    "ru": "Я начал(а) заниматься спортом и не бросил(а) тренировки даже через три месяца. Я чувствую, что у меня всё получается.",
    "why": "elkezd + инфинитив; sem hagytam abba — так и не бросил(а); sikeresnek érzem magam — чувствую, что у меня всё получается.",
    "anchors": [
      [
        157,
        34,
        "elkezd (kezd) valamit",
        "Elkezdtem"
      ],
      [
        1,
        34,
        "abbahagy (hagy)",
        "hagytam abba"
      ],
      [
        735,
        34,
        "sikeres",
        "Sikeresnek"
      ]
    ]
  },
  "phone-message": {
    "lesson": 42,
    "title": "Звонок в гостиницу",
    "prompt": "Позвоните в пансион, сообщите, что недавно приехали, и попросите поменять номер.",
    "hu": "Jó napot! Nemrég érkeztem a panzióba. Szeretnék szobát cserélni, ha lehet.",
    "ru": "Добрый день! Я недавно приехал(а) в пансион. Хотел(а) бы поменять номер, если возможно.",
    "why": "nemrég — недавно; panzióba — в пансион (направление); szeretnék szobát cserélni — вежливая просьба.",
    "anchors": [
      [
        611,
        33,
        "nemrég",
        "Nemrég"
      ],
      [
        653,
        32,
        "panzió",
        "panzióba"
      ],
      [
        1105,
        32,
        "szobát cserél",
        "szobát cserélni"
      ]
    ]
  },
  "market": {
    "lesson": 6,
    "title": "На рынке",
    "prompt": "Расскажите продавцу: на прошлой неделе вы уже покупали яблоки на этом рынке вместе со знакомым человеком; яблоки были очень вкусными.",
    "hu": "Múlt héten egy ismerősömmel vásároltam almát ezen a piacon. Nagyon finom volt az alma.",
    "ru": "На прошлой неделе я покупал(а) яблоки на этом рынке вместе со знакомым человеком. Яблоки были очень вкусными.",
    "why": "Múlt héten — на прошлой неделе, без послелога. Egy ismerősömmel — со знакомым человеком: окончание -vel после m даёт -mmel.",
    "anchors": [
      [
        590,
        3,
        "múlt héten",
        "Múlt héten"
      ],
      [
        371,
        3,
        "ismerős",
        "ismerősömmel"
      ]
    ]
  },
  "lost": {
    "lesson": 10,
    "title": "Не могу попасть домой",
    "prompt": "Вы не можете найти ключ от квартиры. Объясните соседу, что поэтому не можете войти домой.",
    "hu": "Nem találom a lakáskulcsomat, így nem tudok bemenni a lakásba.",
    "ru": "Не могу найти ключ от квартиры, поэтому не могу войти в квартиру.",
    "why": "Így может связывать причину и следствие: так что, поэтому. Nem tudok + инфинитив выражает невозможность.",
    "anchors": [
      [
        358,
        7,
        "így",
        "így"
      ]
    ]
  },
  "pharmacy": {
    "lesson": 11,
    "title": "Нужна помощь в аптеке",
    "prompt": "Обратитесь к фармацевту: у вас возникла проблема, вы не понимаете текст на упаковке. Попросите объяснить.",
    "hu": "Van egy kis baj: nem értem, mi van a dobozra írva. El tudná magyarázni?",
    "ru": "Возникла небольшая проблема: я не понимаю, что написано на коробке. Не могли бы вы объяснить?",
    "why": "Baj — проблема, неприятность. El tudná magyarázni? — вежливая просьба, не медицинская рекомендация.",
    "anchors": [
      [
        33,
        8,
        "baj",
        "baj"
      ]
    ]
  },
  "clothes": {
    "lesson": 12,
    "title": "В ателье",
    "prompt": "Вы оставили брюки в ателье. Спросите, готовы ли они и когда их можно примерить.",
    "hu": "Kész már a nadrágom? Mikor próbálhatom fel?",
    "ru": "Мои брюки уже готовы? Когда я могу их примерить?",
    "why": "A nadrágom — мои брюки (в венгерском единственное число). Kész — готовый; felpróbálhatom — могу примерить именно их.",
    "anchors": [
      [
        413,
        9,
        "kész",
        "Kész"
      ]
    ]
  },
  "weekday": {
    "lesson": 15,
    "title": "Перед выходом из дома",
    "prompt": "Скажите, что уходите через полчаса. До выхода нужно сделать несколько дел и найти ключ.",
    "hu": "Fél óra múlva indulok. Még el kell intéznem néhány dolgot, és meg kell találnom a kulcsomat.",
    "ru": "Я ухожу через полчаса. Мне ещё нужно сделать несколько дел и найти ключ.",
    "why": "Múlva — через указанный промежуток времени. После néhány существительное в единственном числе: néhány dolgot. Meg kell találnom — мне нужно найти.",
    "anchors": [
      [
        591,
        7,
        "múlva",
        "múlva"
      ],
      [
        609,
        11,
        "néhány",
        "néhány"
      ],
      [
        811,
        10,
        "talál",
        "találnom"
      ]
    ]
  },
  "family-possessive": {
    "lesson": 27,
    "title": "Семейный обед",
    "prompt": "Расскажите: мама печёт погачи (солёные булочки), а после обеда вы будете пить кофе вместе с ней.",
    "hu": "Anyukám pogácsát süt. Ebéd után vele kávézom.",
    "ru": "Мама печёт погачи. После обеда я пью кофе вместе с ней.",
    "why": "Pogácsát — винительный падеж; süt — печёт. Vele — с ним/с ней, пол человека в венгерском не обозначается. Kávézom — я пью кофе.",
    "anchors": [
      [
        674,
        9,
        "pogácsa",
        "pogácsát"
      ],
      [
        753,
        9,
        "süt",
        "süt"
      ],
      [
        914,
        15,
        "vele",
        "vele"
      ],
      [
        395,
        14,
        "kávézik",
        "kávézom"
      ]
    ]
  },
  "unexpected-meeting": {
    "lesson": 33,
    "title": "Встреча со старым знакомым",
    "prompt": "Старый знакомый спрашивает, где вы сейчас работаете. Расскажите, что работаете инженером на заводе, а в следующем году переедете в Будапешт.",
    "hu": "Most mérnökként dolgozom egy gyárban, de jövőre Budapestre költözöm.",
    "ru": "Сейчас я работаю инженером на заводе, но в следующем году перееду в Будапешт.",
    "why": "Mérnökként — в качестве инженера; gyárban — на заводе; Budapestre — в Будапешт (направление). Jövőre с настоящим временем обозначает будущий план.",
    "anchors": [
      [
        569,
        26,
        "mérnök",
        "mérnökként"
      ],
      [
        287,
        26,
        "gyár",
        "gyárban"
      ],
      [
        386,
        28,
        "jövőre",
        "jövőre"
      ]
    ]
  }
};
  window.A2TransferRecall=transferRecall;
  function renderTransferRecall(dialog,id){
    document.getElementById('a2TransferRecall')?.remove();
    const task=Object.prototype.hasOwnProperty.call(transferRecall,id)?transferRecall[id]:null;
    if(!task)return;
    const panel=make('details');panel.id='a2TransferRecall';panel.dataset.a2TransferRecall=id;
    panel.className='lesson-reference';panel.lang='ru';panel.style.minWidth='0';
    panel.append(make('summary','Вспомните в новой ситуации · по желанию (1–2 минуты)'));
    panel.append(make('h4',task.title),make('p',task.prompt));
    const steps=make('ol');
    for(const text of ['Скажите 1–4 короткие фразы по-венгерски, не открывая образец.','При желании запишите ответ ниже.','Откройте образец и сравните. Другие правильные варианты возможны.'])steps.append(make('li',text));
    panel.append(make('p','Анна: три шага'),steps);
    const label=make('label','Ваш ответ по-венгерски (необязательно)');
    label.htmlFor='a2TransferDraft';
    const input=make('textarea',null,'hu');input.id='a2TransferDraft';input.rows=3;input.spellcheck=false;input.maxLength=800;
    input.style.cssText='display:block;width:100%;max-width:100%;box-sizing:border-box;min-height:84px';
    panel.append(label,input,make('p','Без баллов и автоматической оценки. Текст не сохраняется и не отправляется. Можно открыть образец сразу.'));
    const answer=make('details');answer.className='course-inline-translation';answer.id='a2TransferAnswer';
    answer.append(make('summary','Показать возможный ответ и объяснение'),make('p',task.hu,'hu'),make('p',task.ru,'ru'),make('p',task.why,'ru'));
    panel.append(answer);dialog.after(panel);
  }
  let closeAudio=()=>{};
  window.TanmuhelyStopA2Roleplay=()=>closeAudio();
  window.TanmuhelyRenderA2Roleplay=(dialog,id)=>{
    closeAudio();
    for(const {panelId} of Object.values(roleplays))document.getElementById(panelId)?.remove();
    renderTransferRecall(dialog,id);
    if(!Object.prototype.hasOwnProperty.call(roleplays,id))return;
    const {panelId,lines:activeLines,scenes:activeScenes,label,goal}=roleplays[id];
    const panel=make('details');
    panel.id=panelId;panel.dataset.a2Roleplay=id;panel.className='lesson-reference';panel.lang='ru';panel.style.minWidth='0';
    const intro=make('summary','Сыграть сцену: '+label);
    const info=make('p',goal+' Это необязательная тренировка без баллов и микрофона.');
    const body=make('div'), status=make('p'), player=make('audio');
    status.setAttribute('role','status');player.preload='none';
    const help=make('details'), helpHu=make('details',null,'hu');
    help.append(make('summary','Анна: что дальше?'));
    helpHu.append(make('summary','Magyarul'));
    for(const [container,steps] of [
      [help,['Послушайте реплику.','Выберите, что сказать.','При желании попробуйте другой путь.']],
      [helpHu,['Hallgasd meg a mondatot.','Válaszd ki, mit mondanál.','Ha szeretnéd, próbáld ki a másik utat.']]
    ]){
      const ol=make('ol');for(const step of steps)ol.append(make('li',step));container.append(ol);
    }
    const nextRu=make('p'),nextHu=make('p');
    helpHu.append(nextHu);help.append(nextRu,helpHu);
    panel.append(intro,info,body,status,player,help);dialog.after(panel);
    let version=0;
    closeAudio=()=>{version++;player.pause();player.removeAttribute('src');player.load();status.textContent=''};
    panel.addEventListener('toggle',()=>{if(!panel.open)closeAudio()});
    const play=(path)=>{
      closeAudio();const current=version;
      player.src='audio/elevenlabs/'+path+'.mp3';
      status.textContent='Воспроизводится венгерская запись…';
      const finish=text=>{if(current===version)status.textContent=text};
      player.onended=()=>finish('Прослушано. Попробуйте повторить вслух.');
      const fail=()=>finish('Запись недоступна. Можно продолжить по тексту.');
      player.onerror=fail;
      player.play().catch(fail);
    };
    function phrase(index,speaker,next) {
      const [hu,ru,audio]=activeLines[index], row=make('div'), translation=make('details');
      row.style.marginBlock='.75rem';translation.className='course-inline-translation';
      translation.append(make('summary','Показать перевод'),make('p',ru,'ru'));
      if(speaker)row.append(make('small',speaker));
      if(next===undefined)row.append(make('p',hu,'hu'));
      else row.append(action(hu,()=>show(next,true),'hu'));
      const listen=action('🔊 Прослушать',()=>play(audio));
      listen.setAttribute('aria-label','Прослушать: '+hu);listen.style.display='block';listen.style.marginTop='.25rem';
      row.append(listen,translation);return row;
    }
    function show(i,focus) {
      closeAudio();
      const scene=activeScenes[i], h=make('h4',scene.title);
      h.tabIndex=-1;
      body.replaceChildren(h,...scene.lines.map(([index,speaker])=>phrase(index,speaker)));
      if(scene.hint)body.append(make('p',scene.hint));
      const [ru,hu]=scene.next||(scene.choices?['Выберите реплику по ситуации.','Válaszd ki a helyzethez illő mondatot.']:['Если хотите, сыграйте другой вариант.','Ha szeretnéd, próbáld ki a másik változatot.']);
      nextRu.textContent=ru;nextHu.textContent=hu;
      if(scene.choices){
        body.append(make('p',scene.choices.length>1?'Что вы скажете? Оба пути возможны.':'Что вы скажете дальше?'));
        for(const [index,next] of scene.choices)body.append(phrase(index,null,next));
      }else body.append(action('Сыграть ещё раз',()=>show(0,true)));
      if(focus)h.focus();
    }
    show(0,false);
  };
})();
