'use strict';
const SCENES=[
  {
    "id": "shift",
    "title": "Műszakcsere feltételekkel",
    "ru": "Договориться о замене на работе",
    "context": "Ваша смена в четверг с 18:00 до 21:00. У вас занятие, которое нельзя перенести. Вы можете отработать субботнюю утреннюю смену коллеги. Смена считается переданной только после подтверждения руководителя.",
    "transcript": "Szia! Szívesen átvenném a csütörtöki műszakodat, de csak este héttől érek rá. Addig a gyerekemért kell mennem. Megkérdezhetem Rékát, tudna-e segíteni hattól hétig, de még nem ígért semmit. Nekem jól jönne, ha cserébe te vállalnád a szombat délelőtti műszakomat. Kérlek, a csoportba még ne írd ki, hogy megoldottuk. Előbb egyeztessünk Rékával, aztán kérjünk jóváhagyást a műszakvezetőtől.",
    "tr": "Привет! Я бы с удовольствием взял(а) твою четверговую смену, но могу только с семи вечера: до этого надо забрать ребёнка. Могу спросить Реку, сможет ли она помочь с шести до семи, но она ещё ничего не обещала. Мне было бы удобно, если бы взамен ты взял(а) мою субботнюю утреннюю смену. Пока не пиши в группу, что вопрос решён. Сначала договоримся с Рекой, затем попросим руководителя подтвердить обмен.",
    "listen": [
      "Какова основная мысль сообщения коллеги?",
      "Коллега готов помочь частично и предлагает сначала согласовать оставшуюся часть смены.",
      "Коллега полностью берёт смену и просит сообщить об этом группе.",
      "Коллега отказывается от любой замены и не хочет обсуждать субботу.",
      "Szívesen átvenném выражает готовность, а de csak este héttől ограничивает её. Остаётся согласовать первый час."
    ],
    "infer": [
      "Что можно записать в рабочий календарь как подтверждённое уже сейчас?",
      "Пока ничего: участие Реки и одобрение руководителя ещё не подтверждены.",
      "Обмен одобрен, поскольку коллега предложил субботу.",
      "Река точно отработает первый час четверга.",
      "Még nem ígért semmit означает «ещё ничего не обещала». Предложение и подтверждённое решение не одно и то же."
    ],
    "choose": [
      "Как ответить так, чтобы принять предложение на субботу, не объявляя четверг решённым?",
      "A szombat délelőttöt el tudom vállalni. A csütörtököt akkor véglegesítsük, ha Réka is ráér, és a műszakvezető jóváhagyja.",
      "Köszönöm, a csütörtök akkor biztosan megoldódott. Már írom is a csoportba.",
      "A szombat nem jó, de csütörtökön biztosan meg tudjátok oldani nélkülem.",
      "Akkor …, ha … — «тогда, когда / при условии, что». Реплика подтверждает вашу субботу, но не выдаёт условие за факт."
    ],
    "build": {
      "cue": "Соберите фразу: «Если Река сможет прийти к шести, попросим руководителя подтвердить обмен».",
      "tiles": [
        "ha Réka hatra odaér",
        ", megkérjük",
        "a műszakvezetőt",
        ", hogy hagyja jóvá",
        "a cserét"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3,
          4
        ]
      ],
      "note": "Hatra — к шести, hattól — с шести. После megkérjük a műszakvezetőt здесь следует придаточное с hogy."
    },
    "write": [
      "Напишите руководителю около 50–70 слов: почему вы просите замену, кто сможет помочь и при каких условиях, что вы готовы взять взамен, и какое подтверждение вам нужно.",
      [
        "Объяснена причина замены.",
        "Названы подтверждённые и неподтверждённые части четверга.",
        "Предложена субботняя утренняя смена взамен.",
        "Есть просьба подтвердить обмен после согласования."
      ],
      "Szia! Csütörtök este nem tudom vállalni a műszakomat, mert egy órára kell mennem, amelyet nem tudok áttenni. A kollégám este héttől át tudná venni a műszakot; a hattól hétig tartó órára még Réka válaszát várjuk. Cserébe szombat délelőtt szívesen dolgozom. Ha Réka is ráér, kérlek, jelezd, hogy jóváhagyod-e ezt a beosztást. Addig nem írom ki a változást a csoportba.",
      "Привет! В четверг вечером я не смогу выйти на смену, потому что у меня занятие, которое нельзя перенести. Коллега мог(ла) бы заменить меня с семи; на время с шести до семи мы ещё ждём ответа Реки. Взамен я с удовольствием поработаю в субботу утром. Если Река свободна, сообщи, пожалуйста, одобряешь ли ты такой график. До этого я не буду писать об изменении в группу."
    ],
    "follow": [
      "Réka mégsem ér rá hattól hétig.",
      "Река всё-таки не может с шести до семи. Предложите следующий шаг, не утверждая, что обмен уже согласован."
    ]
  },
  {
    "id": "course",
    "title": "Változott a tanfolyam",
    "ru": "Обсудить изменение условий курса",
    "context": "Вы записались на очный курс по субботам, потому что хотите говорить с другими участниками. Организатор изменил формат двух занятий. У вас есть возможность перенести запись или остаться в группе.",
    "transcript": "A következő két szombaton nem használhatjuk a termet, ezért ez a két alkalom online lesz. A harmadik héttől ismét személyesen találkozunk. Aki inkább csak jelenléti órákra szeretne járni, díjmentesen átjelentkezhet a jövő hónapban induló csoportba, ha még van ott hely. A jelenlegi csoportban folytatóknak mindkét online óra után lesz egy rövid páros beszélgetés is. Kérjük, péntek délig jelezze, melyik lehetőséget választja.",
    "tr": "В ближайшие две субботы зал недоступен, поэтому два занятия пройдут онлайн. С третьей недели снова встречаемся лично. Кто предпочитает только очные занятия, может бесплатно перейти в группу, которая запустится в следующем месяце, если там ещё есть места. У тех, кто останется, после каждого онлайн-занятия будет также короткий разговор в паре. Просим сообщить о своём выборе до полудня пятницы.",
    "listen": [
      "Зачем организатор отправил уведомление?",
      "Чтобы сообщить о временной смене формата и попросить участников выбрать вариант.",
      "Чтобы отменить оставшуюся часть курса и вернуть оплату всем.",
      "Чтобы перевести все занятия в интернет без возможности выбора.",
      "A harmadik héttől ismét személyesen — с третьей недели снова очно. Участникам нужно сделать выбор."
    ],
    "infer": [
      "Что ещё нужно уточнить перед переходом в следующую очную группу?",
      "Есть ли свободное место в группе, которая начнётся в следующем месяце.",
      "Можно ли вернуть оплату за каждое очное занятие.",
      "Проводится ли третье занятие нынешней группы в интернете.",
      "Díjmentesen — бесплатно; ha még van ott hely — при наличии места. Бесплатный переход не означает гарантированное место."
    ],
    "choose": [
      "Вы хотите только очные занятия. Как уточнить условия до того, как откажетесь от текущего места?",
      "Elsősorban személyes órákra szeretnék járni. Meg tudná mondani, hogy van-e még hely a következő csoportban? Addig szeretném megtartani a mostani helyemet.",
      "Köszönöm, akkor lemondok a helyemről, hiszen biztosan bekerülök a következő csoportba.",
      "Maradok, mert úgy értettem, hogy a következő két órát is a teremben tartják.",
      "Elsősorban выражает предпочтение, а van-e még hely — косвенный вопрос о наличии места."
    ],
    "build": {
      "cue": "Скажите: «Я бы перешёл/перешла в следующую группу, если там ещё есть место».",
      "tiles": [
        "átjelentkeznék",
        "a következő csoportba",
        ", ha",
        "még van",
        "ott hely"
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
        ]
      ],
      "note": "Окончание -nék обозначает условное наклонение: átjelentkeznék — я бы перешёл/перешла. Ha вводит условие."
    },
    "write": [
      "Напишите организатору около 50–70 слов. Объясните, почему предпочитаете очное обучение, спросите о свободном месте и скажите, что сделаете, если следующая группа заполнена.",
      [
        "Названа личная причина выбора очных занятий.",
        "Задан вопрос о наличии места.",
        "Предложен запасной вариант без противоречия объявлению.",
        "Есть вежливое начало и завершение."
      ],
      "Tisztelt Szervezők! Azért választottam ezt a tanfolyamot, mert személyesen könnyebben beszélgetek a többi résztvevővel. Szeretnék átjelentkezni a jövő hónapban induló csoportba, ha még van ott hely. Meg tudnák írni, hogy van-e szabad hely, és mikor lesz az első óra? Ha már betelt a csoport, inkább maradok, és részt veszek az online órák utáni páros beszélgetéseken is. Köszönöm a segítséget!",
      "Уважаемые организаторы! Я выбрал(а) этот курс, потому что мне легче общаться с другими участниками лично. Я хотел(а) бы перейти в группу следующего месяца, если там ещё есть место. Не могли бы вы написать, есть ли место и когда состоится первое занятие? Если группа уже заполнена, я лучше останусь и буду участвовать в парных беседах после онлайн-занятий. Спасибо за помощь!"
    ],
    "follow": [
      "Sajnos betelt a következő csoport.",
      "К сожалению, следующая группа заполнена. Скажите, что вы теперь выбираете, и задайте один уточняющий вопрос."
    ]
  },
  {
    "id": "community",
    "title": "Program a közös udvaron",
    "ru": "Найти компромисс с соседями",
    "context": "Соседи хотят устроить встречу во дворе в воскресенье вечером. Вы за встречу, но знаете, что в доме есть семьи с маленькими детьми. Нужно предложить вариант, который учитывает обе стороны.",
    "transcript": "Jó ötletnek tartom, hogy végre legyen egy közös program az udvaron. Vasárnap hatkor azonban a kisebb gyerekek már vacsoráznak, és a zene a földszinti lakásokban is jól hallatszik. Nem a találkozó ellen vagyok: szerintem kezdhetnénk délután négykor. Ha esik az eső, a közös teremben elférünk, de csak akkor, ha előtte elkérjük a kulcsot a gondnoktól. Én szívesen hozok süteményt, viszont a kulcsért hétvégén nem tudok elmenni.",
    "tr": "Я считаю хорошей идеей наконец устроить общую встречу во дворе. Однако в воскресенье в шесть маленькие дети уже ужинают, а музыка хорошо слышна и в квартирах на первом этаже. Я не против встречи: думаю, можно начать в четыре. Если будет дождь, поместимся в общем зале, но только если заранее возьмём ключ у смотрителя. Я охотно принесу выпечку, но на выходных за ключом пойти не смогу.",
    "listen": [
      "Чего хочет говорящий?",
      "Сохранить встречу, но начать раньше и заранее продумать вариант на случай дождя.",
      "Отменить встречу, потому что сам(а) не может принести выпечку.",
      "Оставить встречу на шесть и перенести музыку в зал даже в сухую погоду.",
      "Nem a találkozó ellen vagyok отделяет возражение против времени от возражения против самой встречи."
    ],
    "infer": [
      "Что нужно сделать, чтобы план на случай дождя был реальным?",
      "Договориться, кто заранее возьмёт ключ у смотрителя.",
      "Попросить автора сообщения забрать ключ в выходные.",
      "Забронировать другой двор, поскольку общий зал слишком маленький.",
      "Csak akkor, ha … — «только при условии, что …». Автор прямо говорит, что сам(а) не может забрать ключ в выходные."
    ],
    "choose": [
      "Как предложить компромисс без обвинений?",
      "Szerintem legyen négykor a találkozó, és most beszéljük meg, ki tudja elkérni a kulcsot eső esetére.",
      "Aki nem szereti a zenét, csukja be az ablakot. Hatkor kezdünk.",
      "Mivel eshet az eső, inkább ne találkozzunk, és erről ne is beszéljünk.",
      "Szerintem и beszéljük meg помогают сформулировать предложение, а не навязать решение."
    ],
    "build": {
      "cue": "Соберите: «Я за встречу, однако считаю, что стоит начать раньше».",
      "tiles": [
        "támogatom",
        "a találkozót",
        ", viszont",
        "szerintem érdemes",
        "korábban kezdeni"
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
        ]
      ],
      "note": "Viszont вводит ограничение или контраст. Érdemes + инфинитив выражает рекомендацию: érdemes kezdeni."
    },
    "write": [
      "Напишите в чат жильцов около 50–70 слов. Поддержите встречу, предложите время и объясните его. Добавьте план на случай дождя и конкретную просьбу о помощи.",
      [
        "Есть поддержка самой встречи.",
        "Предложено более раннее время и названа причина.",
        "Запасной план учитывает условие с ключом.",
        "Есть вопрос или просьба к соседям."
      ],
      "Sziasztok! Örülök, hogy közös találkozót szervezünk az udvaron. Szerintem vasárnap négykor lenne érdemes kezdeni, így a kisgyerekes családoknak is könnyebb lenne részt venniük, és estére véget érne a program. Ha esik, a közös teremben találkozhatunk, de előtte el kell kérnünk a kulcsot a gondnoktól. Van valaki, aki ezt pénteken vagy szombaton el tudná intézni?",
      "Всем привет! Я рад(а), что мы организуем общую встречу во дворе. Мне кажется, стоит начать в воскресенье в четыре: так семьям с маленькими детьми будет проще прийти, и к вечеру программа закончится. Если пойдёт дождь, можно встретиться в общем зале, но сначала нужно взять ключ у смотрителя. Кто-нибудь мог бы заняться этим в пятницу или субботу?"
    ],
    "follow": [
      "Négykor még nem érünk haza.",
      "К четырём мы ещё не вернёмся домой. Предложите другой компромисс и объясните его."
    ]
  },
  {
    "id": "pickup",
    "title": "Átvétel munka után",
    "ru": "Предложить другой способ получения",
    "context": "Заказ уже оплачен. Пункт выдачи закрывается в 17:00, а вы заканчиваете работу в 18:00. В пятницу подруга может помочь, если заберёт заказ не позднее 16:00. В субботу вы можете прийти лично, но не хотите ждать лишний день без необходимости.",
    "transcript": "A rendelése megérkezett. Péntekig tartjuk a csomagot az átvevőponton. Ha ön nem tud bejönni, más is átveheti, de ehhez előre el kell küldenie nekünk az átvevő nevét és a rendelési számot. Szombaton is nyitva vagyunk, viszont szombati átvételt csak akkor tudunk biztosítani, ha péntek délig hosszabbítást kér. Házhoz szállítást ehhez a rendeléshez már nem tudunk hozzáadni. Kérem, írja meg, melyik átvételi mód felel meg önnek.",
    "tr": "Ваш заказ поступил. Мы держим посылку в пункте выдачи до пятницы. Если не можете прийти, её может получить другой человек, но заранее нужно прислать нам имя получателя и номер заказа. В субботу мы тоже открыты, однако гарантировать получение в субботу можем только при запросе на продление до полудня пятницы. Добавить доставку на дом к этому заказу уже нельзя. Напишите, пожалуйста, какой способ получения вам подходит.",
    "listen": [
      "Какой выбор предлагает пункт выдачи?",
      "Поручить получение другому человеку или вовремя попросить продлить срок до субботы.",
      "В любое время добавить к заказу доставку на дом.",
      "Приехать в субботу без согласования либо забрать посылку поздно вечером.",
      "Оба доступных способа требуют заранее связаться с пунктом: сообщить данные или попросить продление."
    ],
    "infer": [
      "Почему одного утверждения «В субботу они работают» недостаточно для решения?",
      "Открытый пункт не означает, что посылку сохранят до субботы без запроса.",
      "По субботам пункт выдаёт только неоплаченные заказы.",
      "Субботу предлагают только при заказе доставки на дом.",
      "A hosszabbítást péntek délig kell kérni — продление надо запросить до полудня пятницы."
    ],
    "choose": [
      "Как уточнить получение подругой так, чтобы не считать его уже согласованным?",
      "Egy ismerősöm pénteken négy előtt át tudná venni a csomagot. Ha elküldöm a nevét és a rendelési számot, meg tudják erősíteni, hogy ez így lehetséges?",
      "Mivel szombaton nyitva vannak, nem kérek hosszabbítást, és akkor megyek.",
      "A csomag már ki van fizetve, ezért pénteken hat után biztosan átvehetem.",
      "Át tudná venni выражает возможность, а не обещание. Ключевое действие — заранее отправить данные и дождаться подтверждения."
    ],
    "build": {
      "cue": "Соберите: «Если подруга не сможет забрать посылку, я попрошу продлить срок».",
      "tiles": [
        "ha a barátnőm",
        "nem tudja átvenni",
        "a csomagot",
        ", hosszabbítást",
        "kérek"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3,
          4
        ]
      ],
      "note": "Nem tudja átvenni a csomagot — «не сможет забрать посылку». Hosszabbítást kérek — «прошу продлить срок»."
    },
    "write": [
      "Напишите в пункт выдачи около 50–70 слов. Объясните, почему не придёте в пятницу, предложите получение через знакомую и уточните запасной вариант до истечения срока. Не вводите настоящие имена или номер заказа.",
      [
        "Названо препятствие и время закрытия.",
        "Предложена знакомая и указано возможное время получения.",
        "Уточнено, какие данные нужны заранее.",
        "Субботний вариант привязан к запросу до пятницы, 12:00."
      ],
      "Jó napot kívánok! Pénteken csak hatkor végzek a munkahelyemen, ezért az ötórás zárásig nem érek oda. Egy ismerősöm pénteken négy előtt át tudná venni a csomagot. Elég, ha előre megadom a nevét és a rendelési számot? Ha ez mégsem lehetséges, szeretnék péntek délig hosszabbítást kérni szombatig. Kérem, erősítsék meg, hogy ez lehetséges-e. Köszönöm a segítséget!",
      "Добрый день! В пятницу я заканчиваю работу только в шесть, поэтому не успею до закрытия в пять. Моя знакомая могла бы забрать посылку в пятницу до четырёх. Достаточно ли заранее указать её имя и номер заказа? Если это всё же невозможно, я хотел(а) бы до полудня пятницы попросить продление до субботы. Подтвердите, пожалуйста, возможно ли это. Спасибо за помощь!"
    ],
    "follow": [
      "Péntek délután a barátnője mégsem tud jönni.",
      "Подруга всё-таки не сможет прийти в пятницу днём. Вежливо попросите продлить срок и уточните, до какого времени это нужно сделать."
    ]
  },
  {
    "id": "delivery",
    "title": "Kiszállítás új egyeztetése",
    "ru": "Согласовать новую доставку",
    "context": "Вам должны доставить мебель в пятницу. Утром вы работаете, после 15:00 будете дома. В субботу вы можете принять доставку до полудня. Уточните условия и не соглашайтесь на непроверенное время.",
    "transcript": "Jó napot kívánok! A pénteki szállítással kapcsolatban keresem. A sofőr előreláthatólag délelőtt tíz és dél között érkezne. Délutáni időpontot péntekre már nem tudunk biztosítani. Szombaton lenne egy szabad időpont, de a pontos időt csak péntek délután tudjuk megmondani. Ha önnek megfelel, addig fenntartjuk a szombati lehetőséget. A szállítás díja nem változik.",
    "tr": "Добрый день! Звоню по поводу доставки в пятницу. Водитель предположительно приедет с десяти до двенадцати утра. На пятницу после обеда свободного времени уже нет. В субботу есть свободное время, но точный час мы сможем назвать только в пятницу после обеда. Если вам подходит, до тех пор сохраним за вами возможность доставки в субботу. Стоимость доставки не изменится.",
    "listen": [
      "Почему пятничная доставка не подходит?",
      "Доставка ожидается утром, а клиент работает.",
      "Стоимость доставки увеличится.",
      "В пятницу доставка отменена для всех.",
      "Délelőtt tíz és dél között — с 10:00 до 12:00."
    ],
    "infer": [
      "Что пока остаётся неизвестным?",
      "Точный час доставки в субботу.",
      "Стоимость доставки.",
      "Возможность доставки в пятницу после обеда.",
      "Csak péntek délután tudjuk megmondani — точную информацию сообщат позднее."
    ],
    "choose": [
      "Как сохранить возможность доставки в субботу, не соглашаясь на любое время?",
      "A szombati időpont érdekelne, de csak délig vagyok otthon. Kérem, péntek délután jelezzenek vissza.",
      "Szombaton egész nap otthon leszek, bármikor jöhetnek.",
      "Péntek délután biztosan várom a sofőrt.",
      "A de csak délig világosan megadja az időkorlátot: только до полудня."
    ],
    "build": {
      "cue": "Соберите фразу: «Я смогу принять мебель, если водитель приедет до полудня».",
      "tiles": [
        "át tudom venni a bútort",
        ", ha",
        "a sofőr",
        "délig",
        "megérkezik"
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
          0,
          1,
          3,
          2,
          4
        ]
      ],
      "note": "Délig — до полудня; megérkezik — приедет."
    },
    "write": [
      "Напишите службе доставки 50–70 слов: объясните, почему пятница не подходит, предложите субботу до полудня и попросите подтвердить время и неизменную цену.",
      [
        "Объяснена причина отказа от пятницы.",
        "Указана суббота до 12:00.",
        "Есть просьба подтвердить точное время.",
        "Есть вопрос о стоимости."
      ],
      "Jó napot kívánok! A péntek délelőtti szállítás sajnos nem felel meg, mert akkor dolgozom, és csak délután három után érek haza. Szombaton szívesen átveszem a bútort, ha a sofőr legkésőbb délig megérkezik. Kérem, péntek délután erősítsék meg a pontos időpontot, hogy meg tudjam szervezni a napomat. Szeretném azt is megerősíteni, hogy a szállítás díja változatlan marad. Köszönöm!",
      "Добрый день! К сожалению, доставка в пятницу утром мне не подходит, потому что я работаю и вернусь домой только после трёх. В субботу с удовольствием приму мебель, если водитель приедет не позднее полудня. Пожалуйста, подтвердите точное время в пятницу после обеда, чтобы я мог(ла) спланировать день. Хотелось бы также убедиться, что стоимость доставки останется прежней. Спасибо!"
    ],
    "follow": [
      "Szombaton csak délután kettőkor tudunk szállítani.",
      "В субботу доставка возможна только в 14:00. Предложите другое решение."
    ]
  },
  {
    "id": "course-refund",
    "title": "Tanfolyami változás és megoldás",
    "ru": "Изменение условий курса",
    "context": "Вы оплатили очный вечерний курс. Организатор предлагает онлайн-занятия. Для вас важно практиковать разговор вживую, но вы готовы посещать занятия в другой группе по вторникам.",
    "transcript": "A terem felújítása miatt a következő négy csütörtöki órát online tartanánk meg. Az órák időpontja és a tanár nem változik. Akinek ez nem megfelelő, átjelentkezhet a keddi csoportba, amennyiben van szabad hely. A keddi csoport létszámáról hétfőn kapunk pontos információt. Kérjük, vasárnap estig jelezze, melyik megoldást részesítené előnyben.",
    "tr": "Из-за ремонта помещения следующие четыре четверговых занятия мы планируем провести онлайн. Время и преподаватель не меняются. Тот, кому это не подходит, может перейти в группу по вторникам при наличии свободных мест. Точную информацию о численности вторничной группы получим в понедельник. Просим до вечера воскресенья сообщить, какой вариант вы предпочитаете.",
    "listen": [
      "Почему меняют формат занятий?",
      "Помещение ремонтируют.",
      "Преподаватель увольняется.",
      "Курс полностью отменён.",
      "A terem felújítása miatt — из-за ремонта помещения."
    ],
    "infer": [
      "Что ещё не гарантировано?",
      "Свободное место в группе по вторникам.",
      "Сохранение преподавателя на онлайн-занятиях.",
      "Время ответа: до воскресенья.",
      "Amennyiben van szabad hely — при условии наличия свободного места."
    ],
    "choose": [
      "Как сообщить о предпочтении, учитывая неопределённость?",
      "Elsősorban a keddi csoportba szeretnék átjelentkezni, ha lesz szabad hely. Kérem, hétfőn jelezzenek vissza.",
      "Biztosan átkerültem a keddi csoportba, ezért csütörtökön nem jelentkezem be.",
      "Inkább lemondom az összes órát, mert másik csoport nincs.",
      "Elsősorban — в первую очередь; ha lesz szabad hely — если будет свободное место."
    ],
    "build": {
      "cue": "Соберите: «Для меня важно, чтобы я мог(ла) лично участвовать в занятиях».",
      "tiles": [
        "fontos számomra",
        ", hogy",
        "személyesen",
        "vehessek részt",
        "az órákon"
      ],
      "orders": [
        [
          0,
          1,
          2,
          3,
          4
        ]
      ],
      "note": "Fontos számomra, hogy + felszólító mód: vehessek részt."
    },
    "write": [
      "Напишите организатору 50–70 слов: объясните, почему предпочитаете очные занятия, попросите о переходе во вторничную группу и предложите запасной вариант, если мест не будет.",
      [
        "Объяснено предпочтение очного формата.",
        "Есть просьба о переходе во вторник.",
        "Учтено условие наличия мест.",
        "Предложено запасное решение."
      ],
      "Tisztelt Szervezők! Köszönöm a tájékoztatást. Számomra fontos, hogy személyesen vehessek részt az órákon, mert így könnyebben tudom gyakorolni a beszédet. Ha a keddi csoportban lesz szabad hely, szeretnék átjelentkezni. Kérem, hétfőn jelezzenek vissza. Ha nem tudnak helyet biztosítani, szívesen részt vennék az online órákon, de érdeklődnék, van-e lehetőség külön személyes beszédgyakorlásra. Üdvözlettel: Anna",
      "Уважаемые организаторы! Спасибо за информацию. Для меня важно лично присутствовать на занятиях, поскольку так мне проще практиковать разговорную речь. Если во вторничной группе будет свободное место, хотелось бы перейти в неё. Пожалуйста, сообщите мне в понедельник. Если места не будет, я готов(а) посещать онлайн-занятия, но хотел(а) бы узнать, возможна ли дополнительная очная разговорная практика. С уважением, Анна."
    ],
    "follow": [
      "A keddi csoport betelt, de pénteken van egy beszédgyakorló óra.",
      "Группа по вторникам заполнена, но в пятницу есть разговорное занятие. Уточните условия участия."
    ]
  }
];
const root=document.getElementById('lab'), steps=['Улавливаю главное','Проверяю условия','Выбираю ответ','Составляю фразу','Пишу сам(а)'];
let scene=null, step=0, stats=[], draft='', slow=false;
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
 el('p','Сначала поймите намерение собеседника, затем проверьте условия и предложите решение. В конце напишите своё сообщение на венгерском.');
 const cards=el('div','',root,'options scenes');
 for(const item of SCENES){
  const b=btn(item.ru,()=>start(item),cards);
  hungarian('small',item.title,b);el('small',item.context,b);
 }
 el('p','Пять заданий на ситуацию. Регистрация не нужна. Текст сообщения не отправляется и не сохраняется после выхода.',root,'muted');
 focus(h);
}
function start(s){scene=s;step=0;stats=[];listeningResult=null;draft='';showStep();}
function next(parent){
 const b=btn(step===steps.length-1?'Результат':'Дальше →',()=>{step++;if(step===steps.length)showResult();else showStep();},parent,true);
 focus(b);
}
function showStep(){
 clear();const h=el('h2',scene.ru);
 el('p',scene.context,root,'context');
 el('p','Шаг '+(step+1)+' из '+steps.length+' · '+steps[step],root,'muted');
 const bar=el('progress');bar.max=steps.length;bar.value=step;bar.setAttribute('aria-label','Выполнено шагов');
 if(step===0)askChoice(scene.listen,'listen');
 else if(step===1)askChoice(scene.infer,'infer');
 else if(step===2)askChoice(scene.choose,'reply');
 else if(step===3)askTiles();
 else askMessage();
 const footer=el('div','',root,'actions');btn('Выбрать другую ситуацию',()=>{if(window.confirm('Выйти из этой ситуации? Текущие ответы не сохранятся.'))showMenu();},footer);
 focus(h);
}
const sentenceTranslations={
  "shift": [
    [
      "Szia!",
      "Привет!"
    ],
    [
      "Szívesen átvenném a csütörtöki műszakodat, de csak este héttől érek rá.",
      "Я бы с удовольствием взял(а) твою четверговую смену, но могу только с семи вечера."
    ],
    [
      "Addig a gyerekemért kell mennem.",
      "До этого мне надо забрать ребёнка."
    ],
    [
      "Megkérdezhetem Rékát, tudna-e segíteni hattól hétig, de még nem ígért semmit.",
      "Могу спросить Реку, сможет ли она помочь с шести до семи, но она ещё ничего не обещала."
    ],
    [
      "Nekem jól jönne, ha cserébe te vállalnád a szombat délelőtti műszakomat.",
      "Мне было бы удобно, если бы взамен ты взял(а) мою субботнюю утреннюю смену."
    ],
    [
      "Kérlek, a csoportba még ne írd ki, hogy megoldottuk.",
      "Пока не пиши в группу, что вопрос решён."
    ],
    [
      "Előbb egyeztessünk Rékával, aztán kérjünk jóváhagyást a műszakvezetőtől.",
      "Сначала договоримся с Рекой, затем попросим руководителя подтвердить обмен."
    ]
  ],
  "course": [
    [
      "A következő két szombaton nem használhatjuk a termet, ezért ez a két alkalom online lesz.",
      "В ближайшие две субботы зал недоступен, поэтому два занятия пройдут онлайн."
    ],
    [
      "A harmadik héttől ismét személyesen találkozunk.",
      "С третьей недели снова встречаемся лично."
    ],
    [
      "Aki inkább csak jelenléti órákra szeretne járni, díjmentesen átjelentkezhet a jövő hónapban induló csoportba, ha még van ott hely.",
      "Кто предпочитает только очные занятия, может бесплатно перейти в группу, которая запустится в следующем месяце, если там ещё есть места."
    ],
    [
      "A jelenlegi csoportban folytatóknak mindkét online óra után lesz egy rövid páros beszélgetés is.",
      "У тех, кто останется, после каждого онлайн-занятия будет также короткий разговор в паре."
    ],
    [
      "Kérjük, péntek délig jelezze, melyik lehetőséget választja.",
      "Просим сообщить о своём выборе до полудня пятницы."
    ]
  ],
  "community": [
    [
      "Jó ötletnek tartom, hogy végre legyen egy közös program az udvaron.",
      "Я считаю хорошей идеей наконец устроить общую встречу во дворе."
    ],
    [
      "Vasárnap hatkor azonban a kisebb gyerekek már vacsoráznak, és a zene a földszinti lakásokban is jól hallatszik.",
      "Однако в воскресенье в шесть маленькие дети уже ужинают, а музыка хорошо слышна и в квартирах на первом этаже."
    ],
    [
      "Nem a találkozó ellen vagyok: szerintem kezdhetnénk délután négykor.",
      "Я не против встречи: думаю, можно начать в четыре."
    ],
    [
      "Ha esik az eső, a közös teremben elférünk, de csak akkor, ha előtte elkérjük a kulcsot a gondnoktól.",
      "Если будет дождь, поместимся в общем зале, но только если заранее возьмём ключ у смотрителя."
    ],
    [
      "Én szívesen hozok süteményt, viszont a kulcsért hétvégén nem tudok elmenni.",
      "Я охотно принесу выпечку, но на выходных за ключом пойти не смогу."
    ]
  ],
  "pickup": [
    [
      "A rendelése megérkezett.",
      "Ваш заказ поступил."
    ],
    [
      "Péntekig tartjuk a csomagot az átvevőponton.",
      "Мы держим посылку в пункте выдачи до пятницы."
    ],
    [
      "Ha ön nem tud bejönni, más is átveheti, de ehhez előre el kell küldenie nekünk az átvevő nevét és a rendelési számot.",
      "Если не можете прийти, её может получить другой человек, но заранее нужно прислать нам имя получателя и номер заказа."
    ],
    [
      "Szombaton is nyitva vagyunk, viszont szombati átvételt csak akkor tudunk biztosítani, ha péntek délig hosszabbítást kér.",
      "В субботу мы тоже открыты, однако гарантировать получение в субботу можем только при запросе на продление до полудня пятницы."
    ],
    [
      "Házhoz szállítást ehhez a rendeléshez már nem tudunk hozzáadni.",
      "Добавить доставку на дом к этому заказу уже нельзя."
    ],
    [
      "Kérem, írja meg, melyik átvételi mód felel meg önnek.",
      "Напишите, пожалуйста, какой способ получения вам подходит."
    ]
  ],
  "delivery": [
    [
      "Jó napot kívánok!",
      "Добрый день!"
    ],
    [
      "A pénteki szállítással kapcsolatban keresem.",
      "Звоню по поводу доставки в пятницу."
    ],
    [
      "A sofőr előreláthatólag délelőtt tíz és dél között érkezne.",
      "Водитель предположительно приедет с десяти до двенадцати утра."
    ],
    [
      "Délutáni időpontot péntekre már nem tudunk biztosítani.",
      "На пятницу после обеда свободного времени уже нет."
    ],
    [
      "Szombaton lenne egy szabad időpont, de a pontos időt csak péntek délután tudjuk megmondani.",
      "В субботу есть свободное время, но точный час мы сможем назвать только в пятницу после обеда."
    ],
    [
      "Ha önnek megfelel, addig fenntartjuk a szombati lehetőséget.",
      "Если вам подходит, до тех пор сохраним за вами возможность доставки в субботу."
    ],
    [
      "A szállítás díja nem változik.",
      "Стоимость доставки не изменится."
    ]
  ],
  "course-refund": [
    [
      "A terem felújítása miatt a következő négy csütörtöki órát online tartanánk meg.",
      "Из-за ремонта помещения следующие четыре четверговых занятия мы планируем провести онлайн."
    ],
    [
      "Az órák időpontja és a tanár nem változik.",
      "Время и преподаватель не меняются."
    ],
    [
      "Akinek ez nem megfelelő, átjelentkezhet a keddi csoportba, amennyiben van szabad hely.",
      "Тот, кому это не подходит, может перейти в группу по вторникам при наличии свободных мест."
    ],
    [
      "A keddi csoport létszámáról hétfőn kapunk pontos információt.",
      "Точную информацию о численности вторничной группы получим в понедельник."
    ],
    [
      "Kérjük, vasárnap estig jelezze, melyik megoldást részesítené előnyben.",
      "Просим до вечера воскресенья сообщить, какой вариант вы предпочитаете."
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
function askChoice(card,type){
 const listen=type==='listen';
 const [question,answer,w1,w2,note]=card;let errors=0,done=false,usedText=false,playback='unplayed',firstSource=null;
 const prompt=el('h3',question);prompt.id='task-question';
 if(listen){
  el('p','Чтобы получить балл за аудирование, дослушайте запись до конца и ответьте с первого раза, не открывая текст.',root,'muted');
  audioFor(scene.transcript,root,state=>{if(!done&&playback!=='audio')playback=state;});
 }
 const d=el('details');el('summary',listen?'Открыть текст и перевод':'Открыть реплику собеседника и перевод',d);
 d.open=type==='infer';renderTranscriptLines(d,scene);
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
  if(type==='reply')b.lang='hu';choices.push(b);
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
 const input=el('textarea');input.id='message';input.lang='hu';input.maxLength=1500;
 const words=el('p','Слов: 0 · ориентир 50–70',root,'muted');
 const count=()=>{words.textContent='Слов: '+(input.value.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu)||[]).length+' · ориентир 50–70';};
 input.addEventListener('input',count);
 const accents=el('div','',root,'actions accents');accents.setAttribute('aria-label','Венгерские буквы');
 for(const c of 'áéíóöőúüű')btn(c,()=>{
  if(input.readOnly)return;
  const from=input.selectionStart??input.value.length, to=input.selectionEnd??from;
  if(input.value.length-(to-from)>=1500)return;
  input.setRangeText(c,from,to,'end');count();input.focus();
 },accents);
 const feedback=el('div','',root,'feedback');feedback.setAttribute('role','status');
 const check=btn('Сравнить с образцом',()=>{
  if(!input.value.trim()){feedback.textContent='Сначала попробуйте написать хотя бы одну фразу.';input.focus();return;}
  reveal(true);
 },root,true);
 const skip=btn('Пока только посмотреть образец',()=>reveal(false));
 function reveal(attempted){
  if(check.disabled)return;
  draft=attempted?input.value.trim():'';input.readOnly=true;check.disabled=skip.disabled=true;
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
 el('p','Остальные задания, решённые с первого раза: '+stats.slice(1).filter(Boolean).length+' / 3.');
 el('p',draft?'Свободное сообщение: вы сравнили свой ответ с образцом.':'Свободное сообщение: вы посмотрели образец без своего ответа.');
 el('p','Свободное сообщение не оценивается автоматически.');
 if(draft){const review=el('details');el('summary','Снова посмотреть свой текст и образец',review);el('h3','Ваш текст',review);hungarian('p',draft,review);el('h3','Один из возможных вариантов',review);renderModelLines(el('div','',review,'model-review'),scene.write[2],scene.write[3]);}
 const extension=el('details');el('summary','Дополнительно: ответить вслух',extension);
 const [followRu,...followDirections]=scene.follow[1].split(/(?<=[.!?])\s+/u);
 renderSentencePairs(extension,[[scene.follow[0],followRu]]);
 if(followDirections.length)el('p',followDirections.join(' '),extension).lang='ru';
 el('p','Скажите одну или две фразы по-венгерски. Ответ не записывается и не оценивается.',extension,'muted');
 const row=el('div','',root,'actions');const current=scene;
 btn('Выбрать другую ситуацию',showMenu,row,true);btn('Повторить эту ситуацию',()=>start(current),row);focus(h);
}
const current=SCENES.find(s=>s.id===new URLSearchParams(location.search).get('scene'));
if(current)start(current);else showMenu();
