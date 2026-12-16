(() => {
"use strict";
const rows = [
  {
    "id": "coffee",
    "daily": true,
    "level": "A1",
    "goal": "Могу вежливо заказать кофе.",
    "prompt": "В кафе закажите один кофе. Напишите короткую вежливую фразу, используя kérek.",
    "hint": "После kérek название напитка отвечает на вопрос «что?».",
    "ok": [
      "Kérek egy kávét.",
      "Egy kávét kérek.",
      "Én egy kávét kérek.",
      "Én kérek egy kávét."
    ],
    "ru": "Мне, пожалуйста, один кофе.",
    "errors": {
      "object": {
        "forms": [
          "Kérek egy kávé",
          "Egy kávé kérek",
          "Kérek kávé",
          "Kérek egy kávéot"
        ],
        "fix": "После kérek нужно дополнение в винительном падеже: kávé → kávét. Здесь не kávé и не kávéot.",
        "a": "kávé"
      },
      "definite": {
        "forms": [
          "Kérem egy kávét",
          "Egy kávét kérem"
        ],
        "fix": "С egy заказываем один, не заранее выбранный кофе: неопределённая форма kérek. Kérem подходит, например, к a kávét («этот кофе»).",
        "a": "kérem"
      }
    }
  },
  {
    "id": "shop",
    "level": "A1",
    "goal": "Могу сказать, куда иду.",
    "prompt": "Скажите: «Я иду в магазин». Используйте bolt и megyek.",
    "hint": "Вопрос «куда?» отличается от вопроса «где?».",
    "ok": [
      "A boltba megyek.",
      "Megyek a boltba.",
      "Én a boltba megyek.",
      "Én megyek a boltba."
    ],
    "ru": "Я иду в магазин.",
    "errors": {
      "location": {
        "forms": [
          "A boltban megyek",
          "Megyek a boltban"
        ],
        "fix": "-ban отвечает на «где?», как в «в магазине». Здесь движение внутрь: boltba («в магазин»).",
        "a": "boltban"
      },
      "source": {
        "forms": [
          "A boltból megyek",
          "Megyek a boltból"
        ],
        "fix": "-ból значит «из». Здесь «в магазин», поэтому нужно -ba: boltba.",
        "a": "boltból"
      }
    }
  },
  {
    "id": "poss",
    "daily": true,
    "level": "A1",
    "goal": "Могу сказать, что у меня есть.",
    "prompt": "Скажите: «У меня есть билет». Используйте jegy, egy и van.",
    "hint": "В венгерском принадлежность видна по окончанию существительного.",
    "ok": [
      "Van egy jegyem.",
      "Egy jegyem van.",
      "Nekem van egy jegyem.",
      "Van nekem egy jegyem."
    ],
    "ru": "У меня есть билет.",
    "errors": {
      "owner": {
        "forms": [
          "Van egy jegy",
          "Nekem van egy jegy",
          "Van nekem egy jegy"
        ],
        "fix": "Van egy jegy значит «есть билет», без владельца. Чтобы сказать «у меня», добавьте к jegy окончание -em: jegyem.",
        "a": "jegy"
      },
      "missing": {
        "forms": [
          "Nekem egy jegyem",
          "Egy jegyem"
        ],
        "fix": "В этой фразе по-венгерски нужно van: оно передаёт «есть». Окончание -em передаёт «мой».",
        "a": ""
      }
    }
  },
  {
    "id": "read",
    "level": "A2",
    "goal": "Могу сказать, что прочитал(а) конкретное письмо.",
    "prompt": "Ответьте коллеге: «Я прочитал(а) письмо». Используйте elolvas в прошедшем времени и определённый артикль a.",
    "hint": "Письмо известно собеседнику: это влияет на форму глагола.",
    "ok": [
      "Elolvastam a levelet.",
      "A levelet elolvastam.",
      "Én elolvastam a levelet."
    ],
    "ru": "Я прочитал(а) письмо.",
    "errors": {
      "tense": {
        "forms": [
          "Elolvasom a levelet",
          "A levelet elolvasom"
        ],
        "fix": "Elolvasom не сообщает о прошлом. Для уже прочитанного письма нужна форма elolvastam.",
        "a": "elolvasom"
      },
      "object": {
        "forms": [
          "Elolvastam a levél",
          "Elolvastam a levélt",
          "A levél elolvastam"
        ],
        "fix": "Письмо здесь дополнение («что?»). У слова levél меняется и основа: levél → levelet.",
        "a": "levél"
      },
      "person": {
        "forms": [
          "Elolvasta a levelet",
          "A levelet elolvasta"
        ],
        "fix": "Elolvasta значит «он/она прочитал(а)» (или вежливое «Вы»). Для «я» нужна форма elolvastam.",
        "a": "elolvasta"
      }
    }
  },
  {
    "id": "meet",
    "level": "A2",
    "goal": "Могу предложить встречу у вокзала.",
    "prompt": "Предложите: «Давай встретимся у вокзала в шесть». Используйте találkozzunk, állomás и óra.",
    "hint": "«У вокзала» — рядом с ним, а не внутри. Время встречи требует своего окончания.",
    "ok": [
      "Találkozzunk hat órakor az állomásnál.",
      "Találkozzunk az állomásnál hat órakor.",
      "Hat órakor az állomásnál találkozzunk.",
      "Az állomásnál hat órakor találkozzunk.",
      "Hat órakor találkozzunk az állomásnál.",
      "Az állomásnál találkozzunk hat órakor.",
      "Találkozzunk hat órakor a vasútállomásnál.",
      "Találkozzunk a vasútállomásnál hat órakor."
    ],
    "ru": "Давай встретимся у вокзала в шесть.",
    "errors": {
      "location": {
        "forms": [
          "Találkozzunk hat órakor az állomásban",
          "Találkozzunk az állomásban hat órakor"
        ],
        "fix": "-ban означает «внутри». Для встречи «у вокзала, рядом» используйте -nál: állomásnál.",
        "a": "állomásban"
      },
      "time": {
        "forms": [
          "Találkozzunk hat órában az állomásnál",
          "Találkozzunk az állomásnál hat órában",
          "Találkozzunk hat óra az állomásnál"
        ],
        "fix": "Для времени события «в шесть» используется -kor: hat órakor.",
        "a": "óra"
      }
    }
  },
  {
    "id": "change",
    "level": "A2",
    "goal": "Могу написать, что меняю время встречи.",
    "prompt": "Напишите короткое сообщение в поликлинику: «Я хотел(а) бы изменить время приёма». Используйте szeretném, módosítani и időpont.",
    "hint": "Речь о конкретном времени приёма: нужен определённый артикль.",
    "ok": [
      "Szeretném módosítani az időpontot.",
      "Az időpontot szeretném módosítani.",
      "Szeretném az időpontot módosítani.",
      "Módosítani szeretném az időpontot."
    ],
    "ru": "Я хотел(а) бы изменить время приёма.",
    "errors": {
      "definite": {
        "forms": [
          "Szeretnék módosítani az időpontot",
          "Az időpontot szeretnék módosítani",
          "Szeretnék az időpontot módosítani"
        ],
        "fix": "Для конкретного az időpontot употребляется szeretném. Szeretnék подходит, когда объект неопределённый или не назван.",
        "a": "szeretnék"
      },
      "object": {
        "forms": [
          "Szeretném módosítani az időpont",
          "Szeretném az időpont módosítani"
        ],
        "fix": "Время приёма — дополнение («изменить что?»). Нужна форма időpontot, а не időpont.",
        "a": "időpont"
      }
    }
  },
  {
    "id": "intro",
    "daily": true,
    "level": "A1",
    "goal": "Могу представиться.",
    "prompt": "Представьтесь: «Я Анна». Используйте имя Anna и форму глагола «быть».",
    "hint": "О себе говорим в первом лице: «я».",
    "ok": [
      "Anna vagyok.",
      "Én Anna vagyok.",
      "Én vagyok Anna."
    ],
    "ru": "Я Анна.",
    "errors": {
      "person": {
        "forms": [
          "Anna vagy",
          "Anna van",
          "Anna"
        ],
        "fix": "Anna vagy значит «ты Анна». Для «я Анна» нужна форма vagyok. Форму van здесь не употребляют.",
        "a": ""
      }
    }
  },
  {
    "id": "place",
    "level": "A1",
    "goal": "Могу сказать, где нахожусь.",
    "prompt": "Скажите: «Я в магазине». Используйте bolt и vagyok.",
    "hint": "На вопрос «где?» нужно окончание места, а не направления.",
    "ok": [
      "A boltban vagyok.",
      "Én a boltban vagyok."
    ],
    "ru": "Я в магазине.",
    "errors": {
      "location": {
        "forms": [
          "A boltba vagyok",
          "Én a boltba vagyok",
          "A bolt vagyok"
        ],
        "fix": "На вопрос «где?» отвечает -ban: boltban. Форма boltba отвечает на «куда?».",
        "a": "boltban"
      }
    }
  },
  {
    "id": "my-phone",
    "level": "A1",
    "daily": true,
    "goal": "Могу сказать, что телефон мой.",
    "prompt": "В бюро находок скажите: «Это мой телефон». Используйте ez и telefon.",
    "hint": "«Мой телефон» — telefonom. Окончание -om уже показывает, кому он принадлежит.",
    "ok": [
      "Ez a telefonom.",
      "Ez az én telefonom."
    ],
    "ru": "Это мой телефон.",
    "errors": {
      "owner": {
        "forms": [
          "Ez a telefonod",
          "Ez az én telefonod"
        ],
        "fix": "Telefonod значит «твой телефон». Чтобы сказать «мой телефон», используйте telefonom.",
        "a": "telefonom"
      }
    }
  },
  {
    "id": "buy-roll",
    "level": "A1",
    "daily": true,
    "goal": "Могу попросить булочку в пекарне.",
    "prompt": "Попросите: «Одну булочку, пожалуйста». Используйте kérek и egy zsemle.",
    "hint": "Для предмета, который просите, нужно окончание -t: zsemlét.",
    "ok": [
      "Egy zsemlét kérek.",
      "Kérek egy zsemlét.",
      "Egy zsemlét szeretnék."
    ],
    "ru": "Одну булочку, пожалуйста.",
    "errors": {
      "object": {
        "forms": [
          "Egy zsemle kérek",
          "Kérek egy zsemle"
        ],
        "fix": "Zsemle — «булочка». После kérek нужна форма прямого дополнения: zsemlét.",
        "a": "zsemlét"
      }
    }
  },
  {
    "id": "buy-apples",
    "level": "A1",
    "daily": true,
    "goal": "Могу попросить два килограмма яблок.",
    "prompt": "На рынке скажите: «Два килограмма яблок, пожалуйста». Используйте kérek, két, kiló и alma.",
    "hint": "После числа két слово kiló не ставится во множественное число. Для того, что просите, используйте almát.",
    "ok": [
      "Két kiló almát kérek.",
      "Kérek két kiló almát.",
      "Két kiló almát szeretnék."
    ],
    "ru": "Два килограмма яблок, пожалуйста.",
    "errors": {
      "quantity": {
        "forms": [
          "Két kilók almát kérek",
          "Kérek két kilók almát"
        ],
        "fix": "После két слово kiló остаётся в единственном числе: két kiló.",
        "a": "két kiló"
      },
      "object": {
        "forms": [
          "Két kiló alma kérek",
          "Kérek két kiló alma"
        ],
        "fix": "В этой просьбе «яблоки» — прямое дополнение. Нужно almát, а не alma.",
        "a": "almát"
      }
    }
  },
  {
    "id": "book-visit",
    "level": "A1",
    "daily": true,
    "goal": "Могу попросить записать меня на приём.",
    "prompt": "Скажите в регистратуре: «Я хотел(а) бы записаться на приём». Используйте szeretnék, időpont и kérni.",
    "hint": "Вы просите назначить время, но ещё не знаете, какое. Используйте неопределённую форму szeretnék.",
    "ok": [
      "Szeretnék időpontot kérni.",
      "Időpontot szeretnék kérni.",
      "Szeretnék kérni egy időpontot."
    ],
    "ru": "Я хотел(а) бы записаться на приём.",
    "errors": {
      "definite": {
        "forms": [
          "Szeretném időpontot kérni",
          "Időpontot szeretném kérni",
          "Szeretném kérni egy időpontot"
        ],
        "fix": "Время ещё не назначено: нужен неопределённый вариант szeretnék. Szeretném употребляют, говоря о конкретной записи.",
        "a": "szeretnék"
      }
    }
  },
  {
    "id": "work-here",
    "level": "A1",
    "daily": true,
    "goal": "Могу сказать, что работаю здесь.",
    "prompt": "Скажите коллеге: «Я здесь работаю». Используйте itt и dolgozni.",
    "hint": "Для «я работаю» используйте форму dolgozom; itt означает «здесь».",
    "ok": [
      "Itt dolgozom.",
      "Én itt dolgozom.",
      "Itt dolgozok."
    ],
    "ru": "Я здесь работаю.",
    "errors": {
      "person": {
        "forms": [
          "Itt dolgozik",
          "Itt dolgozol",
          "Én itt dolgozik"
        ],
        "fix": "Dolgozik — «он/она работает», dolgozol — «ты работаешь». Для «я» подойдёт dolgozom.",
        "a": "dolgozom"
      }
    }
  },
  {
    "id": "ask-price",
    "level": "A1",
    "daily": true,
    "goal": "Могу спросить цену товара.",
    "prompt": "Покажите на товар и спросите: «Сколько это стоит?» Используйте mennyibe, kerül и при желании ez.",
    "hint": "Выражение «сколько стоит» по-венгерски: mennyibe kerül.",
    "ok": [
      "Mennyibe kerül ez?",
      "Mennyibe kerül?",
      "Ez mennyibe kerül?"
    ],
    "ru": "Сколько это стоит?",
    "errors": {
      "question": {
        "forms": [
          "Mennyi kerül ez",
          "Mennyi kerül",
          "Ez mennyi kerül"
        ],
        "fix": "С глаголом kerül в вопросе о цене говорим mennyibe: Mennyibe kerül?",
        "a": "mennyibe"
      }
    }
  },
  {
    "id": "parcel",
    "daily": true,
    "level": "A2",
    "goal": "Могу попросить выдать посылку.",
    "prompt": "В пункте выдачи скажите: «Я хотел(а) бы забрать посылку». Используйте átvenni и egy csomag.",
    "hint": "Речь об одной посылке, без указания, о какой именно.",
    "ok": [
      "Szeretnék átvenni egy csomagot.",
      "Szeretnék egy csomagot átvenni.",
      "Egy csomagot szeretnék átvenni.",
      "Átvennék egy csomagot."
    ],
    "ru": "Я хотел(а) бы забрать посылку.",
    "errors": {
      "definite": {
        "forms": [
          "Szeretném átvenni egy csomagot",
          "Egy csomagot szeretném átvenni",
          "Szeretném egy csomagot átvenni"
        ],
        "fix": "С egy csomagot нужна неопределённая форма szeretnék. С конкретной посылкой можно сказать: Szeretném átvenni a csomagot.",
        "a": "szeretném"
      }
    }
  },
  {
    "id": "market",
    "level": "A2",
    "goal": "Могу сравнить цены.",
    "prompt": "Скажите на рынке: «Яблоко дешевле груши». Используйте alma, körte и olcsó.",
    "hint": "Сравнительная степень образуется с -bb. Два способа назвать предмет сравнения: mint или окончание.",
    "ok": [
      "Az alma olcsóbb, mint a körte.",
      "Az alma olcsóbb mint a körte.",
      "Az alma olcsóbb a körténél.",
      "A körténél olcsóbb az alma."
    ],
    "ru": "Яблоко дешевле груши.",
    "errors": {
      "compare": {
        "forms": [
          "Az alma olcsó a körténél",
          "Az alma olcsó, mint a körte",
          "Az alma olcsóbb a körte"
        ],
        "fix": "Для «дешевле» нужна форма olcsóbb. Второй предмет можно назвать с mint a körte или формой a körténél.",
        "a": "olcsóbb"
      }
    }
  },
  {
    "id": "train",
    "level": "A2",
    "goal": "Могу спросить, где пересесть.",
    "prompt": "На вокзале спросите: «Где мне нужно пересесть?» Используйте hol, kell и átszállni.",
    "hint": "«Пересесть» — átszállni. В выражении с kell можно назвать действующего человека личным окончанием инфинитива.",
    "ok": [
      "Hol kell átszállnom?",
      "Hol kell átszállni?"
    ],
    "ru": "Где мне нужно пересесть?",
    "errors": {
      "wordOrder": {
        "forms": [
          "Hol át kell szállnom",
          "Hol át kell szállni",
          "Hol kell szállnom"
        ],
        "fix": "В нейтральном вопросе о пересадке hol ставят перед kell, а át остаётся вместе с инфинитивом: kell átszállni или kell átszállnom.",
        "a": "átszállni"
      }
    }
  },
  {
    "id": "repair",
    "level": "A2",
    "goal": "Могу сообщить о поломке в квартире.",
    "prompt": "Напишите хозяину: «Кран не работает». Используйте csap и működik.",
    "hint": "Прямое отрицание ставится перед глаголом.",
    "ok": [
      "A csap nem működik.",
      "Nem működik a csap.",
      "Ez a csap nem működik."
    ],
    "ru": "Кран не работает.",
    "errors": {
      "negation": {
        "forms": [
          "A csap működik nem",
          "A csap nem működnek",
          "A csap nem működni"
        ],
        "fix": "С единственным числом a csap употребляем működik. Отрицание ставится перед ним: nem működik.",
        "a": "működik"
      }
    }
  },
  {
    "id": "move-appointment",
    "level": "A2",
    "daily": true,
    "goal": "Могу вежливо перенести запись на другой день.",
    "prompt": "Спросите: «Мы могли бы перенести запись на пятницу?» Используйте áttenni, időpont и péntek.",
    "hint": "Для нового дня встречи: péntekre («на пятницу»). Pénteken значит «в пятницу» и может описывать день, когда вы будете менять запись.",
    "ok": [
      "Áttehetnénk az időpontot péntekre?",
      "Át tudnánk tenni az időpontot péntekre?",
      "Péntekre tehetnénk át az időpontot?"
    ],
    "ru": "Мы могли бы перенести запись на пятницу?",
    "errors": {
      "time": {
        "forms": [
          "Áttehetnénk az időpontot pénteken",
          "Át tudnánk tenni az időpontot pénteken"
        ],
        "fix": "Pénteken — «в пятницу»: когда вы меняете запись. Здесь спрашивают, на какой день её перенести. Нужна форма péntekre.",
        "a": "péntekre"
      }
    }
  },
  {
    "id": "move-into-flat",
    "level": "A2",
    "daily": true,
    "goal": "Могу сказать, куда переезжаю.",
    "prompt": "Скажите: «Я переезжаю в квартиру поменьше». Используйте költözöm, kisebb и lakás.",
    "hint": "Спросите себя: куда? Для движения внутрь квартиры используется -ba: lakásba.",
    "ok": [
      "Egy kisebb lakásba költözöm.",
      "Kisebb lakásba költözöm.",
      "Költözöm egy kisebb lakásba."
    ],
    "ru": "Я переезжаю в квартиру поменьше.",
    "errors": {
      "direction": {
        "forms": [
          "Egy kisebb lakásban költözöm",
          "Kisebb lakásban költözöm",
          "Költözöm egy kisebb lakásban"
        ],
        "fix": "Lakásban отвечает на вопрос «где?». Здесь нужен ответ на «куда?» — lakásba.",
        "a": "lakásba"
      },
      "source": {
        "forms": [
          "Egy kisebb lakásból költözöm",
          "Kisebb lakásból költözöm",
          "Költözöm egy kisebb lakásból"
        ],
        "fix": "Lakásból отвечает на вопрос «откуда?»: вы выезжаете из квартиры. Здесь речь о месте назначения: lakásba.",
        "a": "lakásba"
      }
    }
  },
  {
    "id": "return-item",
    "daily": true,
    "level": "B1",
    "goal": "Могу вежливо попросить заменить товар.",
    "prompt": "В магазине попросите: «Я хотел(а) бы обменять этот товар». Используйте szeretnék/szeretném, kicserélni и ez a termék.",
    "hint": "«Этот товар» — определённый объект. Поставьте в винительный падеж и ez, и termék.",
    "ok": [
      "Szeretném kicserélni ezt a terméket.",
      "Ezt a terméket szeretném kicserélni.",
      "Ki szeretném cserélni ezt a terméket."
    ],
    "ru": "Я хотел(а) бы обменять этот товар.",
    "errors": {
      "definite": {
        "forms": [
          "Szeretnék kicserélni ezt a terméket",
          "Ezt a terméket szeretnék kicserélni",
          "Ki szeretnék cserélni ezt a terméket"
        ],
        "fix": "С определённым объектом ezt a terméket нужна форма szeretném. Форма szeretnék подходит, например, с egy terméket.",
        "a": "szeretném"
      }
    }
  },
  {
    "id": "finish-shift",
    "level": "B1",
    "goal": "Могу объяснить, что не успел(а) закончить работу.",
    "prompt": "Объясните: «Я не смог(ла) закончить работу к шести». Используйте nem, tud, befejezni, munka и hatra.",
    "hint": "Hatra означает «к шести», а не «в шесть». В отрицании nem ставится перед спрягаемым глаголом.",
    "ok": [
      "Nem tudtam hatra befejezni a munkát.",
      "Hatra nem tudtam befejezni a munkát.",
      "A munkát nem tudtam hatra befejezni."
    ],
    "ru": "Я не смог(ла) закончить работу к шести.",
    "errors": {
      "tense": {
        "forms": [
          "Nem tudom hatra befejezni a munkát",
          "Hatra nem tudom befejezni a munkát",
          "A munkát nem tudom hatra befejezni"
        ],
        "fix": "Tudom — настоящее время («не могу»). Для «не смог(ла)» употребите прошедшую форму nem tudtam.",
        "a": "nem tudtam"
      }
    }
  },
  {
    "id": "tap-still-drips",
    "level": "B1",
    "daily": true,
    "goal": "Могу сообщить, что проблема не исчезла.",
    "prompt": "Напишите хозяину квартиры: «Я уже перекрыл(а) воду, но кран всё ещё капает». Используйте már, de и még mindig.",
    "hint": "Már — «уже», még mindig — «всё ещё». Для уже сделанного действия нужен глагол в прошедшем времени.",
    "ok": [
      "Már elzártam a vizet, de a csap még mindig csöpög.",
      "Már elzártam a vizet, de még mindig csöpög a csap."
    ],
    "ru": "Я уже перекрыл(а) воду, но кран всё ещё капает.",
    "errors": {
      "tense": {
        "forms": [
          "Már elzárom a vizet, de a csap még mindig csöpög",
          "Már elzárom a vizet, de még mindig csöpög a csap"
        ],
        "fix": "Elzárom означает «перекрываю» или «перекрою». Здесь действие уже выполнено: elzártam.",
        "a": "elzártam"
      }
    }
  },
  {
    "id": "swap-a-shift",
    "level": "B1",
    "daily": true,
    "goal": "Могу вежливо попросить коллегу поменяться сменами.",
    "prompt": "Спросите коллегу на «ты»: «Можешь поменяться со мной сменами?» Используйте tud, velem и műszakot cserélni.",
    "hint": "Tudnál…? — вежливая просьба к одному человеку на «ты». Velem — «со мной».",
    "ok": [
      "Tudnál velem műszakot cserélni?",
      "Tudnál műszakot cserélni velem?",
      "Velem tudnál műszakot cserélni?"
    ],
    "ru": "Можешь поменяться со мной сменами?",
    "errors": {
      "partner": {
        "forms": [
          "Tudnál veled műszakot cserélni",
          "Tudnál műszakot cserélni veled"
        ],
        "fix": "Veled означает «с тобой». Если предлагаете обменяться сменами с вами, используйте velem — «со мной».",
        "a": "velem"
      }
    }
  },
  {
    "id": "leave-suggestion",
    "level": "B2",
    "goal": "Могу предложить собеседнику уйти раньше.",
    "prompt": "Предложите другу: «Тебе стоило бы уйти пораньше». Используйте érdemes lenne, elindulni и korábban.",
    "hint": "Чтобы указать, кто должен уйти, используйте личное окончание инфинитива. Здесь речь о тебе (te).",
    "ok": [
      "Érdemes lenne korábban elindulnod.",
      "Korábban lenne érdemes elindulnod.",
      "Neked érdemes lenne korábban elindulnod."
    ],
    "ru": "Тебе стоило бы уйти пораньше.",
    "errors": {
      "infinitive": {
        "forms": [
          "Érdemes lenne korábban elindulnom",
          "Érdemes lenne korábban elindulnia",
          "Korábban lenne érdemes elindulnom"
        ],
        "fix": "Elindulnom относится к «мне», elindulnia — к «ему/ей». Для «тебе» используйте elindulnod.",
        "a": "elindulnod"
      }
    }
  },
  {
    "id": "only-on-friday",
    "level": "B2",
    "goal": "Могу точно сказать, когда смогу ответить.",
    "prompt": "Скажите: «Я смогу ответить только в пятницу». Используйте csak, péntek, tud и válaszolni.",
    "hint": "Csak ставится непосредственно перед тем, что ограничивает. Здесь ограничение относится ко времени.",
    "ok": [
      "Csak pénteken tudok válaszolni.",
      "Válaszolni csak pénteken tudok.",
      "Én csak pénteken tudok válaszolni."
    ],
    "ru": "Я смогу ответить только в пятницу.",
    "errors": {
      "focus": {
        "forms": [
          "Pénteken csak válaszolni tudok",
          "Pénteken csak válaszolni tudok én",
          "Én pénteken csak válaszolni tudok"
        ],
        "fix": "Csak válaszolni ограничивает действие: «только ответить». Чтобы ограничить день, поставьте csak перед pénteken.",
        "a": "csak pénteken"
      }
    }
  },
  {
    "id": "hybrid-trial",
    "level": "B2",
    "daily": true,
    "goal": "Могу предложить испытательный срок и последующее обсуждение.",
    "prompt": "Предложите команде: «Давайте попробуем гибридный график в течение месяца, а потом оценим результат». Используйте próbáljuk ki, egy hónapig, hibrid munkarend и aztán értékeljük.",
    "hint": "Окончание -ig обозначает длительность: «в течение месяца». Múlva указывает, через сколько времени действие начнётся.",
    "ok": [
      "Próbáljuk ki egy hónapig a hibrid munkarendet, aztán értékeljük az eredményt.",
      "Próbáljuk ki a hibrid munkarendet egy hónapig, aztán értékeljük az eredményt."
    ],
    "ru": "Давайте попробуем гибридный график в течение месяца, а потом оценим результат.",
    "errors": {
      "duration": {
        "forms": [
          "Próbáljuk ki egy hónap múlva a hibrid munkarendet, aztán értékeljük az eredményt",
          "Próbáljuk ki a hibrid munkarendet egy hónap múlva, aztán értékeljük az eredményt"
        ],
        "fix": "Egy hónap múlva значит «через месяц»: вы предлагаете начать позже. Для длительности пробного периода нужно egy hónapig.",
        "a": "egy hónapig"
      }
    }
  },
  {
    "id": "verify-before-sharing",
    "level": "B2",
    "daily": true,
    "goal": "Могу назвать условие, при котором перешлю новость.",
    "prompt": "Напишите: «Я не перешлю новость, пока не найду независимое подтверждение». Используйте addig… amíg, továbbküld и független megerősítés.",
    "hint": "Addig nem …, amíg nem … связывает два события: первое не произойдёт до наступления второго.",
    "ok": [
      "Addig nem küldöm tovább a hírt, amíg nem találok független megerősítést.",
      "Amíg nem találok független megerősítést, addig nem küldöm tovább a hírt.",
      "Nem küldöm tovább a hírt, amíg nem találok független megerősítést."
    ],
    "ru": "Я не перешлю новость, пока не найду независимое подтверждение.",
    "errors": {
      "connector": {
        "forms": [
          "Addig nem küldöm tovább a hírt, amikor nem találok független megerősítést"
        ],
        "fix": "Amikor обозначает «когда», но не передаёт границу ожидания. Здесь нужно «пока не найду»: amíg nem találok.",
        "a": "amíg nem találok"
      }
    }
  },
  {
    "id": "rainy-day-transport",
    "level": "B2",
    "daily": true,
    "goal": "Могу предложить другой транспорт на случай дождя.",
    "prompt": "Объясните от лица группы: «Если бы пошёл дождь, мы бы поехали на автобусе, а не на велосипеде». Используйте ha, eleredne az eső, inkább и mennénk.",
    "hint": "Речь о возможной ситуации: eleredne — «пошёл бы», mennénk — «мы бы поехали».",
    "ok": [
      "Ha eleredne az eső, inkább busszal mennénk, nem biciklivel.",
      "Inkább busszal mennénk, nem biciklivel, ha eleredne az eső.",
      "Ha eleredne az eső, inkább busszal mennénk, nem kerékpárral."
    ],
    "ru": "Если бы пошёл дождь, мы бы поехали на автобусе, а не на велосипеде.",
    "errors": {
      "person": {
        "forms": [
          "Ha eleredne az eső, inkább busszal mennék, nem biciklivel",
          "Ha eleredne az eső, inkább busszal mennék, nem kerékpárral"
        ],
        "fix": "Mennék — «я бы поехал(а)». От лица группы («мы бы поехали») нужна форма mennénk.",
        "a": "mennénk"
      }
    }
  }
];
const normalize = value => String(value).normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?…]+$/u,'').trim();
const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function assess(row, value) {
  const clean = normalize(value);
  if (!clean || /^[\s,;:…!?\."“”«»…–—()\[\]-]+$/u.test(clean)) return {kind:'empty'};
  const expected = row.ok.map(normalize);
  if (expected.includes(clean)) return {kind:'correct'};
  const wrongAccent = expected.find(candidate => fold(candidate) === fold(clean));
  if (wrongAccent) {
    const actual = clean.split(' ');
    const target = wrongAccent.split(' ');
    const words = target.filter((word, i) => word !== actual[i]);
    return {kind:'accent',words};
  }
  for (const [category, rule] of Object.entries(row.errors)) {
    if (rule.forms.map(normalize).includes(clean)) return {kind:'known',category,...rule};
  }
  return {kind:'unknown'};
}
function nextWritingStep(hasText, kind, hasOrigin, hasNext) {
  if (kind==='correct'&&hasOrigin) return [3,'Вернитесь туда, откуда открыли упражнение.','Térj vissza oda, ahonnan megnyitottad a gyakorlót.',true];
  if (kind==='correct'&&hasNext) return [3,'Если хотите, откройте следующее задание.','Ha szeretnéd, nyisd meg a következő feladatot.'];
  if (kind==='correct') return [3,'На этом можно закончить тренировку.','Itt befejezheted a gyakorlást.'];
  if (kind==='known') return [3,'Исправьте указанную форму по пояснению.','A magyarázat alapján javítsd a jelzett alakot.'];
  if (kind==='accent') return [3,'Проверьте надстрочные знаки в отмеченных словах.','Nézd meg a jelzett szavak ékezeteit.'];
  if (kind==='unknown') return [3,'Сравните свою фразу с примером. Ваш вариант не обязательно неверный.','Hasonlítsd össze a mondatodat a mintával. A te változatod sem feltétlenül hibás.'];
  if (kind==='empty') return [2,'Введите хотя бы одно слово по-венгерски.','Írj be legalább egy magyar szót.'];
  if (hasText) return [2,'Нажмите «Проверить», чтобы увидеть пояснение.','Kattints az ellenőrzésre a magyarázatért.'];
  return [1,'Прочитайте, что нужно сказать в этой ситуации.','Olvasd el, mit kell mondanod ebben a helyzetben.'];
}
if (typeof module !== 'undefined') {module.exports = {rows,assess,nextWritingStep}; return;}
const get = id => document.getElementById(id);
const input = get('answer'), feedback = get('feedback'), model = get('model');
const controls = [...document.querySelectorAll('[data-level]')];
const annaSteps = [...get('anna-steps').children], annaReturn = get('anna-return');
const params = new URLSearchParams(location.search);
const initial = params.get('level');
const chosen = rows.find(row=>row.id===params.get('task')&&(!initial||initial===row.level));
let level = chosen?.level || (['A1','A2','B1','B2'].includes(initial) ? initial : 'A1');
let idx = chosen ? rows.filter(row=>row.level===level).indexOf(chosen) : 0;
const lesson = params.get('from') || '';
if(chosen&&['A1','A2'].includes(level)&&/^[1-9][0-9]?$/.test(lesson)&&Number(lesson)<=(level==='A1'?46:13)){
 const back=get('lessonBack'), name=level==='A1'?'a1lesson':'lesson';
 back.href='./?level='+level+'&'+name+'='+lesson+(params.get('guided')==='1'?'&guided=1':'');
 back.hidden=false;
}
if(chosen?.daily===true&&params.get('origin')==='daily'){
 const back=get('lessonBack');
 back.href='a1-mission.html?level='+chosen.level;
 back.textContent='← К заданию дня';
 back.hidden=false;
}
const grammarTopic={ 'leave-suggestion':5, 'only-on-friday':6 };
if(chosen?.level==='B2'&&grammarTopic[chosen.id]&&params.get('origin')==='grammar') {
 const back=get('lessonBack');
 back.href='kontrasztiv-nyelvtan.html?level=B2&topic='+grammarTopic[chosen.id]+'&resumeWriting=1'+(params.get('map')==='1'?'&from=map':'')+'#transfer';
 back.textContent='← Вернуться к правилу';
 back.hidden=false;
}
const focusedEntry = !get('lessonBack').hidden;
if(focusedEntry){
 const extra=get('writing-extra');
 get('writing-extra-nav').append(get('writingCatalog'),get('writingHome'));
 extra.insertBefore(get('writingLevels'),get('writing-extra-buttons'));
 get('writing-extra-buttons').append(get('prev'),get('next'));
 extra.append(get('writing-criteria'));
 extra.hidden=false;
}
const drafts = new Map(), findings = new Map();
const collection = () => rows.filter(row => row.level === level);
const current = () => collection()[idx];
function append(parent, tag, value, lang) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (lang) element.lang = lang;
  parent.append(element);
  return element;
}
function updateAnna(result) {
  const back=get('lessonBack');
  const [step,ru,hu,showBack]=nextWritingStep(Boolean(normalize(input.value)),result?.kind,!back.hidden,!get('next').disabled);
  annaSteps.forEach((item,i)=>{if(i+1===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');});
  if(get('anna-next').textContent!==ru)get('anna-next').textContent=ru;
  if(get('anna-next-hu').textContent!==hu)get('anna-next-hu').textContent=hu;
  annaReturn.hidden=!showBack;
  if(showBack){annaReturn.href=back.href;annaReturn.textContent=back.textContent;}
  else annaReturn.removeAttribute('href');
}
function showFinding(result) {
  updateAnna(result);
  feedback.textContent = '';
  feedback.dataset.state = result ? result.kind : '';
  if (!result) return;
  if (result.kind === 'empty') {
    append(feedback,'p','Сначала напишите фразу по-венгерски.');
  } else if (result.kind === 'correct') {
    append(feedback,'p','Верно. Этот вариант подходит.');
  } else if (result.kind === 'accent') {
    append(feedback,'p','Форма подходит, но проверьте венгерские надстрочные знаки в этих словах:');
    append(feedback,'mark',result.words.join(', '),'hu');
  } else if (result.kind === 'known') {
    if (result.a) append(feedback,'mark',result.a,'hu');
    append(feedback,'p',result.fix);
  } else {
    append(feedback,'p','Тренажёр не распознал этот вариант. Он не обязательно неверный. Сравните с примером или попробуйте ещё раз.');
  }
}
function draw() {
  const row = current(), result = findings.get(row.id);
  document.title = 'Пишем по-венгерски · ' + level;
  controls.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.level === level)));
  get('position').textContent = focusedEntry && row.id===chosen.id
    ? level + ' · Дополнительное упражнение'
    : level + ' · Задание ' + (idx + 1) + ' из ' + collection().length;
  get('goal').textContent = row.goal;
  get('prompt').textContent = row.prompt;
  get('hint').textContent = row.hint;
  input.value = drafts.get(row.id) || '';
  get('anna').open = get('anna-hungarian').open = model.open = get('translation').open = false;
  model.hidden = !result;
  get('sample').textContent = row.ok[0];
  get('ru').textContent = row.ru;
  get('prev').disabled = idx === 0;
  get('next').disabled = idx === collection().length - 1;
  showFinding(result);
}
function inputChanged() {
  drafts.set(current().id,input.value);
  findings.delete(current().id);
  model.open = get('translation').open = false;
  model.hidden = true;
  showFinding(null);
}
for (const letter of 'áéíóöőúüű') {
  const button = append(get('letters'),'button',letter,'hu');
  button.type = 'button';
  button.addEventListener('click',() => {
    const start=input.selectionStart,end=input.selectionEnd;
    if (input.value.length - (end-start) >= input.maxLength) return;
    input.setRangeText(letter,start,end,'end');
    inputChanged();
    input.focus();
  });
}
input.addEventListener('input',inputChanged);
get('writing').addEventListener('submit',event => {
  event.preventDefault();
  const result = assess(current(),input.value);
  if (result.kind !== 'empty') {
    findings.set(current().id,result);
    model.hidden = false;
  }
  showFinding(result);
  if (result.kind === 'empty') input.focus();
});
function move(delta) {idx += delta; draw(); get('goal').focus();}
get('prev').addEventListener('click',() => move(-1));
get('next').addEventListener('click',() => move(1));
controls.forEach(button => button.addEventListener('click',() => {
  if (button.dataset.level === level) return;
  level = button.dataset.level; idx = 0; draw(); get('goal').focus();
}));
for (const row of rows) {
  const item = append(get('key'),'li',row.level + ' · ' + row.prompt);
  append(item,'p',row.ok.join(' / '),'hu');
  const list = append(item,'ul','');
  for (const rule of Object.values(row.errors)) {
    const point = append(list,'li',rule.fix);
    append(point,'p',rule.forms.join(' / '),'hu');
  }
}
draw();
get('writing').querySelector('[type=submit]').disabled=false;
})();
