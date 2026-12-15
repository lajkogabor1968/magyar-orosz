// Append only. Existing workbook and route keys 0–2 are already in use.
window.A2Units = (() => {
  const units=[];
  function unit(id,title,hu,goal,bridge,words,grammar,lines,reading,check,writing){
    const cards=words.split('\n').map(s=>s.split('|'));
    const [q,correct,...wrong]=reading;
    const [question,answer,b,c,why]=check;
    const lesson={title,goal,bridge,words:cards.map(row=>row[0]),extra:cards,
      grammar:[grammar[0],grammar[1],lines[0][0]+' — '+lines[1][0]],
      grammarTable:lines,preparation:lines,dialogue:lines.map(row=>row[0]),
      reading:{lines:lines.map(row=>row.slice(0,2)),q,options:[correct,...wrong],answer:0},
      composition:[writing[0],'Напишите пять предложений. '+writing[1],writing[2]],min:5};
    units.push({id,hu,lesson,translations:lines.map(row=>row[1]),check:{q:question,a:[answer,b,c],ok:0,why}});
  }
  unit('parcel','Получение посылки','Csomagátvétel','Уточните, чем подтвердить получение посылки.','Вспомните kérek. Теперь просим вежливо с помощью szeretnék.',
`csomag|посылка|Megjött a csomag.|Посылка пришла.
átvesz|получать, забирать|Átveszem a csomagot.|Я заберу посылку.
kód|код|Hol a kód?|Где код?
igazolvány|удостоверение|Itt az igazolványom.|Вот моё удостоверение.
mutat|показывать|Mutatom az üzenetet.|Показываю сообщение.
aláír|подписывать|Itt írok alá.|Я распишусь здесь.`,
  ['Вежливая просьба · Szeretnék','Szeretnék + инфинитив передаёт «я хотел(а) бы». С конкретным объектом используйте szeretném: Szeretném átvenni a csomagomat.'],
  [['Szeretnék átvenni egy csomagot.','Я хотел(а) бы забрать посылку.','egy csomagot — одну посылку'],['Megmutatná a kódot?','Не могли бы вы показать код?','-ná выражает вежливую просьбу'],['Elég a telefonomon megmutatni?','Достаточно показать на телефоне?','elég + инфинитив — достаточно сделать'],['Igen, utána itt írjon alá.','Да, потом распишитесь здесь.','írjon alá — распишитесь']],
  ['Что нужно сделать после показа кода?','Расписаться.','Заплатить.','Позвонить.'],
  ['___ átvenni egy csomagot. (Я хотел бы…)','Szeretnék','Szeretném','Szeretnél','Egy csomagot — неопределённый объект, поэтому szeretnék.'],
  ['На почте','Опишите, что вы хотите получить, что покажете и где распишетесь.','Szeretnék … / Itt van … / Utána …']);
  unit('appointment','Перенос встречи','Időpont-módosítás','Предложите другое время и объясните причину.','Вы знаете дни недели. Добавьте время начала и окончания.',
`időpont|назначенное время|Van szabad időpont?|Есть свободное время для записи?
módosít|изменять|Módosítom a foglalást.|Я изменяю бронирование.
délelőtt|до полудня|Délelőtt dolgozom.|До обеда я работаю.
délután|после обеда|Délután ráérek.|После обеда я свободен.
ráér|иметь свободное время|Mikor érsz rá?|Когда ты свободен?
megfelel|подходить|Megfelel a kedd?|Вторник подойдёт?`,
  ['От и до · -tól/-től, -ig','Для начала интервала используйте -tól/-től, для конца — -ig. Kettőtől négyig — с двух до четырёх. Вопросы: Mikortól? Meddig?'],
  [['Módosíthatjuk a keddi időpontot?','Можем перенести встречу во вторник?','-hat — возможность'],['Mikor ér rá szerdán?','Когда вы свободны в среду?','szerdán — в среду'],['Kettőtől négyig ráérek.','Я свободен с двух до четырёх.','kettő → kettőtől'],['Akkor találkozzunk háromkor!','Тогда встретимся в три!','-kor — в указанное время']],
  ['Какое время предложили в конце?','В среду в три.','Во вторник в три.','В среду в четыре.'],
  ['Kettőtől ___ ráérek. (до четырёх)','négyig','négytől','négykor','Конец интервала обозначает -ig.'],
  ['Новое время','Напишите другу, почему меняете планы и когда свободны.','Kedden … / Szerdán … / Megfelel …?']);
  unit('market','На рынке','A piacon','Сравните цены и выберите товар.','К знакомым прилагательным добавьте показатель сравнения.',
`alma|яблоко|Friss az alma.|Яблоки свежие.
körte|груша|Édes a körte.|Груша сладкая.
olcsó|дешёвый|Ez olcsó.|Это дёшево.
drága|дорогой|A szőlő drága.|Виноград дорогой.
édes|сладкий|Ez édesebb.|Это слаще.
kiló|килограмм|Két kilót kérek.|Мне два килограмма, пожалуйста.`,
  ['Сравнение · -bb és -nál/-nél','Olcsóbb — дешевле, édesebb — слаще. В конструкции «дешевле, чем …» можно использовать mint или добавить -nál/-nél к тому, с чем сравниваем.'],
  [['Melyik alma édesebb?','Какое яблоко слаще?','édes → édesebb'],['A piros édesebb a zöldnél.','Красное слаще зелёного.','zöld → zöldnél'],['És melyik olcsóbb?','А какое дешевле?','olcsó → olcsóbb'],['A zöld olcsóbb, mint a piros.','Зелёное дешевле красного.','mint — чем']],
  ['Какой сорт выбрать, если важнее цена?','Зелёные яблоки.','Красные яблоки.','Оба стоят одинаково.'],
  ['A piros édesebb a ___. (чем зелёное)','zöldnél','zöldből','zöldig','У слова zöld гласная переднего ряда, поэтому -nél.'],
  ['Две покупки','Сравните два товара и объясните свой выбор.','Az egyik … / A másik … / Azért veszem meg, mert …']);
  unit('train','Поездка с пересадкой','Utazás átszállással','Узнайте, где нужно пересесть и сколько времени есть.','К знакомым глаголам движения добавьте kell и инфинитив.',
`vonat|поезд|Késik a vonat.|Поезд опаздывает.
vágány|путь на станции|Ez a második vágány.|Это второй путь.
átszáll|делать пересадку|Itt szállok át.|Здесь я пересаживаюсь.
késik|опаздывать|A busz tíz percet késik.|Автобус опаздывает на десять минут.
elér|успевать на транспорт|Elérjük a vonatot.|Мы успеем на поезд.
jegy|билет|Van már jegyem.|У меня уже есть билет.`,
  ['Необходимость · kell','Kell + инфинитив — нужно что-то сделать. В вопросе с акцентом на место приставка часто отделяется: Hol kell átszállni? Hol szállunk át?'],
  [['Át kell szállni Szeged felé?','По пути в Сегед нужна пересадка?','át + kell + szállni'],['Igen, Kecskeméten kell átszállni.','Да, нужно пересесть в Кечкемете.','В фокусе место пересадки.'],['Mennyi időnk van?','Сколько у нас времени?','időnk — наше время'],['Tíz percünk van a következő vonatig.','У нас десять минут до следующего поезда.','vonatig — до поезда']],
  ['Сколько времени на пересадку?','Десять минут.','Два часа.','Пересадки нет.'],
  ['Hol kell ___? (пересесть)','átszállni','átszállok','átszállunk','После kell здесь требуется инфинитив на -ni.'],
  ['Мой маршрут','Напишите, откуда и куда едете, где пересаживаетесь и сколько ждёте.','Reggel … / Át kell … / A vonat …']);
  unit('repair','Ремонт в квартире','Javítás a lakásban','Сообщите о неисправности и договоритесь о визите.','Вспомните van и nincs. Теперь назовите причину и следствие.',
`csap|кран|Csöpög a csap.|Кран капает.
szerelő|мастер|Megjött a szerelő.|Мастер пришёл.
javítás|ремонт|Meddig tart a javítás?|Сколько продлится ремонт?
elromlik|сломаться|Elromlott a mosógép.|Стиральная машина сломалась.
víz|вода|Nincs meleg víz.|Нет горячей воды.
azért|поэтому, с той целью|Azért hívlak, mert baj van.|Звоню тебе, потому что возникла проблема.`,
  ['Причина и следствие · mert, ezért','Mert вводит причину, ezért — следствие. Hívom a szerelőt, mert csöpög a csap. Csöpög a csap, ezért hívom a szerelőt.'],
  [['Miért hívott?','Почему вы позвонили?','miért? — почему?'],['Azért, mert csöpög a csap.','Потому что кран капает.','azért, mert — потому что'],['Most dolgozom, ezért csak este tudok menni.','Сейчас я работаю, поэтому смогу прийти только вечером.','ezért — поэтому'],['Rendben, hat után otthon leszek.','Хорошо, после шести я буду дома.','leszek — буду']],
  ['Когда хозяин будет дома?','После шести вечера.','До обеда.','Только завтра.'],
  ['Hívom a szerelőt, ___ csöpög a csap.','mert','ezért','pedig','Капающий кран — причина звонка: mert.'],
  ['Сообщение мастеру','Укажите проблему, причину звонка и удобное время.','Azért írok, mert … / Este … / Köszönöm …']);
  unit('invitation','Приглашение в гости','Vendégség','Примите приглашение и предложите помощь.','Соедините два знакомых действия с помощью ha.',
`vendég|гость|Vendégek jönnek.|Придут гости.
meghív|приглашать|Meghívlak vacsorára.|Приглашаю тебя на ужин.
desszert|десерт|Kész a desszert.|Десерт готов.
sütemény|пирожное, выпечка|Süteményt hozok.|Я принесу выпечку.
segít|помогать|Segítek neked.|Я тебе помогу.
szívesen|с удовольствием|Szívesen megyek.|С удовольствием приду.`,
  ['Реальное условие · ha','Если условие реально, о будущем часто говорят в настоящем времени. Ha ráérek, elmegyek. — Если буду свободен, пойду. Перед второй частью ставится запятая.'],
  [['Eljössz szombaton vacsorára?','Придёшь в субботу на ужин?','eljössz — придёшь'],['Szívesen! Vigyek valamit?','С удовольствием! Что-нибудь принести?','vigyek? — мне принести?'],['Ha van időd, hozz süteményt!','Если есть время, принеси выпечку!','ha — если'],['Ha korán végzek, sütök egy tortát.','Если закончу рано, испеку торт.','sütök — испеку']],
  ['При каком условии гость испечёт торт?','Если рано закончит.','Если ужин отменят.','Если будет воскресенье.'],
  ['___ van időd, hozz süteményt! (Если…)','Ha','Mert','Ezért','Ha вводит условие.'],
  ['Ответ на приглашение','Поблагодарите, уточните время и предложите, что принесёте.','Köszönöm … / Mikor …? / Ha …, …']);
  unit('lost','В бюро находок','Talált tárgyak','Опишите потерянную вещь и отличите её от похожей.','Вы уже знаете цвета. Теперь покажите, кому принадлежит вещь.',
`táska|сумка|Ez a táskám.|Это моя сумка.
kulcs|ключ|Hol a kulcsom?|Где мой ключ?
elveszít|терять|Elveszítettem a táskámat.|Я потерял сумку.
talál|находить|Találtam egy kulcsot.|Я нашёл ключ.
fekete|чёрный|A táskám fekete.|Моя сумка чёрная.
zseb|карман|A zsebemben van.|Это у меня в кармане.`,
  ['Принадлежность · az enyém','Вместо повторения существительного можно сказать az enyém — мой, моя, моё. Az öné — ваш, ваша, ваше при вежливом обращении. Род не различается.'],
  [['Elveszítettem a fekete táskámat.','Я потерял свою чёрную сумку.','táska → táskám → táskámat'],['Ez a táska az öné?','Это ваша сумка?','az öné — ваша'],['Nem, az enyémen két zseb van.','Нет, на моей два кармана.','enyém + -en — на моей'],['Akkor nézze meg ezt a másikat!','Тогда посмотрите на эту, другую!','ezt a másikat — эту другую']],
  ['Как отличить нужную сумку?','На ней два кармана.','У неё нет карманов.','Она красная.'],
  ['Ez a táska ___. (Эта сумка моя.)','az enyém','az öné','a tiéd','Az enyém обозначает принадлежность говорящему.'],
  ['Объявление о пропаже','Опишите вещь, место потери и две особые приметы.','Tegnap … / A táskám … / Két …']);

  unit('pharmacy','В аптеке','A gyógyszertárban','Узнайте, где найти инструкцию, и попросите фармацевта объяснить её.','Вспомните повелительное наклонение (felszólító mód): várj, várjon.',
`gyógyszertár|аптека|Hol van a gyógyszertár?|Где аптека?
gyógyszer|лекарство|Itt a gyógyszer.|Вот лекарство.
utasítás|инструкция|Elolvasom az utasítást.|Я прочитаю инструкцию.
doboz|коробка|A dobozon van az utasítás.|Инструкция на коробке.
megkérdez|спрашивать|Megkérdezem a gyógyszerészt.|Я спрошу фармацевта.
gyógyszerész|фармацевт|A gyógyszerész segít.|Фармацевт помогает.`,
  ['Повелительное наклонение · вежливое обращение','При обращении на Вы используются формы третьего лица: várjon, kérdezzen. При определённом прямом дополнении: olvassa el az utasítást. Приставка в таком побуждении обычно стоит после глагола.'],
  [['Hol találom az utasítást?','Где мне найти инструкцию?','találom — определённое спряжение'],['Olvassa el a dobozon lévő utasítást!','Прочитайте инструкцию на коробке!','olvassa el — вежливое побуждение'],['És ha nem értem?','А если я не понимаю?','ha — если'],['Kérdezze meg a gyógyszerészt!','Спросите фармацевта!','kérdezze meg — определённое спряжение']],
  ['К кому обратиться, если инструкция непонятна?','К фармацевту.','К водителю.','К продавцу одежды.'],
  ['___ el az utasítást! (Прочитайте!)','Olvassa','Olvasol','Olvastam','Az utasítást — определённое дополнение; при вежливом обращении нужна форма olvassa.'],
  ['В аптеке','Составьте диалог: спросите, где инструкция, попросите объяснить её и поблагодарите.','Hol találom …? / Kérem … / Köszönöm …']);
  unit('clothes','Покупка одежды','Ruhavásárlás','Уточните размер и решите, какую вещь купить.','Сравните неопределённое и определённое спряжение.',
`méret|размер|Ez a méretem.|Это мой размер.
felpróbál|примерять|Felpróbálok egy kabátot.|Я примерю пальто.
kabát|пальто, куртка|Ez a kabát meleg.|Это пальто тёплое.
próbafülke|примерочная|Hol a próbafülke?|Где примерочная?
szűk|тесный|Ez túl szűk.|Это слишком тесное.
megvesz|покупать|Megveszem ezt a kabátot.|Я куплю это пальто.`,
  ['Два спряжения · veszek / veszem','При неопределённом объекте: veszek egy kabátot. При определённом объекте: megveszem ezt a kabátot. С указательным местоимением ezt и с артиклем a/az обычно используется определённое спряжение.'],
  [['Felpróbálhatom ezt a kabátot?','Можно примерить это пальто?','ezt a kabátot — определённый объект'],['Persze, ott van a próbafülke.','Конечно, примерочная там.','ott van — находится там'],['Ez túl szűk. Van nagyobb méret?','Оно слишком тесное. Есть размер побольше?','nagyobb — больше'],['Igen, tessék, itt van.','Да, пожалуйста, вот оно.','tessék — пожалуйста'],['Köszönöm, ezt megveszem.','Спасибо, я куплю это пальто.','megveszem — определённое спряжение']],
  ['Почему покупатель просит другой размер?','Пальто тесное.','Пальто слишком дорогое.','Примерочная закрыта.'],
  ['Ezt a kabátot ___. (Я куплю это пальто.)','megveszem','megveszek','megveszel','Ezt a kabátot — определённое дополнение; форма первого лица единственного числа — megveszem.'],
  ['В магазине одежды','Опишите нужную вещь, спросите размер и объясните выбор.','Szeretnék … / Van …? / Ezt …']);
  unit('workhelp','Просьба о помощи на работе','Segítségkérés a munkahelyen','Вежливо попросите коллегу о помощи.','Вспомните tud и segít; добавьте условное наклонение.',
`kolléga|коллега|A kollégám segít.|Мой коллега помогает.
feladat|задание|Nehéz a feladat.|Задание трудное.
megmutat|показывать|Megmutatom a példát.|Я покажу пример.
elmagyaráz|объяснять|Elmagyarázom a szabályt.|Я объясню правило.
perc|минута|Van öt perced?|У тебя есть пять минут?
befejez|заканчивать|Befejezem a munkát.|Я закончу работу.`,
  ['Вежливая просьба · -na/-ne','Tudnál segíteni? — Не мог бы ты помочь? При обращении на Вы: Tudna segíteni? С определённым объектом: Megmutatná a példát? Условное наклонение делает просьбу мягче.'],
  [['Tudnál egy percre segíteni?','Мог бы ты помочь минутку?','tudnál — обращение на ты'],['Persze. Mi a probléma?','Конечно. В чём проблема?','mi — что'],['Megmutatnád a példát?','Не мог бы ты показать пример?','megmutatnád — определённое спряжение'],['Igen, utána befejezheted a feladatot.','Да, потом сможешь закончить задание.','-het — возможность']],
  ['О чём просит коллега?','Показать пример.','Купить билет.','Перенести встречу.'],
  ['___ segíteni? (Не мог бы ты помочь?)','Tudnál','Tudna','Tudnék','Tudnál — условное наклонение, второе лицо единственного числа; обращение на ты.'],
  ['Просьба коллеге','Напишите вежливую просьбу, объясните проблему и поблагодарите.','Tudnál …? / Nem értem … / Köszönöm …']);
  // Reuse verified bilingual source readings; existing IDs and order remain unchanged.
  units.push(...[
  {
    "id": "new-colleague",
    "hu": "Új kolléga érkezik",
    "lesson": {
      "title": "Новый коллега",
      "goal": "Представьтесь коллеге, расскажите о прошлом и планах.",
      "bridge": "Вспомните настоящее и прошедшее время.",
      "words": [
        "kolléga",
        "érkezik",
        "pékség",
        "öltöző",
        "megmutat",
        "ebédidő"
      ],
      "extra": [
        [
          "kolléga",
          "коллега",
          "Új kolléga érkezett.",
          "Пришёл новый коллега."
        ],
        [
          "érkezik",
          "прибывать",
          "Hétfőn érkezett.",
          "Он приехал в понедельник."
        ],
        [
          "pékség",
          "пекарня",
          "Pékségben dolgozik.",
          "Она работает в пекарне."
        ],
        [
          "öltöző",
          "раздевалка",
          "Hol van az öltöző?",
          "Где раздевалка?"
        ],
        [
          "megmutat",
          "показывать",
          "Megmutatom a konyhát.",
          "Я покажу кухню."
        ],
        [
          "ebédidő",
          "обеденное время",
          "Ebédidőben találkozunk.",
          "Увидимся в обеденный перерыв."
        ]
      ],
      "grammar": [
        "Время: настоящее, прошедшее, будущее",
        "В венгерском прошедшее время образуется с -t/-tt, а будущее — с fog и инфинитивом или с настоящим временем и указанием времени.",
        "Most dolgozom. — Tegnap dolgoztam."
      ],
      "grammarTable": [
        [
          "Most dolgozom.",
          "Сейчас я работаю.",
          "настоящее"
        ],
        [
          "Tegnap dolgoztam.",
          "Вчера я работал(а).",
          "прошедшее"
        ],
        [
          "Holnap dolgozni fogok.",
          "Завтра я буду работать.",
          "будущее: инфинитив + fogok"
        ]
      ],
      "preparation": [
        [
          "Most dolgozom.",
          "Сейчас я работаю.",
          "настоящее"
        ],
        [
          "Tegnap dolgoztam.",
          "Вчера я работал(а).",
          "прошедшее"
        ],
        [
          "Holnap dolgozni fogok.",
          "Завтра я буду работать.",
          "будущее: инфинитив + fogok"
        ]
      ],
      "dialogue": [
        "Irina: Szia!",
        "Te vagy az új kolléga?",
        "Péter: Igen, Péter vagyok.",
        "Örülök, hogy megismerhetlek!",
        "Irina: Megmutassam az öltözőt?",
        "Péter: Köszönöm, nagyon kedves tőled.",
        "Irina: Ebédidőben találkozunk!"
      ],
      "reading": {
        "lines": [
          [
            "Irina fél éve él Magyarországon.",
            "Ирина уже полгода живёт в Венгрии."
          ],
          [
            "Egy szegedi pékségben dolgozik.",
            "Она работает в пекарне в Сегеде."
          ],
          [
            "Hétfőn új kolléga érkezett, akit Péternek hívnak.",
            "В понедельник пришёл новый коллега по имени Петер."
          ],
          [
            "Irina megmutatta neki a konyhát és az öltözőt.",
            "Ирина показала ему кухню и раздевалку."
          ],
          [
            "Ebédidőben együtt kávéztak.",
            "В обеденный перерыв они вместе выпили кофе."
          ],
          [
            "Péter megkérdezte, mióta tanul Irina magyarul.",
            "Петер спросил, как давно Ирина изучает венгерский."
          ],
          [
            "Irina hetente kétszer jár tanfolyamra.",
            "Ирина ходит на курсы два раза в неделю."
          ],
          [
            "Néha nehezen érti a gyors beszédet, ezért megkéri a kollégáit, hogy lassabban beszéljenek.",
            "Иногда ей трудно понимать быструю речь, поэтому она просит коллег говорить медленнее."
          ],
          [
            "Pénteken a munkatársak együtt vacsoráznak majd.",
            "В пятницу коллеги будут ужинать вместе."
          ],
          [
            "Irina is szeretne elmenni.",
            "Ирина тоже хочет пойти."
          ]
        ],
        "q": "Где работает Ирина?",
        "options": [
          "В пекарне.",
          "В больнице.",
          "В школе."
        ],
        "answer": 0
      },
      "composition": [
        "Новый коллега",
        "Расскажите о себе, работе, вчерашнем дне и планах на завтра.",
        "Kecskeméten élek. / Tegnap … / Holnap …"
      ],
      "min": 5,
      "sourceLesson": 1
    },
    "translations": [
      "Ирина: Привет!",
      "Ты новый коллега?",
      "Петер: Да, я Петер.",
      "Приятно познакомиться!",
      "Ирина: Показать тебе раздевалку?",
      "Петер: Спасибо, очень мило с твоей стороны.",
      "Ирина: Увидимся в обеденный перерыв!"
    ],
    "check": {
      "q": "Tegnap a pékségben ___.",
      "a": [
        "dolgoztam",
        "dolgozom",
        "dolgozni"
      ],
      "ok": 0,
      "why": "dolgoztam — первое лицо прошедшего времени."
    },
    "writingTranslations": [
      "Я живу в Кечкемете.",
      "Вчера …",
      "Завтра …"
    ],
    "choiceTranslations": [
      "я работал(а)",
      "я работаю",
      "работать"
    ]
  },
  {
    "id": "weekday",
    "hu": "Egy átlagos hétköznap",
    "lesson": {
      "title": "Обычный будний день",
      "goal": "Расскажите о распорядке дня и привычках.",
      "bridge": "Вспомните часы и дни недели.",
      "words": [
        "felkel",
        "általában",
        "reggelizik",
        "műhely",
        "munkahely",
        "ebédel"
      ],
      "extra": [
        [
          "felkel",
          "вставать",
          "Hétkor kelek fel.",
          "Я встаю в семь."
        ],
        [
          "általában",
          "обычно",
          "Általában otthon eszem.",
          "Обычно я ем дома."
        ],
        [
          "reggelizik",
          "завтракать",
          "Otthon reggelizik.",
          "Он завтракает дома."
        ],
        [
          "műhely",
          "мастерская",
          "A műhelyben dolgozik.",
          "Он работает в мастерской."
        ],
        [
          "munkahely",
          "место работы",
          "Gyalog megyek a munkahelyemre.",
          "Я иду на работу пешком."
        ],
        [
          "ebédel",
          "обедать",
          "Délben ebédelek.",
          "Я обедаю в полдень."
        ]
      ],
      "grammar": [
        "Привычки: szoktam + инфинитив",
        "Форма szoktam с инфинитивом обозначает привычное действие в настоящем. -tól/-től и -ig показывают начало и конец периода.",
        "Reggel teát szoktam inni. — Nyolctól négyig dolgozom."
      ],
      "grammarTable": [
        [
          "Reggel teát szoktam inni.",
          "Обычно утром я пью чай.",
          "szoktam + inni"
        ],
        [
          "Nyolctól négyig dolgozom.",
          "Я работаю с восьми до четырёх.",
          "-tól … -ig"
        ],
        [
          "Soha nem kések el.",
          "Я никогда не опаздываю.",
          "soha + nem"
        ]
      ],
      "preparation": [
        [
          "Reggel teát szoktam inni.",
          "Обычно утром я пью чай.",
          "szoktam + inni"
        ],
        [
          "Nyolctól négyig dolgozom.",
          "Я работаю с восьми до четырёх.",
          "-tól … -ig"
        ],
        [
          "Soha nem kések el.",
          "Я никогда не опаздываю.",
          "soha + nem"
        ]
      ],
      "dialogue": [
        "Anna: Mikor szoktál hazajönni?",
        "Makszim: Általában öt körül.",
        "Anna: És ma?",
        "Makszim: Ma később, mert találkozom egy barátommal.",
        "Anna: Akkor jó szórakozást!",
        "Makszim: Köszönöm, holnap találkozunk!"
      ],
      "reading": {
        "lines": [
          [
            "Makszim reggel fél hétkor kel.",
            "Максим встаёт в половине седьмого утра."
          ],
          [
            "Általában otthon reggelizik, aztán busszal megy a munkahelyére.",
            "Обычно он завтракает дома, а затем едет на работу на автобусе."
          ],
          [
            "Nyolctól négyig dolgozik egy műhelyben.",
            "Он работает в мастерской с восьми до четырёх."
          ],
          [
            "Délben a kollégáival ebédel.",
            "В полдень он обедает с коллегами."
          ],
          [
            "Kedden és csütörtökön munka után magyarórára jár.",
            "По вторникам и четвергам после работы он ходит на занятия по венгерскому."
          ],
          [
            "A többi napon bevásárol vagy otthon főz.",
            "В остальные дни он покупает продукты или готовит дома."
          ],
          [
            "Ma azonban másképp alakult a napja.",
            "Но сегодня его день сложился иначе."
          ],
          [
            "Reggel lekéste a buszt, ezért gyalog ment a munkahelyére.",
            "Утром он опоздал на автобус и поэтому пошёл на работу пешком."
          ],
          [
            "Délután a barátja felhívta, és meghívta vacsorára.",
            "Днём ему позвонил друг и пригласил его на ужин."
          ],
          [
            "Makszim örült a meghívásnak, mert régóta nem találkoztak.",
            "Максим обрадовался приглашению, потому что они давно не виделись."
          ],
          [
            "Este együtt főznek, és megbeszélik a hétvégi programot.",
            "Вечером они вместе будут готовить и обсудят планы на выходные."
          ]
        ],
        "q": "Почему Максим пошёл пешком?",
        "options": [
          "Он опоздал на автобус.",
          "У него не было билета.",
          "Он хотел заняться спортом."
        ],
        "answer": 0
      },
      "composition": [
        "Обычный будний день",
        "Опишите свой распорядок дня, используя általában, néha, szoktam и -tól/-ig.",
        "Reggel … / Általában … / Este …"
      ],
      "min": 5,
      "sourceLesson": 2
    },
    "translations": [
      "Анна: Когда ты обычно возвращаешься домой?",
      "Максим: Обычно около пяти.",
      "Анна: А сегодня?",
      "Максим: Сегодня позже, потому что встречаюсь с другом.",
      "Анна: Тогда хорошо тебе провести время!",
      "Максим: Спасибо, увидимся завтра!"
    ],
    "check": {
      "q": "Reggel teát szoktam ___.",
      "a": [
        "inni",
        "iszom",
        "ittam"
      ],
      "ok": 0,
      "why": "После szoktam нужен инфинитив: inni."
    },
    "writingTranslations": [
      "Утром …",
      "Обычно …",
      "Вечером …"
    ],
    "choiceTranslations": [
      "пить",
      "я пью",
      "я пил(а)"
    ]
  },
  {
    "id": "neighbourhood",
    "hu": "Lakóhelyem bemutatása",
    "lesson": {
      "title": "Место, где я живу",
      "goal": "Опишите район и объясните дорогу.",
      "bridge": "Вспомните вопросы hol?, hová?, honnan?.",
      "words": [
        "lakóhely",
        "környék",
        "emelet",
        "földszint",
        "csendes",
        "forgalmas"
      ],
      "extra": [
        [
          "lakóhely",
          "место жительства",
          "Szeretem a lakóhelyemet.",
          "Мне нравится место, где я живу."
        ],
        [
          "környék",
          "район, окрестности",
          "Nyugodt a környék.",
          "Район спокойный."
        ],
        [
          "emelet",
          "этаж",
          "A második emeleten lakom.",
          "Я живу на втором этаже (над первым)."
        ],
        [
          "földszint",
          "первый этаж (на уровне земли)",
          "A bolt a földszinten van.",
          "Магазин на первом этаже."
        ],
        [
          "csendes",
          "тихий",
          "Csendes az utca.",
          "Улица тихая."
        ],
        [
          "forgalmas",
          "оживлённый",
          "Forgalmas az út.",
          "Дорога оживлённая."
        ]
      ],
      "grammar": [
        "Место и направление",
        "Окончания различают место (-on/-en/-ön), направление (-ra/-re) и исходную точку (-ról/-ről). Послелоги следуют за существительным.",
        "A piacon vagyok. — A piacra megyek."
      ],
      "grammarTable": [
        [
          "A piacon vagyok.",
          "Я на рынке.",
          "hol?"
        ],
        [
          "A piacra megyek.",
          "Я иду на рынок.",
          "hová?"
        ],
        [
          "A piacról jövök.",
          "Я иду с рынка.",
          "honnan?"
        ]
      ],
      "preparation": [
        [
          "A piacon vagyok.",
          "Я на рынке.",
          "hol?"
        ],
        [
          "A piacra megyek.",
          "Я иду на рынок.",
          "hová?"
        ],
        [
          "A piacról jövök.",
          "Я иду с рынка.",
          "honnan?"
        ]
      ],
      "dialogue": [
        "Járókelő: Elnézést, hol van a könyvtár?",
        "Olga: Menjen egyenesen az utca végéig!",
        "Járókelő: Ott jobbra kell fordulnom?",
        "Olga: Igen.",
        "A könyvtár a gyógyszertárral szemben van.",
        "Járókelő: Messze van innen?",
        "Olga: Nem, körülbelül öt perc gyalog.",
        "Járókelő: Köszönöm szépen!",
        "Olga: Nagyon szívesen!"
      ],
      "reading": {
        "lines": [
          [
            "Olga egy kisebb magyar városban lakik.",
            "Ольга живёт в небольшом венгерском городе."
          ],
          [
            "A lakása a második emeleten van, egy csendes utcában.",
            "Её квартира находится на втором этаже, на тихой улице."
          ],
          [
            "A ház előtt buszmegálló található, a ház mögött pedig egy kis park van.",
            "Перед домом есть автобусная остановка, а за домом — небольшой парк."
          ],
          [
            "Az utca végén van egy élelmiszerbolt és egy gyógyszertár.",
            "В конце улицы есть продуктовый магазин и аптека."
          ],
          [
            "Olga gyalog jár vásárolni, mert minden közel van.",
            "Ольга ходит за покупками пешком, потому что всё рядом."
          ],
          [
            "A munkahelye azonban messzebb van, ezért reggel busszal utazik.",
            "Однако место работы находится дальше, поэтому утром она ездит на автобусе."
          ],
          [
            "Szombaton gyakran kimegy a piacra, vasárnap pedig a parkban sétál.",
            "В субботу она часто ходит на рынок, а в воскресенье гуляет в парке."
          ],
          [
            "A városközpontban könyvtár, mozi és több étterem is működik.",
            "В центре города есть библиотека, кинотеатр и несколько ресторанов."
          ],
          [
            "Olga legjobban azt szereti, hogy a környék nyugodt.",
            "Больше всего Ольге нравится, что в её районе спокойно."
          ],
          [
            "Egyetlen dolog hiányzik neki: szeretné, ha lenne a közelben egy uszoda is.",
            "Ей не хватает только одного: она хотела бы, чтобы поблизости был и бассейн."
          ]
        ],
        "q": "Чего не хватает Ольге?",
        "options": [
          "Бассейна поблизости.",
          "Продуктового магазина.",
          "Автобусной остановки."
        ],
        "answer": 0
      },
      "composition": [
        "Место, где я живу",
        "Опишите свой район и объясните дорогу до ближайшего магазина.",
        "A közelben … / A ház mellett … / Gyalog …"
      ],
      "min": 5,
      "sourceLesson": 6
    },
    "translations": [
      "Прохожий: Извините, где библиотека?",
      "Ольга: Идите прямо до конца улицы!",
      "Прохожий: Там нужно повернуть направо?",
      "Ольга: Да.",
      "Библиотека напротив аптеки.",
      "Прохожий: Это далеко отсюда?",
      "Ольга: Нет, примерно пять минут пешком.",
      "Прохожий: Большое спасибо!",
      "Ольга: Не за что!"
    ],
    "check": {
      "q": "Vásárolni megyek a piac___.",
      "a": [
        "ra",
        "on",
        "ról"
      ],
      "ok": 0,
      "why": "A piacra отвечает на вопрос hová? — куда?"
    },
    "writingTranslations": [
      "Поблизости …",
      "Рядом с домом …",
      "Пешком …"
    ],
    "choiceTranslations": [
      "на (куда?)",
      "на (где?)",
      "с (откуда?)"
    ]
  },
  {
    "id": "culture-leisure",
    "hu": "Mozi, zene, szabadidő",
    "lesson": {
      "title": "Кино, музыка и свободное время",
      "goal": "Расскажите о музыке и кино, пригласите друга.",
      "bridge": "Вспомните глагол szeret.",
      "words": [
        "koncert",
        "szabadtéri",
        "zenei est",
        "meghívás",
        "bejárat",
        "jegy"
      ],
      "extra": [
        [
          "koncert",
          "концерт",
          "Koncertre megyünk.",
          "Мы идём на концерт."
        ],
        [
          "szabadtéri",
          "на открытом воздухе",
          "Szabadtéri koncert lesz.",
          "Будет концерт под открытым небом."
        ],
        [
          "zenei est",
          "музыкальный вечер",
          "Zenei estre megyek.",
          "Я иду на музыкальный вечер."
        ],
        [
          "meghívás",
          "приглашение",
          "Köszönöm a meghívást.",
          "Спасибо за приглашение."
        ],
        [
          "bejárat",
          "вход",
          "A bejáratnál találkozunk.",
          "Встретимся у входа."
        ],
        [
          "jegy",
          "билет",
          "Két jegyet kérek.",
          "Два билета, пожалуйста."
        ]
      ],
      "grammar": [
        "Szeret и tetszik",
        "Szeretek + инфинитив обозначает любимое занятие; szeretem + определённый объект — отношение к конкретному предмету. У tetszik предмет является подлежащим.",
        "Szeretek zenét hallgatni. — Szeretem a zenét."
      ],
      "grammarTable": [
        [
          "Szeretek zenét hallgatni.",
          "Я люблю слушать музыку.",
          "инфинитив"
        ],
        [
          "Szeretem a zenét.",
          "Я люблю музыку.",
          "определённый объект"
        ],
        [
          "Nekem tetszenek a dalok.",
          "Мне нравятся песни.",
          "множественное число"
        ]
      ],
      "preparation": [
        [
          "Szeretek zenét hallgatni.",
          "Я люблю слушать музыку.",
          "инфинитив"
        ],
        [
          "Szeretem a zenét.",
          "Я люблю музыку.",
          "определённый объект"
        ],
        [
          "Nekem tetszenek a dalok.",
          "Мне нравятся песни.",
          "множественное число"
        ]
      ],
      "dialogue": [
        "Pénztáros: Jó estét kívánok!",
        "Melyik filmre kérnek jegyet?",
        "Katja: A hétórás vígjátékra szeretnénk két jegyet.",
        "Pénztáros: A film magyar szinkronnal megy.",
        "A hatodik sorban van két szabad hely.",
        "Katja: Az jó lesz.",
        "Egymás mellett vannak a helyek?",
        "Pénztáros: Igen, a nyolcas és a kilences szék.",
        "Katja: Köszönöm.",
        "Kártyával fizetünk."
      ],
      "reading": {
        "lines": [
          [
            "Katja nagyon szeret zenét hallgatni, de ritkán jár koncertre.",
            "Катя очень любит слушать музыку, но редко ходит на концерты."
          ],
          [
            "A múlt héten a kollégája, Ági meghívta egy szabadtéri zenei estre.",
            "На прошлой неделе коллега Аги пригласила её на музыкальный вечер под открытым небом."
          ],
          [
            "Katja örült a meghívásnak, mert még soha nem volt ilyen programon Magyarországon.",
            "Катя обрадовалась приглашению, потому что ещё ни разу не была на таком мероприятии в Венгрии."
          ],
          [
            "Szombaton hatkor találkoztak a bejáratnál.",
            "В субботу в шесть они встретились у входа."
          ],
          [
            "Először vettek két jegyet, aztán kerestek egy jó helyet.",
            "Сначала они купили два билета, а затем нашли хорошее место."
          ],
          [
            "A zenekar vidám dalokat játszott, és a közönség is együtt énekelt.",
            "Группа играла весёлые песни, и зрители подпевали."
          ],
          [
            "Katja nem értette az összes magyar szót, de nagyon tetszett neki a zene.",
            "Катя понимала не все венгерские слова, но музыка ей очень понравилась."
          ],
          [
            "A koncert után Ágival beültek egy cukrászdába.",
            "После концерта они с Аги зашли в кондитерскую."
          ],
          [
            "Megbeszélték, hogy a következő hétvégén moziba mennek.",
            "Они договорились пойти в кино в следующие выходные."
          ],
          [
            "Katja vígjátékot szeretne látni, Ági pedig egy kalandfilmet ajánlott.",
            "Катя хочет посмотреть комедию, а Аги предложила приключенческий фильм."
          ]
        ],
        "q": "Кто пригласил Катю на концерт?",
        "options": [
          "Аги.",
          "Её брат или сестра.",
          "Её сосед."
        ],
        "answer": 0
      },
      "composition": [
        "Кино, музыка и свободное время",
        "Расскажите о любимой музыке и фильмах; пригласите друга на мероприятие.",
        "Szeretek … / Nekem tetszik … / Szombaton …"
      ],
      "min": 5,
      "sourceLesson": 7
    },
    "translations": [
      "Кассир: Добрый вечер!",
      "На какой фильм вам билеты?",
      "Катя: Нам два билета на комедию в семь часов.",
      "Кассир: Фильм идёт в венгерском дубляже.",
      "В шестом ряду есть два свободных места.",
      "Катя: Подойдёт.",
      "Места рядом?",
      "Кассир: Да, восьмое и девятое кресла.",
      "Катя: Спасибо.",
      "Оплатим картой."
    ],
    "check": {
      "q": "Szeretek zenét ___.",
      "a": [
        "hallgatni",
        "hallgatok",
        "hallgattam"
      ],
      "ok": 0,
      "why": "После szeretek в этом предложении нужен инфинитив hallgatni."
    },
    "writingTranslations": [
      "Я люблю …",
      "Мне нравится …",
      "В субботу …"
    ],
    "choiceTranslations": [
      "слушать",
      "я слушаю",
      "я слушал(а)"
    ]
  },
  {
    "id": "doctor",
    "hu": "Az orvosnál",
    "lesson": {
      "title": "У врача",
      "goal": "Опишите симптомы и запишитесь на приём.",
      "bridge": "Вспомните притяжательные окончания.",
      "words": [
        "rendelő",
        "időpontot kér",
        "panasz",
        "tünet",
        "lázas",
        "köhög"
      ],
      "extra": [
        [
          "rendelő",
          "кабинет врача, амбулатория",
          "Hol van a rendelő?",
          "Где амбулатория?"
        ],
        [
          "időpontot kér",
          "записываться на приём",
          "Időpontot kérek.",
          "Я записываюсь на приём."
        ],
        [
          "panasz",
          "жалоба",
          "Mi a panasza?",
          "На что жалуетесь?"
        ],
        [
          "tünet",
          "симптом",
          "Mikor kezdődtek a tünetek?",
          "Когда начались симптомы?"
        ],
        [
          "lázas",
          "с повышенной температурой",
          "Lázas vagyok.",
          "У меня температура."
        ],
        [
          "köhög",
          "кашлять",
          "Két napja köhögök.",
          "Я кашляю уже два дня."
        ]
      ],
      "grammar": [
        "Fáj и kell",
        "В конструкции fáj подлежащее — часть тела, часто с притяжательным окончанием. Pihennem kell означает необходимость для меня.",
        "Fáj a fejem. — Fájnak a lábaim."
      ],
      "grammarTable": [
        [
          "Fáj a fejem.",
          "У меня болит голова.",
          "fej + -em"
        ],
        [
          "Fájnak a lábaim.",
          "У меня болят ноги.",
          "множественное число"
        ],
        [
          "Pihennem kell.",
          "Мне нужно отдохнуть.",
          "личная форма инфинитива"
        ]
      ],
      "preparation": [
        [
          "Fáj a fejem.",
          "У меня болит голова.",
          "fej + -em"
        ],
        [
          "Fájnak a lábaim.",
          "У меня болят ноги.",
          "множественное число"
        ],
        [
          "Pihennem kell.",
          "Мне нужно отдохнуть.",
          "личная форма инфинитива"
        ]
      ],
      "dialogue": [
        "Beteg: Jó napot kívánok!",
        "Szeretnék időpontot kérni.",
        "Recepciós: Mi a panasza?",
        "Beteg: Tegnap óta fáj a torkom, és köhögök.",
        "Recepciós: Délután háromkor tudjuk fogadni.",
        "Beteg: Köszönöm.",
        "Mit hozzak magammal?",
        "Recepciós: Kérem, hozza magával a szükséges iratait.",
        "Beteg: Rendben, köszönöm szépen!"
      ],
      "reading": {
        "lines": [
          [
            "Irina hétfő reggel rosszul érezte magát.",
            "В понедельник утром Ирина почувствовала себя плохо."
          ],
          [
            "Fájt a torka, köhögött, és lázas volt.",
            "У неё болело горло, она кашляла, и у неё была температура."
          ],
          [
            "Felhívta a rendelőt, mert szeretett volna időpontot kérni.",
            "Она позвонила в поликлинику, чтобы записаться на приём."
          ],
          [
            "A recepciós megkérdezte, mióta vannak panaszai.",
            "Администратор спросил, как давно у неё появились жалобы."
          ],
          [
            "Irina elmondta, hogy vasárnap kezdődtek a tünetei.",
            "Ирина сказала, что симптомы начались в воскресенье."
          ],
          [
            "Délután háromra kapott időpontot.",
            "Её записали на три часа дня."
          ],
          [
            "A rendelőben az orvos megvizsgálta, és megkérdezte, szed-e valamilyen gyógyszert, illetve allergiás-e valamire.",
            "В поликлинике врач осмотрел её и спросил, принимает ли она лекарства и есть ли у неё на что-либо аллергия."
          ],
          [
            "Irina megmutatta a nála lévő gyógyszer dobozát.",
            "Ирина показала коробку лекарства, которое было у неё с собой."
          ],
          [
            "Az orvos elmagyarázta, mi a következő teendő.",
            "Врач объяснил, что нужно делать дальше."
          ],
          [
            "Irina nem értett egy kifejezést, ezért megkérte, hogy mondja el egyszerűbben.",
            "Ирина не поняла одно выражение и попросила объяснить его проще."
          ],
          [
            "A vizsgálat után megköszönte a segítséget.",
            "После осмотра она поблагодарила за помощь."
          ],
          [
            "Hazafelé felhívta a munkahelyét, és jelezte, hogy másnap sem tud dolgozni.",
            "По дороге домой она позвонила на работу и предупредила, что и на следующий день не сможет выйти."
          ]
        ],
        "q": "Когда начались симптомы Ирины?",
        "options": [
          "В воскресенье.",
          "В понедельник днём.",
          "В среду."
        ],
        "answer": 0
      },
      "composition": [
        "У врача",
        "Составьте вымышленный диалог пациента и регистратора: симптомы, время приёма, что взять с собой.",
        "Szeretnék időpontot kérni. / Fáj … / Mit hozzak magammal?"
      ],
      "min": 5,
      "sourceLesson": 8
    },
    "translations": [
      "Пациент: Добрый день!",
      "Я хотел бы записаться на приём.",
      "Регистратор: На что жалуетесь?",
      "Пациент: Со вчерашнего дня болит горло и есть кашель.",
      "Регистратор: Можем принять вас в три часа дня.",
      "Пациент: Спасибо.",
      "Что взять с собой?",
      "Регистратор: Пожалуйста, возьмите необходимые документы.",
      "Пациент: Хорошо, большое спасибо!"
    ],
    "check": {
      "q": "Fáj a ___. (az én fejem)",
      "a": [
        "fejem",
        "fejed",
        "feje"
      ],
      "ok": 0,
      "why": "Fejem обозначает мою голову; -em указывает на первое лицо."
    },
    "writingTranslations": [
      "Я хотел(а) бы записаться на приём.",
      "Болит …",
      "Что взять с собой?"
    ],
    "choiceTranslations": [
      "моя голова",
      "твоя голова",
      "его/её голова"
    ]
  },
  {
    "id": "emotions",
    "hu": "Érzelmek és hangulatok",
    "lesson": {
      "title": "Эмоции и настроение",
      "goal": "Опишите эмоции и их причины.",
      "bridge": "Вспомните вопрос miért?.",
      "words": [
        "érzelem",
        "hangulat",
        "vidám",
        "szomorú",
        "ideges",
        "izgatott"
      ],
      "extra": [
        [
          "érzelem",
          "эмоция",
          "Sokféle érzelmet élünk át.",
          "Мы испытываем разные эмоции."
        ],
        [
          "hangulat",
          "настроение",
          "Jó a hangulatom.",
          "У меня хорошее настроение."
        ],
        [
          "vidám",
          "весёлый",
          "Ma vidám vagyok.",
          "Сегодня я весел(а)."
        ],
        [
          "szomorú",
          "грустный",
          "Miért vagy szomorú?",
          "Почему ты грустишь?"
        ],
        [
          "ideges",
          "нервный",
          "Ideges vagyok a vizsga miatt.",
          "Я нервничаю из-за экзамена."
        ],
        [
          "izgatott",
          "взволнованный",
          "Izgatottan várja a találkozót.",
          "Он с волнением ждёт встречи."
        ]
      ],
      "grammar": [
        "Управление глаголов и прилагательных",
        "Запоминайте слова с их окончаниями: örül valaminek, fél valamitől, büszke valamire. Mert вводит причину.",
        "Örülök a sikernek. — Félek a vizsgától."
      ],
      "grammarTable": [
        [
          "Örülök a sikernek.",
          "Я рад(а) успеху.",
          "-nak/-nek"
        ],
        [
          "Félek a vizsgától.",
          "Я боюсь экзамена.",
          "-tól/-től"
        ],
        [
          "Büszke vagyok a barátomra.",
          "Я горжусь другом.",
          "-ra/-re"
        ]
      ],
      "preparation": [
        [
          "Örülök a sikernek.",
          "Я рад(а) успеху.",
          "-nak/-nek"
        ],
        [
          "Félek a vizsgától.",
          "Я боюсь экзамена.",
          "-tól/-től"
        ],
        [
          "Büszke vagyok a barátomra.",
          "Я горжусь другом.",
          "-ra/-re"
        ]
      ],
      "dialogue": [
        "Éva: Szia, Anya!",
        "Mi a baj?",
        "Olyan idegesnek látszol.",
        "Anya: Délután magyarul kell beszélnem a kollégák előtt.",
        "Éva: Ne aggódj!",
        "Gyakoroljunk együtt!",
        "Anya: Nagyon örülnék neki.",
        "Köszönöm!",
        "Éva: Ügyes vagy, biztosan menni fog.",
        "Anya: Most már sokkal nyugodtabb vagyok."
      ],
      "reading": {
        "lines": [
          [
            "Anya hétfőn izgatottan indult a munkahelyére, mert először kellett magyarul bemutatnia egy új terméket.",
            "В понедельник Аня с волнением отправилась на работу: ей впервые предстояло представить новый товар по-венгерски."
          ],
          [
            "Attól félt, hogy elfelejti a szavakat.",
            "Она боялась, что забудет слова."
          ],
          [
            "Reggel a kollégája észrevette, hogy ideges.",
            "Утром коллега заметил, что она нервничает."
          ],
          [
            "Megkérdezte, mi a baj, és felajánlotta, hogy együtt gyakorolnak.",
            "Он спросил, что случилось, и предложил потренироваться вместе."
          ],
          [
            "Anya lassan megnyugodott.",
            "Аня постепенно успокоилась."
          ],
          [
            "A bemutató alatt egyszer hibázott, de folytatta a beszédet.",
            "Во время презентации она один раз ошиблась, но продолжила говорить."
          ],
          [
            "Amikor befejezte, a kollégái megtapsolták.",
            "Когда она закончила, коллеги ей поаплодировали."
          ],
          [
            "Nagyon büszke volt magára.",
            "Она очень собой гордилась."
          ],
          [
            "Délután felhívta a testvérét, és elmesélte, mi történt.",
            "Днём она позвонила брату или сестре и рассказала, что произошло."
          ],
          [
            "Este már fáradt volt, de elégedetten ment haza.",
            "Вечером она уже устала, но пошла домой довольная."
          ],
          [
            "Rájött, hogy akkor is érdemes magyarul beszélnie, ha néha hibázik.",
            "Она поняла, что стоит говорить по-венгерски, даже если иногда допускаешь ошибки."
          ]
        ],
        "q": "Как Аня чувствовала себя после выступления?",
        "options": [
          "Она гордилась собой.",
          "Она злилась на всех.",
          "Она была разочарована."
        ],
        "answer": 0
      },
      "composition": [
        "Эмоции и настроение",
        "Опишите день с разными эмоциями, используя örül, fél, büszke, megnyugszik.",
        "Reggel ideges voltam. / Örültem … / Büszke voltam …"
      ],
      "min": 5,
      "sourceLesson": 10
    },
    "translations": [
      "Ева: Привет, Аня!",
      "Что случилось?",
      "Ты выглядишь взволнованной.",
      "Аня: После обеда мне нужно выступать перед коллегами по-венгерски.",
      "Ева: Не переживай!",
      "Давай потренируемся вместе!",
      "Аня: Буду очень рада.",
      "Спасибо!",
      "Ева: У тебя хорошо получается, ты наверняка справишься.",
      "Аня: Теперь я намного спокойнее."
    ],
    "check": {
      "q": "Örülök a jó hír___.",
      "a": [
        "nek",
        "től",
        "re"
      ],
      "ok": 0,
      "why": "Örül требует -nak/-nek; hírnek имеет гласные переднего ряда."
    },
    "writingTranslations": [
      "Утром я нервничал(а).",
      "Я радовался(-ась) …",
      "Я гордился(-ась) …"
    ],
    "choiceTranslations": [
      "-nak/-nek (кому/чему)",
      "-tól/-től (от)",
      "-ra/-re (на)"
    ]
  },
  {
    "id": "technology",
    "hu": "Hétköznapi technológia",
    "lesson": {
      "title": "Технологии в повседневной жизни",
      "goal": "Дайте простые инструкции по работе с телефоном.",
      "bridge": "Вспомните повелительные формы.",
      "words": [
        "készülék",
        "akkumulátor",
        "lemerül",
        "feltölt",
        "tárhely",
        "alkalmazás"
      ],
      "extra": [
        [
          "készülék",
          "устройство",
          "Új a készülék.",
          "Устройство новое."
        ],
        [
          "akkumulátor",
          "аккумулятор",
          "Lemerült az akkumulátor.",
          "Аккумулятор разрядился."
        ],
        [
          "lemerül",
          "разряжаться",
          "Gyorsan lemerül a telefon.",
          "Телефон быстро разряжается."
        ],
        [
          "feltölt",
          "заряжать",
          "Feltöltöm a telefont.",
          "Я заряжу телефон."
        ],
        [
          "tárhely",
          "память устройства",
          "Nincs elég tárhely.",
          "Недостаточно памяти."
        ],
        [
          "alkalmazás",
          "приложение",
          "Nyisd meg az alkalmazást!",
          "Открой приложение!"
        ]
      ],
      "grammar": [
        "Повелительное наклонение и приставки",
        "При нейтральном побуждении приставка обычно стоит после глагола. Определённый объект требует соответствующей формы: kapcsold be a telefont.",
        "Kapcsold be a telefont! — Tölts le egy alkalmazást!"
      ],
      "grammarTable": [
        [
          "Kapcsold be a telefont!",
          "Включи телефон!",
          "определённый объект"
        ],
        [
          "Tölts le egy alkalmazást!",
          "Скачай приложение!",
          "неопределённый объект"
        ],
        [
          "Ne kapcsold ki!",
          "Не выключай!",
          "отрицание с ne"
        ]
      ],
      "preparation": [
        [
          "Kapcsold be a telefont!",
          "Включи телефон!",
          "определённый объект"
        ],
        [
          "Tölts le egy alkalmazást!",
          "Скачай приложение!",
          "неопределённый объект"
        ],
        [
          "Ne kapcsold ki!",
          "Не выключай!",
          "отрицание с ne"
        ]
      ],
      "dialogue": [
        "Viktor: Nem tudok csatlakozni a hálózathoz.",
        "Tudsz segíteni?",
        "Szomszéd: Persze.",
        "Nyisd meg a beállításokat!",
        "Viktor: Megvan.",
        "Mit csináljak most?",
        "Szomszéd: Válaszd ki a hálózat nevét, aztán írd be a jelszót!",
        "Viktor: Most már működik.",
        "Köszönöm!",
        "Szomszéd: Szívesen!"
      ],
      "reading": {
        "lines": [
          [
            "Viktor új telefont kapott a születésnapjára.",
            "На день рождения Виктор получил новый телефон."
          ],
          [
            "A régi készülékén már gyakran elfogyott a tárhely, és gyorsan lemerült az akkumulátor.",
            "На старом устройстве часто заканчивалось свободное место, а аккумулятор быстро разряжался."
          ],
          [
            "Az új telefonra először letöltötte a magyar nyelvtanuláshoz szükséges alkalmazást.",
            "Первым делом Виктор скачал на новый телефон приложение для изучения венгерского."
          ],
          [
            "Beállította a magyar billentyűzetet, hogy könnyebben tudjon ékezetes betűket írni.",
            "Он настроил венгерскую клавиатуру, чтобы проще вводить буквы с диакритическими знаками."
          ],
          [
            "Délután videóhívásban beszélt a testvérével.",
            "Днём он поговорил с братом или сестрой по видеосвязи."
          ],
          [
            "Este azonban nem tudott csatlakozni az otthoni vezeték nélküli hálózathoz.",
            "Однако вечером ему не удалось подключиться к домашней беспроводной сети."
          ],
          [
            "Megkérte a szomszédját, hogy segítsen neki.",
            "Он попросил соседа помочь."
          ],
          [
            "Kiderült, hogy rossz jelszót írt be.",
            "Оказалось, что он ввёл неправильный пароль."
          ],
          [
            "Miután sikerült csatlakoznia, elküldött néhány fényképet a családjának.",
            "Подключившись к сети, он отправил семье несколько фотографий."
          ],
          [
            "Viktor örül az új telefonjának, de elhatározta, hogy vacsora közben nem fogja használni.",
            "Виктор рад новому телефону, но решил не пользоваться им за ужином."
          ]
        ],
        "q": "Почему Виктор не смог подключиться к сети?",
        "options": [
          "Он ввёл неправильный пароль.",
          "Его не было дома.",
          "Он потерял устройство."
        ],
        "answer": 0
      },
      "composition": [
        "Технологии в повседневной жизни",
        "Расскажите о своём телефоне и дайте простые инструкции для подключения к онлайн-уроку.",
        "A telefonomon … / Nyisd meg … / Kapcsold be …"
      ],
      "min": 5,
      "sourceLesson": 11
    },
    "translations": [
      "Виктор: Не могу подключиться к сети.",
      "Можешь помочь?",
      "Сосед: Конечно.",
      "Открой настройки!",
      "Виктор: Открыл.",
      "Что теперь делать?",
      "Сосед: Выбери название сети, а потом введи пароль!",
      "Виктор: Теперь работает.",
      "Спасибо!",
      "Сосед: Пожалуйста!"
    ],
    "check": {
      "q": "___ be a telefont! (te, határozott tárgy)",
      "a": [
        "Kapcsold",
        "Kapcsolj",
        "Kapcsolsz"
      ],
      "ok": 0,
      "why": "Kapcsold — форма второго лица для определённого объекта."
    },
    "writingTranslations": [
      "На телефоне …",
      "Открой …",
      "Включи …"
    ],
    "choiceTranslations": [
      "включи (с определённым объектом)",
      "включи (неопределённое спряжение)",
      "ты включаешь"
    ]
  },
  {
    "id": "wishes",
    "hu": "Álmok és kívánságok",
    "lesson": {
      "title": "Мечты и желания",
      "goal": "Расскажите о желаниях и воображаемых условиях.",
      "bridge": "Вспомните szeretnék.",
      "words": [
        "álom",
        "kívánság",
        "vágyik valamire",
        "kert",
        "erkély",
        "ültet"
      ],
      "extra": [
        [
          "álom",
          "мечта",
          "Van egy álmom.",
          "У меня есть мечта."
        ],
        [
          "kívánság",
          "желание",
          "Mi a kívánságod?",
          "Какое у тебя желание?"
        ],
        [
          "vágyik valamire",
          "мечтать о чём-либо",
          "Egy kertre vágyom.",
          "Я мечтаю о саде."
        ],
        [
          "kert",
          "сад",
          "Szeretnék egy kertet.",
          "Я хотел(а) бы иметь сад."
        ],
        [
          "erkély",
          "балкон",
          "Van egy erkélyünk.",
          "У нас есть балкон."
        ],
        [
          "ültet",
          "сажать",
          "Virágokat ültetnék.",
          "Я бы посадил(а) цветы."
        ]
      ],
      "grammar": [
        "Условное наклонение",
        "Форма -na/-ne/-ná/-né передаёт условие или желание. При нереальном условии в настоящем: Ha lenne …, …-nék.",
        "Ha lenne kertem, virágokat ültetnék. — Megnézném a tengert."
      ],
      "grammarTable": [
        [
          "Ha lenne kertem, virágokat ültetnék.",
          "Если бы у меня был сад, я бы посадил(а) цветы.",
          "условие и результат"
        ],
        [
          "Megnézném a tengert.",
          "Я бы посмотрел(а) на море.",
          "определённый объект"
        ],
        [
          "Megnéznék egy filmet.",
          "Я бы посмотрел(а) фильм.",
          "неопределённый объект"
        ]
      ],
      "preparation": [
        [
          "Ha lenne kertem, virágokat ültetnék.",
          "Если бы у меня был сад, я бы посадил(а) цветы.",
          "условие и результат"
        ],
        [
          "Megnézném a tengert.",
          "Я бы посмотрел(а) на море.",
          "определённый объект"
        ],
        [
          "Megnéznék egy filmet.",
          "Я бы посмотрел(а) фильм.",
          "неопределённый объект"
        ]
      ],
      "dialogue": [
        "Liza: Mit csinálnál, ha lenne egy szabad hónapod?",
        "Viktor: Elutaznék a tengerhez.",
        "És te?",
        "Liza: Én egy kertben dolgoznék, és sokat olvasnék.",
        "Viktor: Milyen növényeket ültetnél?",
        "Liza: Virágokat és zöldségeket.",
        "Te hová utaznál?",
        "Viktor: Olaszországba mennék."
      ],
      "reading": {
        "lines": [
          [
            "Liza egy kis lakásban él, és régóta szeretne egy kertet.",
            "Лиза живёт в небольшой квартире и давно мечтает о саде."
          ],
          [
            "Munka után gyakran sétál a parkban, mert szereti a virágokat és a fákat.",
            "После работы она часто гуляет в парке, потому что любит цветы и деревья."
          ],
          [
            "Ha lenne saját kertje, paradicsomot és paprikát ültetne.",
            "Если бы у неё был свой сад, она посадила бы помидоры и перец."
          ],
          [
            "A barátja, Viktor inkább utazni szeretne.",
            "Её друг Виктор предпочёл бы путешествовать."
          ],
          [
            "Szívesen megnézné a tengert, és megtanulna vitorlázni.",
            "Он хотел бы увидеть море и научиться ходить под парусом."
          ],
          [
            "Egy vasárnap leülnek, és beszélgetnek a terveikről.",
            "Однажды в воскресенье они садятся и разговаривают о своих планах."
          ],
          [
            "Liza azt mondja, hogy egyelőre egy erkély is elég lenne neki.",
            "Лиза говорит, что пока ей хватило бы и балкона."
          ],
          [
            "Viktor pedig elhatározza, hogy minden hónapban félretesz egy kis pénzt az utazásra.",
            "Виктор решает каждый месяц откладывать немного денег на поездку."
          ],
          [
            "Tudják, hogy nem minden kívánság teljesül azonnal, de örülnek annak, hogy már most is tehetnek valamit az álmaikért.",
            "Они знают, что не все желания сбываются сразу, но рады, что уже сейчас могут что-то сделать для своей мечты."
          ]
        ],
        "q": "О чём мечтает Лиза?",
        "options": [
          "О собственном саде.",
          "О новом телефоне.",
          "О большом автомобиле."
        ],
        "answer": 0
      },
      "composition": [
        "Мечты и желания",
        "Расскажите о трёх желаниях и о том, что бы вы сделали, если бы у вас было больше времени или денег.",
        "Szeretnék … / Ha több időm lenne, … / Szívesen …"
      ],
      "min": 5,
      "sourceLesson": 12
    },
    "translations": [
      "Лиза: Что бы ты сделал, если бы у тебя был свободный месяц?",
      "Виктор: Я бы поехал к морю.",
      "А ты?",
      "Лиза: Я бы работала в саду и много читала.",
      "Виктор: Какие растения ты бы посадила?",
      "Лиза: Цветы и овощи.",
      "А куда бы ты поехал?",
      "Виктор: Я бы поехал в Италию."
    ],
    "check": {
      "q": "Ha lenne kertem, virágokat ___. (én)",
      "a": [
        "ültetnék",
        "ültetné",
        "ültetnének"
      ],
      "ok": 0,
      "why": "Ültetnék — первое лицо неопределённого спряжения."
    },
    "writingTranslations": [
      "Я хотел(а) бы …",
      "Если бы у меня было больше времени, …",
      "С удовольствием …"
    ],
    "choiceTranslations": [
      "я бы посадил(а)",
      "он/она посадил(а) бы (определённое спряжение)",
      "они посадили бы (определённое спряжение)"
    ]
  }
]);
  return units;
})();
