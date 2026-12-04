// Generated from the published A1 curriculum by tools/build-a1-lesson-practice.mjs.
window.TanmuhelyLessonPracticeData = [
  {
    "id": 1,
    "title": "Первые десять знакомых слов",
    "rule": [
      "Знакомые слова, артикли и первые предложения — Ismerős szavak, névelők és első mondatok",
      "Ez — «это», egy — «один / неопределённый артикль». Mi ez? — «Что это?» És ez? — «А это?» Ez egy telefon. — «Это телефон». Ударение обычно на первом слоге. Ez a metró. — «Это метро». Van internet. — «Есть интернет». Для задания с egy выбирайте предмет, который можно сосчитать. Обратите внимание на ó в metró и rádió, á в banán.",
      "Ez egy telefon. — Это телефон."
    ],
    "examples": [
      [
        "telefon",
        "телефон",
        "Hol van a telefonom?",
        "Где мой телефон?"
      ],
      [
        "rádió",
        "радио",
        "Ez egy rádió.",
        "Это радио."
      ]
    ],
    "model": [
      "Ez egy telefon.",
      "Это телефон.",
      "Ez — это; egy — неопределённый артикль перед исчисляемым существительным."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "telefon",
        "options": [
          "телефон",
          "метро",
          "такси"
        ],
        "feedback": "telefon — телефон. Hol van a telefonom? — Где мой телефон?"
      },
      {
        "type": "rule",
        "ask": "Как перевести «Ez egy telefon.»?",
        "options": [
          "Это телефон.",
          "Это метро.",
          "Где телефон?"
        ],
        "feedback": "Ez — «это», egy — неопределённый артикль, telefon — «телефон». В первом образце мы уже видели это предложение."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Ez egy telefon.",
        "file": "audio/a1-piper/f56a642e20c620.mp3",
        "options": [
          "Это телефон.",
          "Что это?",
          "А это?"
        ],
        "feedback": "Ez egy telefon. — Это телефон. Ez — это; egy — неопределённый артикль перед исчисляемым существительным."
      },
      {
        "type": "read",
        "ask": "Что такое «Ez egy taxi»?",
        "source": "Ez egy telefon.\nEz egy taxi.\nEz a metró.",
        "options": [
          "Это такси.",
          "Это радио.",
          "Это телефон."
        ],
        "feedback": "Ответ по тексту: Это такси.",
        "translations": "Это телефон.\nЭто такси.\nЭто метро."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Ez egy ___.",
        "cue": "Это радио.",
        "expected": "rádió",
        "feedback": "Ez egy rádió. — Это радио."
      }
    ]
  },
  {
    "id": 2,
    "title": "Приветствия и знакомство",
    "rule": [
      "Личные местоимения и глагол lenni (быть) — Személyes névmások és a lenni ige",
      "Én — я, te — ты, ő — он/она. В настоящем времени: én vagyok — форма «быть» для 1-го лица, te vagy — для 2-го. В русском языке в таких предложениях глагол обычно опускается: Magyar vagyok. — Я венгр / венгерка. Jól vagyok. — У меня всё хорошо. Hogy vagy? — Как дела? В 3-м лице при именном сказуемом van не употребляется: Ő tanár. — Он/она учитель. При указании места van необходимо: Ő otthon van. — Он/она дома. Личные местоимения én и te часто опускаются, если лицо понятно по глагольному окончанию. Выражение A nevem Anna. («Меня зовут Анна») запомните целиком: név — имя, nevem — моё имя. Здесь основа меняется. Is означает «тоже»: Én is jól vagyok.",
      "Én jól vagyok. — У меня всё хорошо. / Te hogy vagy? — А как ты? / A nevem Péter. — Меня зовут Петер."
    ],
    "examples": [
      [
        "Szia!",
        "Привет!",
        "Szia! Hogy vagy?",
        "Привет! Как дела?"
      ],
      [
        "én",
        "я",
        "Én tanulok.",
        "Я учусь."
      ]
    ],
    "model": [
      "Szia! Hogy vagy?",
      "Привет! Как дела?",
      "Hogy vagy? — вопрос о самочувствии. В вопросе важна естественная интонация."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "Szia!",
        "options": [
          "Привет!",
          "Добрый день!",
          "Спасибо."
        ],
        "feedback": "Szia! — Привет!. Szia! Hogy vagy? — Привет! Как дела?"
      },
      {
        "type": "rule",
        "ask": "Как по-венгерски спросить «Как дела?»",
        "options": [
          "Hogy vagy?",
          "Mi ez?",
          "Hol van?"
        ],
        "feedback": "Hogy vagy? — «Как дела?» Это выражение уже было в уроке."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Szia! Hogy vagy?",
        "file": "audio/a1-piper/439f560a056c9e.mp3",
        "options": [
          "Привет! Как дела?",
          "У меня всё хорошо, спасибо. А у тебя?",
          "У меня тоже всё хорошо."
        ],
        "feedback": "Szia! Hogy vagy? — Привет! Как дела? Hogy vagy? — вопрос о самочувствии. В вопросе важна естественная интонация."
      },
      {
        "type": "read",
        "ask": "Как зовут человека в тексте?",
        "source": "Szia!\nA nevem Anna.\nJól vagyok, köszönöm.",
        "options": [
          "Анна",
          "Петер",
          "Не сказано"
        ],
        "feedback": "Ответ по тексту: Анна",
        "translations": "Привет!\nМеня зовут Анна.\nУ меня всё хорошо, спасибо."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ tanulok.",
        "cue": "Я учусь.",
        "expected": "én",
        "feedback": "Én tanulok. — Я учусь."
      }
    ]
  },
  {
    "id": 3,
    "title": "Моя семья",
    "rule": [
      "Члены семьи и выражение принадлежности — Családtagok és birtokos személyjelezés",
      "Ki ez? — «Кто это?». Ő — «он» или «она». Anyuka — «мама», anyukám — «моя мама»; apuka — «папа», apukám — «мой папа». Перед притяжательным показателем -m конечная a удлиняется: a → á. Család — «семья», családom — «моя семья»: здесь добавляется -om. Формы окончания у существительных различаются. В выражении Ő az anyukám. артикль az стоит перед гласной a; в Ez a családom. артикль a стоит перед согласной cs. Эти модели не требуют глагола van.",
      "Ki ez? — Ő az anyukám. / És ő? — Ő az apukám. / Ez a családom."
    ],
    "examples": [
      [
        "anya",
        "мать, мама",
        "Az anya otthon van.",
        "Мама дома."
      ],
      [
        "apa",
        "отец, папа",
        "Apa dolgozik.",
        "Папа работает."
      ]
    ],
    "model": [
      "Ő az anyukám.",
      "Это моя мама.",
      "Ő — он или она. Anyuka — мама (ласкательно); anyukám — моя мама. Последняя a перед -m становится á."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "anya",
        "options": [
          "мать, мама",
          "отец, папа",
          "семья"
        ],
        "feedback": "anya — мать, мама. Az anya otthon van. — Мама дома."
      },
      {
        "type": "rule",
        "ask": "Как спросить «Кто это?»",
        "options": [
          "Ki ez?",
          "Hol van?",
          "Hogy vagy?"
        ],
        "feedback": "Ki — «кто», ez — «это». Ki ez? — «Кто это?»"
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Ő az anyukám.",
        "file": "audio/a1-piper/199f47e2405c81.mp3",
        "options": [
          "Это моя мама.",
          "Кто это?",
          "А он/она?"
        ],
        "feedback": "Ő az anyukám. — Это моя мама. Ő — он или она. Anyuka — мама (ласкательно); anyukám — моя мама. Последняя a перед -m становится á."
      },
      {
        "type": "read",
        "ask": "Кого говорящий называет в тексте?",
        "source": "Ez a családom.\nŐ az anyukám.\nŐ az apukám.",
        "options": [
          "Маму и папу.",
          "Брата и сестру.",
          "Бабушку и дедушку."
        ],
        "feedback": "Ответ по тексту: Маму и папу.",
        "translations": "Это моя семья.\nЭто моя мама.\nЭто мой папа."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ dolgozik.",
        "cue": "Папа работает.",
        "expected": "apa",
        "feedback": "Apa dolgozik. — Папа работает."
      }
    ]
  },
  {
    "id": 4,
    "title": "Мой дом",
    "rule": [
      "Местонахождение: hol? и -on — Helyhatározó: hol? és -on",
      "Hol van a kulcs? — Где ключ? Az asztalon van. — Он на столе. Суффиксы -on/-en/-ön обозначают нахождение на поверхности: asztalon — на столе, széken — на стуле. A házban — в доме; a fiókban — в ящике. Для начала запомните эти формы. Van egy könyv az asztalon. — На столе есть книга. Vannak könyvek az asztalon. — На столе есть книги. Nincs könyv a polcon. — На полке нет книги. Nincsenek könyvek a polcon. — На полке нет книг. В единственном числе — van/nincs, во множественном — vannak/nincsenek. Множественное число часто образуется с -k и соединительной гласной: könyv → könyvek, szék → székek, pohár → poharak. Не добавляйте одну и ту же гласную механически ко всем словам. Перед чтением: szoba — комната, szobám — моя комната (a → á перед -m, как в anyukám). Для рассказа запомните две готовые фразы: Egy házban lakom. — Я живу в доме. Az ajtó nyitva van. — Дверь открыта. Форму lakom подробно изучим в следующем разделе о месте жительства.",
      "Hol van a kulcs? — Az asztalon van. / A kulcs a szobában van. — Ключ в комнате."
    ],
    "examples": [
      [
        "kert",
        "сад",
        "A kert szép.",
        "Сад красивый."
      ],
      [
        "ház",
        "дом",
        "Ez a ház nagy.",
        "Этот дом большой."
      ]
    ],
    "model": [
      "Hol van a kulcs?",
      "Где ключ?",
      "Hol? — где?; van — находится; a kulcs — ключ. Место спрашиваем словом hol."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "kert",
        "options": [
          "сад",
          "дом",
          "квартира"
        ],
        "feedback": "kert — сад. A kert szép. — Сад красивый."
      },
      {
        "type": "rule",
        "ask": "Как спросить «Где?»",
        "options": [
          "Hol?",
          "Ki?",
          "Hogy?"
        ],
        "feedback": "Hol? — «Где?». Пример: Hol van a kulcs?"
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hol van a kulcs?",
        "file": "audio/a1-piper/37712b95807e4a.mp3",
        "options": [
          "Где ключ?",
          "Он на столе.",
          "Спасибо!"
        ],
        "feedback": "Hol van a kulcs? — Где ключ? Hol? — где?; van — находится; a kulcs — ключ. Место спрашиваем словом hol."
      },
      {
        "type": "read",
        "ask": "Где находится ключ?",
        "source": "Ez a szobám.\nEz egy szék.\nA kulcs az asztalon van.",
        "options": [
          "На столе.",
          "В саду.",
          "В школе."
        ],
        "feedback": "Ответ по тексту: На столе.",
        "translations": "Это моя комната.\nЭто стул.\nКлюч на столе."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Ez a ___ nagy.",
        "cue": "Этот дом большой.",
        "expected": "ház",
        "feedback": "Ez a ház nagy. — Этот дом большой."
      }
    ]
  },
  {
    "id": 5,
    "title": "Еда и напитки",
    "rule": [
      "Заказ еды и напитков: винительный падеж — Tárgyeset (-t)",
      "Kérek egy teát. — Чашку чая, пожалуйста. Tea → teát, víz → vizet, alma → almát. Винительный падеж обозначает прямое дополнение: Mit kérsz? — Что ты заказываешь? Суффикс содержит -t, но может меняться основа (víz → vizet) или удлиняться конечная гласная (tea → teát, alma → almát). Kérek — я прошу / мне, пожалуйста; kérsz — ты просишь. Cukorral? — С сахаром? Здесь -val/-vel уподобляется последнему согласному: cukor + -val → cukorral. Перед чтением и письмом запомните готовые формы: iszom — я пью, eszem — я ем. Kenyér → kenyeret (хлеб), tej → tejet (молоко). Szeretem a teát. — Я люблю чай. С определённым объектом a teát здесь употребляется форма szeretem; подробно сравним типы спряжения позже.",
      "Mit kérsz? — Egy teát kérek. / Vizet kérek. — Мне воды, пожалуйста."
    ],
    "examples": [
      [
        "alma",
        "яблоко",
        "Ez egy alma.",
        "Это яблоко."
      ],
      [
        "víz",
        "вода",
        "Hideg a víz.",
        "Вода холодная."
      ]
    ],
    "model": [
      "Mit kérsz?",
      "Что ты будешь? / Что тебе принести?",
      "Mit? — что? (объект действия); kérsz — ты просишь, заказываешь."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "alma",
        "options": [
          "яблоко",
          "хлеб",
          "вода"
        ],
        "feedback": "alma — яблоко. Ez egy alma. — Это яблоко."
      },
      {
        "type": "rule",
        "ask": "Как попросить чай?",
        "options": [
          "Kérek egy teát.",
          "Hol van a tea?",
          "Ki ez?"
        ],
        "feedback": "Kérek egy teát. — «Мне чай, пожалуйста»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Mit kérsz?",
        "file": "audio/a1-piper/5def2da3a2520f.mp3",
        "options": [
          "Что ты будешь? / Что тебе принести?",
          "Один чай, пожалуйста.",
          "С сахаром?"
        ],
        "feedback": "Mit kérsz? — Что ты будешь? / Что тебе принести? Mit? — что? (объект действия); kérsz — ты просишь, заказываешь."
      },
      {
        "type": "read",
        "ask": "Что человек пьёт в предложении «Vizet iszom.»?",
        "source": "Kérek egy teát.\nVizet iszom.\nReggel kenyeret eszem.",
        "options": [
          "Воду.",
          "Чай.",
          "Молоко."
        ],
        "feedback": "Ответ по тексту: Воду.",
        "translations": "Мне чай, пожалуйста.\nЯ пью воду.\nУтром я ем хлеб."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Hideg a ___.",
        "cue": "Вода холодная.",
        "expected": "víz",
        "feedback": "Hideg a víz. — Вода холодная."
      }
    ]
  },
  {
    "id": 6,
    "title": "Мой день: сегодня и завтра",
    "rule": [
      "Сегодня и завтра: настоящее время — Ma és holnap: jelen idő",
      "Ma — сегодня, holnap — завтра, reggel — утром, este — вечером. Én tanulok — я учусь; te tanulsz — ты учишься. Én olvasok — я читаю; te olvasol — ты читаешь. Глагол dolgozik (работать): én dolgozom — я работаю, te dolgozol — ты работаешь. В венгерском языке настоящее время может описывать запланированное действие в будущем: Holnap dolgozom. — «Завтра я работаю». Сравните: ma tanulok — сегодня я учусь, holnap tanulok — завтра я буду учиться. Слово holnap указывает на будущее; отдельная форма будущего времени в этом примере не обязательна.",
      "Ma tanulok. / Este olvasok. / Holnap dolgozom."
    ],
    "examples": [
      [
        "ma",
        "сегодня",
        "Ma hétfő van.",
        "Сегодня понедельник."
      ],
      [
        "holnap",
        "завтра",
        "Holnap dolgozom.",
        "Завтра я работаю."
      ]
    ],
    "model": [
      "Mit csinálsz ma?",
      "Что ты делаешь сегодня?",
      "Mit? — что?; csinálsz — делаешь (ты); ma — сегодня."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "ma",
        "options": [
          "сегодня",
          "завтра",
          "утром"
        ],
        "feedback": "ma — сегодня. Ma hétfő van. — Сегодня понедельник."
      },
      {
        "type": "rule",
        "ask": "Как по-венгерски сказать «Сегодня я учусь»?",
        "options": [
          "Ma tanulok.",
          "Ma olvasok.",
          "Este olvasok."
        ],
        "feedback": "Ma — «сегодня», tanulok — «я учусь». Ma olvasok означает «сегодня я читаю», а Este olvasok — «вечером я читаю»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Mit csinálsz ma?",
        "file": "audio/a1-piper/c1597f65e7640b.mp3",
        "options": [
          "Что ты делаешь сегодня?",
          "Сегодня я учусь.",
          "А завтра?"
        ],
        "feedback": "Mit csinálsz ma? — Что ты делаешь сегодня? Mit? — что?; csinálsz — делаешь (ты); ma — сегодня."
      },
      {
        "type": "read",
        "ask": "Что человек делает вечером?",
        "source": "Ma tanulok.\nEste olvasok.\nHolnap dolgozom.",
        "options": [
          "Читает.",
          "Работает.",
          "Гуляет."
        ],
        "feedback": "Ответ по тексту: Читает.",
        "translations": "Сегодня я учусь.\nВечером я читаю.\nЗавтра я работаю."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ dolgozom.",
        "cue": "Завтра я работаю.",
        "expected": "holnap",
        "feedback": "Holnap dolgozom. — Завтра я работаю."
      }
    ]
  },
  {
    "id": 7,
    "title": "Вопросы и короткие ответы",
    "rule": [
      "Вопросительные слова: ki, mi, hol, mikor — Kérdőszók",
      "Ki? — кто? Mi? — что? Hol? — где? Mikor? — когда? Mit? — что? (винительный падеж). В вопросе Mit csinálsz? слово mit — прямое дополнение. Mikor tanulsz? — Когда ты учишься? Reggel tanulok. — Утром я учусь. Tanulok — я учусь, tanulsz — ты учишься. В нейтральном вопросе с личной формой глагола вопросительное слово обычно стоит непосредственно перед этой формой: Hol laksz? Mikor tanulsz? Mit olvasol? Перед вопросительным словом может стоять тема: Te hol laksz? — А ты где живёшь? В вопросах без глагола-связки, например Ki ez? и Mi ez?, это правило о позиции перед глаголом неприменимо.",
      "Mikor tanulsz? — Reggel tanulok. / Mit csinálsz este? — Este olvasok."
    ],
    "examples": [
      [
        "Mikor?",
        "когда?",
        "Mikor tanulsz?",
        "Когда ты учишься?"
      ],
      [
        "ma",
        "сегодня",
        "Ma hétfő van.",
        "Сегодня понедельник."
      ]
    ],
    "model": [
      "Mikor tanulsz?",
      "Когда ты учишься?",
      "Mikor? — когда?; tanulsz — ты учишься."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "Mikor?",
        "options": [
          "когда?",
          "кто?",
          "что?"
        ],
        "feedback": "Mikor? — когда?. Mikor tanulsz? — Когда ты учишься?"
      },
      {
        "type": "rule",
        "ask": "Как по-венгерски спросить «Когда ты учишься?»",
        "options": [
          "Mikor tanulsz?",
          "Hol tanulsz?",
          "Ki ez?"
        ],
        "feedback": "Mikor? — «Когда?». Tanulsz — «ты учишься». Пример «Mikor tanulsz?» был в объяснении."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Mikor tanulsz?",
        "file": "audio/a1-piper/3ab10badd861ec.mp3",
        "options": [
          "Когда ты учишься?",
          "Утром я учусь.",
          "Что ты делаешь вечером?"
        ],
        "feedback": "Mikor tanulsz? — Когда ты учишься? Mikor? — когда?; tanulsz — ты учишься."
      },
      {
        "type": "read",
        "ask": "Когда человек учится?",
        "source": "Mikor tanulsz?\nReggel tanulok.\nMit csinálsz este?\nEste olvasok.",
        "options": [
          "Утром.",
          "Вечером.",
          "Завтра."
        ],
        "feedback": "Ответ по тексту: Утром.",
        "translations": "Когда ты учишься?\nЯ учусь утром.\nЧто ты делаешь вечером?\nВечером я читаю."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ hétfő van.",
        "cue": "Сегодня понедельник.",
        "expected": "ma",
        "feedback": "Ma hétfő van. — Сегодня понедельник."
      }
    ]
  },
  {
    "id": 8,
    "title": "Где? Местонахождение и -ban/-ben",
    "rule": [
      "Где? Суффиксы -ban/-ben — Hol? A -ban/-ben helyhatározórag",
      "Hol? — где? Ház → házban, bolt → boltban, kert → kertben. Суффикс -ban/-ben обозначает нахождение внутри. С гласными заднего ряда обычно употребляется -ban, с гласными переднего ряда — -ben: házban, kertben. В словах со смешанными гласными, а также в некоторых словах только с e, é, i или í выбор суффикса нельзя надёжно определить по этому простому правилу; запоминайте форму вместе со словом. Iskola → iskolában: конечная a удлиняется перед суффиксом. Házban — в доме (где?), házba — в дом (куда?). A könyv a szobában van. — Книга в комнате. A könyvek a szobában vannak. — Книги в комнате. При множественном числе подлежащего в этих примерах van меняется на vannak, суффикс места остаётся прежним.",
      "Apa a boltban van. / Anya a kertben van. / A gyerek az iskolában van."
    ],
    "examples": [
      [
        "házban",
        "в доме",
        "Anna a házban van.",
        "Анна в доме."
      ],
      [
        "kertben",
        "в саду",
        "Anya a kertben van.",
        "Мама в саду."
      ]
    ],
    "model": [
      "Hol van apa?",
      "Где папа?",
      "Hol? — где?; apa — папа; van — находится."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "házban",
        "options": [
          "в доме",
          "сад",
          "где?"
        ],
        "feedback": "házban — в доме. Anna a házban van. — Анна в доме."
      },
      {
        "type": "rule",
        "ask": "Как сказать «в саду»?",
        "options": [
          "kertben",
          "kertban",
          "kertból"
        ],
        "feedback": "В слове kert гласная переднего ряда e; на вопрос Hol? («Где?») выбираем -ben: kertben."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hol van apa?",
        "file": "audio/a1-piper/f504d53e1ea461.mp3",
        "options": [
          "Где папа?",
          "Папа в магазине.",
          "А мама?"
        ],
        "feedback": "Hol van apa? — Где папа? Hol? — где?; apa — папа; van — находится."
      },
      {
        "type": "read",
        "ask": "Где мама?",
        "source": "Hol van apa?\nApa a boltban van.\nAnya a kertben van.",
        "options": [
          "В саду.",
          "В магазине.",
          "В школе."
        ],
        "feedback": "Ответ по тексту: В саду.",
        "translations": "Где папа?\nПапа в магазине.\nМама в саду."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Anya a ___ van.",
        "cue": "Мама в саду.",
        "expected": "kertben",
        "feedback": "Anya a kertben van. — Мама в саду."
      }
    ]
  },
  {
    "id": 9,
    "title": "Имя, профессия и адрес",
    "rule": [
      "Как представиться: nevem, vagyok, lakom — Bemutatkozás",
      "A nevem Anna. — «Меня зовут Анна» (буквально «Моё имя — Анна»). Слово név («имя») в форме nevem («моё имя») меняет долгую é на короткую e. Сравните: Mi a neved? — «Как тебя зовут?»; Hogy hívnak? — обычный разговорный вопрос с тем же значением. В третьем лице, когда мы говорим, кто человек, глагол «быть» в настоящем времени обычно отсутствует: Péter tanár. — «Петер — учитель». Но с «я» и «ты» он нужен: Diák vagyok. — «Я ученик / студент»; Tanár vagy. — «Ты учитель». Место жительства спрашиваем Hol laksz? и отвечаем Budapesten lakom. В этих формах глагола lakik окончания -sz и -om указывают на 2-е и 1-е лицо единственного числа соответственно. Форма lakik — 3-е лицо. Не переносите эти окончания механически на все глаголы. Название города Budapesten пока запоминаем как готовую форму; другие названия получают разные местные окончания. Настоящий домашний адрес для учебного задания сообщать не нужно.",
      "Hogy hívnak? — A nevem Anna. / Hol laksz? — Budapesten lakom. / Diák vagyok."
    ],
    "examples": [
      [
        "név",
        "имя; название",
        "Mi a neved?",
        "Как тебя зовут? (Буквально: «Какое твоё имя?»)"
      ],
      [
        "nevem",
        "моё имя",
        "A nevem Anna.",
        "Меня зовут Анна."
      ]
    ],
    "model": [
      "Hogy hívnak?",
      "Как тебя зовут?",
      "Разговорная формула. Нельзя переводить hívnak здесь по отдельным словам."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "név",
        "options": [
          "имя; название",
          "моё имя",
          "Как тебя зовут?"
        ],
        "feedback": "név — имя; название. Mi a neved? — Как тебя зовут? (Буквально: «Какое твоё имя?»)"
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я живу в Будапеште»?",
        "options": [
          "Budapesten lakom.",
          "Budapesten laksz.",
          "Budapesten lakik."
        ],
        "feedback": "Lakom — «я живу»; laksz — «ты живёшь»; lakik — «он/она живёт». Budapesten — «в Будапеште»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hogy hívnak?",
        "file": "audio/a1-piper/1e9589787546fd.mp3",
        "options": [
          "Как тебя зовут?",
          "Меня зовут Анна.",
          "Я ученик / ученица, студент / студентка."
        ],
        "feedback": "Hogy hívnak? — Как тебя зовут? Разговорная формула. Нельзя переводить hívnak здесь по отдельным словам."
      },
      {
        "type": "read",
        "ask": "Кем является Анна?",
        "source": "A nevem Anna.\nDiák vagyok.\nBudapesten lakom.\nPéter tanár.",
        "options": [
          "Студенткой.",
          "Учительницей.",
          "Врачом."
        ],
        "feedback": "Ответ по тексту: Студенткой.",
        "translations": "Меня зовут Анна.\nЯ студентка.\nЯ живу в Будапеште.\nПетер — учитель."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "A ___ Anna.",
        "cue": "Меня зовут Анна.",
        "expected": "nevem",
        "feedback": "A nevem Anna. — Меня зовут Анна."
      }
    ]
  },
  {
    "id": 10,
    "title": "Страны и языки",
    "rule": [
      "Национальность и язык: magyar — magyarul",
      "Различайте страну, национальность и язык: Magyarország — «Венгрия», magyar — «венгр / венгерка» или «венгерский», magyarul — «по-венгерски». Так же: orosz → oroszul (по-русски), angol → angolul (по-английски), német → németül (по-немецки), francia → franciául (по-французски). Для многих названий языков используется -ul/-ül: magyarul, németül. В форме franciául конечная a удлиняется до á перед -ul: francia + -ul → franciául. Другие названия языков могут образовывать такие формы иначе, например kínaiul — по-китайски. Запоминайте каждое название языка вместе с примером. Сравните: Anna orosz. — «Анна — русская» и Anna oroszul beszél. — «Анна говорит по-русски». Я говорю — beszélek, ты говоришь — beszélsz, он/она говорит — beszél. Вопрос Beszélsz magyarul? — «Ты говоришь по-венгерски?»; короткий ответ Igen, egy kicsit. — «Да, немного».",
      "Ő magyar. / Magyarul beszélek. / Beszélsz oroszul? — Igen, egy kicsit."
    ],
    "examples": [
      [
        "Oroszország",
        "Россия",
        "Ez Oroszország.",
        "Это Россия."
      ],
      [
        "orosz",
        "русский; русская",
        "Anna orosz.",
        "Анна — русская."
      ]
    ],
    "model": [
      "Ez Magyarország.",
      "Это Венгрия.",
      "Magyarország — название страны."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "Oroszország",
        "options": [
          "Россия",
          "русский; русская",
          "по-венгерски"
        ],
        "feedback": "Oroszország — Россия. Ez Oroszország. — Это Россия."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я говорю по-русски»?",
        "options": [
          "Oroszul beszélek.",
          "Orosz vagyok.",
          "Oroszul beszélsz."
        ],
        "feedback": "Oroszul — «по-русски», beszélek — «я говорю». Orosz vagyok означает национальность, а beszélsz — «ты говоришь»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Ez Magyarország.",
        "file": "audio/a1-piper/ca565102355c35.mp3",
        "options": [
          "Это Венгрия.",
          "Анна — русская.",
          "Я говорю по-венгерски."
        ],
        "feedback": "Ez Magyarország. — Это Венгрия. Magyarország — название страны."
      },
      {
        "type": "read",
        "ask": "На каком языке говорит Петер?",
        "source": "Anna orosz.\nMagyarul beszél.\nPéter magyar.\nOroszul beszél.",
        "options": [
          "По-русски.",
          "По-французски.",
          "По-немецки."
        ],
        "feedback": "Ответ по тексту: По-русски.",
        "translations": "Анна — русская.\nОна говорит по-венгерски.\nПетер — венгр.\nОн говорит по-русски."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Anna ___.",
        "cue": "Анна — русская.",
        "expected": "orosz",
        "feedback": "Anna orosz. — Анна — русская."
      }
    ]
  },
  {
    "id": 11,
    "title": "Считаем от одного до десяти",
    "rule": [
      "Числа 1–10: kettő или két? — Számnevek",
      "Учимся считать: egy, kettő, három, négy, öt, hat, hét, nyolc, kilenc, tíz. Важнейшее правило: самостоятельно «два» — kettő (например, в счёте), но перед существительным обычно употребляется két: két alma — «два яблока». После числительного венгерское существительное остаётся в форме единственного числа: három szék (буквально «три стул»), а не *három székek. Поэтому скажем Három szék van itt. — «Здесь три стула». Вопрос «Сколько?» — Hány?: Hány alma van itt? — «Сколько здесь яблок?» Число egy перед существительным также бывает неопределённым артиклем: egy alma — «одно яблоко / какое-то яблоко». У слова hét есть два значения, различимые по контексту: «семь» и «неделя». Hét nap van egy héten. — В неделе семь дней. Здесь héten — форма слова hét в значении «неделя»; долгота гласной не меняется.",
      "Egy, kettő, három! / Két alma van itt. / Hány szék van itt? — Három szék."
    ],
    "examples": [
      [
        "egy",
        "один; одна; одно",
        "Egy alma van itt.",
        "Здесь одно яблоко."
      ],
      [
        "kettő",
        "два (самостоятельная форма)",
        "Egy, kettő, három!",
        "Раз, два, три!"
      ]
    ],
    "model": [
      "Hány alma van itt?",
      "Сколько здесь яблок?",
      "Hány? — сколько? Следующее за ним существительное употребляется в единственном числе: Hány alma?"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "egy",
        "options": [
          "один; одна; одно",
          "два (самостоятельная форма)",
          "три"
        ],
        "feedback": "egy — один; одна; одно. Egy alma van itt. — Здесь одно яблоко."
      },
      {
        "type": "rule",
        "ask": "Как правильно сказать «три яблока»?",
        "options": [
          "Három alma.",
          "Három almák.",
          "Két alma."
        ],
        "feedback": "После числительного существительное обычно стоит в единственном числе: három alma. Almák — множественное число, két — «два»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hány alma van itt?",
        "file": "audio/a1-piper/7f5ec434a83556.mp3",
        "options": [
          "Сколько здесь яблок?",
          "Раз, два, три!",
          "Здесь два яблока."
        ],
        "feedback": "Hány alma van itt? — Сколько здесь яблок? Hány? — сколько? Следующее за ним существительное употребляется в единственном числе: Hány alma?"
      },
      {
        "type": "read",
        "ask": "Сколько стульев в комнате?",
        "source": "Ez egy szoba.\nHárom szék van itt.\nKét alma van az asztalon.\nÖt diák van a szobában.",
        "options": [
          "Три.",
          "Два.",
          "Пять."
        ],
        "feedback": "Ответ по тексту: Три.",
        "translations": "Это комната.\nЗдесь три стула.\nНа столе два яблока.\nВ комнате пять учеников."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Egy, ___, három!",
        "cue": "Раз, два, три!",
        "expected": "kettő",
        "feedback": "Egy, kettő, három! — Раз, два, три!"
      }
    ]
  },
  {
    "id": 12,
    "title": "Числа 11–20 и рассказ о себе",
    "rule": [
      "Числа 11–20 и возраст: Hány éves vagy?",
      "Числа 11–19 образуют последовательность tizenegy, tizenkettő, tizenhárom, tizennégy, tizenöt, tizenhat, tizenhét, tizennyolc, tizenkilenc. Двадцать — húsz. Сравните две формы числа 12: самостоятельное tizenkettő, но перед существительным обычно tizenkét: tizenkét diák — «двенадцать учеников». Спрашивая возраст, говорим Hány éves vagy? — «Сколько тебе лет?» и отвечаем 18 éves vagyok. — «Мне 18 лет». В венгерском здесь используется глагол «быть», а не конструкция «мне ... лет»: vagyok (я), vagy (ты). О другом человеке: Anna 18 éves. — «Анне 18 лет»; в третьем лице настоящего времени связка обычно отсутствует. С числами по-прежнему используем существительное в единственном числе. Повторяем представление: A nevem Anna. Budapesten lakom. Magyarul beszélek. В тексте Magyar nyelvet tanul. — «Она изучает венгерский язык»: nyelv → nyelvet (винительный падеж); tanul — форма 3-го лица.",
      "Hány éves vagy? — 18 éves vagyok. / Anna 18 éves. / Tizenkét diák tanul."
    ],
    "examples": [
      [
        "tizenegy",
        "одиннадцать",
        "Tizenegy diák van itt.",
        "Здесь одиннадцать учеников."
      ],
      [
        "tizenkettő",
        "двенадцать (самостоятельная форма)",
        "Hány diák? Tizenkettő.",
        "Сколько учеников? Двенадцать."
      ]
    ],
    "model": [
      "Hány éves vagy?",
      "Сколько тебе лет?",
      "Hány — сколько; éves с числом обозначает возраст; vagy — форма глагола «быть» для 2-го лица."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "tizenegy",
        "options": [
          "одиннадцать",
          "двенадцать (самостоятельная форма)",
          "тринадцать"
        ],
        "feedback": "tizenegy — одиннадцать. Tizenegy diák van itt. — Здесь одиннадцать учеников."
      },
      {
        "type": "rule",
        "ask": "Как спросить «Сколько тебе лет?»?",
        "options": [
          "Hány éves vagy?",
          "Hol laksz?",
          "Hogy hívnak?"
        ],
        "feedback": "Hány éves vagy? — возраст; Hol laksz? — место жительства; Hogy hívnak? — имя."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hány éves vagy?",
        "file": "audio/a1-piper/691cf242d82615.mp3",
        "options": [
          "Сколько тебе лет?",
          "Мне 18 лет.",
          "Анне 18 лет."
        ],
        "feedback": "Hány éves vagy? — Сколько тебе лет? Hány — сколько; éves с числом обозначает возраст; vagy — форма глагола «быть» для 2-го лица."
      },
      {
        "type": "read",
        "ask": "Сколько лет Анне?",
        "source": "Anna 18 éves.\nBudapesten lakik.\nMagyar nyelvet tanul.\nPéter 20 éves.\nPéter tanár.\nOroszul beszél.",
        "options": [
          "18 лет.",
          "20 лет.",
          "12 лет."
        ],
        "feedback": "Ответ по тексту: 18 лет.",
        "translations": "Анне восемнадцать лет.\nОна живёт в Будапеште.\nОна изучает венгерский язык.\nПетеру двадцать лет.\nПетер — учитель.\nОн говорит по-русски."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Hány diák? ___.",
        "cue": "Сколько учеников? Двенадцать.",
        "expected": "tizenkettő",
        "feedback": "Hány diák? Tizenkettő. — Сколько учеников? Двенадцать."
      }
    ]
  },
  {
    "id": 13,
    "title": "Родные: кто кому приходится",
    "rule": [
      "«Мой» без отдельного слова: húgom, nővérem, nagymamám",
      "В венгерском языке значение «мой / моя» обычно выражается окончанием существительного. Anya → anyám («моя мама»): конечная a при присоединении личного окончания меняется на á. Так же nagymama → nagymamám («моя бабушка»), nagyapa → nagyapám («мой дедушка»). Для других слов окончания могут отличаться: testvér → testvérem («мой брат или сестра»), húg → húgom («моя младшая сестра»), nővér → nővérem («моя старшая сестра»). Слово testvér само по себе не указывает пол и возраст; báty — старший брат, öcs — младший брат, húg — младшая сестра, nővér в теме семьи — старшая сестра. Сравните: bátyám, öcsém, húgom, nővérem — мой старший брат, мой младший брат, моя младшая сестра, моя старшая сестра. Форма szüleim означает «мои родители»: здесь речь о нескольких принадлежащих лицах. Сравните szülő — родитель, szüleim — мои родители. Форму laknak («они живут») пока запомните по образцу A szüleim itt laknak. В предложении Ő a húgom. — «Это моя младшая сестра» — в третьем лице настоящего времени глагол «быть» не нужен.",
      "Ki ő? — Ő a húgom. / Kata a nővérem. / A szüleim itt laknak."
    ],
    "examples": [
      [
        "húgom",
        "моя младшая сестра",
        "Éva a húgom.",
        "Ева — моя младшая сестра."
      ],
      [
        "öcsém",
        "мой младший брат",
        "Péter az öcsém.",
        "Петер — мой младший брат."
      ]
    ],
    "model": [
      "Ő a húgom.",
      "Это моя младшая сестра.",
      "Húg — младшая сестра; húgom — моя младшая сестра."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "húgom",
        "options": [
          "моя младшая сестра",
          "мой младший брат",
          "моя старшая сестра"
        ],
        "feedback": "húgom — моя младшая сестра. Éva a húgom. — Ева — моя младшая сестра."
      },
      {
        "type": "rule",
        "ask": "Что означает «húgom»?",
        "options": [
          "Моя младшая сестра.",
          "Моя старшая сестра.",
          "Мой младший брат."
        ],
        "feedback": "Húg — младшая сестра, húgom — моя младшая сестра. Nővérem — старшая сестра, öcsém — младший брат."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Ő a húgom.",
        "file": "audio/a1-piper/3161b08fd77236.mp3",
        "options": [
          "Это моя младшая сестра.",
          "Кто это? / Кто он или она?",
          "Петер — мой младший брат."
        ],
        "feedback": "Ő a húgom. — Это моя младшая сестра. Húg — младшая сестра; húgom — моя младшая сестра."
      },
      {
        "type": "read",
        "ask": "Кем приходится Петеру Ева?",
        "source": "A nevem Péter.\nEz Éva.\nŐ a húgom.\nKata a nővérem.\nEz Ilona.\nŐ a nagymamám.\nA családom nagy.",
        "options": [
          "Младшей сестрой.",
          "Старшей сестрой.",
          "Бабушкой."
        ],
        "feedback": "Ответ по тексту: Младшей сестрой.",
        "translations": "Меня зовут Петер.\nЭто Ева.\nОна моя младшая сестра.\nКата — моя старшая сестра.\nЭто Илона.\nЭто моя бабушка.\nУ меня большая семья."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Péter az ___.",
        "cue": "Петер — мой младший брат.",
        "expected": "öcsém",
        "feedback": "Péter az öcsém. — Петер — мой младший брат."
      }
    ]
  },
  {
    "id": 14,
    "title": "Профессии и место работы",
    "rule": [
      "Кто работает и где: dolgozom, dolgozol, dolgozik",
      "Чтобы назвать свою профессию, используйте название профессии и vagyok: Tanár vagyok. — «Я учитель / учительница»; Orvos vagyok. — «Я врач». В третьем лице настоящего времени при назывании профессии связку обычно не ставим: Éva orvos. — «Ева — врач». Действие «работать» выражается глаголом dolgozik («работать»): én dolgozom — «я работаю», te dolgozol — «ты работаешь», ő dolgozik — «он / она работает». Эти три формы важно запомнить; у глаголов на -ik в современной речи встречаются и варианты на -ok/-ek/-ök в первом лице. В этом уроке учим dolgozom; форма dolgozok также встречается в современной речи. Pincér — официант, pincérnő — официантка. Hol dolgozol? — «Где ты работаешь?»; Az iskolában dolgozom. — «Я работаю в школе». Повторяем место: iskola → iskolában, bolt → boltban, kórház → kórházban, étterem → étteremben. Окончания -ban/-ben отвечают здесь на вопрос Hol? («Где?»).",
      "Éva orvos. / Az orvos a kórházban dolgozik. / Hol dolgozol? — Az iskolában dolgozom."
    ],
    "examples": [
      [
        "dolgozom",
        "я работаю",
        "Az iskolában dolgozom.",
        "Я работаю в школе."
      ],
      [
        "dolgozol",
        "ты работаешь",
        "Hol dolgozol?",
        "Где ты работаешь?"
      ]
    ],
    "model": [
      "Tanár vagyok.",
      "Я учитель / учительница.",
      "Vagyok — форма «я есть», необходимая в таком предложении."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "dolgozom",
        "options": [
          "я работаю",
          "ты работаешь",
          "Где ты работаешь?"
        ],
        "feedback": "dolgozom — я работаю. Az iskolában dolgozom. — Я работаю в школе."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я работаю»?",
        "options": [
          "Dolgozom.",
          "Dolgozol.",
          "Dolgozik."
        ],
        "feedback": "Dolgozom — я работаю; dolgozol — ты работаешь; dolgozik — он / она работает."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Tanár vagyok.",
        "file": "audio/a1-piper/b1add5031c2132.mp3",
        "options": [
          "Я учитель / учительница.",
          "Ева — врач.",
          "Где ты работаешь?"
        ],
        "feedback": "Tanár vagyok. — Я учитель / учительница. Vagyok — форма «я есть», необходимая в таком предложении."
      },
      {
        "type": "read",
        "ask": "Кем работает Ева?",
        "source": "Péter tanár.\nAz iskolában dolgozik.\nÉva orvos.\nA kórházban dolgozik.\nAnna pincérnő.\nAz étteremben dolgozik.",
        "options": [
          "Врачом.",
          "Учительницей.",
          "Официанткой."
        ],
        "feedback": "Ответ по тексту: Врачом.",
        "translations": "Петер — учитель.\nОн работает в школе.\nЕва — врач.\nОна работает в больнице.\nАнна — официантка.\nОна работает в ресторане."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Hol ___?",
        "cue": "Где ты работаешь?",
        "expected": "dolgozol",
        "feedback": "Hol dolgozol? — Где ты работаешь?"
      }
    ]
  },
  {
    "id": 15,
    "title": "Описываем людей: какой он?",
    "rule": [
      "Прилагательное как определение и сказуемое — Melléknevek",
      "Венгерское прилагательное не меняется по роду: kedves tanár может обозначать и учителя, и учительницу. Перед существительным прилагательное не согласуется с ним по числу и падежу: kedves tanár — «приветливый учитель», kedves tanárok — «приветливые учителя». Fiatal orvos — «молодой врач». Если мы сообщаем качество человека, прилагательное выступает сказуемым: A tanár kedves. — «Учитель добрый». В третьем лице настоящего времени при обычном утверждении о качестве глагол-связка не используется; во множественном числе прилагательное-сказуемое получает -k (kedvesek): A tanárok kedvesek. В единственном числе нельзя говорить *A tanár kedves van. Но с «я» и «ты» формы «быть» нужны: Kedves vagyok. — «Я добрый / добрая»; Magas vagy. — «Ты высокий / высокая». Отрицание nem ставим перед сказуемым: A tanár nem magas. — «Учитель невысокий». Усиление nagyon — «очень»: A tanár nagyon kedves. Вопрос о качестве: Milyen a tanár? — «Каков учитель?» / «Какой он, учитель?»",
      "Kedves tanár. — A tanár kedves. / A tanár nem magas. / Nagyon fiatal."
    ],
    "examples": [
      [
        "Milyen?",
        "какой? какая? какое?",
        "Milyen a tanár?",
        "Какой учитель? / Какой он, учитель?"
      ],
      [
        "kedves",
        "милый, любезный",
        "Ez egy kedves ember.",
        "Это милый человек."
      ]
    ],
    "model": [
      "Milyen az új tanár?",
      "Каков новый учитель?",
      "Milyen? — какой?; új — новый; az перед словом с гласной."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "Milyen?",
        "options": [
          "какой? какая? какое?",
          "добрый / приветливый учитель",
          "молодой врач"
        ],
        "feedback": "Milyen? — какой? какая? какое?. Milyen a tanár? — Какой учитель? / Какой он, учитель?"
      },
      {
        "type": "rule",
        "ask": "Как по-венгерски сказать «Учитель невысокий»?",
        "options": [
          "A tanár nem magas.",
          "A tanár magas.",
          "A tanár nem magasan."
        ],
        "feedback": "Nem ставится перед прилагательным-сказуемым magas. Форма magasan означает «высоко» как наречие."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Milyen az új tanár?",
        "file": "audio/a1-piper/1f438bd4fb1034.mp3",
        "options": [
          "Каков новый учитель?",
          "Добрый / приветливый учитель.",
          "Учитель добрый / приветливый."
        ],
        "feedback": "Milyen az új tanár? — Каков новый учитель? Milyen? — какой?; új — новый; az перед словом с гласной."
      },
      {
        "type": "read",
        "ask": "Какой Петер?",
        "source": "Péter orvos.\nMagas és kedves.\nÉva tanár.\nFiatal és kedves.\nAz iskola nagy.\nA szoba kicsi.",
        "options": [
          "Высокий и приветливый.",
          "Молодой и невысокий.",
          "Невысокий и недобрый."
        ],
        "feedback": "Ответ по тексту: Высокий и приветливый.",
        "translations": "Петер — врач.\nОн высокий и приветливый.\nЕва — учительница.\nОна молодая и приветливая.\nШкола большая.\nКомната маленькая."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Ez egy ___ ember.",
        "cue": "Это милый человек.",
        "expected": "kedves",
        "feedback": "Ez egy kedves ember. — Это милый человек."
      }
    ]
  },
  {
    "id": 16,
    "title": "У меня есть — у меня нет",
    "rule": [
      "Принадлежность и наличие: van / nincs + личное окончание",
      "Для «у меня есть книга» по-венгерски говорим Van egy könyvem. Существительное könyv принимает личное окончание -em («моя книга»), а van сообщает о наличии. Не надо переводить это по словам как «есть одна моя книга». Сравните: Van könyved? — «У тебя есть книга?»; здесь -ed означает «твоя». У существительного с конечной a при таком окончании a становится долгой á: táska → táskám («моя сумка»), táskád («твоя сумка»). У слова autó формы проще: autóm («моя машина»), autód («твоя машина»). Отсутствие передаём словом nincs: Nincs autóm. — «У меня нет машины». В нейтральном отрицании наличия не используем *nem van: утвердительная форма van и отрицательная nincs образуют пару. Nem, nincs autóm. — «Нет, у меня нет машины»: первое nem — самостоятельный ответ «нет», а nincs выражает отсутствие. Значение «родной брат или сестра» повторяем в вопросе Van testvéred? и ответе Van egy húgom. — «У меня есть младшая сестра». Все эти примеры — безопасные учебные ситуации; личные реальные сведения сообщать не требуется.",
      "Van egy könyvem. — Nincs könyvem. / Van autód? — Nem, nincs autóm. / Van egy testvérem."
    ],
    "examples": [
      [
        "nincs",
        "нет; отсутствует",
        "Nincs autóm.",
        "У меня нет машины."
      ],
      [
        "könyvem",
        "моя книга",
        "Van egy könyvem.",
        "У меня есть книга."
      ]
    ],
    "model": [
      "Van könyved?",
      "У тебя есть книга?",
      "Könyv → könyved: окончание -ed показывает «твоя»."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "nincs",
        "options": [
          "нет; отсутствует",
          "моя книга",
          "твоя книга"
        ],
        "feedback": "nincs — нет; отсутствует. Nincs autóm. — У меня нет машины."
      },
      {
        "type": "rule",
        "ask": "Как сказать «У меня нет машины»?",
        "options": [
          "Nincs autóm.",
          "Van autóm.",
          "Nincs autód."
        ],
        "feedback": "Nincs выражает отсутствие; autóm — моя машина. Van autóm означает «у меня есть машина», autód — «твоя машина»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Van könyved?",
        "file": "audio/a1-piper/c5d570cd8a77e1.mp3",
        "options": [
          "У тебя есть книга?",
          "У меня есть книга.",
          "У меня есть сумка."
        ],
        "feedback": "Van könyved? — У тебя есть книга? Könyv → könyved: окончание -ed показывает «твоя»."
      },
      {
        "type": "read",
        "ask": "Чего у Анны нет?",
        "source": "A nevem Anna.\nVan egy testvérem.\nVan egy könyvem.\nVan egy táskám.\nNincs autóm.",
        "options": [
          "Машины.",
          "Книги.",
          "Сумки."
        ],
        "feedback": "Ответ по тексту: Машины.",
        "translations": "Меня зовут Анна.\nУ меня есть брат или сестра.\nУ меня есть книга.\nУ меня есть сумка.\nУ меня нет машины."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Van egy ___.",
        "cue": "У меня есть книга.",
        "expected": "könyvem",
        "feedback": "Van egy könyvem. — У меня есть книга."
      }
    ]
  },
  {
    "id": 17,
    "title": "Комнаты дома: где находится?",
    "rule": [
      "Где? Повторяем -ban/-ben и названия комнат",
      "Вопрос Hol? означает «где?» и описывает местонахождение без движения. Для «внутри помещения» часто используется суффикс -ban/-ben, присоединяемый к слову: konyha → konyhában («на кухне»), szoba → szobában («в комнате»), hálószoba → hálószobában («в спальне»). Обратите внимание: конечная a перед суффиксом удлиняется до á. В слове nappali («гостиная») этой замены нет: nappaliban («в гостиной»). Конечное i не требует -ben: выбор суффикса зависит от слова в целом. Выбор -ban или -ben зависит от гармонии гласных основы: kert → kertben («в саду»), но konyha → konyhában. В нейтральном ответе на вопрос Hol? место часто стоит перед глаголом: Az ágy a hálószobában van. — «Кровать в спальне». Сравните два способа сказать, что предмет находится в комнате: A szobában van egy szekrény. — «В комнате есть шкаф» и A szekrény a szobában van. — «Шкаф находится в комнате». Это правило говорит о том, где предмет расположен, а не куда его несут или идут.",
      "Hol van az ágy? — A hálószobában van. / A lámpa a nappaliban van."
    ],
    "examples": [
      [
        "konyhában",
        "на кухне",
        "A konyhában van egy asztal.",
        "На кухне есть стол."
      ],
      [
        "nappaliban",
        "в гостиной",
        "A nappaliban van egy lámpa.",
        "В гостиной есть лампа."
      ]
    ],
    "model": [
      "Hol van az ágy?",
      "Где кровать?",
      "Hol — где; az — определённый артикль перед гласной; ágy — кровать."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "konyhában",
        "options": [
          "на кухне",
          "в гостиной",
          "в ванной комнате"
        ],
        "feedback": "konyhában — на кухне. A konyhában van egy asztal. — На кухне есть стол."
      },
      {
        "type": "rule",
        "ask": "Как правильно сказать «в спальне»?",
        "options": [
          "hálószobában",
          "hálószobába",
          "hálószoba"
        ],
        "feedback": "На вопрос Hol? («Где?») подходит hálószobában. Hálószobába означает «в спальню» (куда?), hálószoba — просто «спальня»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hol van az ágy?",
        "file": "audio/a1-piper/2a6ade1070eee5.mp3",
        "options": [
          "Где кровать?",
          "Кровать находится в спальне.",
          "На кухне есть стол."
        ],
        "feedback": "Hol van az ágy? — Где кровать? Hol — где; az — определённый артикль перед гласной; ágy — кровать."
      },
      {
        "type": "read",
        "ask": "Где находится кровать?",
        "source": "A lakás nagy.\nA konyhában van egy asztal.\nA nappaliban van egy lámpa.\nAz ágy a hálószobában van.\nA fürdőszoba kicsi.\nAz ablak a nappaliban van.",
        "options": [
          "В спальне.",
          "На кухне.",
          "В гостиной."
        ],
        "feedback": "Ответ по тексту: В спальне.",
        "translations": "Квартира большая.\nНа кухне есть стол.\nВ гостиной есть лампа.\nКровать находится в спальне.\nВанная комната маленькая.\nОкно находится в гостиной."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "A ___ van egy lámpa.",
        "cue": "В гостиной есть лампа.",
        "expected": "nappaliban",
        "feedback": "A nappaliban van egy lámpa. — В гостиной есть лампа."
      }
    ]
  },
  {
    "id": 18,
    "title": "Куда идём? Hová? и -ba/-be",
    "rule": [
      "Hol? или Hová? — местонахождение и направление",
      "Не смешивайте два вопроса. Hová? и Hova? — равноправные формы вопроса «Куда?». Hol? — «Где?»; ответ означает, что человек уже находится в месте: A fiú az iskolában van. — «Мальчик в школе». Hová? — «Куда?»; ответ означает движение к месту: A fiú az iskolába megy. — «Мальчик идёт в школу». Для движения внутрь часто используются -ba/-be: bolt → boltba («в магазин»), ház → házba («в дом»), kert → kertbe («в сад»). Если слово заканчивается на a, она перед суффиксом меняется на á: iskola → iskolába, szoba → szobába, konyha → konyhába. Сравните пары: boltban — «в магазине» (где?), boltba — «в магазин» (куда?); kertben — «в саду», kertbe — «в сад». Вопрос Hová mész? — «Куда ты идёшь?»; ответ A boltba megyek. — «Я иду в магазин». Формы megyek (я иду), mész (ты идёшь), megy (он/она идёт) запоминаем как отдельные формы глагола megy. Не все места требуют -ba/-be: например, в выражении az asztalra («на стол») используется другое окончание. Пока отрабатываем движение внутрь помещений и других ограниченных пространств.",
      "Hol van Éva? — Az iskolában van. / Hová megy Éva? — Az iskolába megy."
    ],
    "examples": [
      [
        "iskolába",
        "в школу (куда?)",
        "Éva az iskolába megy.",
        "Ева идёт в школу."
      ],
      [
        "boltba",
        "в магазин",
        "Péter a boltba megy.",
        "Петер идёт в магазин."
      ]
    ],
    "model": [
      "Hová mész?",
      "Куда ты идёшь?",
      "Hová — куда; mész — идёшь (ты)."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "iskolába",
        "options": [
          "в школу (куда?)",
          "я иду / еду",
          "ты идёшь / едешь"
        ],
        "feedback": "iskolába — в школу (куда?). Éva az iskolába megy. — Ева идёт в школу."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я иду в магазин»?",
        "options": [
          "A boltba megyek.",
          "A boltban vagyok.",
          "A boltban megyek."
        ],
        "feedback": "Boltba — направление (куда?); megyek — я иду. Boltban — нахождение внутри магазина, а не движение к нему."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hová mész?",
        "file": "audio/a1-piper/abbb0f14d58bfe.mp3",
        "options": [
          "Куда ты идёшь?",
          "Где Ева?",
          "Ева находится в школе."
        ],
        "feedback": "Hová mész? — Куда ты идёшь? Hová — куда; mész — идёшь (ты)."
      },
      {
        "type": "read",
        "ask": "Куда идёт Ева?",
        "source": "Reggel van.\nPéter a boltba megy.\nÉva az iskolába megy.\nAnna a házban van.\nAnna a konyhába megy.\nA ház nagy.",
        "options": [
          "В школу.",
          "В магазин.",
          "На кухню."
        ],
        "feedback": "Ответ по тексту: В школу.",
        "translations": "Сейчас утро.\nПетер идёт в магазин.\nЕва идёт в школу.\nАнна находится в доме.\nАнна идёт на кухню.\nДом большой."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Péter a ___ megy.",
        "cue": "Петер идёт в магазин.",
        "expected": "boltba",
        "feedback": "Péter a boltba megy. — Петер идёт в магазин."
      }
    ]
  },
  {
    "id": 19,
    "title": "На столе или на стуле? -on/-en/-ön",
    "rule": [
      "Где? На поверхности: -on/-en/-ön",
      "Для предмета, находящегося на поверхности, в венгерском языке часто используются суффиксы -on, -en, -ön: asztal → asztalon («на столе»), szék → széken («на стуле»), föld → földön («на земле»). Выбор зависит от гармонии гласных и основы: asztalon (гласные заднего ряда), széken (переднего ряда, неогублённые), földön (переднего ряда, огублённые). После конечной гласной часто добавляется -n: tábla → táblán. В этом примере конечная a удлиняется до á. Конкретные формы запоминайте вместе со словом. Ещё два полезных примера: polc → polcon («на полке»), fal → falon («на стене»). Обратите внимание: суффикс пишется слитно с существительным. Эти формы отвечают на вопрос Hol? («Где?»), как и знакомые -ban/-ben, но описывают другой тип места: A könyv a szobában van. — «Книга в комнате»; A könyv az asztalon van. — «Книга на столе». Здесь мы изучаем именно местонахождение, не направление движения «на стол». Не переносите -on/-en/-ön на любой объект: некоторые места употребляются с другими окончаниями.",
      "Hol van a könyv? — Az asztalon van. / Hol van a telefon? — A széken van."
    ],
    "examples": [
      [
        "polc",
        "полка",
        "A polc nagy.",
        "Полка большая."
      ],
      [
        "föld",
        "земля, поверхность земли",
        "A föld vizes.",
        "Земля мокрая."
      ]
    ],
    "model": [
      "Hol van a könyv?",
      "Где книга?",
      "Hol спрашивает о местонахождении."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "polc",
        "options": [
          "полка",
          "земля, поверхность земли",
          "на столе"
        ],
        "feedback": "polc — полка. A polc nagy. — Полка большая."
      },
      {
        "type": "rule",
        "ask": "Как правильно сказать «на стуле»?",
        "options": [
          "a széken",
          "a székben",
          "a székre"
        ],
        "feedback": "Szék → széken: суффикс -en отвечает на Hol? («Где?»). Székben может обозначать положение в кресле или сиденье; székre — на стул (куда?). В данном примере нужна форма széken."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hol van a könyv?",
        "file": "audio/a1-piper/43c6de579f07f7.mp3",
        "options": [
          "Где книга?",
          "Книга находится на столе.",
          "Телефон находится на стуле."
        ],
        "feedback": "Hol van a könyv? — Где книга? Hol спрашивает о местонахождении."
      },
      {
        "type": "read",
        "ask": "Где находится телефон?",
        "source": "A szobában van egy asztal.\nA könyv az asztalon van.\nA telefon a széken van.\nA tábla a falon van.\nA lámpa a polcon van.\nA kulcs a földön van.",
        "options": [
          "На стуле.",
          "На столе.",
          "На стене."
        ],
        "feedback": "Ответ по тексту: На стуле.",
        "translations": "В комнате есть стол.\nКнига находится на столе.\nТелефон находится на стуле.\nДоска находится на стене.\nЛампа стоит на полке.\nКлюч лежит на полу."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "A ___ vizes.",
        "cue": "Земля мокрая.",
        "expected": "föld",
        "feedback": "A föld vizes. — Земля мокрая."
      }
    ]
  },
  {
    "id": 20,
    "title": "В классе: рядом, перед, за, под",
    "rule": [
      "Послелоги положения: mellett, előtt, mögött, alatt",
      "Если мы хотим сказать «рядом со столом», «перед дверью», «за шкафом» или «под столом», часто используются отдельные слова после существительного. Это послелоги: mellett — «рядом с», előtt — «перед», mögött — «за, позади», alatt — «под». Сравните az asztal mellett («рядом со столом»), az ajtó előtt («перед дверью»), a szekrény mögött («за шкафом»), az asztal alatt («под столом»). Важно: послелог пишется отдельно, после существительного, а не перед ним, как русский предлог. Теперь сравните три способа отвечать на Hol?: a szobában («в комнате»), az asztalon («на столе»), az asztal alatt («под столом»). Все они обозначают положение, но разные отношения в пространстве. При движении внутрь на вопрос Hová? по-прежнему используем -ba/-be: A diák az iskolába megy. — «Ученик идёт в школу». В этом уроке послелоги mellett, előtt, mögött, alatt учим в ответах на вопрос «где?». Они не заменяют формы направления: например, az asztal alatt — под столом, az asztal alá — под стол (куда?). Последнюю форму пока достаточно узнать.",
      "Hol van a táska? — Az asztal alatt van. / A tábla az ajtó mellett van."
    ],
    "examples": [
      [
        "alatt",
        "под",
        "A táska az asztal alatt van.",
        "Сумка находится под столом."
      ],
      [
        "tanterem",
        "учебный класс; классная комната",
        "Ez egy tanterem.",
        "Это классная комната."
      ]
    ],
    "model": [
      "A tábla az ajtó mellett van.",
      "Доска рядом с дверью.",
      "Mellett — «рядом с»; стоит после ajtó."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "alatt",
        "options": [
          "под",
          "учебный класс; классная комната",
          "рядом со стулом"
        ],
        "feedback": "alatt — под. A táska az asztal alatt van. — Сумка находится под столом."
      },
      {
        "type": "rule",
        "ask": "Что означает «az asztal alatt»?",
        "options": [
          "под столом",
          "на столе",
          "перед столом"
        ],
        "feedback": "Alatt означает «под», и как послелог пишется после существительного отдельно: az asztal alatt. Asztalon означает «на столе»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "A tábla az ajtó mellett van.",
        "file": "audio/a1-piper/fdd82de452153f.mp3",
        "options": [
          "Доска рядом с дверью.",
          "Учитель перед дверью.",
          "Сумка находится под столом."
        ],
        "feedback": "A tábla az ajtó mellett van. — Доска рядом с дверью. Mellett — «рядом с»; стоит после ajtó."
      },
      {
        "type": "read",
        "ask": "Где находится сумка?",
        "source": "Ez egy tanterem.\nA tábla az ajtó mellett van.\nA könyv az asztalon van.\nA táska az asztal alatt van.\nA tanár az ajtó előtt van.\nA diák az iskolába megy.",
        "options": [
          "Под столом.",
          "На столе.",
          "За дверью."
        ],
        "feedback": "Ответ по тексту: Под столом.",
        "translations": "Это классная комната.\nДоска рядом с дверью.\nКнига на столе.\nСумка под столом.\nУчитель перед дверью.\nУченик идёт в школу."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Ez egy ___.",
        "cue": "Это классная комната.",
        "expected": "tanterem",
        "feedback": "Ez egy tanterem. — Это классная комната."
      }
    ]
  },
  {
    "id": 21,
    "title": "Что делаю? Настоящее время: tanulok, tanulsz",
    "rule": [
      "Настоящее время: кто выполняет действие?",
      "В венгерском языке личное окончание глагола показывает, кто действует, поэтому местоимения én («я»), te («ты»), ő («он/она») часто можно опустить. Начнём с неопределённого спряжения в единственном числе. У tanul («учиться») формы tanulok («я учусь»), tanulsz («ты учишься»), tanul («он/она учится»). У beszél («говорить») окончания согласуются с гласными основы: beszélek, beszélsz, beszél. У olvas («читать») в форме «ты» после шипящего s употребляется -ol: olvasok, olvasol, olvas. Сравните ír («писать»): írok, írsz, ír. Несмотря на гласную í переднего ряда, здесь употребляется -ok; запомните форму írok. В примере Péter levelet ír. («Петер пишет письмо») levél → levelet: é сокращается до e и добавляется -et. Отдельно запоминаем глагол dolgozik («работать»): dolgozom, dolgozol, dolgozik. Его форма «я» с -om характерна для традиционного спряжения многих глаголов на -ik; такие глаголы нельзя механически подогнать под tanulok. Сейчас мы описываем действия без определённого прямого дополнения: Tanulok. — «Я учусь»; Olvasol? — «Ты читаешь?». Выбор формы с определённым дополнением, например «я читаю эту книгу», будем изучать отдельно. В предложении с личным глаголом дополнительная связка van не нужна: Péter tanul. — «Петер учится».",
      "Én tanulok. — Te tanulsz. — Anna tanul. / Olvasok. — Olvasol? — Péter olvas."
    ],
    "examples": [
      [
        "ír",
        "писать",
        "Péter levelet ír.",
        "Петер пишет письмо."
      ],
      [
        "tanulok",
        "я учусь",
        "Én tanulok.",
        "Я учусь."
      ]
    ],
    "model": [
      "Te tanulsz.",
      "Ты учишься.",
      "Tanul + -sz: второе лицо единственного числа."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "ír",
        "options": [
          "писать",
          "я учусь",
          "ты учишься"
        ],
        "feedback": "ír — писать. Péter levelet ír. — Петер пишет письмо."
      },
      {
        "type": "rule",
        "ask": "Как правильно сказать «Ты читаешь»?",
        "options": [
          "Te olvasol.",
          "Te olvassz.",
          "Te olvasok."
        ],
        "feedback": "У olvas после конечного s форма второго лица olvasol. Olvasok означает «я читаю»; *olvassz не является правильной формой."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Te tanulsz.",
        "file": "audio/a1-piper/cd9f2dd4edb285.mp3",
        "options": [
          "Ты учишься.",
          "Я учусь.",
          "Анна учится."
        ],
        "feedback": "Te tanulsz. — Ты учишься. Tanul + -sz: второе лицо единственного числа."
      },
      {
        "type": "read",
        "ask": "Кто работает?",
        "source": "Én tanulok.\nAnna is tanul.\nPéter dolgozik.\nTe olvasol.\nÉn magyarul beszélek.\nAnna oroszul beszél.",
        "options": [
          "Петер.",
          "Анна.",
          "Я."
        ],
        "feedback": "Ответ по тексту: Петер.",
        "translations": "Я учусь.\nАнна тоже учится.\nПетер работает.\nТы читаешь.\nЯ говорю по-венгерски.\nАнна говорит по-русски."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Én ___.",
        "cue": "Я учусь.",
        "expected": "tanulok",
        "feedback": "Én tanulok. — Я учусь."
      }
    ]
  },
  {
    "id": 22,
    "title": "Что нравится делать? Szeretek и nem szeretek",
    "rule": [
      "Szeret + főnévi igenév: люблю делать что-то",
      "Чтобы рассказать о любимом действии, используем личную форму szeret («любить, нравиться») и инфинитив — начальную форму другого глагола. В настоящем времени: én szeretek («я люблю»), te szeretsz («ты любишь»), ő szeret («он/она любит»). Инфинитив многих глаголов образуется с -ni: olvas → olvasni («читать»), tanul → tanulni («учиться»), főz → főzni («готовить»), sétál → sétálni («гулять»). В конструкции с szeret инфинитив не изменяется по лицам: Szeretek olvasni. — «Я люблю читать»; Anna szeret főzni. — «Анна любит готовить». Вопрос без вопросительного слова можно задать интонацией: Szeretsz olvasni? — «Ты любишь читать?»; личное окончание остаётся прежним. Для отрицания ставим nem перед личным глаголом: Nem szeretek főzni. — «Я не люблю готовить». Если вы хотите сказать «я люблю чай», используется другая конструкция: Szeretem a teát. Здесь важно определённое спряжение; его изучим отдельно. Пока отрабатываем прозрачный шаблон szeret + инфинитив. Сравните две разные конструкции: szeretek olvasni («люблю читать») и olvasok («читаю сейчас или вообще»).",
      "Szeretek tanulni. — Szeretsz olvasni? — Nem szeretek főzni."
    ],
    "examples": [
      [
        "szeretek",
        "я люблю (что-то делать)",
        "Szeretek olvasni.",
        "Я люблю читать."
      ],
      [
        "szeretsz",
        "ты любишь (что-то делать)",
        "Szeretsz főzni?",
        "Ты любишь готовить?"
      ]
    ],
    "model": [
      "Szeretek olvasni.",
      "Я люблю читать.",
      "Szeretek — личная форма; olvasni — инфинитив."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "szeretek",
        "options": [
          "я люблю (что-то делать)",
          "ты любишь (что-то делать)",
          "читать (неопределённая форма)"
        ],
        "feedback": "szeretek — я люблю (что-то делать). Szeretek olvasni. — Я люблю читать."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я не люблю готовить»?",
        "options": [
          "Nem szeretek főzni.",
          "Nem szeretsz főzni.",
          "Szeret főzni."
        ],
        "feedback": "Nem ставим перед личным глаголом szeretek, а инфинитив főzni не изменяется по лицам. Szeretsz означает «ты любишь»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Szeretek olvasni.",
        "file": "audio/a1-piper/5c3df13e20385f.mp3",
        "options": [
          "Я люблю читать.",
          "Ты любишь готовить?",
          "Анна любит учиться."
        ],
        "feedback": "Szeretek olvasni. — Я люблю читать. Szeretek — личная форма; olvasni — инфинитив."
      },
      {
        "type": "read",
        "ask": "Что Петер не любит делать?",
        "source": "Én szeretek olvasni.\nEste olvasok.\nAnna szeret főzni.\nReggel szeretek sétálni.\nPéter nem szeret főzni.\nPéter szeret tanulni.",
        "options": [
          "Готовить.",
          "Учиться.",
          "Читать."
        ],
        "feedback": "Ответ по тексту: Готовить.",
        "translations": "Я люблю читать.\nВечером я читаю.\nАнна любит готовить.\nУтром я люблю гулять.\nПетер не любит готовить.\nПетер любит учиться."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ főzni?",
        "cue": "Ты любишь готовить?",
        "expected": "szeretsz",
        "feedback": "Szeretsz főzni? — Ты любишь готовить?"
      }
    ]
  },
  {
    "id": 23,
    "title": "Когда? Дни недели и время: Mikor? -kor",
    "rule": [
      "Mikor? Когда? Время и дни недели",
      "Сначала различайте два вопроса: Hány óra van? — «Который час?»; Hány órakor? — «Во сколько (происходит действие)?» Ответ на первый вопрос: Nyolc óra van. — «Восемь часов». Чтобы сказать, когда что-то происходит, прибавляем к числу часов суффикс -kor: nyolc → nyolckor («в восемь»), hat → hatkor («в шесть»), или используем полную форму nyolc órakor. Óra → órakor: конечная a удлиняется до á перед -kor. Суффикс -kor не меняется по гармонии гласных. В A1 начинаем с полных часов; «половина третьего» и более сложные варианты добавим отдельно. С днями недели употребляются следующие формы: hétfőn — в понедельник, kedden — во вторник, szerdán — в среду, csütörtökön — в четверг, pénteken — в пятницу, szombaton — в субботу, vasárnap — в воскресенье. Обратите внимание: конечная a удлиняется до á в szerdán. Reggel означает «утром», délután — «во второй половине дня», este — «вечером». Слова времени часто ставятся в начале короткой фразы, но это не единственно возможный порядок слов: Hétfőn tanulok. — «В понедельник я учусь»; Reggel nyolckor dolgozom. — «Утром в восемь я работаю». Существительное óra также означает «урок» или «час», поэтому выбирайте перевод по контексту.",
      "Hány óra van? — Nyolc óra van. / Hány órakor tanulsz? — Nyolckor."
    ],
    "examples": [
      [
        "óra",
        "час; время на часах",
        "Nyolc óra van.",
        "Сейчас восемь часов."
      ],
      [
        "nyolckor",
        "в восемь часов",
        "Nyolckor tanulok.",
        "В восемь часов я учусь."
      ]
    ],
    "model": [
      "Hány óra van?",
      "Который час?",
      "Вопрос о текущем времени."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "óra",
        "options": [
          "час; время на часах",
          "когда?",
          "который час?"
        ],
        "feedback": "óra — час; время на часах. Nyolc óra van. — Сейчас восемь часов."
      },
      {
        "type": "rule",
        "ask": "Как правильно сказать «в понедельник в восемь часов»?",
        "options": [
          "hétfőn nyolckor",
          "hétfőkor nyolcon",
          "hétfőben nyolckor"
        ],
        "feedback": "Для понедельника используем hétfőn, для целого часа — nyolckor. В данном примере -kor обозначает время на часах. С названиями дней недели используются другие формы, например hétfőn. Сравните также karácsonykor — на Рождество."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hány óra van?",
        "file": "audio/a1-piper/76a688c3046083.mp3",
        "options": [
          "Который час?",
          "Сейчас восемь часов.",
          "Во сколько ты учишься?"
        ],
        "feedback": "Hány óra van? — Который час? Вопрос о текущем времени."
      },
      {
        "type": "read",
        "ask": "В котором часу я учусь в понедельник?",
        "source": "Hétfőn tanulok.\nReggel nyolckor tanulok.\nKedden dolgozom.\nDélután olvasok.\nSzerdán is tanulok.\nEste hatkor beszélek.",
        "options": [
          "В восемь.",
          "В шесть.",
          "В девять."
        ],
        "feedback": "Ответ по тексту: В восемь.",
        "translations": "В понедельник я учусь.\nУтром в восемь я учусь.\nВо вторник я работаю.\nПосле полудня я читаю.\nВ среду я тоже учусь.\nВечером в шесть я разговариваю."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ tanulok.",
        "cue": "В восемь часов я учусь.",
        "expected": "nyolckor",
        "feedback": "Nyolckor tanulok. — В восемь часов я учусь."
      }
    ]
  },
  {
    "id": 24,
    "title": "В магазине: kérek и винительный падеж -t",
    "rule": [
      "Kérek... Просьба в магазине и дополнение с -t",
      "В магазине полезно начать с вежливой готовой фразы Kérek... («Мне, пожалуйста...»), буквально «я прошу». Название предмета, который мы просим, ставим в винительном падеже: оно отвечает на вопрос Mit? («Что?»). В венгерском винительный падеж часто обозначается окончанием -t: banán → banánt («банан»), kávé → kávét («кофе»). Если слово оканчивается на a, перед окончанием оно удлиняется до á: alma → almát, tea → teát. В других словах появляется соединительная гласная: tej → tejet, kenyér → kenyeret (é → e); у víz при добавлении окончания тоже сокращается гласная: víz → vizet. Эти формы лучше запоминать на конкретных примерах, а не пытаться добавлять -t механически к любому слову. Сравните: Ez egy alma. — «Это яблоко» (название предмета); Kérek egy almát. — «Мне, пожалуйста, одно яблоко» (объект просьбы). Когда количество не указано: Kérek tejet. — «Мне молока, пожалуйста». Цена: Mennyibe kerül a tea? — «Сколько стоит чай?»; A tea ezer forint. — «Чай стоит тысячу форинтов». Пока используем Kérek... как готовую форму просьбы; Anna kér... означает «Анна просит / заказывает». Kenyeret is kér. — Она просит ещё и хлеб. Elköszön — прощается; Anna elköszön. — Анна прощается. Противопоставление неопределённого и определённого спряжения изучим в отдельном разделе.",
      "Kérek egy almát. — Mennyibe kerül? — Ezer forint."
    ],
    "examples": [
      [
        "almát",
        "яблоко (что? винительный падеж)",
        "Kérek egy almát.",
        "Мне, пожалуйста, одно яблоко."
      ],
      [
        "kérek",
        "я прошу; мне, пожалуйста",
        "Kérek egy teát.",
        "Мне, пожалуйста, чай."
      ]
    ],
    "model": [
      "Kérek egy almát.",
      "Мне, пожалуйста, одно яблоко.",
      "Alma → almát: a удлиняется до á перед -t."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "almát",
        "options": [
          "яблоко (что? винительный падеж)",
          "я прошу; мне, пожалуйста",
          "банан (что? винительный падеж)"
        ],
        "feedback": "almát — яблоко (что? винительный падеж). Kérek egy almát. — Мне, пожалуйста, одно яблоко."
      },
      {
        "type": "rule",
        "ask": "Как в магазине попросить одно яблоко?",
        "options": [
          "Kérek egy almát.",
          "Kérek egy alma.",
          "Kérek egy almában."
        ],
        "feedback": "После kérek требуется объект просьбы: alma → almát, где конечная a удлиняется до á и добавляется -t. Almában означает «в яблоке»."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Kérek egy almát.",
        "file": "audio/a1-piper/c9ee7d2bfa9da9.mp3",
        "options": [
          "Мне, пожалуйста, одно яблоко.",
          "Мне, пожалуйста, кофе.",
          "Мне, пожалуйста, молоко."
        ],
        "feedback": "Kérek egy almát. — Мне, пожалуйста, одно яблоко. Alma → almát: a удлиняется до á перед -t."
      },
      {
        "type": "read",
        "ask": "Что Анна просит в конце покупок?",
        "source": "Anna a boltban van.\nAnna egy almát kér.\nKenyeret is kér.\nA tea ezer forint.\nAnna tejet kér.\nAnna elköszön.",
        "options": [
          "Молоко.",
          "Кофе.",
          "Банан."
        ],
        "feedback": "Ответ по тексту: Молоко.",
        "translations": "Анна в магазине.\nАнна просит одно яблоко.\nОна просит ещё и хлеб.\nЧай стоит тысячу форинтов.\nАнна просит молоко.\nАнна прощается."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ egy teát.",
        "cue": "Мне, пожалуйста, чай.",
        "expected": "kérek",
        "feedback": "Kérek egy teát. — Мне, пожалуйста, чай."
      }
    ]
  },
  {
    "id": 25,
    "title": "Вежливо просим: szeretnék",
    "rule": [
      "Udvarias kérés: kérek и szeretnék",
      "В предыдущем уроке мы использовали Kérek egy teát. — «Мне, пожалуйста, чай». Это обычная вежливая просьба. Ещё мягче можно сказать Szeretnék egy teát. — «Я хотел(а) бы чай». Szeretnék — форма условного наклонения глагола szeret («любить»); в просьбе она выражает желание, но сейчас изучаем её как готовую формулу вежливой просьбы, не всю систему условного наклонения. Сравните: én szeretnék («я хотел(а) бы»), te szeretnél («ты хотел(а) бы»), ő / Ön szeretne («он/она хотел(а) бы; Вы хотели бы»). Вежливое Ön употребляется с формой третьего лица: Mit szeretne? — «Что Вы хотели бы?». После szeretnék может стоять существительное в винительном падеже: Szeretnék egy kávét. — «Я хотел(а) бы кофе»; или инфинитив: Szeretnék fizetni. — «Я хотел(а) бы расплатиться». Уже знакомые формы не исчезают: kávé → kávét, tea → teát, víz → vizet. В кафе удобно пользоваться короткими выражениями Egy pohár vizet, kérem. («Стакан воды, пожалуйста») и Cukor nélkül. («Без сахара»). Слово nélkül («без») следует после существительного: cukor nélkül. Для начинающего важно различать смысл: szeretek olvasni — «люблю читать» (привычка); szeretnék olvasni — «хотел(а) бы почитать» (желание).",
      "Kérek egy teát. — Szeretnék egy teát. / Szeretek olvasni. — Szeretnék olvasni."
    ],
    "examples": [
      [
        "szeretnék",
        "я хотел(а) бы",
        "Szeretnék egy teát.",
        "Я хотел(а) бы чай."
      ],
      [
        "szeretnél",
        "ты хотел(а) бы",
        "Szeretnél egy kávét?",
        "Ты хотел(а) бы кофе?"
      ]
    ],
    "model": [
      "Kérek egy teát.",
      "Мне, пожалуйста, чай.",
      "Kérek — обычная вежливая просьба."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "szeretnék",
        "options": [
          "я хотел(а) бы",
          "ты хотел(а) бы",
          "Вы хотели бы (вежливо); он/она хотел(а) бы"
        ],
        "feedback": "szeretnék — я хотел(а) бы. Szeretnék egy teát. — Я хотел(а) бы чай."
      },
      {
        "type": "rule",
        "ask": "Как по-венгерски вежливо сказать «Я хотел(а) бы чай»?",
        "options": [
          "Szeretnék egy teát.",
          "Szeretek egy teát.",
          "Szeretnél egy teát."
        ],
        "feedback": "Szeretnék — «я хотел(а) бы»; szeretek — «я люблю» в другой конструкции, szeretnél — «ты хотел(а) бы». Teát имеет винительный -t."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Kérek egy teát.",
        "file": "audio/a1-piper/cc955c4f333e4a.mp3",
        "options": [
          "Мне, пожалуйста, чай.",
          "Я хотел(а) бы чай.",
          "Что Вы хотели бы?"
        ],
        "feedback": "Kérek egy teát. — Мне, пожалуйста, чай. Kérek — обычная вежливая просьба."
      },
      {
        "type": "read",
        "ask": "Какой чай заказывает Анна?",
        "source": "Anna egy kávézóban van.\nAnna egy teát szeretne.\nCukor nélkül kéri.\nPéter egy kávét szeretne.\nAnna egy pohár vizet is kér.\nKöszönöm szépen!",
        "options": [
          "Без сахара.",
          "С сахаром.",
          "С молоком."
        ],
        "feedback": "Ответ по тексту: Без сахара.",
        "translations": "Анна в кафе.\nАнна хотела бы чай.\nОна просит чай без сахара.\nПетер хотел бы кофе.\nАнна просит ещё стакан воды.\nБольшое спасибо!"
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ egy kávét?",
        "cue": "Ты хотел(а) бы кофе?",
        "expected": "szeretnél",
        "feedback": "Szeretnél egy kávét? — Ты хотел(а) бы кофе?"
      }
    ]
  },
  {
    "id": 26,
    "title": "Сколько нужно? Hány? Mennyi? Кило и литры",
    "rule": [
      "Hány? Mennyi? Считаем предметы и измеряем продукты",
      "В магазине полезно различать Hány? («Сколько штук?») и Mennyi? («Какое количество?»). Для предметов, которые можно посчитать, спрашиваем Hány almát kér? — «Сколько яблок Вы хотите?». Для молока, воды, сыра как вещества обычно подходит Mennyi tejet kér? — «Сколько молока Вы хотите?». Mennyi? также может спрашивать об общем количестве считаемых предметов: Mennyi almát kér? — тоже возможный вопрос. Hány? уточняет число отдельных единиц: Hány liter tejet kér? — «Сколько литров молока Вы хотите?». Для выбора вопроса важно, считаем ли мы единицы или спрашиваем об общем количестве. После числительного существительное в венгерском языке остаётся в единственном числе: két alma — «два яблока», három tojás — «три яйца». Если предмет является дополнением глагола kérek или kér, на нём сохраняется винительный падеж: Két almát kérek. — «Мне, пожалуйста, два яблока». Не говорим *két almák. Меры ставим перед продуктом: egy kiló almát («килограмм яблок»), fél kiló sajtot («полкилограмма сыра»), egy liter tejet («литр молока»), két üveg vizet («две бутылки воды»). В данных конструкциях kiló, liter, üveg обозначают меру или тару, а винительный показатель находится на названии продукта: tejet, vizet, almát, sajtot. Если название продукта опущено, показатель получает сама единица: Két kilót kérek. Суффикс -t может требовать соединительной гласной: sajt → sajtot; tojás → tojást, без вставки. Вопрос Hány? сам по себе не означает «во сколько часов?» — для времени действия мы уже знаем Hány órakor?. Здесь тренируем покупки, а не время.",
      "Hány almát kér? — Két almát kérek. / Mennyi tejet kér? — Egy liter tejet kérek."
    ],
    "examples": [
      [
        "Hány?",
        "сколько штук? (для считаемых предметов)",
        "Hány almát kér?",
        "Сколько яблок Вы хотите?"
      ],
      [
        "sajtot",
        "сыр (что? винительный падеж)",
        "Sajtot kérek.",
        "Мне, пожалуйста, сыр."
      ]
    ],
    "model": [
      "Hány almát kér?",
      "Сколько яблок Вы хотите?",
      "Hány? для считаемых предметов."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "Hány?",
        "options": [
          "сколько штук? (для считаемых предметов)",
          "сколько? (количество вещества)",
          "полкилограмма"
        ],
        "feedback": "Hány? — сколько штук? (для считаемых предметов). Hány almát kér? — Сколько яблок Вы хотите?"
      },
      {
        "type": "rule",
        "ask": "Как попросить две бутылки воды?",
        "options": [
          "Két üveg vizet kérek.",
          "Két üvegek víz kérek.",
          "Két üveg víz kérek."
        ],
        "feedback": "После két мера üveg остаётся в единственном числе. Название продукта — vizet, потому что оно является дополнением глагола kérek."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hány almát kér?",
        "file": "audio/a1-piper/acca945a5cb636.mp3",
        "options": [
          "Сколько яблок Вы хотите?",
          "Мне, пожалуйста, два яблока.",
          "Сколько молока Вы хотите?"
        ],
        "feedback": "Hány almát kér? — Сколько яблок Вы хотите? Hány? для считаемых предметов."
      },
      {
        "type": "read",
        "ask": "Сколько яблок просит Анна?",
        "source": "Anna a piacon van.\nKét almát kér.\nPéter egy liter tejet kér.\nÉva fél kiló sajtot kér.\nAnna egy üveg vizet is kér.\nVégül két tojást kér.",
        "options": [
          "Два.",
          "Три.",
          "Одно."
        ],
        "feedback": "Ответ по тексту: Два.",
        "translations": "Анна на рынке.\nОна просит два яблока.\nПетер просит один литр молока.\nЕва просит полкилограмма сыра.\nАнна просит ещё одну бутылку воды.\nНаконец она просит два яйца."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ kérek.",
        "cue": "Мне, пожалуйста, сыр.",
        "expected": "sajtot",
        "feedback": "Sajtot kérek. — Мне, пожалуйста, сыр."
      }
    ]
  },
  {
    "id": 27,
    "title": "В ресторане: меню, заказ и счёт",
    "rule": [
      "Kérek egy... и Kérem a... в ресторане",
      "В ресторане нам понадобятся две похожие формулы. Kérek egy levest. — «Мне, пожалуйста, суп»: здесь egy («один/неопределённый артикль»), поэтому используется форма kérek. Kérem a számlát. — «Счёт, пожалуйста»: мы говорим об определённом счёте с артиклем a, поэтому употребляется форма kérem. Это наглядный пример различия между неопределённым и определённым спряжением венгерского глагола. Сейчас запоминаем две формулы; полную систему личных окончаний изучим отдельно. Сравните ещё Kérek egy salátát. — «Мне салат, пожалуйста» и Kérem az étlapot. — «Меню, пожалуйста». Вторая просьба относится к конкретному меню заведения, поэтому az étlapot и kérem. Слово étlap означает список блюд; menü в венгерском часто обозначает готовый набор блюд или комплексный обед, не всегда то же самое, что русское «меню». Названия еды в винительном падеже образуют формы leves → levest, saláta → salátát, sütemény → süteményt, étlap → étlapot. Для заказа подойдёт и мягкая форма Szeretnék egy salátát. — «Я хотел(а) бы салат». В начале диалога говорим Jó napot kívánok!, в конце Köszönöm и Viszontlátásra!",
      "Kérek egy levest. — Kérem az étlapot. — Kérem a számlát."
    ],
    "examples": [
      [
        "étlap",
        "меню, список блюд",
        "Kérem az étlapot.",
        "Меню, пожалуйста."
      ],
      [
        "menü",
        "комплексный обед, меню дня",
        "Ma jó a menü.",
        "Сегодня хорошее комплексное меню."
      ]
    ],
    "model": [
      "Kérek egy levest.",
      "Мне, пожалуйста, суп.",
      "Неопределённое дополнение egy levest → kérek."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "étlap",
        "options": [
          "меню, список блюд",
          "комплексный обед, меню дня",
          "основное блюдо"
        ],
        "feedback": "étlap — меню, список блюд. Kérem az étlapot. — Меню, пожалуйста."
      },
      {
        "type": "rule",
        "ask": "Как правильно попросить счёт в ресторане?",
        "options": [
          "Kérem a számlát.",
          "Kérek a számlát.",
          "Kérem egy számla."
        ],
        "feedback": "С конкретным счётом a számlát используется определённая форма kérem. Для неопределённого заказа: Kérek egy levest."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Kérek egy levest.",
        "file": "audio/a1-piper/feecfd6c6f0e2d.mp3",
        "options": [
          "Мне, пожалуйста, суп.",
          "Счёт, пожалуйста.",
          "Меню, пожалуйста."
        ],
        "feedback": "Kérek egy levest. — Мне, пожалуйста, суп. Неопределённое дополнение egy levest → kérek."
      },
      {
        "type": "read",
        "ask": "Что Петер просит в конце?",
        "source": "Péter egy étteremben ebédel.\nPéter az étlapot kéri.\nPéter egy levest kér.\nAnna egy salátát szeretne.\nPéter egy süteményt is kér.\nA leves finom.\nVégül Péter azt mondja: „Kérem a számlát.”",
        "options": [
          "Счёт.",
          "Ещё один суп.",
          "Стакан воды."
        ],
        "feedback": "Ответ по тексту: Счёт.",
        "translations": "Петер обедает в ресторане.\nПетер просит меню.\nПетер заказывает суп.\nАнна хотела бы салат.\nПетер также просит пирожное.\nСуп вкусный.\nВ конце Петер говорит: «Счёт, пожалуйста»."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Ma jó a ___.",
        "cue": "Сегодня хорошее комплексное меню.",
        "expected": "menü",
        "feedback": "Ma jó a menü. — Сегодня хорошее комплексное меню."
      }
    ]
  },
  {
    "id": 28,
    "title": "На рынке: цена, количество и вежливый выбор",
    "rule": [
      "Цена и выбор на рынке: повторяем полезные конструкции",
      "Теперь соединяем всё, что было в предыдущих уроках. На рынке можно начать с Szeretnék egy kiló paradicsomot. — «Я хотел(а) бы килограмм помидоров» или Egy kiló paradicsomot kérek. — «Мне килограмм помидоров, пожалуйста». В обоих случаях название продукта отвечает на Mit? («Что?»): paradicsom → paradicsomot, narancs → narancsot. После чисел и мер существительное остаётся в единственном числе, но винительный падеж сохраняется: két narancsot, egy kiló paradicsomot. Чтобы спросить цену, используем Mennyibe kerül a paradicsom? — «Сколько стоят помидоры?». В венгерском существительное может иметь форму единственного числа даже тогда, когда по-русски в переводе стоит множественное «помидоры». Ответ может быть коротким: Egy kiló ezer forint. — «Килограмм стоит тысячу форинтов» или Összesen kétezer forint. — «Всего две тысячи форинтов». Чтобы выразить мнение о цене: Ez olcsó. — «Это дёшево»; Ez drága. — «Это дорого»; Ez nem drága. — «Это не дорого». Здесь в настоящем времени с прилагательным третьего лица слово van не ставится: правильно Ez drága, а не *Ez drága van. Покупку завершаем Köszönöm! и Viszontlátásra! Это урок повторения: новая форма должна работать в реальном разговоре, а не только в тесте.",
      "Mennyibe kerül a paradicsom? — Egy kiló ezer forint. — Két kilót kérek."
    ],
    "examples": [
      [
        "paradicsomot",
        "помидор (винительный падеж, ед. число)",
        "Egy kiló paradicsomot kérek.",
        "Мне, пожалуйста, килограмм помидоров."
      ],
      [
        "narancsot",
        "апельсин (что? винительный падеж)",
        "Két narancsot kérek.",
        "Мне, пожалуйста, два апельсина."
      ]
    ],
    "model": [
      "Mennyibe kerül a paradicsom?",
      "Сколько стоят помидоры?",
      "Mennyibe kerül? спрашивает цену."
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "paradicsomot",
        "options": [
          "помидор (винительный падеж, ед. число)",
          "апельсин (что? винительный падеж)",
          "килограмм помидоров (в заказе)"
        ],
        "feedback": "paradicsomot — помидор (винительный падеж, ед. число). Egy kiló paradicsomot kérek. — Мне, пожалуйста, килограмм помидоров."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Всего две тысячи форинтов»?",
        "options": [
          "Összesen kétezer forint.",
          "Összesen kétszáz forint.",
          "Összesen két forint."
        ],
        "feedback": "Összesen означает «всего». Название валюты после числительного стоит в единственном числе: kétezer forint."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Mennyibe kerül a paradicsom?",
        "file": "audio/a1-piper/7f5262ddecf912.mp3",
        "options": [
          "Сколько стоят помидоры?",
          "Мне килограмм помидоров, пожалуйста.",
          "Мне два апельсина, пожалуйста."
        ],
        "feedback": "Mennyibe kerül a paradicsom? — Сколько стоят помидоры? Mennyibe kerül? спрашивает цену."
      },
      {
        "type": "read",
        "ask": "Сколько стоит вся покупка Анны?",
        "source": "Anna a piacon van.\nAnna egy kiló paradicsomot szeretne.\nEgy kiló paradicsom ezer forint.\nKét narancsot is kér.\nA két narancs is ezer forint.\nÖsszesen kétezer forint.\nAnna fizet, és elköszön.",
        "options": [
          "Две тысячи форинтов.",
          "Тысяча форинтов.",
          "Три тысячи форинтов."
        ],
        "feedback": "Ответ по тексту: Две тысячи форинтов.",
        "translations": "Анна на рынке.\nАнна хотела бы килограмм помидоров.\nКилограмм помидоров стоит тысячу форинтов.\nОна просит ещё два апельсина.\nДва апельсина тоже стоят тысячу форинтов.\nВсего две тысячи форинтов.\nАнна платит и прощается."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Két ___ kérek.",
        "cue": "Мне, пожалуйста, два апельсина.",
        "expected": "narancsot",
        "feedback": "Két narancsot kérek. — Мне, пожалуйста, два апельсина."
      }
    ]
  },
  {
    "id": 29,
    "title": "Город: где что находится?",
    "rule": [
      "Hol? Местонахождение в городе",
      "Вопрос Hol? — «где?». Места в городе употребляются с разными суффиксами: a parkban — в парке, a téren — на площади, az utcán — на улице. К слову tér добавляется -en: tér → téren; utca → utcán (a удлиняется до á). Послелог mellett пишется отдельно после существительного: a bank mellett — рядом с банком. Hol van a posta? — Где почта? A bank mellett van. — Она рядом с банком. Запоминайте название места сразу с формой для ответа на Hol?.",
      "A posta a bank mellett van."
    ],
    "examples": [
      [
        "utca",
        "улица",
        "Ez egy hosszú utca.",
        "Это длинная улица."
      ],
      [
        "posta",
        "почта",
        "A posta nyitva van.",
        "Почта открыта."
      ]
    ],
    "model": [
      "Ez egy hosszú utca.",
      "Это длинная улица.",
      "utca — улица"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "utca",
        "options": [
          "улица",
          "площадь",
          "почта"
        ],
        "feedback": "utca — улица. Ez egy hosszú utca. — Это длинная улица."
      },
      {
        "type": "rule",
        "ask": "Как сказать «на площади»?",
        "options": [
          "a téren",
          "a térre",
          "a térről"
        ],
        "feedback": "Téren отвечает на Hol?; térre — куда?, térről — откуда?."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Ez egy hosszú utca.",
        "file": "audio/a1-piper/3e4beeb16cfbae87c9706962.mp3",
        "options": [
          "Это длинная улица.",
          "Я на площади.",
          "Почта открыта."
        ],
        "feedback": "Ez egy hosszú utca. — Это длинная улица. utca — улица"
      },
      {
        "type": "read",
        "ask": "Где почта?",
        "source": "Elnézést, hol van a posta?\nA bank mellett.\nKöszönöm szépen!",
        "options": [
          "Рядом с банком.",
          "В парке.",
          "В больнице."
        ],
        "feedback": "Ответ по тексту: Рядом с банком.",
        "translations": "Извините, где почта?\nРядом с банком.\nБольшое спасибо!"
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "A ___ nyitva van.",
        "cue": "Почта открыта.",
        "expected": "posta",
        "feedback": "A posta nyitva van. — Почта открыта."
      }
    ]
  },
  {
    "id": 30,
    "title": "Как спросить дорогу?",
    "rule": [
      "Вежливые указания",
      "Elnézést, hogyan jutok el a postára? — Извините, как мне пройти на почту? Запомните готовые вежливые формы для обращения к одному человеку: menjen — идите, forduljon — поверните. Jobbra — направо, balra — налево, egyenesen — прямо. A sarkon — на углу, a kereszteződésnél — у перекрёстка. Суффикс -nál/-nél обозначает положение у ориентира. Полезный вопрос: Messze van a posta? — Почта далеко? Öt perc gyalog. — Пять минут пешком.",
      "Menjen egyenesen, majd forduljon balra!"
    ],
    "examples": [
      [
        "jobbra",
        "направо",
        "Forduljon jobbra!",
        "Поверните направо!"
      ],
      [
        "balra",
        "налево",
        "Forduljon balra!",
        "Поверните налево!"
      ]
    ],
    "model": [
      "Forduljon jobbra!",
      "Поверните направо!",
      "jobbra — направо"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "jobbra",
        "options": [
          "направо",
          "налево",
          "прямо"
        ],
        "feedback": "jobbra — направо. Forduljon jobbra! — Поверните направо!"
      },
      {
        "type": "rule",
        "ask": "Как вежливо сказать «Поверните налево!»?",
        "options": [
          "Forduljon balra!",
          "Forduljon jobbra!",
          "Menjen egyenesen!"
        ],
        "feedback": "Balra — налево, forduljon — вежливая форма указания."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Forduljon jobbra!",
        "file": "audio/a1-piper/fcadff134b32c609ccc0d02c.mp3",
        "options": [
          "Поверните направо!",
          "Поверните налево!",
          "Идите прямо!"
        ],
        "feedback": "Forduljon jobbra! — Поверните направо! jobbra — направо"
      },
      {
        "type": "read",
        "ask": "Куда нужно повернуть?",
        "source": "Elnézést, hogyan jutok el a postára?\nMenjen egyenesen, majd forduljon balra!\nKöszönöm!",
        "options": [
          "Налево.",
          "Направо.",
          "Назад."
        ],
        "feedback": "Ответ по тексту: Налево.",
        "translations": "Извините, как мне пройти на почту?\nИдите прямо, затем поверните налево!\nСпасибо!"
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Forduljon ___!",
        "cue": "Поверните налево!",
        "expected": "balra",
        "feedback": "Forduljon balra! — Поверните налево!"
      }
    ]
  },
  {
    "id": 31,
    "title": "Общественный транспорт",
    "rule": [
      "Mivel?",
      "Mivel? — На чём? Для обозначения средства передвижения используется -val/-vel. После согласного v уподобляется последнему согласному основы: busz → busszal, villamos → villamossal, vonat → vonattal. После гласной v сохраняется: metró → metróval. Сравните: Busszal megyek. — Я еду на автобусе. A pályaudvarra megyek. — Я еду на вокзал. Mivel? спрашивает о средстве, Hová? — о направлении. В кассе: Egy jegyet kérek. — Один билет, пожалуйста.",
      "Busszal megyek a pályaudvarra."
    ],
    "examples": [
      [
        "busz",
        "автобус",
        "Busszal utazom.",
        "Я еду на автобусе."
      ],
      [
        "megálló",
        "остановка",
        "Hol van a megálló?",
        "Где остановка?"
      ]
    ],
    "model": [
      "Busszal utazom.",
      "Я еду на автобусе.",
      "busz — автобус"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "busz",
        "options": [
          "автобус",
          "трамвай",
          "метро"
        ],
        "feedback": "busz — автобус. Busszal utazom. — Я еду на автобусе."
      },
      {
        "type": "rule",
        "ask": "Как сказать «на автобусе»?",
        "options": [
          "busszal",
          "buszban",
          "buszra"
        ],
        "feedback": "Busz + -val → busszal. Вопрос Mivel?; buszban — внутри автобуса, buszra — на автобус (направление)."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Busszal utazom.",
        "file": "audio/a1-piper/fb663d36f4572ff6d00d177a.mp3",
        "options": [
          "Я еду на автобусе.",
          "Я еду на трамвае.",
          "Я еду на метро."
        ],
        "feedback": "Busszal utazom. — Я еду на автобусе. busz — автобус"
      },
      {
        "type": "read",
        "ask": "Что покупает пассажир?",
        "source": "Jó napot! Egy jegyet kérek.\nTessék.\nKöszönöm!",
        "options": [
          "Билет.",
          "Проездной.",
          "Газету."
        ],
        "feedback": "Ответ по тексту: Билет.",
        "translations": "Добрый день! Один билет, пожалуйста.\nВот, пожалуйста.\nСпасибо!"
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Hol van a ___?",
        "cue": "Где остановка?",
        "expected": "megálló",
        "feedback": "Hol van a megálló? — Где остановка?"
      }
    ]
  },
  {
    "id": 32,
    "title": "Расписание и время отправления",
    "rule": [
      "Mikor?",
      "Mikor? — Когда? Для обозначения времени действия используется неизменяемый суффикс -kor: nyolckor, tízkor, három órakor. Indul — отправляется, érkezik — прибывает. A vonat tíz percet késik. — Поезд опаздывает на десять минут; продолжительность здесь выражена винительным падежом percet. Melyik vágányról? — С какого пути? Vágány → vágányról: -ról/-ről обозначает отправление с места. A második vágányról — со второго пути. Van átszállás? — Есть пересадка?",
      "A vonat nyolc órakor indul."
    ],
    "examples": [
      [
        "menetrend",
        "расписание",
        "Hol van a menetrend?",
        "Где расписание?"
      ],
      [
        "indul",
        "отправляться",
        "A vonat nyolckor indul.",
        "Поезд отправляется в восемь."
      ]
    ],
    "model": [
      "Hol van a menetrend?",
      "Где расписание?",
      "menetrend — расписание"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "menetrend",
        "options": [
          "расписание",
          "отправляться",
          "прибывать"
        ],
        "feedback": "menetrend — расписание. Hol van a menetrend? — Где расписание?"
      },
      {
        "type": "rule",
        "ask": "Как сказать «Поезд отправляется в восемь»?",
        "options": [
          "A vonat nyolckor indul.",
          "A vonat nyolckor érkezik.",
          "A vonat nyolc percet késik."
        ],
        "feedback": "Nyolckor — в восемь, indul — отправляется, érkezik — прибывает."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hol van a menetrend?",
        "file": "audio/a1-piper/fe77c8f5593ea4579ee0cef7.mp3",
        "options": [
          "Где расписание?",
          "Поезд отправляется в восемь.",
          "Поезд прибывает в десять."
        ],
        "feedback": "Hol van a menetrend? — Где расписание? menetrend — расписание"
      },
      {
        "type": "read",
        "ask": "Когда отправляется поезд?",
        "source": "Mikor indul a vonat?\nNyolc órakor.\nMelyik vágányról indul?\nA második vágányról.",
        "options": [
          "В восемь.",
          "В десять.",
          "В два."
        ],
        "feedback": "Ответ по тексту: В восемь.",
        "translations": "Когда отправляется поезд?\nВ восемь часов.\nС какого пути отправляется поезд?\nСо второго пути."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "A vonat nyolckor ___.",
        "cue": "Поезд отправляется в восемь.",
        "expected": "indul",
        "feedback": "A vonat nyolckor indul. — Поезд отправляется в восемь."
      }
    ]
  },
  {
    "id": 33,
    "title": "Свободное время",
    "rule": [
      "Szeretek + инфинитив",
      "Szeretek olvasni. — Я люблю читать. Szeretsz olvasni? — Ты любишь читать? Anna szeret olvasni. — Анна любит читать. Изменяется личная форма szeret, а инфинитив остаётся тем же: olvasni, főzni, úszni. Если при инфинитиве есть прямое дополнение, оно получает винительный падеж: zenét hallgatni — слушать музыку, filmet nézni — смотреть фильм. Сравните: Szeretek filmet nézni. — Я люблю смотреть фильмы; Este filmet nézek. — Вечером я смотрю фильм. Nem szeretek főzni. — Я не люблю готовить.",
      "Szeretek olvasni."
    ],
    "examples": [
      [
        "olvasni",
        "читать",
        "Szeretek olvasni.",
        "Я люблю читать."
      ],
      [
        "focizni",
        "играть в футбол",
        "Szeretek focizni.",
        "Я люблю играть в футбол."
      ]
    ],
    "model": [
      "Szeretek olvasni.",
      "Я люблю читать.",
      "olvasni — читать"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "olvasni",
        "options": [
          "читать",
          "слушать музыку",
          "смотреть фильм"
        ],
        "feedback": "olvasni — читать. Szeretek olvasni. — Я люблю читать."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я люблю читать»?",
        "options": [
          "Szeretek olvasni.",
          "Tudok olvasni.",
          "Olvasni fogok."
        ],
        "feedback": "Szeretek olvasni — люблю читать. Tudok olvasni — умею читать. Olvasni fogok — буду читать."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Szeretek olvasni.",
        "file": "audio/a1-piper/5c3df13e20385f.mp3",
        "options": [
          "Я люблю читать.",
          "Я люблю слушать музыку.",
          "Вечером я смотрю фильм."
        ],
        "feedback": "Szeretek olvasni. — Я люблю читать. olvasni — читать"
      },
      {
        "type": "read",
        "ask": "Что любит делать человек, который отвечает на первый вопрос?",
        "source": "Mit szeretsz csinálni?\nSzeretek olvasni.\nÉn pedig szeretek főzni.",
        "options": [
          "Читать.",
          "Танцевать.",
          "Плавать."
        ],
        "feedback": "Ответ по тексту: Читать.",
        "translations": "Что ты любишь делать?\nЯ люблю читать.\nА я люблю готовить."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Szeretek ___.",
        "cue": "Я люблю играть в футбол.",
        "expected": "focizni",
        "feedback": "Szeretek focizni. — Я люблю играть в футбол."
      }
    ]
  },
  {
    "id": 34,
    "title": "Спорт и способности",
    "rule": [
      "Tudok, szeretek, szeretnék",
      "Tudok úszni. — Я умею плавать. Szeretek úszni. — Я люблю плавать. Szeretnék úszni. — Я хотел(а) бы поплавать. Эти три конструкции имеют разный смысл. Tudok, tudsz, tud — формы tud в единственном числе; после них здесь следует инфинитив. Nem tudok korcsolyázni. — Я не умею кататься на коньках. Tudsz lovagolni? — Ты умеешь ездить верхом? Igen, tudok. — Да, умею. В этом ответе инфинитив можно не повторять.",
      "Tudok úszni, de szeretnék teniszezni."
    ],
    "examples": [
      [
        "futni",
        "бегать",
        "Tudok futni.",
        "Я умею бегать."
      ],
      [
        "kerékpározni",
        "ездить на велосипеде",
        "Szeretek kerékpározni.",
        "Я люблю ездить на велосипеде."
      ]
    ],
    "model": [
      "Tudok futni.",
      "Я умею бегать.",
      "futni — бегать"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "futni",
        "options": [
          "бегать",
          "ездить на велосипеде",
          "играть в теннис"
        ],
        "feedback": "futni — бегать. Tudok futni. — Я умею бегать."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я умею плавать»?",
        "options": [
          "Tudok úszni.",
          "Szeretek úszni.",
          "Szeretnék úszni."
        ],
        "feedback": "Tudok úszni — умею плавать; szeretek úszni — люблю плавать; szeretnék úszni — хотел(а) бы поплавать."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Tudok futni.",
        "file": "audio/a1-piper/7eaf944cf18ca2f8e61d690e.mp3",
        "options": [
          "Я умею бегать.",
          "Я люблю ездить на велосипеде.",
          "Я хотел(а) бы играть в теннис."
        ],
        "feedback": "Tudok futni. — Я умею бегать. futni — бегать"
      },
      {
        "type": "read",
        "ask": "Умеет ли собеседник плавать?",
        "source": "Tudsz úszni?\nIgen, tudok.\nSzeretnél teniszezni?\nIgen, szívesen.",
        "options": [
          "Да.",
          "Нет.",
          "Не сказано."
        ],
        "feedback": "Ответ по тексту: Да.",
        "translations": "Ты умеешь плавать?\nДа, умею.\nХотел(а) бы играть в теннис?\nДа, с удовольствием."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Szeretek ___.",
        "cue": "Я люблю ездить на велосипеде.",
        "expected": "kerékpározni",
        "feedback": "Szeretek kerékpározni. — Я люблю ездить на велосипеде."
      }
    ]
  },
  {
    "id": 35,
    "title": "Погода и времена года",
    "rule": [
      "Времена года и будущее",
      "Времена года: tavasz — весна, nyár — лето, ősz — осень, tél — зима. На вопрос Mikor? отвечаем готовыми формами: tavasszal, nyáron, ősszel, télen. Nyár → nyáron; tél → télen; tavasz → tavasszal, ősz → ősszel (v суффикса -val/-vel уподобляется последнему согласному). О погоде: Hideg van. — Холодно. Esik az eső. — Идёт дождь. Havazik. — Идёт снег. В прогнозе будущее можно выразить инфинитивом и формой fog: Holnap esni fog az eső. — Завтра будет дождь. Holnap sütni fog a nap. — Завтра будет светить солнце. Слово holnap также позволяет выразить будущее настоящим временем.",
      "Holnap esni fog az eső."
    ],
    "examples": [
      [
        "tavasz",
        "весна",
        "Tavasszal meleg van.",
        "Весной тепло."
      ],
      [
        "havazik",
        "идёт снег",
        "Ma havazik.",
        "Сегодня идёт снег."
      ]
    ],
    "model": [
      "Tavasszal meleg van.",
      "Весной тепло.",
      "tavasz — весна"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "tavasz",
        "options": [
          "весна",
          "лето",
          "осень"
        ],
        "feedback": "tavasz — весна. Tavasszal meleg van. — Весной тепло."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Идёт снег»?",
        "options": [
          "Havazik.",
          "Fúj a szél.",
          "Süt a nap."
        ],
        "feedback": "Havazik — идёт снег. Fúj a szél — дует ветер. Süt a nap — светит солнце."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Tavasszal meleg van.",
        "file": "audio/a1-piper/a10f20e60d6f4f3c330b1b8c.mp3",
        "options": [
          "Весной тепло.",
          "Летом тепло.",
          "Осенью часто идёт дождь."
        ],
        "feedback": "Tavasszal meleg van. — Весной тепло. tavasz — весна"
      },
      {
        "type": "read",
        "ask": "Какая погода сейчас?",
        "source": "Milyen idő van?\nHideg van, és fúj a szél.\nHolnap sütni fog a nap.",
        "options": [
          "Холодно и ветрено.",
          "Жарко.",
          "Идёт снег."
        ],
        "feedback": "Ответ по тексту: Холодно и ветрено.",
        "translations": "Какая погода?\nХолодно, и дует ветер.\nЗавтра будет светить солнце."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Ma ___.",
        "cue": "Сегодня идёт снег.",
        "expected": "havazik",
        "feedback": "Ma havazik. — Сегодня идёт снег."
      }
    ]
  },
  {
    "id": 36,
    "title": "Планы на выходные",
    "rule": [
      "Будущее и приглашение",
      "О планах можно говорить в настоящем времени со словом времени: Szombaton moziba megyünk. — В субботу мы идём в кино. Для будущего действия можно также использовать fog + инфинитив: pihenni fogok — я буду отдыхать, pihenni fogsz — ты будешь отдыхать, pihenni fog — он/она будет отдыхать, pihenni fogunk — мы будем отдыхать, pihenni fogtok — вы будете отдыхать, pihenni fognak — они будут отдыхать. Van kedved moziba menni? — Хочешь пойти в кино? Igen, szívesen. — Да, с удовольствием. Sajnos nem érek rá. — К сожалению, я занят(а). Mikor találkozunk? — Когда встретимся? Szombaton négykor. — В субботу в четыре.",
      "Vasárnap pihenni fogunk."
    ],
    "examples": [
      [
        "hétvége",
        "выходные",
        "Hétvégén pihenek.",
        "На выходных я отдыхаю."
      ],
      [
        "kirándulás",
        "поход, экскурсия",
        "Vasárnap kirándulás lesz.",
        "В воскресенье будет экскурсия."
      ]
    ],
    "model": [
      "Hétvégén pihenek.",
      "На выходных я отдыхаю.",
      "hétvége — выходные"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "hétvége",
        "options": [
          "выходные",
          "план, мероприятие",
          "поход, экскурсия"
        ],
        "feedback": "hétvége — выходные. Hétvégén pihenek. — На выходных я отдыхаю."
      },
      {
        "type": "rule",
        "ask": "Как пригласить друга в кино?",
        "options": [
          "Van kedved moziba menni?",
          "Mikor indul a vonat?",
          "Hol van a mozi?"
        ],
        "feedback": "Van kedved + инфинитив — приглашение: хочешь что-либо сделать?"
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Hétvégén pihenek.",
        "file": "audio/a1-piper/901ee00fe8b50de1b8780ac0.mp3",
        "options": [
          "На выходных я отдыхаю.",
          "У тебя есть планы?",
          "Поход был хорошим."
        ],
        "feedback": "Hétvégén pihenek. — На выходных я отдыхаю. hétvége — выходные"
      },
      {
        "type": "read",
        "ask": "Когда состоится встреча?",
        "source": "Van kedved moziba menni?\nIgen, szívesen.\nMikor találkozunk?\nSzombaton négykor.",
        "options": [
          "В субботу в четыре.",
          "В воскресенье.",
          "В пятницу утром."
        ],
        "feedback": "Ответ по тексту: В субботу в четыре.",
        "translations": "Хочешь пойти в кино?\nДа, с удовольствием.\nКогда встретимся?\nВ субботу в четыре."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Vasárnap ___ lesz.",
        "cue": "В воскресенье будет экскурсия.",
        "expected": "kirándulás",
        "feedback": "Vasárnap kirándulás lesz. — В воскресенье будет экскурсия."
      }
    ]
  },
  {
    "id": 37,
    "title": "Части тела",
    "rule": [
      "Притяжательные формы",
      "Венгерский выражает принадлежность суффиксом: fej → fejem (моя голова), láb → lábam (моя нога), fül → fülem (моё ухо). Некоторые основы меняются: kéz → kezem, fog → fogam. При обращении на ты: fejed, hátad, kezed. Fáj a fejem. — У меня болит голова; Fáj a hátad? — У тебя болит спина? Fáj a fejem и A fejem fáj имеют одинаковый основной смысл; во втором варианте выделяется то, что болит. В венгерском названия парных частей тела часто стоят в единственном числе, даже когда по-русски естественно множественное: Kék a szemem. — У меня голубые глаза.",
      "Fáj a fejem."
    ],
    "examples": [
      [
        "fej",
        "голова",
        "Fáj a fejem.",
        "У меня болит голова."
      ],
      [
        "kéz",
        "кисть руки, рука",
        "Ez a jobb kezem.",
        "Это моя правая рука."
      ]
    ],
    "model": [
      "Fáj a fejem.",
      "У меня болит голова.",
      "fej — голова"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "fej",
        "options": [
          "голова",
          "кисть руки, рука",
          "нога"
        ],
        "feedback": "fej — голова. Fáj a fejem. — У меня болит голова."
      },
      {
        "type": "rule",
        "ask": "Как сказать «У меня болит голова»?",
        "options": [
          "Fáj a fejem.",
          "Fáj a lábam.",
          "Fáj a hátam."
        ],
        "feedback": "Fej — голова, fejem — моя голова. Fáj a fejem — у меня болит голова."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Fáj a fejem.",
        "file": "audio/a1-piper/88445297c0bd9a22c60891aa.mp3",
        "options": [
          "У меня болит голова.",
          "Это моя правая рука.",
          "У меня болит нога."
        ],
        "feedback": "Fáj a fejem. — У меня болит голова. fej — голова"
      },
      {
        "type": "read",
        "ask": "Что болит у собеседника?",
        "source": "Mi fáj?\nA fejem fáj.\nA hátad is fáj?\nNem.",
        "options": [
          "Голова.",
          "Спина.",
          "Нога."
        ],
        "feedback": "Ответ по тексту: Голова.",
        "translations": "Что болит?\nУ меня болит голова.\nСпина тоже болит?\nНет."
      },
      {
        "type": "type",
        "ask": "Напишите венгерское слово из словаря этого урока.",
        "source": "",
        "cue": "кисть руки, рука",
        "expected": "kéz",
        "feedback": "Ez a jobb kezem. — Это моя правая рука."
      }
    ]
  },
  {
    "id": 38,
    "title": "Симптомы",
    "rule": [
      "Mióta?",
      "Mióta? — С каких пор? Tegnap óta — со вчерашнего дня; két napja — уже два дня. Tegnap óta köhögök. — Я кашляю со вчерашнего дня. Két napja fáj a torkom. — У меня уже два дня болит горло. Сравните две конструкции: Lázam van. — У меня повышенная температура; Fáradt vagyok. — Я устал(а). Van сообщает о наличии симптома, vagyok употребляется с прилагательным. Nincs lázam. — У меня нет повышенной температуры. Эти фразы нужны для описания симптомов, а не для самостоятельной диагностики.",
      "Két napja fáj a torkom."
    ],
    "examples": [
      [
        "láz",
        "повышенная температура, жар",
        "Lázam van.",
        "У меня температура."
      ],
      [
        "fáradt",
        "уставший",
        "Fáradt vagyok.",
        "Я устал(а)."
      ]
    ],
    "model": [
      "Lázam van.",
      "У меня температура.",
      "láz — повышенная температура, жар"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "láz",
        "options": [
          "повышенная температура, жар",
          "простуда, насморк",
          "кашель"
        ],
        "feedback": "láz — повышенная температура, жар. Lázam van. — У меня температура."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Уже два дня»?",
        "options": [
          "Két napja.",
          "Két nap múlva.",
          "Két órakor."
        ],
        "feedback": "Két napja — уже два дня; két nap múlva — через два дня; két órakor — в два часа."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Lázam van.",
        "file": "audio/a1-piper/e2432a2d9bc3a942ebc881e1.mp3",
        "options": [
          "У меня температура.",
          "Я простужен(а).",
          "У меня сильный кашель."
        ],
        "feedback": "Lázam van. — У меня температура. láz — повышенная температура, жар"
      },
      {
        "type": "read",
        "ask": "Как долго болит горло?",
        "source": "Mi a panasza?\nFáj a torkom.\nMióta?\nKét napja.",
        "options": [
          "Два дня.",
          "Неделю.",
          "Один час."
        ],
        "feedback": "Ответ по тексту: Два дня.",
        "translations": "На что жалуетесь?\nУ меня болит горло.\nС каких пор?\nУже два дня."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ vagyok.",
        "cue": "Я устал(а).",
        "expected": "fáradt",
        "feedback": "Fáradt vagyok. — Я устал(а)."
      }
    ]
  },
  {
    "id": 39,
    "title": "У врача",
    "rule": [
      "Вежливые просьбы",
      "Időpontot szeretnék kérni. — Я хотел(а) бы записаться на приём. Holnap tíz órakor tud jönni? — Можете прийти завтра в десять? Вежливое обращение к одному человеку использует третье лицо: tud jönni, szeretne. У врача полезны готовые вежливые повелительные формы: Üljön le, kérem! — Садитесь, пожалуйста! Mondja el, mi a panasza! — Расскажите, что вас беспокоит! Lélegezzen mélyen! — Дышите глубоко! В нейтральной повелительной фразе приставка часто стоит после глагола: leülni → Üljön le! Orvoshoz megyek. — Я иду к врачу; -hoz/-hez/-höz отвечает на вопрос Hová? при движении к человеку или объекту.",
      "Üljön le, kérem!"
    ],
    "examples": [
      [
        "orvos",
        "врач",
        "Orvoshoz megyek.",
        "Я иду к врачу."
      ],
      [
        "beteg",
        "больной",
        "Beteg vagyok.",
        "Я болен (больна)."
      ]
    ],
    "model": [
      "Orvoshoz megyek.",
      "Я иду к врачу.",
      "orvos — врач"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "orvos",
        "options": [
          "врач",
          "больной",
          "время приёма"
        ],
        "feedback": "orvos — врач. Orvoshoz megyek. — Я иду к врачу."
      },
      {
        "type": "rule",
        "ask": "Как вежливо записаться на приём?",
        "options": [
          "Időpontot szeretnék kérni.",
          "Egy jegyet kérek.",
          "Hol van a posta?"
        ],
        "feedback": "Időpontot szeretnék kérni — вежливая просьба записаться на приём."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Orvoshoz megyek.",
        "file": "audio/a1-piper/dc5e7e5bee2c9d761d50b0d8.mp3",
        "options": [
          "Я иду к врачу.",
          "Я болен (больна).",
          "Я хотел(а) бы записаться на приём."
        ],
        "feedback": "Orvoshoz megyek. — Я иду к врачу. orvos — врач"
      },
      {
        "type": "read",
        "ask": "Когда назначен приём?",
        "source": "Jó napot! Időpontot szeretnék kérni.\nHolnap tíz órakor tud jönni?\nIgen, köszönöm.",
        "options": [
          "Завтра в десять.",
          "Сегодня в десять.",
          "Завтра в восемь."
        ],
        "feedback": "Ответ по тексту: Завтра в десять.",
        "translations": "Добрый день! Я хотел(а) бы записаться на приём.\nМожете прийти завтра в десять?\nДа, спасибо."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ vagyok.",
        "cue": "Я болен (больна).",
        "expected": "beteg",
        "feedback": "Beteg vagyok. — Я болен (больна)."
      }
    ]
  },
  {
    "id": 40,
    "title": "В аптеке",
    "rule": [
      "Kell + инфинитив",
      "Kell выражает необходимость: El kell olvasni a betegtájékoztatót. — Нужно прочитать инструкцию по применению. Hogyan kell bevenni? — Как нужно принимать? В конструкции kell + инфинитив приставка может отделяться: elolvasni → el kell olvasni. Можно задать вопрос специалисту: Van mellékhatása? — Есть ли побочные эффекты? Kérem, magyarázza el! — Пожалуйста, объясните! Это языковые примеры; способ применения, дозировку и ограничения уточняют у врача или фармацевта и по инструкции.",
      "El kell olvasni a betegtájékoztatót."
    ],
    "examples": [
      [
        "gyógyszer",
        "лекарство",
        "Van ilyen gyógyszer?",
        "Есть такое лекарство?"
      ],
      [
        "tabletta",
        "таблетка",
        "Ez egy tabletta.",
        "Это таблетка."
      ]
    ],
    "model": [
      "Van ilyen gyógyszer?",
      "Есть такое лекарство?",
      "gyógyszer — лекарство"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "gyógyszer",
        "options": [
          "лекарство",
          "аптека",
          "термометр"
        ],
        "feedback": "gyógyszer — лекарство. Van ilyen gyógyszer? — Есть такое лекарство?"
      },
      {
        "type": "rule",
        "ask": "Как спросить «Как нужно принимать?»",
        "options": [
          "Hogyan kell bevenni?",
          "Mennyibe kerül?",
          "Hol van a rendelő?"
        ],
        "feedback": "Hogyan — как; kell — нужно; bevenni — принимать внутрь. Это вопрос специалисту, а не инструкция по применению."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Van ilyen gyógyszer?",
        "file": "audio/a1-piper/3ab0a23be1cfdb723e293195.mp3",
        "options": [
          "Есть такое лекарство?",
          "Я иду в аптеку.",
          "Термометр, пожалуйста."
        ],
        "feedback": "Van ilyen gyógyszer? — Есть такое лекарство? gyógyszer — лекарство"
      },
      {
        "type": "read",
        "ask": "Что хочет купить посетитель?",
        "source": "Jó napot! Egy lázmérőt szeretnék.\nTessék.\nMennyibe kerül?\nKétezer forint.",
        "options": [
          "Термометр.",
          "Мазь.",
          "Таблетки."
        ],
        "feedback": "Ответ по тексту: Термометр.",
        "translations": "Добрый день! Я хотел(а) бы термометр.\nВот, пожалуйста.\nСколько стоит?\nДве тысячи форинтов."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Ez egy ___.",
        "cue": "Это таблетка.",
        "expected": "tabletta",
        "feedback": "Ez egy tabletta. — Это таблетка."
      }
    ]
  },
  {
    "id": 41,
    "title": "Повторение слов: повседневная жизнь",
    "rule": [
      "Повторение лексики",
      "Повторяйте слова в обе стороны: венгерское слово → русский перевод, затем русский перевод → венгерское слово. Сначала попытайтесь вспомнить ответ, затем переверните карточку. Обратите внимание на формы в предложениях: kenyér → kenyeret, víz → vizet, jegy → jegyet (прямое дополнение); bolt → boltban (где?), munka → munkába (куда?), orvos → orvoshoz (к кому?). После ошибок повторите карточки и составьте новую фразу с каждым трудным словом. В разделе игр можно повторить слова этого урока, а в словарном тренажёре — весь словарь A1.",
      "Hol van a posta?"
    ],
    "examples": [
      [
        "kenyér",
        "хлеб",
        "Kenyeret kérek.",
        "Хлеб, пожалуйста."
      ],
      [
        "posta",
        "почта",
        "Hol van a posta?",
        "Где почта?"
      ]
    ],
    "model": [
      "Kenyeret kérek.",
      "Хлеб, пожалуйста.",
      "kenyér — хлеб"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "kenyér",
        "options": [
          "хлеб",
          "билет",
          "почта"
        ],
        "feedback": "kenyér — хлеб. Kenyeret kérek. — Хлеб, пожалуйста."
      },
      {
        "type": "rule",
        "ask": "Как попросить воду?",
        "options": [
          "Vizet kérek.",
          "Kenyeret kérek.",
          "Jegyet kérek."
        ],
        "feedback": "Víz → vizet: винительный падеж. Vizet kérek — воды, пожалуйста."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Kenyeret kérek.",
        "file": "audio/a1-piper/f2a928878227ba81ea27fe01.mp3",
        "options": [
          "Хлеб, пожалуйста.",
          "Один билет, пожалуйста.",
          "Где почта?"
        ],
        "feedback": "Kenyeret kérek. — Хлеб, пожалуйста. kenyér — хлеб"
      },
      {
        "type": "read",
        "ask": "Что просит покупатель?",
        "source": "Mit kérsz?\nKenyeret és vizet kérek.\nTessék.",
        "options": [
          "Хлеб и воду.",
          "Молоко и сыр.",
          "Чай и яблоки."
        ],
        "feedback": "Ответ по тексту: Хлеб и воду.",
        "translations": "Что ты заказываешь?\nХлеб и воду, пожалуйста.\nВот, пожалуйста."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Hol van a ___?",
        "cue": "Где почта?",
        "expected": "posta",
        "feedback": "Hol van a posta? — Где почта?"
      }
    ]
  },
  {
    "id": 42,
    "title": "Грамматический марафон",
    "rule": [
      "Повторение форм",
      "Повторите три направления: Hol? — kertben (в саду); Hová? — kertbe (в сад); Honnan? — kertből (из сада). С неопределённым прямым дополнением употребляется неопределённая форма: Olvasok egy könyvet. — Я читаю книгу. С определённым прямым дополнением — определённая форма: Olvasom a könyvet. — Я читаю эту книгу. A könyvet не обязательно означает именно «эту» книгу: речь идёт о конкретной, известной книге. Сравните также kérek egy teát / kérem a számlát. Принадлежность: autó → autóm; отсутствие: Nincs autóm. Средство передвижения: busz → busszal. Время: nyolc → nyolckor. Желание: szeretnék + инфинитив; будущее: fogok + инфинитив. Пока сравниваем знакомые формы первого лица, не всю парадигму спряжения.",
      "A kertbe megyek."
    ],
    "examples": [
      [
        "olvasok",
        "я читаю",
        "Olvasok egy könyvet.",
        "Я читаю книгу."
      ],
      [
        "olvasom",
        "я читаю (определённый объект)",
        "Olvasom a könyvet.",
        "Я читаю книгу."
      ]
    ],
    "model": [
      "A kertben vagyok.",
      "Я в саду.",
      "kertben — в саду"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "olvasok",
        "options": [
          "я читаю",
          "в саду",
          "в сад (куда)"
        ],
        "feedback": "olvasok — я читаю. Olvasok egy könyvet. — Я читаю книгу."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я иду в сад»?",
        "options": [
          "A kertbe megyek.",
          "A kertben vagyok.",
          "A kertből jövök."
        ],
        "feedback": "Kertbe — в сад (куда?), kertben — в саду (где?), kertből — из сада (откуда?)."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "A kertben vagyok.",
        "file": "audio/a1-piper/7dfd339c300393.mp3",
        "options": [
          "Я в саду.",
          "Я читаю книгу.",
          "Я иду в сад."
        ],
        "feedback": "A kertben vagyok. — Я в саду. kertben — в саду"
      },
      {
        "type": "read",
        "ask": "Куда идёт собеседник?",
        "source": "Hová mész?\nA kertbe megyek.\nMit fogsz ott csinálni?\nOlvasni fogok.",
        "options": [
          "В сад.",
          "В магазин.",
          "На работу."
        ],
        "feedback": "Ответ по тексту: В сад.",
        "translations": "Куда ты идёшь?\nЯ иду в сад.\nЧто ты будешь там делать?\nБуду читать."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ a könyvet.",
        "cue": "Я читаю книгу.",
        "expected": "olvasom",
        "feedback": "Olvasom a könyvet. — Я читаю книгу."
      }
    ]
  },
  {
    "id": 43,
    "title": "Слушаем и повторяем",
    "rule": [
      "Произношение",
      "Сначала слушайте, затем повторяйте. Венгерское ударение обычно падает на первый слог. Различайте краткие и долгие гласные: i–í, o–ó, ö–ő, u–ú, ü–ű; a–á и e–é различаются также качеством звука. Сравните bor — вино, bőr — кожа (разные гласные); kor — возраст, kór — болезнь (долгота). Долгие согласные тоже различают слова: megy — идёт, meggy — вишня. В учебном диалоге слушайте каждую реплику, затем повторите её. Для настоящей проверки слуха откройте игру «Диктант»: текст до ответа скрыт. Если венгерское озвучивание недоступно, упражнение на слух нельзя считать пройденным.",
      "A vonat nyolckor indul."
    ],
    "examples": [
      [
        "jó reggelt",
        "доброе утро",
        "Jó reggelt kívánok!",
        "Доброе утро!"
      ],
      [
        "köszönöm",
        "спасибо",
        "Köszönöm szépen!",
        "Большое спасибо!"
      ]
    ],
    "model": [
      "Jó reggelt kívánok!",
      "Доброе утро!",
      "jó reggelt — доброе утро"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "jó reggelt",
        "options": [
          "доброе утро",
          "спасибо",
          "извините"
        ],
        "feedback": "jó reggelt — доброе утро. Jó reggelt kívánok! — Доброе утро!"
      },
      {
        "type": "rule",
        "ask": "Как сказать «Поверните направо»?",
        "options": [
          "Forduljon jobbra!",
          "Forduljon balra!",
          "Menjen egyenesen!"
        ],
        "feedback": "Jobbra — направо, balra — налево, egyenesen — прямо. Forduljon — вежливое указание повернуть."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Jó reggelt kívánok!",
        "file": "audio/a1-piper/20efb6d7f3866eb0eaade2f4.mp3",
        "options": [
          "Доброе утро!",
          "Большое спасибо!",
          "Извините, где почта?"
        ],
        "feedback": "Jó reggelt kívánok! — Доброе утро! jó reggelt — доброе утро"
      },
      {
        "type": "read",
        "ask": "Когда отправляется поезд?",
        "source": "Mikor indul a vonat?\nNyolckor.\nKöszönöm!",
        "options": [
          "В восемь.",
          "В семь.",
          "В десять."
        ],
        "feedback": "Ответ по тексту: В восемь.",
        "translations": "Когда отправляется поезд?\nВ восемь.\nСпасибо!"
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___ szépen!",
        "cue": "Большое спасибо!",
        "expected": "köszönöm",
        "feedback": "Köszönöm szépen! — Большое спасибо!"
      }
    ]
  },
  {
    "id": 44,
    "title": "Один день в Венгрии",
    "rule": [
      "Распорядок дня",
      "Расскажите о своём или вымышленном дне по порядку. Reggel — утром, majd — затем, délben — в полдень, utána — после этого, este — вечером. Сохраняйте одно лицо: kelek, reggelizem, dolgozom, ebédelek, bevásárolok, hazamegyek, vacsorázom, lefekszem. Например: Reggel hatkor kelek. Utána reggelizem. Délben ebédelek. Munka után bevásárolok, majd hazamegyek. Este vacsorázom. Azután könyvet olvasok. В таком тексте местоимение én обычно не требуется.",
      "Reggel hatkor kelek, majd reggelizem."
    ],
    "examples": [
      [
        "reggel",
        "утром",
        "Reggel hatkor kelek.",
        "Утром я встаю в шесть."
      ],
      [
        "reggelizik",
        "завтракать",
        "Anna reggelizik.",
        "Анна завтракает."
      ]
    ],
    "model": [
      "Reggel hatkor kelek.",
      "Утром я встаю в шесть.",
      "reggel — утром"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "reggel",
        "options": [
          "утром",
          "завтракать",
          "работать"
        ],
        "feedback": "reggel — утром. Reggel hatkor kelek. — Утром я встаю в шесть."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я ложусь спать в одиннадцать»?",
        "options": [
          "Tizenegykor lefekszem.",
          "Tizenegykor ebédelek.",
          "Tizenegykor kelek."
        ],
        "feedback": "Lefekszem — ложусь спать, ebédelek — обедаю, kelek — встаю. Tizenegykor — в одиннадцать."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Reggel hatkor kelek.",
        "file": "audio/a1-piper/07b18f98ebbfdb15f7aa3716.mp3",
        "options": [
          "Утром я встаю в шесть.",
          "Анна завтракает.",
          "Анна работает в офисе."
        ],
        "feedback": "Reggel hatkor kelek. — Утром я встаю в шесть. reggel — утром"
      },
      {
        "type": "read",
        "ask": "Что делает собеседник вечером?",
        "source": "Mikor kelsz?\nHatkor.\nMit csinálsz este?\nKönyvet olvasok.",
        "options": [
          "Читает книгу.",
          "Работает.",
          "Готовит обед."
        ],
        "feedback": "Ответ по тексту: Читает книгу.",
        "translations": "Когда ты встаёшь?\nВ шесть.\nЧто ты делаешь вечером?\nЧитаю книгу."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Anna ___.",
        "cue": "Анна завтракает.",
        "expected": "reggelizik",
        "feedback": "Anna reggelizik. — Анна завтракает."
      }
    ]
  },
  {
    "id": 45,
    "title": "Венгерский в повседневной жизни",
    "rule": [
      "Как попросить о помощи",
      "Вежливые формы Segítene? и Megismételné? запоминайте как готовые выражения. Если речь слишком быстрая, скажите Beszéljen lassabban, kérem!",
      "Megismételné, kérem?"
    ],
    "examples": [
      [
        "elnézést",
        "извините",
        "Elnézést, hol van a posta?",
        "Извините, где почта?"
      ],
      [
        "segítene",
        "не могли бы вы помочь",
        "Segítene, kérem?",
        "Не могли бы вы помочь, пожалуйста?"
      ]
    ],
    "model": [
      "Elnézést, hol van a posta?",
      "Извините, где почта?",
      "elnézést — извините"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "elnézést",
        "options": [
          "извините",
          "не могли бы вы помочь",
          "я не понимаю"
        ],
        "feedback": "elnézést — извините. Elnézést, hol van a posta? — Извините, где почта?"
      },
      {
        "type": "rule",
        "ask": "Как вежливо попросить повторить сказанное?",
        "options": [
          "Megismételné, kérem?",
          "Mennyibe kerül?",
          "Mikor indul?"
        ],
        "feedback": "Megismételné, kérem? — Не могли бы вы повторить, пожалуйста?"
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Elnézést, hol van a posta?",
        "file": "audio/a1-piper/293472550493baba77c535dc.mp3",
        "options": [
          "Извините, где почта?",
          "Не могли бы вы помочь, пожалуйста?",
          "Я не понимаю вопрос."
        ],
        "feedback": "Elnézést, hol van a posta? — Извините, где почта? elnézést — извините"
      },
      {
        "type": "read",
        "ask": "Что просит прохожий?",
        "source": "Elnézést, hol van a posta?\nMenjen egyenesen!\nNem értem. Beszéljen lassabban, kérem!\nMenjen egyenesen!\nKöszönöm a segítséget!",
        "options": [
          "Говорить медленнее.",
          "Говорить громче.",
          "Говорить по-английски."
        ],
        "feedback": "Ответ по тексту: Говорить медленнее.",
        "translations": "Извините, где почта?\nИдите прямо!\nЯ не понимаю. Говорите медленнее, пожалуйста!\nИдите прямо!\nСпасибо за помощь!"
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "___, kérem?",
        "cue": "Не могли бы вы помочь, пожалуйста?",
        "expected": "segítene",
        "feedback": "Segítene, kérem? — Не могли бы вы помочь, пожалуйста?"
      }
    ]
  },
  {
    "id": 46,
    "title": "Говорим и пишем самостоятельно",
    "rule": [
      "Рассказ о себе",
      "Используйте знакомые формы первого лица: lakom, dolgozom, beszélek. Местоимение én часто не нужно. Для планов достаточно указать время: szombaton, holnap.",
      "Szombaton moziba megyek."
    ],
    "examples": [
      [
        "lakom",
        "я живу",
        "Szegeden lakom.",
        "Я живу в Сегеде."
      ],
      [
        "dolgozom",
        "я работаю",
        "Egy boltban dolgozom.",
        "Я работаю в магазине."
      ]
    ],
    "model": [
      "Szegeden lakom.",
      "Я живу в Сегеде.",
      "lakom — я живу"
    ],
    "tasks": [
      {
        "type": "word",
        "ask": "Выберите значение венгерского слова.",
        "source": "lakom",
        "options": [
          "я живу",
          "я работаю",
          "я говорю"
        ],
        "feedback": "lakom — я живу. Szegeden lakom. — Я живу в Сегеде."
      },
      {
        "type": "rule",
        "ask": "Как сказать «Я живу в Сегеде»?",
        "options": [
          "Szegeden lakom.",
          "Szegedre megyek.",
          "Szegedről jövök."
        ],
        "feedback": "Szegeden — в Сегеде; lakom — я живу."
      },
      {
        "type": "listen",
        "ask": "Послушайте реплику. Что она значит?",
        "source": "Szegeden lakom.",
        "file": "audio/a1-piper/a11d8c56f7ac0a.mp3",
        "options": [
          "Я живу в Сегеде.",
          "Я работаю в магазине.",
          "Я говорю по-русски."
        ],
        "feedback": "Szegeden lakom. — Я живу в Сегеде. lakom — я живу"
      },
      {
        "type": "read",
        "ask": "Где работает Анна?",
        "source": "Anna vagyok. Szegeden lakom.\nEgy boltban dolgozom.\nKét gyerekem van.\nSzeretek olvasni.\nSzombaton moziba megyek.",
        "options": [
          "В магазине.",
          "В школе.",
          "В аптеке."
        ],
        "feedback": "Ответ по тексту: В магазине.",
        "translations": "Меня зовут Анна. Я живу в Сегеде.\nЯ работаю в магазине.\nУ меня двое детей.\nЯ люблю читать.\nВ субботу я пойду в кино."
      },
      {
        "type": "type",
        "ask": "Введите пропущенное венгерское слово из урока.",
        "source": "Egy boltban ___.",
        "cue": "Я работаю в магазине.",
        "expected": "dolgozom",
        "feedback": "Egy boltban dolgozom. — Я работаю в магазине."
      }
    ]
  }
];
