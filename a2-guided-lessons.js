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
  ['Вежливая просьба · Szeretnék','Szeretnék + инфинитив передаёт «я хотел(а) бы». С определённым прямым дополнением используйте szeretném: Szeretném átvenni a csomagomat.'],
  [['Szeretnék átvenni egy csomagot.','Я хотел(а) бы забрать посылку.','egy csomagot — посылку (неопределённое дополнение)'],['Megmutatná a kódot?','Не могли бы вы показать код?','-ná выражает вежливую просьбу'],['Elég a telefonomon megmutatni?','Достаточно показать на телефоне?','elég + инфинитив — достаточно сделать'],['Igen, utána itt írjon alá.','Да, потом распишитесь здесь.','írjon alá — распишитесь']],
  ['Что нужно сделать после показа кода?','Расписаться.','Заплатить.','Позвонить.'],
  ['___ átvenni egy csomagot. (Я хотел бы…)','Szeretnék','Szeretném','Szeretnél','Egy csomagot — неопределённый объект, поэтому szeretnék.'],
  ['На почте','Опишите, что вы хотите получить, что покажете и где распишетесь.','Szeretnék … / Itt van … / Utána …']);
  unit('appointment','Перенос встречи','Időpont-módosítás','Предложите другое время и объясните причину.','Вы знаете дни недели. Добавьте время начала и окончания.',
`időpont|назначенное время|Van szabad időpont?|Есть свободное время для записи?
módosít|изменять|Módosítom a foglalást.|Я изменяю бронирование.
délelőtt|до полудня, в первой половине дня|Délelőtt dolgozom.|Я работаю в первой половине дня.
délután|после полудня, во второй половине дня|Délután ráérek.|После полудня я свободен / свободна.
ráér|быть свободным, иметь время|Mikor érsz rá?|Когда ты свободен / свободна?
megfelel|подходить|Megfelel a kedd?|Вторник подойдёт?`,
  ['От и до · -tól/-től, -ig','Для начала интервала используйте -tól/-től, для конца — -ig. Kettőtől négyig — с двух до четырёх. Вопросы: Mikortól? Meddig?'],
  [['Módosíthatjuk a keddi időpontot?','Можем перенести встречу, назначенную на вторник?','-hat — возможность'],['Mikor ér rá szerdán?','Когда вы свободны в среду?','szerdán — в среду'],['Kettőtől négyig ráérek.','Я свободен с двух до четырёх.','kettő → kettőtől'],['Akkor találkozzunk háromkor!','Тогда встретимся в три!','-kor — в указанное время']],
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
elveszít|терять|Elveszítettem a táskámat.|Я потерял(а) сумку.
talál|находить|Találtam egy kulcsot.|Я нашёл / нашла ключ.
fekete|чёрный|A táskám fekete.|Моя сумка чёрная.
zseb|карман|A zsebemben van.|Это у меня в кармане.`,
  ['Принадлежность · az enyém','Вместо повторения существительного можно сказать az enyém — мой, моя, моё. Az öné — ваш, ваша, ваше при вежливом обращении. Род не различается.'],
  [['Elveszítettem a fekete táskámat.','Я потерял(а) свою чёрную сумку.','táska → táskám → táskámat'],['Ez a táska az öné?','Это ваша сумка?','az öné — ваша'],['Nem, az enyémen két zseb van.','Нет, у моей сумки два кармана.','enyém + -en — на моей'],['Akkor nézze meg ezt a másikat!','Тогда посмотрите на другую сумку!','ezt a másikat — эту другую']],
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
  [['Tudnál egy percre segíteni?','Не мог(ла) бы ты помочь на минутку?','tudnál — обращение на ты'],['Persze. Mi a probléma?','Конечно. В чём проблема?','mi — что'],['Megmutatnád a példát?','Не мог(ла) бы ты показать пример?','megmutatnád — определённое спряжение'],['Igen, utána befejezheted a feladatot.','Да, потом сможешь закончить задание.','-het — возможность']],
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
          "Он приехал / она приехала в понедельник."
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
          "Я живу на третьем этаже по российскому счёту (második emelet)."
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
            "Её квартира находится на тихой улице, на третьем этаже по российскому счёту (második emelet)."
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
            "Музыкальная группа играла весёлые песни, а публика подпевала."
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
            "Регистратор спросил, как давно её беспокоят симптомы."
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
            "В поликлинике врач осмотрел её и спросил, принимает ли она какие-либо лекарства и есть ли у неё аллергия на что-либо."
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
      "Я хотел(а) бы записаться на приём.",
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
          "Он / она с волнением ждёт встречи."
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
      "Ты выглядишь обеспокоенной.",
      "Аня: Во второй половине дня мне нужно выступать перед коллегами по-венгерски.",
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
          "место для хранения данных (память устройства)",
          "Nincs elég tárhely.",
          "Недостаточно свободного места для хранения данных."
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
        "Формы условного наклонения (например, -nék, -nál, -na, -ná) выражают гипотетическую ситуацию или желание. При нереальном условии в настоящем: Ha lenne …, …-nék.",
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
  // Six further source-based lessons with distinct grammar objectives.
  units.push(...[
  {
    "id": "lost-past",
    "hu": "Elveszett tárgy – múlt idejű elbeszélés",
    "lesson": {
      "title": "Потерянная вещь: рассказ о прошлом",
      "goal": "Расскажите о происшествии в прошлом.",
      "bridge": "Вспомните формы прошедшего времени.",
      "words": [
        "elveszít",
        "észrevesz",
        "pénztárca",
        "otthagy",
        "elfelejt",
        "visszamegy"
      ],
      "extra": [
        [
          "elveszít",
          "терять",
          "Elveszítettem a táskámat.",
          "Я потерял(а) сумку."
        ],
        [
          "észrevesz",
          "замечать",
          "Észrevettem a hibát.",
          "Я заметил(а) ошибку."
        ],
        [
          "pénztárca",
          "кошелёк",
          "Hol a pénztárcám?",
          "Где мой кошелёк?"
        ],
        [
          "otthagy",
          "оставлять",
          "Ott hagytam a kulcsot.",
          "Я оставил(а) там ключ."
        ],
        [
          "elfelejt",
          "забывать",
          "Elfelejtettem a nevét.",
          "Я забыл(а) его имя."
        ],
        [
          "visszamegy",
          "возвращаться",
          "Visszamegyek a piacra.",
          "Я возвращаюсь на рынок."
        ]
      ],
      "grammar": [
        "Прошедшее время: два спряжения",
        "У некоторых глаголов основа меняется: vesz → vett, megy → ment. С определённым объектом: megtalálta a táskát. При отрицании приставка обычно стоит после глагола.",
        "Vettem egy kenyeret. — Megtaláltam a táskát."
      ],
      "grammarTable": [
        [
          "Vettem egy kenyeret.",
          "Я купил(а) хлеб.",
          "неопределённый объект"
        ],
        [
          "Megtaláltam a táskát.",
          "Я нашёл (нашла) сумку.",
          "определённый объект"
        ],
        [
          "Nem hívtam fel a kávézót.",
          "Я не позвонил(а) в кафе.",
          "nem + глагол + приставка"
        ]
      ],
      "preparation": [
        [
          "Vettem egy kenyeret.",
          "Я купил(а) хлеб.",
          "неопределённый объект"
        ],
        [
          "Megtaláltam a táskát.",
          "Я нашёл (нашла) сумку.",
          "определённый объект"
        ],
        [
          "Nem hívtam fel a kávézót.",
          "Я не позвонил(а) в кафе.",
          "nem + глагол + приставка"
        ]
      ],
      "dialogue": [
        "Olga: Jó napot!",
        "Nem találtak egy kék táskát?",
        "Eladó: Mikor járt itt?",
        "Olga: Ma délelőtt.",
        "A kulcsom is benne volt.",
        "Eladó: Egy pillanat!",
        "Erre a táskára gondol?",
        "Olga: Igen, ez az!",
        "Nagyon köszönöm!",
        "Eladó: Szívesen!"
      ],
      "reading": {
        "lines": [
          [
            "Szombaton Olga a piacra ment.",
            "В субботу Ольга пошла на рынок."
          ],
          [
            "Vett egy kiló almát, kenyeret és sajtot.",
            "Она купила килограмм яблок, хлеб и сыр."
          ],
          [
            "Utána beült egy kávézóba.",
            "Потом она зашла в кафе."
          ],
          [
            "Amikor hazaért, észrevette, hogy nincs nála a kék táskája.",
            "Когда она вернулась домой, то заметила, что синей сумки при ней нет."
          ],
          [
            "A táskában volt a kulcsa és a pénztárcája.",
            "В сумке были её ключ и кошелёк."
          ],
          [
            "Először felhívta a kávézót, de ott nem találták a táskát.",
            "Сначала она позвонила в кафе, но там сумку не нашли."
          ],
          [
            "Ezután visszament a piacra.",
            "После этого она вернулась на рынок."
          ],
          [
            "Az egyik eladó felismerte Olgát, és megmutatta neki a táskát.",
            "Один продавец узнал Ольгу и показал ей сумку."
          ],
          [
            "Olga a zöldséges pult mellett felejtette.",
            "Ольга оставила её возле овощного прилавка."
          ],
          [
            "Szerencsére minden benne volt.",
            "К счастью, всё осталось внутри."
          ],
          [
            "Megköszönte az eladó segítségét, és boldogan hazament.",
            "Она поблагодарила продавца за помощь и радостно пошла домой."
          ]
        ],
        "q": "Где Ольга оставила сумку?",
        "options": [
          "У овощного прилавка.",
          "В кафе.",
          "В автобусе."
        ],
        "answer": 0
      },
      "composition": [
        "Потерянная вещь: рассказ о прошлом",
        "Расскажите в 5–8 предложениях, как вы потеряли и нашли вещь.",
        "Először … / Utána … / Szerencsére …"
      ],
      "min": 5,
      "sourceLesson": 3
    },
    "translations": [
      "Ольга: Добрый день!",
      "Вы не находили синюю сумку?",
      "Продавец: Когда вы здесь были?",
      "Ольга: Сегодня в первой половине дня.",
      "В ней был и мой ключ.",
      "Продавец: Одну минуту!",
      "Вы имеете в виду эту сумку?",
      "Ольга: Да, это она!",
      "Большое спасибо!",
      "Продавец: Пожалуйста!"
    ],
    "check": {
      "q": "Nem ___ fel a kávézót. (én, múlt idő)",
      "a": [
        "hívtam",
        "felhívom",
        "hívok"
      ],
      "ok": 0,
      "why": "При отрицании fel стоит после глагола; hívtam — первое лицо прошедшего времени."
    },
    "writingTranslations": [
      "Сначала …",
      "Затем …",
      "К счастью …"
    ],
    "choiceTranslations": [
      "я позвонил(а)",
      "я позвоню (определённый объект)",
      "я зову / звоню"
    ]
  },
  {
    "id": "market-quantity",
    "hu": "Mennyiségek és fizetés",
    "lesson": {
      "title": "Количество и оплата",
      "goal": "Закажите продукты с указанием количества и способа оплаты.",
      "bridge": "Вспомните tárgyrag -t.",
      "words": [
        "vendéget vár",
        "fél kiló",
        "egy fej hagyma",
        "darab",
        "kifli",
        "megkóstol"
      ],
      "extra": [
        [
          "vendéget vár",
          "ждать гостей",
          "Vendégeket várok.",
          "Я жду гостей."
        ],
        [
          "fél kiló",
          "полкилограмма",
          "Fél kiló sajtot kérek.",
          "Полкилограмма сыра, пожалуйста."
        ],
        [
          "egy fej hagyma",
          "одна луковица",
          "Egy fej hagymát veszek.",
          "Я покупаю одну луковицу."
        ],
        [
          "darab",
          "штука",
          "Két darabot kérek.",
          "Две штуки, пожалуйста."
        ],
        [
          "kifli",
          "рогалик",
          "Hat kiflit kérek.",
          "Шесть рогаликов, пожалуйста."
        ],
        [
          "megkóstol",
          "пробовать на вкус",
          "Megkóstolom a sajtot.",
          "Я попробую сыр."
        ]
      ],
      "grammar": [
        "Количество и -val/-vel",
        "После числительного существительное в единственном числе: három alma. При прямом дополнении: három almát. Способ оплаты: kártyával, készpénzzel.",
        "Három alma van az asztalon. — Kérek három almát."
      ],
      "grammarTable": [
        [
          "Három alma van az asztalon.",
          "На столе три яблока.",
          "числительное + единственное число"
        ],
        [
          "Kérek három almát.",
          "Мне три яблока, пожалуйста.",
          "винительный падеж"
        ],
        [
          "Kártyával fizetek.",
          "Я плачу картой.",
          "-val/-vel"
        ]
      ],
      "preparation": [
        [
          "Három alma van az asztalon.",
          "На столе три яблока.",
          "числительное + единственное число"
        ],
        [
          "Kérek három almát.",
          "Мне три яблока, пожалуйста.",
          "винительный падеж"
        ],
        [
          "Kártyával fizetek.",
          "Я плачу картой.",
          "-val/-vel"
        ]
      ],
      "dialogue": [
        "Vásárló: Jó napot kívánok!",
        "Mennyibe kerül a paprika?",
        "Eladó: Nyolcszáz forint kilója.",
        "Vásárló: Akkor fél kilót kérek.",
        "És kérek három paradicsomot is.",
        "Eladó: Tessék, parancsoljon!",
        "Mást adhatok?",
        "Vásárló: Nem, köszönöm.",
        "Fizethetek kártyával?",
        "Eladó: Természetesen."
      ],
      "reading": {
        "lines": [
          [
            "Marina szombaton vendégeket vár, ezért bevásárolni megy.",
            "В субботу Марина ждёт гостей и поэтому идёт за покупками."
          ],
          [
            "A piacon először zöldséget vesz.",
            "На рынке она сначала покупает овощи."
          ],
          [
            "Egy kiló paradicsomot, fél kiló paprikát és három fej hagymát kér.",
            "Она просит килограмм помидоров, полкилограмма перца и три луковицы."
          ],
          [
            "Az eladó megkérdezi, hogy szeretne-e uborkát is.",
            "Продавец спрашивает, хочет ли она ещё и огурцов."
          ],
          [
            "Marina két darabot választ.",
            "Марина выбирает два."
          ],
          [
            "Ezután a pékségben vesz egy kenyeret és hat kiflit.",
            "Затем в пекарне она покупает буханку хлеба и шесть рогаликов."
          ],
          [
            "A sajtboltban megkóstol egy sajtot, de túl drágának találja.",
            "В сырном магазине она пробует один сыр, но считает, что он слишком дорогой."
          ],
          [
            "Inkább húsz deka másik sajtot kér.",
            "Вместо него она просит двести граммов другого сыра."
          ],
          [
            "A pénztárnál kártyával szeretne fizetni.",
            "На кассе она хочет расплатиться картой."
          ],
          [
            "Hazafelé még bemegy egy kis üzletbe, mert otthon elfogyott a tej.",
            "По дороге домой она ещё заходит в маленький магазин, потому что дома закончилось молоко."
          ],
          [
            "Délre mindennel elkészül, így nyugodtan elkezdheti a főzést.",
            "К полудню она со всем справляется и может спокойно начать готовить."
          ]
        ],
        "q": "Что закончилось у Марины дома?",
        "options": [
          "Молоко.",
          "Хлеб.",
          "Помидоры."
        ],
        "answer": 0
      },
      "composition": [
        "Количество и оплата",
        "Напишите список покупок с количествами и составьте короткий диалог у кассы.",
        "Kérek … / Mennyibe kerül …? / Kártyával fizetek."
      ],
      "min": 5,
      "sourceLesson": 4
    },
    "translations": [
      "Покупатель: Добрый день!",
      "Сколько стоит сладкий перец?",
      "Продавец: Восемьсот форинтов за килограмм.",
      "Покупатель: Тогда полкило, пожалуйста.",
      "И ещё три помидора.",
      "Продавец: Вот, пожалуйста!",
      "Что-нибудь ещё?",
      "Покупатель: Нет, спасибо.",
      "Можно оплатить картой?",
      "Продавец: Конечно."
    ],
    "check": {
      "q": "Kérek három ___.",
      "a": [
        "almát",
        "almákat",
        "alma"
      ],
      "ok": 0,
      "why": "После három существительное остаётся в единственном числе, а прямое дополнение получает -t: almát."
    },
    "writingTranslations": [
      "Мне, пожалуйста, …",
      "Сколько стоит …?",
      "Я плачу картой."
    ],
    "choiceTranslations": [
      "яблоко (вин. падеж)",
      "яблоки (вин. падеж, мн. число)",
      "яблоко (им. падеж)"
    ]
  },
  {
    "id": "weekend-future",
    "hu": "Hétvégi tervek – jövő idő",
    "lesson": {
      "title": "Планы на выходные и будущее время",
      "goal": "Согласуйте планы и предложите запасной вариант.",
      "bridge": "Вспомните holnap и ha.",
      "words": [
        "terv",
        "tervez",
        "biciklizik",
        "kiállítás",
        "múzeum",
        "helyett"
      ],
      "extra": [
        [
          "terv",
          "план",
          "Mi a terved?",
          "Какой у тебя план?"
        ],
        [
          "tervez",
          "планировать",
          "Kirándulást tervezünk.",
          "Мы планируем поездку на природу."
        ],
        [
          "biciklizik",
          "ездить на велосипеде",
          "Szombaton biciklizünk.",
          "В субботу мы катаемся на велосипедах."
        ],
        [
          "kiállítás",
          "выставка",
          "Kiállításra megyünk.",
          "Мы идём на выставку."
        ],
        [
          "múzeum",
          "музей",
          "A múzeum előtt találkozunk.",
          "Мы встречаемся перед музеем."
        ],
        [
          "helyett",
          "вместо",
          "Mozi helyett sétálunk.",
          "Вместо кино мы гуляем."
        ]
      ],
      "grammar": [
        "Будущее: fog + инфинитив",
        "Будущее можно выразить настоящим временем с указанием времени или конструкцией fog + инфинитив. При реальном условии с ha часто употребляется настоящее время.",
        "Holnap sütök egy tortát. — Holnap sütni fogok."
      ],
      "grammarTable": [
        [
          "Holnap sütök egy tortát.",
          "Завтра я испеку торт.",
          "настоящее со значением будущего"
        ],
        [
          "Holnap sütni fogok.",
          "Завтра я буду печь.",
          "инфинитив + fogok"
        ],
        [
          "Ha esik az eső, otthon maradunk.",
          "Если пойдёт дождь, останемся дома.",
          "реальное условие"
        ]
      ],
      "preparation": [
        [
          "Holnap sütök egy tortát.",
          "Завтра я испеку торт.",
          "настоящее со значением будущего"
        ],
        [
          "Holnap sütni fogok.",
          "Завтра я буду печь.",
          "инфинитив + fogok"
        ],
        [
          "Ha esik az eső, otthon maradunk.",
          "Если пойдёт дождь, останемся дома.",
          "реальное условие"
        ]
      ],
      "dialogue": [
        "Szása: Ráérsz szombaton délután?",
        "Anna: Igen.",
        "Miért kérdezed?",
        "Szása: Van kedved megnézni egy kiállítást?",
        "Anna: Szívesen!",
        "Mikor találkozzunk?",
        "Szása: Háromkor a múzeum előtt?",
        "Anna: Nekem megfelel.",
        "Ha változik valami, írj!"
      ],
      "reading": {
        "lines": [
          [
            "Szása és Anna péntek este a hétvégéről beszélgetnek.",
            "В пятницу вечером Саша и Анна обсуждают выходные."
          ],
          [
            "Szása szombaton szeretne biciklizni a Tisza mellett, Anna viszont inkább egy kiállításra menne.",
            "В субботу Саша хочет покататься на велосипеде вдоль Тисы, а Анна предпочла бы сходить на выставку."
          ],
          [
            "Megnézik a programokat, és úgy döntenek, hogy délelőtt bicikliznek, délután pedig múzeumba mennek.",
            "Они смотрят афишу и решают утром покататься на велосипедах, а днём сходить в музей."
          ],
          [
            "Ha esik az eső, a kerékpározás helyett moziba mennek.",
            "Если пойдёт дождь, вместо велопрогулки они пойдут в кино."
          ],
          [
            "Vasárnap Anna meghívja őket a testvéréhez ebédre.",
            "В воскресенье Анна приглашает их на обед к своему брату или сестре."
          ],
          [
            "Szása süteményt fog sütni, Anna pedig virágot vesz.",
            "Саша испечёт пирог, а Анна купит цветы."
          ],
          [
            "Este felhívják a barátaikat is, mert jövő héten közös kirándulást szeretnének szervezni.",
            "Вечером они также звонят друзьям, потому что на следующей неделе хотят вместе организовать поездку."
          ],
          [
            "Szása már nagyon várja a hétvégét: végre lesz ideje pihenni és találkozni azokkal, akiket szeret.",
            "Саша уже очень ждёт выходных: наконец будет время отдохнуть и встретиться с близкими."
          ]
        ],
        "q": "Что они сделают, если пойдёт дождь?",
        "options": [
          "Пойдут в кино.",
          "Поедут на велосипедах.",
          "Пойдут на рынок."
        ],
        "answer": 0
      },
      "composition": [
        "Планы на выходные и будущее время",
        "Напишите планы на выходные и предложите другу другое занятие на случай дождя.",
        "Szombaton … / Vasárnap … / Ha esik az eső, …"
      ],
      "min": 5,
      "sourceLesson": 5
    },
    "translations": [
      "Саша: Ты свободна в субботу после обеда?",
      "Анна: Да.",
      "А почему ты спрашиваешь?",
      "Саша: Хочешь сходить на выставку?",
      "Анна: С удовольствием!",
      "Когда встретимся?",
      "Саша: В три перед музеем?",
      "Анна: Мне подходит.",
      "Если что-то изменится, напиши!"
    ],
    "check": {
      "q": "Holnap süteményt fogok ___.",
      "a": [
        "sütni",
        "sütök",
        "sütöttem"
      ],
      "ok": 0,
      "why": "После fogok употребляется инфинитив sütni."
    },
    "writingTranslations": [
      "В субботу …",
      "В воскресенье …",
      "Если пойдёт дождь, …"
    ],
    "choiceTranslations": [
      "печь",
      "я пеку",
      "я пёк (пекла)"
    ]
  },
  {
    "id": "travel-personal",
    "hu": "Utazás – személyragos főnévi igenév",
    "lesson": {
      "title": "Путешествие и личный инфинитив",
      "goal": "Расскажите о необходимых действиях в поездке.",
      "bridge": "Вспомните kell и инфинитив.",
      "words": [
        "menetrend",
        "járat",
        "vonatjegy",
        "oda-vissza jegy",
        "átszállás",
        "vágány"
      ],
      "extra": [
        [
          "menetrend",
          "расписание",
          "Megnézem a menetrendet.",
          "Я посмотрю расписание."
        ],
        [
          "járat",
          "рейс",
          "Mikor indul a járat?",
          "Когда отправляется рейс?"
        ],
        [
          "vonatjegy",
          "билет на поезд",
          "Két vonatjegyet kérek.",
          "Два билета на поезд, пожалуйста."
        ],
        [
          "oda-vissza jegy",
          "билет туда и обратно",
          "Oda-vissza jegyet veszek.",
          "Я покупаю билет туда и обратно."
        ],
        [
          "átszállás",
          "пересадка",
          "Egy átszállás lesz.",
          "Будет одна пересадка."
        ],
        [
          "vágány",
          "железнодорожный путь",
          "Melyik vágányról indul?",
          "С какого пути отправляется?"
        ]
      ],
      "grammar": [
        "Личный инфинитив с kell",
        "Личное окончание инфинитива показывает, кто должен выполнить действие: szállnom — я, szállnod — ты, szállnunk — мы. Без личного окончания необходимость может быть общей.",
        "Át kell szállnom. — Át kell szállnod."
      ],
      "grammarTable": [
        [
          "Át kell szállnom.",
          "Мне нужно пересесть.",
          "я"
        ],
        [
          "Át kell szállnod.",
          "Тебе нужно пересесть.",
          "ты"
        ],
        [
          "Át kell szállnunk.",
          "Нам нужно пересесть.",
          "мы"
        ]
      ],
      "preparation": [
        [
          "Át kell szállnom.",
          "Мне нужно пересесть.",
          "я"
        ],
        [
          "Át kell szállnod.",
          "Тебе нужно пересесть.",
          "ты"
        ],
        [
          "Át kell szállnunk.",
          "Нам нужно пересесть.",
          "мы"
        ]
      ],
      "dialogue": [
        "Utas: Jó napot kívánok!",
        "Két jegyet szeretnék kérni Pécsre, szombat reggelre.",
        "Pénztáros: Egy útra vagy oda-vissza?",
        "Utas: Oda-vissza, vasárnapi visszaúttal.",
        "Pénztáros: Rendben.",
        "A reggeli járatnál egyszer át kell szállni.",
        "Utas: Hol kell átszállnunk?",
        "Pénztáros: A jegyen szerepel az átszállás helye és ideje.",
        "Utas: Köszönöm szépen.",
        "Melyik vágányról indul a vonat?"
      ],
      "reading": {
        "lines": [
          [
            "Viktor és Liza hétvégén Pécsre utaznak.",
            "На выходных Виктор и Лиза едут в Печ."
          ],
          [
            "Péntek este megnézik a menetrendet, és kiválasztanak egy szombat reggeli vonatot.",
            "В пятницу вечером они смотрят расписание и выбирают поезд на субботнее утро."
          ],
          [
            "Az út során egyszer át kell szállniuk.",
            "По дороге нужно один раз пересесть."
          ],
          [
            "Viktor megveszi a jegyeket az interneten, Liza pedig szobát foglal egy kis szállodában.",
            "Виктор покупает билеты в интернете, а Лиза бронирует номер в небольшой гостинице."
          ],
          [
            "Szombaton időben kimennek az állomásra, de nem tudják, melyik vágányról indul a vonat.",
            "В субботу они вовремя приезжают на станцию, но не знают, с какого пути отправляется поезд."
          ],
          [
            "Megkérdeznek egy vasúti dolgozót, aki megmutatja nekik a helyes irányt.",
            "Они спрашивают у железнодорожника, и он показывает им, куда идти."
          ],
          [
            "Pécsen először a szállodába mennek, ahol a csomagjaikat hagyják.",
            "В Пече они сначала идут в гостиницу, чтобы оставить багаж."
          ],
          [
            "Délután megnézik a városközpontot, és egy étteremben vacsoráznak.",
            "После обеда они осматривают центр города и ужинают в ресторане."
          ],
          [
            "Vasárnap hazautaznak.",
            "В воскресенье они возвращаются домой."
          ],
          [
            "Mindketten örülnek, hogy az utazás alatt több helyzetben is magyarul tudtak beszélni.",
            "Оба рады, что во время поездки смогли поговорить по-венгерски в нескольких ситуациях."
          ]
        ],
        "q": "Сколько пересадок предстоит Виктору и Лизе?",
        "options": [
          "Одна.",
          "Две.",
          "Ни одной."
        ],
        "answer": 0
      },
      "composition": [
        "Путешествие и личный инфинитив",
        "Опишите двухдневную поездку: транспорт, пересадку, гостиницу и планы.",
        "Pécsre utazunk. / Át kell szállnunk. / Szobát foglalunk."
      ],
      "min": 5,
      "sourceLesson": 9
    },
    "translations": [
      "Пассажир: Добрый день!",
      "Мне два билета до Печа на субботу утром.",
      "Кассир: В одну сторону или туда и обратно?",
      "Пассажир: Туда и обратно, обратно в воскресенье.",
      "Кассир: Хорошо.",
      "На утреннем рейсе потребуется одна пересадка.",
      "Пассажир: Где нам нужно пересесть?",
      "Кассир: Место и время пересадки указаны в билете.",
      "Пассажир: Большое спасибо.",
      "С какого пути отправляется поезд?"
    ],
    "check": {
      "q": "Át kell ___. (mi)",
      "a": [
        "szállnunk",
        "szállnom",
        "szállnod"
      ],
      "ok": 0,
      "why": "Mi требует личной формы szállnunk."
    },
    "writingTranslations": [
      "Мы едем в Печ.",
      "Нам нужно пересесть.",
      "Мы бронируем номер."
    ],
    "choiceTranslations": [
      "нам пересесть",
      "мне пересесть",
      "тебе пересесть"
    ]
  },
  {
    "id": "professions-role",
    "hu": "Foglalkozások – -ként",
    "lesson": {
      "title": "Профессии и рабочий опыт",
      "goal": "Расскажите о профессии, навыках и опыте работы.",
      "bridge": "Вспомните dolgozom и tudok.",
      "words": [
        "foglalkozás",
        "autószerelő",
        "üzem",
        "alkatrész",
        "műszak",
        "önéletrajz"
      ],
      "extra": [
        [
          "foglalkozás",
          "профессия",
          "Mi a foglalkozása?",
          "Кем вы работаете?"
        ],
        [
          "autószerelő",
          "автомеханик",
          "Autószerelőként dolgozom.",
          "Я работаю автомехаником."
        ],
        [
          "üzem",
          "предприятие",
          "Egy üzemben dolgozik.",
          "Он работает на предприятии."
        ],
        [
          "alkatrész",
          "деталь",
          "Új alkatrészt keresek.",
          "Я ищу новую деталь."
        ],
        [
          "műszak",
          "смена",
          "Mikor kezdődik a műszak?",
          "Когда начинается смена?"
        ],
        [
          "önéletrajz",
          "резюме",
          "Elküldöm az önéletrajzomat.",
          "Я отправлю своё резюме."
        ]
      ],
      "grammar": [
        "Роль: -ként; умение: tud + инфинитив",
        "Окончание -ként обозначает роль или профессию: tanárként dolgozom. Оно одинаково для слов с разными гласными. Tudok + инфинитив обозначает умение.",
        "Autószerelő vagyok. — Autószerelőként dolgozom."
      ],
      "grammarTable": [
        [
          "Autószerelő vagyok.",
          "Я автомеханик.",
          "профессия"
        ],
        [
          "Autószerelőként dolgozom.",
          "Я работаю автомехаником.",
          "роль: -ként"
        ],
        [
          "Tudok autót szerelni.",
          "Я умею ремонтировать автомобили.",
          "tudok + инфинитив"
        ]
      ],
      "preparation": [
        [
          "Autószerelő vagyok.",
          "Я автомеханик.",
          "профессия"
        ],
        [
          "Autószerelőként dolgozom.",
          "Я работаю автомехаником.",
          "роль: -ként"
        ],
        [
          "Tudok autót szerelni.",
          "Я умею ремонтировать автомобили.",
          "tudok + инфинитив"
        ]
      ],
      "dialogue": [
        "Pavel: Jó napot kívánok!",
        "Az autószerelői állás miatt telefonálok.",
        "Munkáltató: Jó napot!",
        "Van szerelői tapasztalata?",
        "Pavel: Igen, korábban öt évig dolgoztam autószerelőként.",
        "Munkáltató: Mikor tudna munkába állni?",
        "Pavel: Januártól.",
        "Milyen a munkaidő?",
        "Munkáltató: Hétfőtől péntekig, reggel nyolctól délután négyig.",
        "Pavel: Köszönöm.",
        "Hová küldhetem az önéletrajzomat?",
        "Munkáltató: A hirdetésben megadott e-mail-címre."
      ],
      "reading": {
        "lines": [
          [
            "Pavel három éve él Magyarországon.",
            "Павел живёт в Венгрии три года."
          ],
          [
            "Korábban autószerelőként dolgozott, most egy üzemben szerel össze alkatrészeket.",
            "Раньше он работал автомехаником, а теперь собирает детали на заводе."
          ],
          [
            "Reggel hatkor kezd, délután kettőkor végez.",
            "Он начинает работать в шесть утра и заканчивает в два часа дня."
          ],
          [
            "A felesége, Olga egy szállodában dolgozik recepciósként.",
            "Его жена Ольга работает администратором в гостинице."
          ],
          [
            "Ő gyakran délutános műszakban van.",
            "Она часто работает во вторую смену."
          ],
          [
            "Pavel szeretne a szakmájában elhelyezkedni, ezért álláshirdetéseket olvas.",
            "Павел хочет найти работу по специальности, поэтому читает объявления."
          ],
          [
            "Talált egy autószervizt, ahol gyakorlattal rendelkező szerelőt keresnek.",
            "Он нашёл автосервис, где ищут механика с опытом."
          ],
          [
            "A hirdetés szerint fontos a pontos munkavégzés és az alapfokú magyar nyelvtudás.",
            "В объявлении сказано, что важны аккуратность в работе и базовое знание венгерского."
          ],
          [
            "Pavel telefonon érdeklődik az állásról, majd elküldi az önéletrajzát.",
            "Павел звонит, чтобы узнать о вакансии, а затем отправляет резюме."
          ],
          [
            "A következő héten személyes beszélgetésre hívják.",
            "На следующей неделе его приглашают на личную беседу."
          ],
          [
            "Előtte a feleségével gyakorolja, hogyan mutassa be magyarul a korábbi munkáját.",
            "Перед ней он тренируется с женой рассказывать по-венгерски о своей прежней работе."
          ]
        ],
        "q": "Кем Павел работал раньше?",
        "options": [
          "Автомехаником.",
          "Поваром.",
          "Администратором."
        ],
        "answer": 0
      },
      "composition": [
        "Профессии и рабочий опыт",
        "Напишите короткое профессиональное представление с вымышленными или реальными данными.",
        "Korábban … dolgoztam. / Tudok … / Reggel … kezdek."
      ],
      "min": 5,
      "sourceLesson": 13
    },
    "translations": [
      "Павел: Добрый день!",
      "Звоню насчёт вакансии автомеханика.",
      "Работодатель: Добрый день!",
      "У вас есть опыт работы механиком?",
      "Павел: Да, раньше я пять лет работал автомехаником.",
      "Работодатель: Когда вы могли бы приступить к работе?",
      "Павел: С января.",
      "Какой рабочий график?",
      "Работодатель: С понедельника по пятницу, с восьми утра до четырёх дня.",
      "Павел: Спасибо.",
      "Куда можно отправить резюме?",
      "Работодатель: На электронную почту, указанную в объявлении."
    ],
    "check": {
      "q": "Olga recepciós___ dolgozik.",
      "a": [
        "ként",
        "ból",
        "hoz"
      ],
      "ok": 0,
      "why": "-ként обозначает роль: recepciósként — в качестве администратора."
    },
    "writingTranslations": [
      "Раньше я работал(а) …",
      "Я умею …",
      "Утром я начинаю …"
    ],
    "choiceTranslations": [
      "в качестве",
      "из",
      "к"
    ]
  },
  {
    "id": "family-possessive",
    "hu": "Család – több birtok",
    "lesson": {
      "title": "Семья и множественное число принадлежности",
      "goal": "Расскажите о близких и нескольких принадлежащих вам предметах.",
      "bridge": "Вспомните barátom, barátod, barátja.",
      "words": [
        "családtag",
        "rokon",
        "házastárs",
        "testvér",
        "báty",
        "öcs"
      ],
      "extra": [
        [
          "családtag",
          "член семьи",
          "Sok családtag érkezik.",
          "Приедет много членов семьи."
        ],
        [
          "rokon",
          "родственник",
          "Rokonokkal találkozom.",
          "Я встречаюсь с родственниками."
        ],
        [
          "házastárs",
          "супруг, супруга",
          "A házastársammal utazom.",
          "Я еду с супругом (супругой)."
        ],
        [
          "testvér",
          "брат или сестра",
          "Két testvérem van.",
          "У меня двое братьев или сестёр."
        ],
        [
          "báty",
          "старший брат",
          "A bátyám Szegeden él.",
          "Мой старший брат живёт в Сегеде."
        ],
        [
          "öcs",
          "младший брат",
          "Az öcsém tanul.",
          "Мой младший брат учится."
        ]
      ],
      "grammar": [
        "Несколько предметов принадлежности",
        "Сравните barátom (мой друг) и barátaim (мои друзья). Показатель множественности принадлежности -i стоит перед личным окончанием. Форма зависит от основы: könyvem → könyveim.",
        "Ez a barátom. — Ők a barátaim."
      ],
      "grammarTable": [
        [
          "Ez a barátom.",
          "Это мой друг.",
          "один друг"
        ],
        [
          "Ők a barátaim.",
          "Это мои друзья.",
          "несколько друзей"
        ],
        [
          "Ezek a könyveim.",
          "Это мои книги.",
          "könyv → könyveim"
        ]
      ],
      "preparation": [
        [
          "Ez a barátom.",
          "Это мой друг.",
          "один друг"
        ],
        [
          "Ők a barátaim.",
          "Это мои друзья.",
          "несколько друзей"
        ],
        [
          "Ezek a könyveim.",
          "Это мои книги.",
          "könyv → könyveim"
        ]
      ],
      "dialogue": [
        "Olga: Szia, Éva!",
        "Ráérsz vasárnap?",
        "Éva: Igen, miért?",
        "Olga: Családi ebédet szervezünk.",
        "Van kedved eljönni?",
        "Éva: Nagyon szívesen!",
        "Vigyek valamit?",
        "Olga: Ha szeretnél, hozhatsz egy kis süteményt.",
        "Éva: Rendben.",
        "Mikorra menjek?",
        "Olga: Délre várunk.",
        "A testvéremék is itt lesznek.",
        "Éva: Köszönöm a meghívást!"
      ],
      "reading": {
        "lines": [
          [
            "Olga vasárnap családi ebédet szervez.",
            "В воскресенье Ольга устраивает семейный обед."
          ],
          [
            "A testvére a férjével és két gyermekével érkezik.",
            "Её сестра приезжает с мужем и двумя детьми."
          ],
          [
            "Olga meghívja a szomszédját, Évát is, mert régóta jó barátnők.",
            "Ольга приглашает и соседку Еву, потому что они давно дружат."
          ],
          [
            "Délelőtt a konyhában készül az ebéd, a gyerekek pedig a kertben játszanak.",
            "Утром на кухне готовят обед, а дети играют в саду."
          ],
          [
            "Éva süteményt hoz, Olga testvére pedig salátát készít.",
            "Ева приносит выпечку, а сестра Ольги готовит салат."
          ],
          [
            "Ebéd közben a családtagok mesélnek a munkájukról és a hétvégi programjaikról.",
            "За обедом члены семьи рассказывают о работе и о планах на выходные."
          ],
          [
            "Olga megmutatja a nyaraláson készült fényképeit.",
            "Ольга показывает фотографии из отпуска."
          ],
          [
            "Délután közösen társasjátékoznak.",
            "Днём они вместе играют в настольные игры."
          ],
          [
            "Amikor a vendégek hazamennek, megköszönik a meghívást.",
            "Уходя домой, гости благодарят за приглашение."
          ],
          [
            "Olga örül, hogy ilyen kellemes napot tölthetett a szeretteivel.",
            "Ольга рада, что смогла так приятно провести день с близкими."
          ],
          [
            "Megbeszélik, hogy a következő hónapban ismét találkoznak, ezúttal Évánál.",
            "Они договариваются снова встретиться через месяц, на этот раз у Евы."
          ]
        ],
        "q": "Что приносит Эва?",
        "options": [
          "Выпечку.",
          "Суп.",
          "Цветы."
        ],
        "answer": 0
      },
      "composition": [
        "Семья и множественное число принадлежности",
        "Опишите семью или друзей и составьте приглашение на обед.",
        "A családom … / A barátaim … / Vasárnap …"
      ],
      "min": 5,
      "sourceLesson": 14
    },
    "translations": [
      "Ольга: Привет, Ева!",
      "Ты свободна в воскресенье?",
      "Ева: Да, а почему?",
      "Ольга: Мы устраиваем семейный обед.",
      "Хочешь прийти?",
      "Ева: С удовольствием!",
      "Что-нибудь принести?",
      "Ольга: Если хочешь, можешь принести немного выпечки.",
      "Ева: Хорошо.",
      "К которому часу прийти?",
      "Ольга: Ждём к полудню.",
      "Мой брат или моя сестра тоже придёт с семьёй.",
      "Ева: Спасибо за приглашение!"
    ],
    "check": {
      "q": "Ők az én ___. (több barát)",
      "a": [
        "barátaim",
        "barátom",
        "barátja"
      ],
      "ok": 0,
      "why": "Barátaim обозначает нескольких друзей, принадлежащих к кругу говорящего."
    },
    "writingTranslations": [
      "Моя семья …",
      "Мои друзья …",
      "В воскресенье …"
    ],
    "choiceTranslations": [
      "мои друзья",
      "мой друг",
      "его/её друг"
    ]
  }
]);
  // Original thematic readings reused with new grammar and speaking practice.
  units.push(...[
  {
    "id": "memorable-day",
    "hu": "Események sorrendje",
    "lesson": {
      "title": "Последовательность событий",
      "goal": "Расскажите о прошедшей поездке по порядку.",
      "bridge": "Повторите знакомые слова и конструкции.",
      "words": [
        "Először",
        "aztán",
        "később",
        "végül",
        "hátizsák",
        "kilátó"
      ],
      "extra": [
        [
          "Először",
          "сначала",
          "Először reggeliztünk.",
          "Сначала мы позавтракали."
        ],
        [
          "aztán",
          "затем",
          "Aztán elindultunk.",
          "Затем мы отправились."
        ],
        [
          "később",
          "позже",
          "Később megérkeztünk.",
          "Позже мы прибыли."
        ],
        [
          "végül",
          "в конце",
          "Végül hazamentünk.",
          "В конце мы пошли домой."
        ],
        [
          "hátizsák",
          "рюкзак",
          "A hátizsák nehéz.",
          "Рюкзак тяжёлый."
        ],
        [
          "kilátó",
          "смотровая вышка",
          "A kilátónál pihentünk.",
          "Мы отдыхали у смотровой вышки."
        ]
      ],
      "grammar": [
        "Связки: először, aztán, végül",
        "Для последовательности используйте először (сначала), aztán (затем), végül (в конце). Mert вводит причину, ezért — следствие.",
        "Mert esett az eső, később indultunk. — Esett az eső, ezért később indultunk."
      ],
      "grammarTable": [
        [
          "Mert esett az eső, később indultunk.",
          "Поскольку шёл дождь, мы отправились позже.",
          "причина: mert"
        ],
        [
          "Esett az eső, ezért később indultunk.",
          "Шёл дождь, поэтому мы отправились позже.",
          "следствие: ezért"
        ],
        [
          "Végül hazaértünk.",
          "В конце мы добрались домой.",
          "завершение"
        ]
      ],
      "preparation": [
        [
          "Mert esett az eső, később indultunk.",
          "Поскольку шёл дождь, мы отправились позже.",
          "причина: mert"
        ],
        [
          "Esett az eső, ezért később indultunk.",
          "Шёл дождь, поэтому мы отправились позже.",
          "следствие: ezért"
        ],
        [
          "Végül hazaértünk.",
          "В конце мы добрались домой.",
          "завершение"
        ]
      ],
      "dialogue": [
        "Szia! Milyen volt a kirándulás?",
        "Jó volt, de reggel esett az eső.",
        "Mit csináltatok aztán?",
        "Később sétáltunk az erdőben."
      ],
      "reading": {
        "lines": [
          [
            "Tavaly májusban a barátaimmal kirándulni mentünk a Bükkbe.",
            "В мае прошлого года мы с друзьями отправились на прогулку в горы Бюкк."
          ],
          [
            "Már előző este összekészítettük a hátizsákokat.",
            "Ещё накануне вечером собрали рюкзаки."
          ],
          [
            "Reggel azonban esett az eső, ezért két órával később indultunk el.",
            "Однако утром шёл дождь, поэтому мы отправились на два часа позже."
          ],
          [
            "Amikor megérkeztünk, még felhős volt az ég, de délre kisütött a nap.",
            "Когда приехали, небо ещё было облачным, но к полудню выглянуло солнце."
          ],
          [
            "Az erdőben sétáltunk, fényképeztünk és egy kilátónál ebédeltünk.",
            "Мы гуляли по лесу, фотографировали и обедали у смотровой площадки."
          ],
          [
            "Hazafelé megálltunk egy kis faluban, ahol finom rétest ettünk.",
            "По дороге домой остановились в маленькой деревне, где съели вкусный штрудель."
          ],
          [
            "Este fáradtan, de vidáman értünk haza.",
            "Вечером вернулись домой уставшими, но весёлыми."
          ],
          [
            "A rossz idő ellenére nagyon jól éreztük magunkat.",
            "Несмотря на плохую погоду, мы прекрасно провели время."
          ],
          [
            "Jövőre is szeretnénk együtt kirándulni.",
            "В следующем году тоже хотим вместе отправиться на прогулку."
          ]
        ],
        "q": "Почему они отправились позже?",
        "options": [
          "Потому что шёл дождь.",
          "Потому что заблудились.",
          "Потому что светило солнце."
        ],
        "answer": 0
      },
      "composition": [
        "Последовательность событий",
        "Расскажите в пяти предложениях о памятном дне.",
        "Először … / Aztán … / Végül …"
      ],
      "min": 5
    },
    "translations": [
      "Привет! Как прошла прогулка?",
      "Хорошо, но утром шёл дождь.",
      "Что вы делали потом?",
      "Позже мы гуляли в лесу."
    ],
    "check": {
      "q": "Esett az eső, ___ később indultunk.",
      "a": [
        "ezért",
        "mert",
        "előtt"
      ],
      "ok": 0,
      "why": "Ezért вводит следствие."
    },
    "writingTranslations": [
      "Сначала …",
      "Затем …",
      "В конце …"
    ],
    "choiceTranslations": [
      "поэтому",
      "потому что",
      "перед"
    ]
  },
  {
    "id": "restaurant-order",
    "hu": "Éttermi rendelés",
    "lesson": {
      "title": "Заказ в ресторане",
      "goal": "Закажите еду и попросите отдельный счёт.",
      "bridge": "Повторите знакомые слова и конструкции.",
      "words": [
        "étlap",
        "előétel",
        "köret",
        "desszert",
        "számla",
        "ízlik"
      ],
      "extra": [
        [
          "étlap",
          "меню",
          "Kérem az étlapot.",
          "Меню, пожалуйста."
        ],
        [
          "előétel",
          "закуска",
          "Előételt kérek.",
          "Мне закуску, пожалуйста."
        ],
        [
          "köret",
          "гарнир",
          "Rizst kérek köretnek.",
          "Мне рис на гарнир."
        ],
        [
          "desszert",
          "десерт",
          "Kérsz desszertet?",
          "Хочешь десерт?"
        ],
        [
          "számla",
          "счёт",
          "Külön számlát kérünk.",
          "Нам отдельные счета."
        ],
        [
          "ízlik",
          "нравиться на вкус",
          "Ízlik a leves.",
          "Мне нравится суп."
        ]
      ],
      "grammar": [
        "Неопределённое и определённое спряжение · Kérek és kérem",
        "Kérek egy levest — неопределённое дополнение; kérem ezt a levest — определённое. Ebből и abból обозначают выбор из указанного продукта.",
        "Kérek egy levest. — Kérem ezt a levest."
      ],
      "grammarTable": [
        [
          "Kérek egy levest.",
          "Мне суп, пожалуйста.",
          "неопределённое"
        ],
        [
          "Kérem ezt a levest.",
          "Мне этот суп, пожалуйста.",
          "определённое"
        ],
        [
          "Abból kérek húsz dekát.",
          "Мне двести граммов того продукта.",
          "abból — из того"
        ]
      ],
      "preparation": [
        [
          "Kérek egy levest.",
          "Мне суп, пожалуйста.",
          "неопределённое"
        ],
        [
          "Kérem ezt a levest.",
          "Мне этот суп, пожалуйста.",
          "определённое"
        ],
        [
          "Abból kérek húsz dekát.",
          "Мне двести граммов того продукта.",
          "abból — из того"
        ]
      ],
      "dialogue": [
        "Mit parancsol?",
        "Ezt a levest kérem.",
        "Kér desszertet is?",
        "Nem, köszönöm. Külön szeretnénk fizetni."
      ],
      "reading": {
        "lines": [
          [
            "Szombaton vendégeket vártam, ezért reggel kimentem a piacra.",
            "В субботу я ждал(а) гостей, поэтому утром отправился/отправилась на рынок."
          ],
          [
            "Először zöldséget vettem: egy kiló burgonyát, fél kiló paradicsomot és két paprikát.",
            "Сначала купил(а) овощи: килограмм картофеля, полкилограмма помидоров и два перца."
          ],
          [
            "A sajtosnál megkóstoltam egy helyi sajtot.",
            "У продавца сыра попробовал(а) местный сыр."
          ],
          [
            "Nagyon ízlett, így abból is vettem húsz dekát.",
            "Он мне очень понравился, поэтому купил(а) ещё двести граммов этого сыра."
          ],
          [
            "Délben a barátnőmmel egy étteremben ebédeltünk.",
            "В полдень мы с подругой пообедали в ресторане."
          ],
          [
            "Ő zöldséglevest rendelt, én rántott halat kértem rizzsel.",
            "Она заказала овощной суп, а я попросил(а) рыбу в панировке с рисом."
          ],
          [
            "A pincér megkérdezte, kérünk-e desszertet.",
            "Официант спросил, хотим ли мы десерт."
          ],
          [
            "Mivel már jóllaktunk, csak két kávét rendeltünk.",
            "Поскольку мы уже наелись, заказали только два кофе."
          ],
          [
            "Fizetéskor külön számlát kértünk.",
            "При оплате попросили отдельные счета."
          ],
          [
            "Hazafelé még kenyeret is vásároltam.",
            "По дороге домой я купил(а) ещё хлеб."
          ],
          [
            "Este a vendégeimmel együtt készítettük el a vacsorát.",
            "Вечером мы вместе с гостями приготовили ужин."
          ]
        ],
        "q": "Что купил рассказчик по дороге домой?",
        "options": [
          "Хлеб.",
          "Яблоки.",
          "Молоко."
        ],
        "answer": 0
      },
      "composition": [
        "Заказ в ресторане",
        "Составьте диалог в ресторане: заказ, напиток, оплата.",
        "Kérek … / Ezt … / Külön …"
      ],
      "min": 5
    },
    "translations": [
      "Что желаете?",
      "Мне этот суп, пожалуйста.",
      "Хотите также десерт?",
      "Нет, спасибо. Мы хотели бы заплатить отдельно."
    ],
    "check": {
      "q": "Ezt a levest ___. (én)",
      "a": [
        "kérem",
        "kérek",
        "kérsz"
      ],
      "ok": 0,
      "why": "Ezt a levest — определённое дополнение: kérem."
    },
    "writingTranslations": [
      "Мне, пожалуйста, …",
      "Это …",
      "Отдельно …"
    ],
    "choiceTranslations": [
      "я прошу (определённое)",
      "я прошу (неопределённое)",
      "ты просишь"
    ]
  },
  {
    "id": "city-village",
    "hu": "Város és falu összehasonlítása",
    "lesson": {
      "title": "Город и деревня",
      "goal": "Сравните два места и обоснуйте мнение.",
      "bridge": "Повторите знакомые слова и конструкции.",
      "words": [
        "település",
        "munkalehetőség",
        "forgalom",
        "előny",
        "hátrány",
        "megoldás"
      ],
      "extra": [
        [
          "település",
          "населённый пункт",
          "Kis településen lakom.",
          "Я живу в небольшом населённом пункте."
        ],
        [
          "munkalehetőség",
          "возможность трудоустройства",
          "Több a munkalehetőség.",
          "Возможностей для работы больше."
        ],
        [
          "forgalom",
          "движение транспорта",
          "Nagy a forgalom.",
          "Движение интенсивное."
        ],
        [
          "előny",
          "преимущество",
          "Ez nagy előny.",
          "Это большое преимущество."
        ],
        [
          "hátrány",
          "недостаток",
          "A zaj hátrány.",
          "Шум — недостаток."
        ],
        [
          "megoldás",
          "решение",
          "Ez a legjobb megoldás.",
          "Это лучшее решение."
        ]
      ],
      "grammar": [
        "Степени сравнения · jobb, több, legjobb",
        "Сравнительная степень образуется с -bb; особые формы jó → jobb, sok → több. Превосходная степень: legjobb. Sokkal усиливает сравнение.",
        "A falu csendesebb, mint a város. — Itt sokkal jobb a levegő."
      ],
      "grammarTable": [
        [
          "A falu csendesebb, mint a város.",
          "Деревня тише города.",
          "-bb + mint"
        ],
        [
          "Itt sokkal jobb a levegő.",
          "Здесь воздух гораздо лучше.",
          "jó → jobb"
        ],
        [
          "Ez a legjobb megoldás.",
          "Это лучшее решение.",
          "leg- + jobb"
        ]
      ],
      "preparation": [
        [
          "A falu csendesebb, mint a város.",
          "Деревня тише города.",
          "-bb + mint"
        ],
        [
          "Itt sokkal jobb a levegő.",
          "Здесь воздух гораздо лучше.",
          "jó → jobb"
        ],
        [
          "Ez a legjobb megoldás.",
          "Это лучшее решение.",
          "leg- + jobb"
        ]
      ],
      "dialogue": [
        "Hol szeretnél élni?",
        "Egy faluban, mert csendesebb.",
        "És mi a hátránya?",
        "Ritkábban jár a busz."
      ],
      "reading": {
        "lines": [
          [
            "Három éve Budapesten éltem, de tavaly egy kisebb településre költöztem.",
            "Три года назад я жил(а) в Будапеште, но в прошлом году переехал(а) в населённый пункт поменьше."
          ],
          [
            "A fővárosban sokkal több a munkalehetőség, és a tömegközlekedés is kényelmesebb.",
            "В столице гораздо больше возможностей для работы, и общественный транспорт удобнее."
          ],
          [
            "A lakások viszont drágábbak, az utcák pedig zajosabbak.",
            "Однако квартиры дороже, а улицы шумнее."
          ],
          [
            "A faluban olcsóbb a lakhatás, tisztább a levegő és közelebb van a természet.",
            "В деревне жильё дешевле, воздух чище, а природа ближе."
          ],
          [
            "Reggel madárhangra ébredek, este nyugodtan sétálhatok.",
            "Утром просыпаюсь под пение птиц, вечером могу спокойно гулять."
          ],
          [
            "Azonban a legközelebbi nagyobb üzlet tíz kilométerre van, és ritkábban jár a busz.",
            "Однако ближайший крупный магазин находится в десяти километрах, и автобус ходит реже."
          ],
          [
            "Hetente kétszer beutazom a városba dolgozni, a többi napon otthonról dolgozom.",
            "Два раза в неделю езжу в город на работу, в остальные дни работаю из дома."
          ],
          [
            "Számomra ez a legjobb megoldás.",
            "Для меня это лучшее решение."
          ],
          [
            "Aki szereti a kulturális programokat, annak valószínűleg a nagyváros megfelelőbb.",
            "Тем, кто любит культурные мероприятия, вероятно, больше подходит большой город."
          ],
          [
            "Szerintem nem az a fontos, hogy hol élünk, hanem az, hogy jól érezzük magunkat.",
            "По-моему, важно не то, где мы живём, а то, чтобы нам было хорошо."
          ]
        ],
        "q": "Какое преимущество деревни названо в тексте?",
        "options": [
          "Воздух чище.",
          "Рабочих мест больше.",
          "Автобус ходит чаще."
        ],
        "answer": 0
      },
      "composition": [
        "Город и деревня",
        "Сравните город и деревню, назовите два преимущества и один недостаток.",
        "Szerintem … / A város … / A falu …"
      ],
      "min": 5
    },
    "translations": [
      "Где ты хотел(а) бы жить?",
      "В деревне, потому что там тише.",
      "А в чём недостаток?",
      "Автобус ходит реже."
    ],
    "check": {
      "q": "Ez a ___ megoldás. (лучшее)",
      "a": [
        "legjobb",
        "jobb",
        "jó"
      ],
      "ok": 0,
      "why": "Превосходная степень jó — legjobb."
    },
    "writingTranslations": [
      "По-моему, …",
      "Город …",
      "Деревня …"
    ],
    "choiceTranslations": [
      "лучший",
      "лучше",
      "хороший"
    ]
  },
  {
    "id": "clothing-description",
    "hu": "Ruhák és tulajdonságok",
    "lesson": {
      "title": "Одежда и её описание",
      "goal": "Опишите одежду и скажите, подходит ли она.",
      "bridge": "Повторите знакомые слова и конструкции.",
      "words": [
        "csizma",
        "csíkos",
        "egyszínű",
        "bő",
        "árcédula",
        "blokk"
      ],
      "extra": [
        [
          "csizma",
          "сапоги",
          "Meleg csizmát keresek.",
          "Я ищу тёплые сапоги."
        ],
        [
          "csíkos",
          "полосатый",
          "Csíkos inget viselek.",
          "Я ношу полосатую рубашку."
        ],
        [
          "egyszínű",
          "однотонный",
          "Egyszínű pólót kérek.",
          "Мне однотонную футболку."
        ],
        [
          "bő",
          "свободный",
          "Ez a nadrág túl bő.",
          "Эти брюки слишком свободные."
        ],
        [
          "árcédula",
          "ценник",
          "Hol az árcédula?",
          "Где ценник?"
        ],
        [
          "blokk",
          "кассовый чек",
          "Megvan a blokk.",
          "Чек сохранился."
        ]
      ],
      "grammar": [
        "Прилагательное во множественном числе · Melléknév többes számban",
        "Перед существительным прилагательное не получает множественное окончание: kék kabátok. В роли сказуемого: A kabátok kékek. Jól áll neked — тебе идёт.",
        "Kék kabátokat keresek. — A kabátok kékek."
      ],
      "grammarTable": [
        [
          "Kék kabátokat keresek.",
          "Я ищу синие пальто.",
          "прилагательное перед существительным"
        ],
        [
          "A kabátok kékek.",
          "Пальто синие.",
          "сказуемое во множественном числе"
        ],
        [
          "Ez a szín jól áll neked.",
          "Этот цвет тебе идёт.",
          "jól áll + -nak/-nek"
        ]
      ],
      "preparation": [
        [
          "Kék kabátokat keresek.",
          "Я ищу синие пальто.",
          "прилагательное перед существительным"
        ],
        [
          "A kabátok kékek.",
          "Пальто синие.",
          "сказуемое во множественном числе"
        ],
        [
          "Ez a szín jól áll neked.",
          "Этот цвет тебе идёт.",
          "jól áll + -nak/-nek"
        ]
      ],
      "dialogue": [
        "Milyen színű kabátot keresel?",
        "Sötétkéket szeretnék.",
        "Ez jól áll neked.",
        "Felpróbálom, köszönöm."
      ],
      "reading": {
        "lines": [
          [
            "Közeledik a tél, ezért szombaton elmentem egy ruhaboltba.",
            "Приближается зима, поэтому в субботу я пошёл/пошла в магазин одежды."
          ],
          [
            "Meleg kabátot és kényelmes csizmát kerestem.",
            "Искал(а) тёплое пальто и удобные сапоги."
          ],
          [
            "Az eladó először egy fekete kabátot mutatott.",
            "Продавец сначала показал чёрное пальто."
          ],
          [
            "Felpróbáltam, de túl szűk volt a vállamnál.",
            "Я примерил(а) его, но оно оказалось слишком тесным в плечах."
          ],
          [
            "Egy nagyobb, sötétkék kabát sokkal jobban állt rajtam.",
            "Тёмно-синее пальто большего размера сидело на мне гораздо лучше."
          ],
          [
            "Megnéztem az árcédulát: a kabát eredetileg harmincezer forintba került, most azonban húsz százalékkal olcsóbb volt.",
            "Я посмотрел(а) на ценник: первоначально пальто стоило тридцать тысяч форинтов, но теперь было на двадцать процентов дешевле."
          ],
          [
            "A csizmából nem volt megfelelő méret, ezért azt nem vettem meg.",
            "Сапог подходящего размера не было, поэтому я их не купил(а)."
          ],
          [
            "Fizetés előtt megkérdeztem, hogy kicserélhetem-e a kabátot, ha mégsem tetszik.",
            "Перед оплатой спросил(а), можно ли обменять пальто, если оно всё-таки мне не понравится."
          ],
          [
            "Az eladó szerint harminc napon belül visszavihetem, ha megvan a blokk és a kabátot nem hordtam.",
            "По словам продавца, его можно вернуть в течение тридцати дней, если сохранился чек и пальто не носили."
          ],
          [
            "Végül elégedetten mentem haza.",
            "В итоге я вернулся/вернулась домой довольным/довольной."
          ]
        ],
        "q": "Какое пальто искал рассказчик?",
        "options": [
          "Тёплое зимнее.",
          "Лёгкое летнее.",
          "Дождевик."
        ],
        "answer": 0
      },
      "composition": [
        "Одежда и её описание",
        "Опишите три предмета одежды и объясните свой выбор.",
        "A kabát … / A cipők … / Jól áll …"
      ],
      "min": 5
    },
    "translations": [
      "Пальто какого цвета ты ищешь?",
      "Я хотел(а) бы тёмно-синее.",
      "Это тебе идёт.",
      "Я примерю, спасибо."
    ],
    "check": {
      "q": "A kabátok ___. (синие)",
      "a": [
        "kékek",
        "kék",
        "kéket"
      ],
      "ok": 0,
      "why": "Прилагательное-сказуемое согласуется с множественным числом: kékek."
    },
    "writingTranslations": [
      "Пальто …",
      "Обувь …",
      "Идёт …"
    ],
    "choiceTranslations": [
      "синие",
      "синий",
      "синий (вин. падеж)"
    ]
  },
  {
    "id": "hotel-planning",
    "hu": "Szállásfoglalás",
    "lesson": {
      "title": "Бронирование жилья",
      "goal": "Уточните условия проживания и длительность поездки.",
      "bridge": "Повторите знакомые слова и конструкции.",
      "words": [
        "szállás",
        "foglalás",
        "kétágyas szoba",
        "éjszaka",
        "tartalmaz",
        "visszaigazolás"
      ],
      "extra": [
        [
          "szállás",
          "жильё на время поездки",
          "Szállást keresünk.",
          "Мы ищем жильё."
        ],
        [
          "foglalás",
          "бронирование",
          "Megvan a foglalás.",
          "Бронь подтверждена."
        ],
        [
          "kétágyas szoba",
          "двухместный номер",
          "Kétágyas szobát kérek.",
          "Мне двухместный номер."
        ],
        [
          "éjszaka",
          "ночь",
          "Két éjszakára maradunk.",
          "Мы остаёмся на две ночи."
        ],
        [
          "tartalmaz",
          "включать",
          "Az ár tartalmazza a reggelit.",
          "Цена включает завтрак."
        ],
        [
          "visszaigazolás",
          "подтверждение",
          "Megkaptam a visszaigazolást.",
          "Я получил(а) подтверждение."
        ]
      ],
      "grammar": [
        "На какой срок? · -ra/-re",
        "Для запланированной длительности: három napra, két éjszakára. Для цены или услуги: a reggeli benne van az árban; a parkolásért külön fizetünk.",
        "Három napra utazunk. — Két éjszakára foglalok szobát."
      ],
      "grammarTable": [
        [
          "Három napra utazunk.",
          "Мы едем на три дня.",
          "-ra"
        ],
        [
          "Két éjszakára foglalok szobát.",
          "Я бронирую номер на две ночи.",
          "-ra"
        ],
        [
          "A parkolásért külön fizetünk.",
          "За парковку платим отдельно.",
          "-ért — за"
        ]
      ],
      "preparation": [
        [
          "Három napra utazunk.",
          "Мы едем на три дня.",
          "-ra"
        ],
        [
          "Két éjszakára foglalok szobát.",
          "Я бронирую номер на две ночи.",
          "-ra"
        ],
        [
          "A parkolásért külön fizetünk.",
          "За парковку платим отдельно.",
          "-ért — за"
        ]
      ],
      "dialogue": [
        "Van szabad kétágyas szobájuk?",
        "Igen. Hány éjszakára?",
        "Két éjszakára. Az ár tartalmazza a reggelit?",
        "Igen, tartalmazza."
      ],
      "reading": {
        "lines": [
          [
            "Jövő hónapban három napra Pécsre utazunk a férjemmel.",
            "В следующем месяце мы с мужем поедем на три дня в Печ."
          ],
          [
            "Már lefoglaltunk egy kétágyas szobát a belváros közelében.",
            "Мы уже забронировали двухместный номер недалеко от центра."
          ],
          [
            "A szállás ára tartalmazza a reggelit, de a parkolásért külön kell fizetni.",
            "В стоимость проживания входит завтрак, но за парковку нужно платить отдельно."
          ],
          [
            "Vonattal szeretnénk utazni, mert így kényelmesebb, és nem kell parkolóhelyet keresnünk.",
            "Хотим ехать на поезде, потому что так удобнее и не нужно искать парковочное место."
          ],
          [
            "A jegyeket holnap fogjuk megvenni az interneten.",
            "Билеты купим завтра в интернете."
          ],
          [
            "Pénteken délután érkezünk, és vasárnap este indulunk haza.",
            "Приедем в пятницу днём, а в воскресенье вечером отправимся домой."
          ],
          [
            "Szombaton megnézzük a belvárost, meglátogatunk egy múzeumot, majd egy helyi étteremben vacsorázunk.",
            "В субботу осмотрим центр города, посетим музей, затем поужинаем в местном ресторане."
          ],
          [
            "Ha jó idő lesz, vasárnap kirándulunk a Mecsekben.",
            "Если будет хорошая погода, в воскресенье отправимся на прогулку в горы Мечек."
          ],
          [
            "Ha esik az eső, inkább egy kiállítást nézünk meg.",
            "Если пойдёт дождь, лучше посетим выставку."
          ],
          [
            "Indulás előtt összecsomagoljuk a ruháinkat, és ellenőrizzük a foglalás visszaigazolását.",
            "Перед отъездом упакуем одежду и проверим подтверждение бронирования."
          ],
          [
            "Már nagyon várjuk az utazást.",
            "Мы уже очень ждём поездки."
          ]
        ],
        "q": "Что они ещё не купили?",
        "options": [
          "Билет на поезд.",
          "Проживание.",
          "Пальто."
        ],
        "answer": 0
      },
      "composition": [
        "Бронирование жилья",
        "Напишите запрос в гостиницу: даты, число гостей, завтрак.",
        "Szobát foglalok … / Az ár … / Pénteken …"
      ],
      "min": 5
    },
    "translations": [
      "У вас есть свободный двухместный номер?",
      "Да. На сколько ночей?",
      "На две ночи. Цена включает завтрак?",
      "Да, включает."
    ],
    "check": {
      "q": "Két éjszaká___ foglalok szobát.",
      "a": [
        "ra",
        "ból",
        "ban"
      ],
      "ok": 0,
      "why": "-ra показывает планируемую длительность."
    },
    "writingTranslations": [
      "Я бронирую номер …",
      "Цена …",
      "В пятницу …"
    ],
    "choiceTranslations": [
      "на (срок)",
      "из",
      "в"
    ]
  },
  {
    "id": "unexpected-meeting",
    "hu": "Találkozás és időviszonyok",
    "lesson": {
      "title": "Неожиданная встреча",
      "goal": "Расскажите, когда произошло событие и сколько времени оно продолжается.",
      "bridge": "Повторите знакомые слова и конструкции.",
      "words": [
        "váratlan",
        "ismerős",
        "ezelőtt",
        "azóta",
        "egymásnak",
        "véletlenül"
      ],
      "extra": [
        [
          "váratlan",
          "неожиданный",
          "Váratlan találkozás volt.",
          "Это была неожиданная встреча."
        ],
        [
          "ismerős",
          "знакомый",
          "Egy ismerőssel találkoztam.",
          "Я встретился(-ась) со знакомым."
        ],
        [
          "ezelőtt",
          "назад",
          "Két éve érkeztem, azaz két évvel ezelőtt.",
          "Я приехал(а) два года назад."
        ],
        [
          "azóta",
          "с тех пор",
          "Azóta itt élek.",
          "С тех пор я живу здесь."
        ],
        [
          "egymásnak",
          "друг другу",
          "Írunk egymásnak.",
          "Мы пишем друг другу."
        ],
        [
          "véletlenül",
          "случайно",
          "Véletlenül találkoztunk.",
          "Мы случайно встретились."
        ]
      ],
      "grammar": [
        "Как давно? · ezelőtt и -ja/-je",
        "Öt évvel ezelőtt указывает на событие в прошлом; öt éve itt élek — продолжающееся действие. Azóta — с тех пор.",
        "Két évvel ezelőtt érkeztem. — Két éve itt élek."
      ],
      "grammarTable": [
        [
          "Két évvel ezelőtt érkeztem.",
          "Я приехал(а) два года назад.",
          "событие"
        ],
        [
          "Két éve itt élek.",
          "Я живу здесь уже два года.",
          "продолжающееся действие"
        ],
        [
          "Azóta tanulok magyarul.",
          "С тех пор я учу венгерский.",
          "azóta"
        ]
      ],
      "preparation": [
        [
          "Két évvel ezelőtt érkeztem.",
          "Я приехал(а) два года назад.",
          "событие"
        ],
        [
          "Két éve itt élek.",
          "Я живу здесь уже два года.",
          "продолжающееся действие"
        ],
        [
          "Azóta tanulok magyarul.",
          "С тех пор я учу венгерский.",
          "azóta"
        ]
      ],
      "dialogue": [
        "Mióta élsz itt?",
        "Fél éve.",
        "Mikor érkeztél?",
        "Fél évvel ezelőtt."
      ],
      "reading": {
        "lines": [
          [
            "Múlt pénteken, amikor hazafelé mentem a munkából, a buszmegállóban megláttam egy ismerős arcot.",
            "В прошлую пятницу, когда я возвращался/возвращалась домой с работы, на автобусной остановке я увидел(а) знакомое лицо."
          ],
          [
            "Andrej volt az, egy régi kollégám, akivel öt évvel ezelőtt együtt dolgoztam.",
            "Это был Андрей, мой бывший коллега, с которым я работал(а) пять лет назад."
          ],
          [
            "Először nem ismert meg, mert azóta megváltozott a frizurám.",
            "Сначала он меня не узнал, потому что с тех пор моя причёска изменилась."
          ],
          [
            "Amikor bemutatkoztam, nagyon megörült.",
            "Когда я представился/представилась, он очень обрадовался."
          ],
          [
            "Kiderült, hogy fél éve Magyarországon él, és egy közeli cégnél dolgozik.",
            "Оказалось, что он уже полгода живёт в Венгрии и работает в компании неподалёку."
          ],
          [
            "Beültünk egy kávézóba, ahol elmeséltük egymásnak, mi történt velünk az elmúlt években.",
            "Мы зашли в кафе, где рассказали друг другу, что произошло с нами за последние годы."
          ],
          [
            "Andrej közben sokat tanult magyarul, de még nehezen érti a gyors beszédet.",
            "Андрей за это время много занимался венгерским, но пока с трудом понимает быструю речь."
          ],
          [
            "Megbeszéltük, hogy vasárnap találkozunk, és együtt gyakoroljuk a nyelvet.",
            "Мы договорились встретиться в воскресенье и вместе практиковать язык."
          ],
          [
            "Telefonszámot cseréltünk, aztán hazamentem.",
            "Обменялись номерами телефонов, затем я отправился/отправилась домой."
          ],
          [
            "Jó érzés volt újra látni egy régi barátot.",
            "Было приятно снова увидеть старого друга."
          ]
        ],
        "q": "Где они разговаривали?",
        "options": [
          "В кафе.",
          "На работе.",
          "В поезде."
        ],
        "answer": 0
      },
      "composition": [
        "Неожиданная встреча",
        "Расскажите о встрече со старым знакомым.",
        "Két éve … / Azóta … / Múlt pénteken …"
      ],
      "min": 5
    },
    "translations": [
      "Как давно ты здесь живёшь?",
      "Полгода.",
      "Когда ты приехал(а)?",
      "Полгода назад."
    ],
    "check": {
      "q": "Két évvel ___ érkeztem. (два года назад)",
      "a": [
        "ezelőtt",
        "óta",
        "múlva"
      ],
      "ok": 0,
      "why": "Ezelőtt обозначает момент в прошлом."
    },
    "writingTranslations": [
      "Уже два года …",
      "С тех пор …",
      "В прошлую пятницу …"
    ],
    "choiceTranslations": [
      "назад",
      "с (начального момента)",
      "через"
    ]
  },
  {
    "id": "life-experience",
    "hu": "Élettapasztalat és eredmény",
    "lesson": {
      "title": "Жизненный опыт",
      "goal": "Расскажите о том, что уже сделали и чего ещё не пробовали.",
      "bridge": "Повторите знакомые слова и конструкции.",
      "words": [
        "élettapasztalat",
        "eleinte",
        "önállóan",
        "magabiztos",
        "eddig",
        "siker"
      ],
      "extra": [
        [
          "élettapasztalat",
          "жизненный опыт",
          "Fontos az élettapasztalat.",
          "Жизненный опыт важен."
        ],
        [
          "eleinte",
          "поначалу",
          "Eleinte nehéz volt.",
          "Поначалу было трудно."
        ],
        [
          "önállóan",
          "самостоятельно",
          "Önállóan tanulok.",
          "Я учусь самостоятельно."
        ],
        [
          "magabiztos",
          "уверенный",
          "Magabiztosabb vagyok.",
          "Я увереннее."
        ],
        [
          "eddig",
          "до сих пор",
          "Eddig két könyvet olvastam el.",
          "До сих пор я прочитал(а) две книги."
        ],
        [
          "siker",
          "успех",
          "Örülök a sikernek.",
          "Я рад(а) успеху."
        ]
      ],
      "grammar": [
        "Уже, ещё, ещё ни разу · már, még, még soha",
        "Для жизненного опыта в венгерском используется прошедшее время. Már — уже; még nem — ещё не; még soha nem — ещё ни разу не. Eddig — до настоящего момента.",
        "Már jártam Pécsen. — Még nem voltam Egerben."
      ],
      "grammarTable": [
        [
          "Már jártam Pécsen.",
          "Я уже побывал(а) в Пече.",
          "már"
        ],
        [
          "Még nem voltam Egerben.",
          "Я ещё не был(а) в Эгере.",
          "még nem"
        ],
        [
          "Még soha nem voltam Debrecenben.",
          "Я ещё ни разу не был(а) в Дебрецене.",
          "még soha nem"
        ]
      ],
      "preparation": [
        [
          "Már jártam Pécsen.",
          "Я уже побывал(а) в Пече.",
          "már"
        ],
        [
          "Még nem voltam Egerben.",
          "Я ещё не был(а) в Эгере.",
          "még nem"
        ],
        [
          "Még soha nem voltam Debrecenben.",
          "Я ещё ни разу не был(а) в Дебрецене.",
          "még soha nem"
        ]
      ],
      "dialogue": [
        "Jártál már Pécsen?",
        "Igen, tavaly jártam ott.",
        "És Debrecenben?",
        "Ott még soha nem voltam."
      ],
      "reading": {
        "lines": [
          [
            "Amikor három évvel ezelőtt Magyarországra költöztem, még alig beszéltem magyarul.",
            "Когда три года назад я переехал(а) в Венгрию, я ещё почти не говорил(а) по-венгерски."
          ],
          [
            "Az első hónapokban nehéz volt egyedül ügyeket intéznem.",
            "В первые месяцы было трудно самостоятельно решать разные вопросы."
          ],
          [
            "Azóta rendszeresen járok nyelvórára, és egyre magabiztosabban beszélek.",
            "С тех пор я регулярно хожу на языковые занятия и говорю всё увереннее."
          ],
          [
            "Már jártam Pécsen, Egerben és Szegeden, de Debrecenben még soha nem voltam.",
            "Я уже побывал(а) в Пече, Эгере и Сегеде, но в Дебрецене ещё ни разу не был(а)."
          ],
          [
            "Tavaly először készítettem halászlevet a magyar barátaimmal.",
            "В прошлом году я впервые приготовил(а) венгерский рыбный суп с венгерскими друзьями."
          ],
          [
            "Eleinte féltem, hogy túl csípős lesz, de végül nagyon ízlett.",
            "Сначала боялся/боялась, что он будет слишком острым, но в итоге он мне очень понравился."
          ],
          [
            "A munkahelyemen is sok új szót tanultam.",
            "На работе я тоже выучил(а) много новых слов."
          ],
          [
            "Eddig két magyar könyvet olvastam el, bár néha még szükségem van szótárra.",
            "К настоящему моменту я прочитал(а) две венгерские книги, хотя иногда ещё нужен словарь."
          ],
          [
            "A legnagyobb sikerem az volt, amikor egyedül intéztem el egy hivatalos ügyet magyarul.",
            "Моим самым большим успехом было то, что я самостоятельно решил(а) официальный вопрос на венгерском."
          ],
          [
            "Most szeretnék nyelvvizsgát tenni.",
            "Теперь хочу сдать языковой экзамен."
          ],
          [
            "Tudom, hogy ehhez még sokat kell gyakorolnom, de büszke vagyok arra, amit eddig elértem.",
            "Знаю, что для этого ещё нужно много практиковаться, но горжусь тем, чего уже достиг(ла)."
          ]
        ],
        "q": "Где рассказчик ещё не бывал?",
        "options": [
          "В Дебрецене.",
          "В Венгрии.",
          "В нескольких городах."
        ],
        "answer": 0
      },
      "composition": [
        "Жизненный опыт",
        "Расскажите о трёх достижениях и двух планах.",
        "Már … / Még nem … / Eddig …"
      ],
      "min": 5
    },
    "translations": [
      "Ты уже бывал(а) в Пече?",
      "Да, я был(а) там в прошлом году.",
      "А в Дебрецене?",
      "Там я ещё ни разу не был(а)."
    ],
    "check": {
      "q": "Még soha ___ voltam ott.",
      "a": [
        "nem",
        "igen",
        "már"
      ],
      "ok": 0,
      "why": "В отрицательном предложении со soha требуется nem."
    },
    "writingTranslations": [
      "Уже …",
      "Ещё не …",
      "До сих пор …"
    ],
    "choiceTranslations": [
      "не",
      "да",
      "уже"
    ]
  }
]);
  // Original A2 lessons 35–46; preserve all existing progress indices.
  units.push(...[
  {
    "id": "library",
    "hu": "Könyvtár és kölcsönzés",
    "lesson": {
      "title": "В библиотеке",
      "goal": "Узнайте, на какой срок можно взять книгу.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "könyvtár",
        "kölcsönöz",
        "határidő",
        "olvasójegy",
        "visszahoz",
        "hosszabbít"
      ],
      "extra": [
        [
          "könyvtár",
          "библиотека",
          "Könyvtárba járok.",
          "Я хожу в библиотеку."
        ],
        [
          "kölcsönöz",
          "брать напрокат",
          "Könyvet kölcsönzök.",
          "Я беру книгу в библиотеке."
        ],
        [
          "határidő",
          "крайний срок",
          "Közeledik a határidő.",
          "Приближается крайний срок."
        ],
        [
          "olvasójegy",
          "читательский билет",
          "Van olvasójegyem.",
          "У меня есть читательский билет."
        ],
        [
          "visszahoz",
          "приносить обратно",
          "Holnap visszahozom a könyvet.",
          "Завтра я верну книгу."
        ],
        [
          "hosszabbít",
          "продлевать",
          "Meghosszabbítom a határidőt.",
          "Я продлю срок."
        ]
      ],
      "grammar": [
        "Вопросы meddig? и mikorra?",
        "Meddig? — до какого времени; mikorra? — к какому сроку. -ig обозначает конечный срок.",
        "Péntekig nálam lehet a könyv. — Péntekre visszahozom."
      ],
      "grammarTable": [
        [
          "Péntekig nálam lehet a könyv.",
          "Книга может оставаться у меня до пятницы.",
          "-ig"
        ],
        [
          "Péntekre visszahozom.",
          "Я верну её к пятнице.",
          "-re"
        ],
        [
          "Két hétre kölcsönzöm ki.",
          "Я беру её на две недели.",
          "-re — срок"
        ]
      ],
      "preparation": [
        [
          "Péntekig nálam lehet a könyv.",
          "Книга может оставаться у меня до пятницы.",
          "-ig"
        ],
        [
          "Péntekre visszahozom.",
          "Я верну её к пятнице.",
          "-re"
        ],
        [
          "Két hétre kölcsönzöm ki.",
          "Я беру её на две недели.",
          "-re — срок"
        ]
      ],
      "dialogue": [
        "Meddig lehet nálam a könyv?",
        "Két hétig.",
        "Meghosszabbíthatom a határidőt?",
        "Igen, érdeklődjön a lejárat előtt!"
      ],
      "reading": {
        "lines": [
          [
            "Júlia kedden beiratkozott a könyvtárba.",
            "Во вторник Юлия записалась в библиотеку."
          ],
          [
            "Két könyvet választott, egy regényt és egy útikönyvet.",
            "Она выбрала две книги: роман и путеводитель."
          ],
          [
            "A könyvtáros szerint két hétig tarthatja magánál őket.",
            "По словам библиотекаря, она может держать их у себя две недели."
          ],
          [
            "Júlia az útikönyvet már péntekre visszahozza.",
            "Путеводитель Юлия вернёт уже к пятнице."
          ],
          [
            "A regényhez több időre van szüksége.",
            "На роман ей нужно больше времени."
          ],
          [
            "Megkérdezi, hogy meghosszabbíthatja-e a határidőt.",
            "Она спрашивает, можно ли продлить срок."
          ]
        ],
        "q": "Какую книгу Юлия вернёт к пятнице?",
        "options": [
          "Путеводитель.",
          "Роман.",
          "Обе книги."
        ],
        "answer": 0
      },
      "composition": [
        "В библиотеке",
        "Напишите, какую книгу хотите взять, на какой срок и когда вернёте её.",
        "Kölcsönzök … / Péntekig … / Szeretném …"
      ],
      "min": 5
    },
    "translations": [
      "До какого срока книга может быть у меня?",
      "Две недели.",
      "Могу я продлить срок?",
      "Да, уточните это до истечения срока."
    ],
    "check": {
      "q": "Péntek___ nálam lehet a könyv. (до пятницы)",
      "a": [
        "ig",
        "re",
        "től"
      ],
      "ok": 0,
      "why": "Конечный срок выражается -ig."
    },
    "writingTranslations": [
      "Я беру …",
      "До пятницы …",
      "Я хотел(а) бы …"
    ],
    "choiceTranslations": [
      "до",
      "к",
      "с"
    ]
  },
  {
    "id": "weather-change",
    "hu": "Időjárás és programváltozás",
    "lesson": {
      "title": "Погода и изменение планов",
      "goal": "Объясните изменение планов из-за погоды.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "előrejelzés",
        "zápor",
        "szél",
        "elmarad",
        "helyette",
        "esernyő"
      ],
      "extra": [
        [
          "előrejelzés",
          "прогноз",
          "Megnézem az előrejelzést.",
          "Я посмотрю прогноз."
        ],
        [
          "zápor",
          "ливень",
          "Délután zápor lesz.",
          "Днём будет ливень."
        ],
        [
          "szél",
          "ветер",
          "Erős a szél.",
          "Ветер сильный."
        ],
        [
          "elmarad",
          "отменяться",
          "Elmarad a program.",
          "Мероприятие отменяется."
        ],
        [
          "helyette",
          "вместо этого",
          "Helyette olvasunk.",
          "Вместо этого мы читаем."
        ],
        [
          "esernyő",
          "зонт",
          "Viszek esernyőt.",
          "Я возьму зонт."
        ]
      ],
      "grammar": [
        "Miatt и ezért",
        "Miatt — послелог со значением причины; ezért связывает причину со следствием. A szél miatt — из-за ветра.",
        "Az eső miatt otthon maradunk. — Esik az eső, ezért otthon maradunk."
      ],
      "grammarTable": [
        [
          "Az eső miatt otthon maradunk.",
          "Из-за дождя мы останемся дома.",
          "существительное + miatt"
        ],
        [
          "Esik az eső, ezért otthon maradunk.",
          "Идёт дождь, поэтому мы останемся дома.",
          "ezért"
        ],
        [
          "A szél miatt elmarad a program.",
          "Из-за ветра мероприятие отменяется.",
          "причина"
        ]
      ],
      "preparation": [
        [
          "Az eső miatt otthon maradunk.",
          "Из-за дождя мы останемся дома.",
          "существительное + miatt"
        ],
        [
          "Esik az eső, ezért otthon maradunk.",
          "Идёт дождь, поэтому мы останемся дома.",
          "ezért"
        ],
        [
          "A szél miatt elmarad a program.",
          "Из-за ветра мероприятие отменяется.",
          "причина"
        ]
      ],
      "dialogue": [
        "Miért nem megyünk a parkba?",
        "Az eső miatt.",
        "Menjünk inkább múzeumba!",
        "Jó ötlet, nézzük meg a nyitvatartást!"
      ],
      "reading": {
        "lines": [
          [
            "Anna és Dima szombatra szabadtéri programot terveztek.",
            "Анна и Дима запланировали мероприятие на открытом воздухе на субботу."
          ],
          [
            "Reggel megnézték az időjárás-előrejelzést.",
            "Утром они посмотрели прогноз погоды."
          ],
          [
            "Délutánra erős szelet és záport jeleztek.",
            "На вторую половину дня прогнозировали сильный ветер и ливень."
          ],
          [
            "A rossz idő miatt nem mennek a parkba.",
            "Из-за плохой погоды они не пойдут в парк."
          ],
          [
            "Helyette egy múzeumot látogatnak meg.",
            "Вместо этого они посетят музей."
          ],
          [
            "Este otthon főznek együtt.",
            "Вечером они вместе приготовят еду дома."
          ]
        ],
        "q": "Куда они пойдут вместо парка?",
        "options": [
          "В музей.",
          "На рынок.",
          "На стадион."
        ],
        "answer": 0
      },
      "composition": [
        "Погода и изменение планов",
        "Опишите изменение планов из-за погоды.",
        "Az időjárás … / A szél miatt … / Helyette …"
      ],
      "min": 5
    },
    "translations": [
      "Почему мы не идём в парк?",
      "Из-за дождя.",
      "Давай лучше пойдём в музей!",
      "Хорошая идея, посмотрим часы работы!"
    ],
    "check": {
      "q": "Az erős szél ___ elmarad a program.",
      "a": [
        "miatt",
        "után",
        "alatt"
      ],
      "ok": 0,
      "why": "Miatt выражает причину."
    },
    "writingTranslations": [
      "Погода …",
      "Из-за ветра …",
      "Вместо этого …"
    ],
    "choiceTranslations": [
      "из-за",
      "после",
      "во время"
    ]
  },
  {
    "id": "moving-home",
    "hu": "Költözés és helyragok",
    "lesson": {
      "title": "Переезд",
      "goal": "Опишите, куда и откуда переносят вещи.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "költözik",
        "doboz",
        "bútor",
        "szekrény",
        "pakol",
        "szállít"
      ],
      "extra": [
        [
          "költözik",
          "переезжать",
          "Új lakásba költözünk.",
          "Мы переезжаем в новую квартиру."
        ],
        [
          "doboz",
          "коробка",
          "A könyvek dobozban vannak.",
          "Книги в коробке."
        ],
        [
          "bútor",
          "мебель",
          "Nehéz a bútor.",
          "Мебель тяжёлая."
        ],
        [
          "szekrény",
          "шкаф",
          "A szekrény a falnál áll.",
          "Шкаф стоит у стены."
        ],
        [
          "pakol",
          "укладывать вещи",
          "Egész délelőtt pakolunk.",
          "Мы укладываем вещи всё утро."
        ],
        [
          "szállít",
          "перевозить",
          "A furgon bútort szállít.",
          "Фургон перевозит мебель."
        ]
      ],
      "grammar": [
        "Местные окончания · -hoz, -nál, -tól",
        "-hoz/-hez/-höz — направление к объекту; -nál/-nél — нахождение у объекта; -tól/-től — движение от объекта.",
        "Az ablakhoz teszem a széket. — A szék az ablaknál van."
      ],
      "grammarTable": [
        [
          "Az ablakhoz teszem a széket.",
          "Я ставлю стул к окну.",
          "hová?"
        ],
        [
          "A szék az ablaknál van.",
          "Стул у окна.",
          "hol?"
        ],
        [
          "Elviszem a széket az ablaktól.",
          "Я убираю стул от окна.",
          "honnan?"
        ]
      ],
      "preparation": [
        [
          "Az ablakhoz teszem a széket.",
          "Я ставлю стул к окну.",
          "hová?"
        ],
        [
          "A szék az ablaknál van.",
          "Стул у окна.",
          "hol?"
        ],
        [
          "Elviszem a széket az ablaktól.",
          "Я убираю стул от окна.",
          "honnan?"
        ]
      ],
      "dialogue": [
        "Hová tegyem a fotelt?",
        "Az ablakhoz, kérlek.",
        "És a lámpát?",
        "A fotel mellé."
      ],
      "reading": {
        "lines": [
          [
            "Olga és Pavel új lakásba költöznek.",
            "Ольга и Павел переезжают в новую квартиру."
          ],
          [
            "A könyveket dobozokba tették.",
            "Они сложили книги в коробки."
          ],
          [
            "A nappaliban még nincs minden a helyén.",
            "В гостиной ещё не всё на своих местах."
          ],
          [
            "Olga az ablakhoz teszi a fotelt.",
            "Ольга ставит кресло к окну."
          ],
          [
            "Pavel a falhoz tolja a szekrényt.",
            "Павел придвигает шкаф к стене."
          ],
          [
            "Estére elkészülnek, és teát isznak az új lakásban.",
            "К вечеру они закончат и выпьют чаю в новой квартире."
          ]
        ],
        "q": "Куда Ольга ставит кресло?",
        "options": [
          "К окну.",
          "К двери.",
          "На балкон."
        ],
        "answer": 0
      },
      "composition": [
        "Переезд",
        "Опишите расположение мебели и перемещение трёх предметов.",
        "A szekrény … / Az ablaknál … / A dobozokat …"
      ],
      "min": 5
    },
    "translations": [
      "Куда поставить кресло?",
      "К окну, пожалуйста.",
      "А лампу?",
      "Рядом с креслом."
    ],
    "check": {
      "q": "A fotel az ablak___ van. (у окна)",
      "a": [
        "nál",
        "hoz",
        "tól"
      ],
      "ok": 0,
      "why": "Hol? — где? Суффикс -nál обозначает местонахождение у объекта."
    },
    "writingTranslations": [
      "Шкаф …",
      "У окна …",
      "Коробки …"
    ],
    "choiceTranslations": [
      "у",
      "к",
      "от"
    ]
  },
  {
    "id": "course-enrolment",
    "hu": "Tanfolyamra jelentkezés",
    "lesson": {
      "title": "Запись на курсы",
      "goal": "Уточните расписание и условия курса.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "tanfolyam",
        "jelentkezik",
        "órarend",
        "csoport",
        "részvétel",
        "kezdő"
      ],
      "extra": [
        [
          "tanfolyam",
          "курсы",
          "Magyar tanfolyamra járok.",
          "Я хожу на курсы венгерского."
        ],
        [
          "jelentkezik",
          "записываться",
          "Jelentkezem a tanfolyamra.",
          "Я записываюсь на курсы."
        ],
        [
          "órarend",
          "расписание занятий",
          "Megnézem az órarendet.",
          "Я посмотрю расписание."
        ],
        [
          "csoport",
          "группа",
          "Kis csoportban tanulunk.",
          "Мы учимся в маленькой группе."
        ],
        [
          "részvétel",
          "участие",
          "Fontos a részvétel.",
          "Участие важно."
        ],
        [
          "kezdő",
          "начинающий",
          "Kezdő csoportot keresek.",
          "Я ищу группу для начинающих."
        ]
      ],
      "grammar": [
        "Управление глаголов · jelentkezik valamire",
        "Учите глагол вместе с окончанием: jelentkezik tanfolyamra, részt vesz tanfolyamon, érdeklődik valami iránt.",
        "Jelentkezem egy tanfolyamra. — Részt veszek a tanfolyamon."
      ],
      "grammarTable": [
        [
          "Jelentkezem egy tanfolyamra.",
          "Я записываюсь на курсы.",
          "-ra/-re"
        ],
        [
          "Részt veszek a tanfolyamon.",
          "Я участвую в занятиях.",
          "-on/-en/-ön"
        ],
        [
          "Érdeklődöm a tanfolyam iránt.",
          "Я интересуюсь курсами.",
          "iránt"
        ]
      ],
      "preparation": [
        [
          "Jelentkezem egy tanfolyamra.",
          "Я записываюсь на курсы.",
          "-ra/-re"
        ],
        [
          "Részt veszek a tanfolyamon.",
          "Я участвую в занятиях.",
          "-on/-en/-ön"
        ],
        [
          "Érdeklődöm a tanfolyam iránt.",
          "Я интересуюсь курсами.",
          "iránt"
        ]
      ],
      "dialogue": [
        "Szeretnék jelentkezni a magyar tanfolyamra.",
        "Melyik csoport érdekli?",
        "Az esti csoport.",
        "Rendben, elküldöm az órarendet."
      ],
      "reading": {
        "lines": [
          [
            "Dima szeretne többet beszélni magyarul.",
            "Дима хочет больше говорить по-венгерски."
          ],
          [
            "Ezért nyelvtanfolyamot keres a közelben.",
            "Поэтому он ищет языковые курсы поблизости."
          ],
          [
            "Talál egy esti csoportot, amely hétfőn és szerdán találkozik.",
            "Он находит вечернюю группу, которая занимается по понедельникам и средам."
          ],
          [
            "Munka után mindkét napon ráér.",
            "После работы он свободен в оба дня."
          ],
          [
            "E-mailben érdeklődik a tanfolyam iránt.",
            "Он спрашивает о курсах по электронной почте."
          ],
          [
            "A válasz után jelentkezik az esti csoportba.",
            "Получив ответ, он записывается в вечернюю группу."
          ]
        ],
        "q": "Когда занимается вечерняя группа?",
        "options": [
          "В понедельник и среду.",
          "Во вторник и пятницу.",
          "Каждое утро."
        ],
        "answer": 0
      },
      "composition": [
        "Запись на курсы",
        "Напишите короткое письмо с вопросами о языковых курсах.",
        "Jelentkezem … / Munka után … / Szeretnék …"
      ],
      "min": 5
    },
    "translations": [
      "Я хотел(а) бы записаться на курсы венгерского.",
      "Какая группа вас интересует?",
      "Вечерняя группа.",
      "Хорошо, я отправлю расписание."
    ],
    "check": {
      "q": "Részt veszek a tanfolyam___.",
      "a": [
        "on",
        "ra",
        "ból"
      ],
      "ok": 0,
      "why": "Глагол részt vesz требует определённого управления: részt vesz a tanfolyamon — участвует в занятиях."
    },
    "writingTranslations": [
      "Я записываюсь …",
      "После работы …",
      "Я хотел(а) бы …"
    ],
    "choiceTranslations": [
      "на (участие)",
      "на (направление)",
      "из"
    ]
  },
  {
    "id": "gift",
    "hu": "Ajándékvásárlás",
    "lesson": {
      "title": "Покупка подарка",
      "goal": "Выберите подарок и скажите, кому он предназначен.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "ajándék",
        "születésnap",
        "választ",
        "csomagol",
        "meglepetés",
        "átad"
      ],
      "extra": [
        [
          "ajándék",
          "подарок",
          "Ajándékot választok.",
          "Я выбираю подарок."
        ],
        [
          "születésnap",
          "день рождения",
          "Holnap van a születésnapja.",
          "Завтра его день рождения."
        ],
        [
          "választ",
          "выбирать",
          "Egy könyvet választok.",
          "Я выбираю книгу."
        ],
        [
          "csomagol",
          "упаковывать",
          "Becsomagolom az ajándékot.",
          "Я упакую подарок."
        ],
        [
          "meglepetés",
          "сюрприз",
          "Ez meglepetés lesz.",
          "Это будет сюрприз."
        ],
        [
          "átad",
          "вручать",
          "Este átadom az ajándékot.",
          "Вечером я вручу подарок."
        ]
      ],
      "grammar": [
        "Кому? · -nak/-nek",
        "-nak/-nek обозначает получателя: Annának veszek könyvet. Личные формы: nekem, neked, neki, nekünk, nektek, nekik.",
        "Annának veszek virágot. — Péternek adok egy könyvet."
      ],
      "grammarTable": [
        [
          "Annának veszek virágot.",
          "Я покупаю Анне цветы.",
          "получатель: -nak"
        ],
        [
          "Péternek adok egy könyvet.",
          "Я дарю Петеру книгу.",
          "-nek"
        ],
        [
          "Neki készítem a tortát.",
          "Я готовлю торт для него/неё.",
          "neki"
        ]
      ],
      "preparation": [
        [
          "Annának veszek virágot.",
          "Я покупаю Анне цветы.",
          "получатель: -nak"
        ],
        [
          "Péternek adok egy könyvet.",
          "Я дарю Петеру книгу.",
          "-nek"
        ],
        [
          "Neki készítem a tortát.",
          "Я готовлю торт для него/неё.",
          "neki"
        ]
      ],
      "dialogue": [
        "Kinek keres ajándékot?",
        "A barátomnak.",
        "Szeretné becsomagoltatni?",
        "Igen, köszönöm."
      ],
      "reading": {
        "lines": [
          [
            "Viktor születésnapja közeledik.",
            "Приближается день рождения Виктора."
          ],
          [
            "Liza ajándékot szeretne venni neki.",
            "Лиза хочет купить ему подарок."
          ],
          [
            "Viktor szeret főzni, ezért egy szakácskönyvet választ.",
            "Виктор любит готовить, поэтому она выбирает кулинарную книгу."
          ],
          [
            "A könyvet becsomagoltatja a boltban.",
            "Она просит упаковать книгу в магазине."
          ],
          [
            "A barátaiknak üzenetet küld a közös vacsoráról.",
            "Она отправляет друзьям сообщение о совместном ужине."
          ],
          [
            "Este átadja Viktornak a meglepetést.",
            "Вечером она вручает Виктору сюрприз."
          ]
        ],
        "q": "Что Лиза выбирает Виктору?",
        "options": [
          "Кулинарную книгу.",
          "Рубашку.",
          "Билет на поезд."
        ],
        "answer": 0
      },
      "composition": [
        "Покупка подарка",
        "Расскажите, кому и какой подарок вы выберете.",
        "A barátomnak … / Neki … / Este …"
      ],
      "min": 5
    },
    "translations": [
      "Для кого вы ищете подарок?",
      "Для моего друга.",
      "Хотите, чтобы мы упаковали?",
      "Да, спасибо."
    ],
    "check": {
      "q": "Péter___ veszek könyvet. (Петеру)",
      "a": [
        "nek",
        "től",
        "hez"
      ],
      "ok": 0,
      "why": "Получатель с -nek: Péternek."
    },
    "writingTranslations": [
      "Моему другу …",
      "Ему/ей …",
      "Вечером …"
    ],
    "choiceTranslations": [
      "кому",
      "от кого",
      "к кому"
    ]
  },
  {
    "id": "sports",
    "hu": "Sport és képességek",
    "lesson": {
      "title": "Спорт и способности",
      "goal": "Расскажите, что умеете и что можете делать.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "edzés",
        "úszik",
        "fut",
        "pálya",
        "tagság",
        "kezd"
      ],
      "extra": [
        [
          "edzés",
          "тренировка",
          "Ma edzésre megyek.",
          "Сегодня я иду на тренировку."
        ],
        [
          "úszik",
          "плавать",
          "Jól úszom.",
          "Я хорошо плаваю."
        ],
        [
          "fut",
          "бегать",
          "Reggel futok.",
          "Утром я бегаю."
        ],
        [
          "pálya",
          "площадка",
          "Szabad a pálya.",
          "Площадка свободна."
        ],
        [
          "tagság",
          "членство",
          "Van tagságom.",
          "У меня есть членство."
        ],
        [
          "kezd",
          "начинать",
          "Most kezdek sportolni.",
          "Я сейчас начинаю заниматься спортом."
        ]
      ],
      "grammar": [
        "Умение и возможность · tud, lehet, -hat/-het",
        "Tudok úszni — умею плавать; lehet úszni — можно плавать; úszhatok — могу плавать (возможность или разрешение).",
        "Tudok úszni. — Itt lehet úszni."
      ],
      "grammarTable": [
        [
          "Tudok úszni.",
          "Я умею плавать.",
          "умение"
        ],
        [
          "Itt lehet úszni.",
          "Здесь можно плавать.",
          "общая возможность"
        ],
        [
          "Ma úszhatok.",
          "Сегодня я могу поплавать.",
          "личная возможность"
        ]
      ],
      "preparation": [
        [
          "Tudok úszni.",
          "Я умею плавать.",
          "умение"
        ],
        [
          "Itt lehet úszni.",
          "Здесь можно плавать.",
          "общая возможность"
        ],
        [
          "Ma úszhatok.",
          "Сегодня я могу поплавать.",
          "личная возможность"
        ]
      ],
      "dialogue": [
        "Tudsz úszni?",
        "Igen, de lassan úszom.",
        "Itt este is lehet úszni?",
        "Nézzük meg a nyitvatartást!"
      ],
      "reading": {
        "lines": [
          [
            "Makszim munka után sportolni szeretne.",
            "Максим хочет заниматься спортом после работы."
          ],
          [
            "A közelben van egy uszoda és egy futópálya.",
            "Поблизости есть бассейн и беговая дорожка."
          ],
          [
            "Makszim tud úszni, de ritkán jár uszodába.",
            "Максим умеет плавать, но редко ходит в бассейн."
          ],
          [
            "Megkérdezi, hogy este is lehet-e úszni.",
            "Он спрашивает, можно ли плавать вечером."
          ],
          [
            "A pénztárnál megveszi a belépőjegyet.",
            "В кассе он покупает входной билет."
          ],
          [
            "A következő héten a barátjával is eljön.",
            "На следующей неделе он придёт и со своим другом."
          ]
        ],
        "q": "Какой вид спорта умеет делать Максим?",
        "options": [
          "Плавать.",
          "Кататься на лыжах.",
          "Играть в теннис."
        ],
        "answer": 0
      },
      "composition": [
        "Спорт и способности",
        "Опишите свои спортивные привычки и способности.",
        "Tudok … / Hetente … / Itt lehet …"
      ],
      "min": 5
    },
    "translations": [
      "Ты умеешь плавать?",
      "Да, но плаваю медленно.",
      "Здесь можно плавать и вечером?",
      "Посмотрим часы работы!"
    ],
    "check": {
      "q": "Tudok ___. (умею плавать)",
      "a": [
        "úszni",
        "úszom",
        "úsztam"
      ],
      "ok": 0,
      "why": "После tudok в значении умения используется инфинитив."
    },
    "writingTranslations": [
      "Я умею …",
      "Каждую неделю …",
      "Здесь можно …"
    ],
    "choiceTranslations": [
      "плавать",
      "я плаваю",
      "я плавал(а)"
    ]
  },
  {
    "id": "directions",
    "hu": "Útbaigazítás és névutók",
    "lesson": {
      "title": "Как пройти",
      "goal": "Объясните путь с помощью послелогов.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "kereszteződés",
        "sarok",
        "egyenesen",
        "szemben",
        "mellett",
        "átmegy"
      ],
      "extra": [
        [
          "kereszteződés",
          "перекрёсток",
          "A kereszteződésnél fordulj!",
          "Поверни на перекрёстке!"
        ],
        [
          "sarok",
          "угол",
          "A sarkon van egy bolt.",
          "На углу есть магазин."
        ],
        [
          "egyenesen",
          "прямо",
          "Menj egyenesen!",
          "Иди прямо!"
        ],
        [
          "szemben",
          "напротив",
          "A bank a bolttal szemben van.",
          "Банк напротив магазина."
        ],
        [
          "mellett",
          "рядом с",
          "A posta a bank mellett van.",
          "Почта рядом с банком."
        ],
        [
          "átmegy",
          "переходить",
          "Átmegyek az úton.",
          "Я перехожу дорогу."
        ]
      ],
      "grammar": [
        "Послелоги · előtt, mögött, mellett, között",
        "Венгерские послелоги стоят после существительного: a ház előtt, a bolt mellett. Для направления используются elé, mögé, mellé, közé.",
        "A ház előtt állok. — A ház elé megyek."
      ],
      "grammarTable": [
        [
          "A ház előtt állok.",
          "Я стою перед домом.",
          "hol?"
        ],
        [
          "A ház elé megyek.",
          "Я иду к месту перед домом.",
          "hová?"
        ],
        [
          "A két bolt között van a posta.",
          "Почта между двумя магазинами.",
          "között"
        ]
      ],
      "preparation": [
        [
          "A ház előtt állok.",
          "Я стою перед домом.",
          "hol?"
        ],
        [
          "A ház elé megyek.",
          "Я иду к месту перед домом.",
          "hová?"
        ],
        [
          "A két bolt között van a posta.",
          "Почта между двумя магазинами.",
          "között"
        ]
      ],
      "dialogue": [
        "Elnézést, hol van a könyvesbolt?",
        "A posta mellett.",
        "Merre menjek?",
        "Menjen egyenesen, majd forduljon balra!"
      ],
      "reading": {
        "lines": [
          [
            "Irina egy új városrészben keres egy könyvesboltot.",
            "Ирина ищет книжный магазин в новом районе."
          ],
          [
            "A buszmegállóban megkérdez egy járókelőt.",
            "На автобусной остановке она спрашивает прохожего."
          ],
          [
            "A járókelő szerint a bolt a posta mellett van.",
            "По словам прохожего, магазин находится рядом с почтой."
          ],
          [
            "Irina egyenesen megy a kereszteződésig, majd balra fordul.",
            "Ирина идёт прямо до перекрёстка, затем поворачивает налево."
          ],
          [
            "A posta előtt egy kis tér van.",
            "Перед почтой есть небольшая площадь."
          ],
          [
            "A téren átmegy, és megtalálja a könyvesboltot.",
            "Она пересекает площадь и находит книжный магазин."
          ]
        ],
        "q": "Где книжный магазин?",
        "options": [
          "Рядом с почтой.",
          "За вокзалом.",
          "В торговом центре."
        ],
        "answer": 0
      },
      "composition": [
        "Как пройти",
        "Объясните дорогу от остановки до магазина.",
        "Menjen … / A saroknál … / A bolt …"
      ],
      "min": 5
    },
    "translations": [
      "Извините, где книжный магазин?",
      "Рядом с почтой.",
      "Куда мне идти?",
      "Идите прямо, затем поверните налево!"
    ],
    "check": {
      "q": "A posta a két bolt ___ van.",
      "a": [
        "között",
        "közé",
        "közül"
      ],
      "ok": 0,
      "why": "Hol? — где? között (между); hová? — куда? közé (в пространство между)."
    },
    "writingTranslations": [
      "Идите …",
      "У угла …",
      "Магазин …"
    ],
    "choiceTranslations": [
      "между (где)",
      "между (куда)",
      "из числа"
    ]
  },
  {
    "id": "phone-message",
    "hu": "Telefonos üzenet",
    "lesson": {
      "title": "Телефонное сообщение",
      "goal": "Передайте простое сообщение другого человека.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "üzenet",
        "visszahív",
        "elér",
        "foglalt",
        "átad",
        "kér"
      ],
      "extra": [
        [
          "üzenet",
          "сообщение",
          "Üzenetet hagyok.",
          "Я оставлю сообщение."
        ],
        [
          "visszahív",
          "перезванивать",
          "Később visszahívlak.",
          "Я перезвоню тебе позже."
        ],
        [
          "elér",
          "дозвониться",
          "Nem érem el Annát.",
          "Я не могу дозвониться до Анны."
        ],
        [
          "foglalt",
          "занят",
          "Foglalt a vonal.",
          "Линия занята."
        ],
        [
          "átad",
          "передавать",
          "Átadom az üzenetet.",
          "Я передам сообщение."
        ],
        [
          "kér",
          "просить",
          "Segítséget kérek.",
          "Я прошу помощи."
        ]
      ],
      "grammar": [
        "Косвенная речь · hogy",
        "Azt mondta, hogy … передаёт содержание речи. Лицо глагола меняется в зависимости от того, кто выполняет действие.",
        "Anna: „Később jövök.” — Anna azt mondta, hogy később jön."
      ],
      "grammarTable": [
        [
          "Anna: „Később jövök.”",
          "Анна: «Я приду позже».",
          "прямая речь"
        ],
        [
          "Anna azt mondta, hogy később jön.",
          "Анна сказала, что придёт позже.",
          "передача речи"
        ],
        [
          "Azt kérte, hogy hívjam vissza.",
          "Она попросила, чтобы я ей перезвонил(а).",
          "просьба"
        ]
      ],
      "preparation": [
        [
          "Anna: „Később jövök.”",
          "Анна: «Я приду позже».",
          "прямая речь"
        ],
        [
          "Anna azt mondta, hogy később jön.",
          "Анна сказала, что придёт позже.",
          "передача речи"
        ],
        [
          "Azt kérte, hogy hívjam vissza.",
          "Она попросила, чтобы я ей перезвонил(а).",
          "просьба"
        ]
      ],
      "dialogue": [
        "Annával szeretnék beszélni.",
        "Most nincs itt. Átadhatok üzenetet?",
        "Igen, kérem. Háromkor érkezem.",
        "Rendben, szólok neki."
      ],
      "reading": {
        "lines": [
          [
            "Péter reggel felhívja az irodát.",
            "Утром Петер звонит в офис."
          ],
          [
            "Annával szeretne beszélni, de Anna még nincs ott.",
            "Он хочет поговорить с Анной, но её ещё нет."
          ],
          [
            "Péter megkéri a kollégát, hogy adjon át egy üzenetet.",
            "Петер просит коллегу передать сообщение."
          ],
          [
            "Azt mondja, hogy délután háromkor érkezik.",
            "Он говорит, что придёт в три часа дня."
          ],
          [
            "A kolléga felírja a telefonszámát.",
            "Коллега записывает его номер телефона."
          ],
          [
            "Amikor Anna megérkezik, megkapja az üzenetet.",
            "Когда Анна приходит, она получает сообщение."
          ]
        ],
        "q": "Во сколько придёт Петер?",
        "options": [
          "В три часа дня.",
          "В восемь утра.",
          "В пять вечера."
        ],
        "answer": 0
      },
      "composition": [
        "Телефонное сообщение",
        "Напишите сообщение для отсутствующего коллеги.",
        "Üzenetet hagyok … / Azt mondta, hogy … / Később …"
      ],
      "min": 5
    },
    "translations": [
      "Я хотел(а) бы поговорить с Анной.",
      "Её сейчас нет. Могу передать сообщение?",
      "Да, пожалуйста. Я приду в три.",
      "Хорошо, я ей скажу."
    ],
    "check": {
      "q": "Péter azt mondta, ___ háromkor érkezik.",
      "a": [
        "hogy",
        "mert",
        "ha"
      ],
      "ok": 0,
      "why": "Hogy вводит содержание сообщения."
    },
    "writingTranslations": [
      "Я оставляю сообщение …",
      "Он/она сказал(а), что …",
      "Позже …"
    ],
    "choiceTranslations": [
      "что",
      "потому что",
      "если"
    ]
  },
  {
    "id": "rules",
    "hu": "Szabályok és tiltások",
    "lesson": {
      "title": "Правила и запреты",
      "goal": "Поймите простые правила и запреты.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "szabály",
        "tilos",
        "szabad",
        "csend",
        "belépés",
        "megenged"
      ],
      "extra": [
        [
          "szabály",
          "правило",
          "Ismerem a szabályt.",
          "Я знаю правило."
        ],
        [
          "tilos",
          "запрещено",
          "Itt tilos dohányozni.",
          "Здесь запрещено курить."
        ],
        [
          "szabad",
          "разрешено",
          "Itt szabad fényképezni.",
          "Здесь можно фотографировать."
        ],
        [
          "csend",
          "тишина",
          "Csendet kérünk.",
          "Просим соблюдать тишину."
        ],
        [
          "belépés",
          "вход",
          "A belépés ingyenes.",
          "Вход бесплатный."
        ],
        [
          "megenged",
          "разрешать",
          "A szabály ezt megengedi.",
          "Правило это разрешает."
        ]
      ],
      "grammar": [
        "Разрешение, запрет и отсутствие необходимости · szabad, tilos, nem kell",
        "Szabad + инфинитив — разрешено; tilos + инфинитив — запрещено; nem kell — нет необходимости, а не запрет.",
        "Itt szabad fényképezni. — Itt tilos enni."
      ],
      "grammarTable": [
        [
          "Itt szabad fényképezni.",
          "Здесь можно фотографировать.",
          "разрешение"
        ],
        [
          "Itt tilos enni.",
          "Здесь запрещено есть.",
          "запрет"
        ],
        [
          "Nem kell jegyet venni.",
          "Не нужно покупать билет.",
          "нет необходимости"
        ]
      ],
      "preparation": [
        [
          "Itt szabad fényképezni.",
          "Здесь можно фотографировать.",
          "разрешение"
        ],
        [
          "Itt tilos enni.",
          "Здесь запрещено есть.",
          "запрет"
        ],
        [
          "Nem kell jegyet venni.",
          "Не нужно покупать билет.",
          "нет необходимости"
        ]
      ],
      "dialogue": [
        "Szabad itt fényképezni?",
        "Igen, de vaku nélkül.",
        "Le kell adnom a táskámat?",
        "Nem, nem kell."
      ],
      "reading": {
        "lines": [
          [
            "Liza egy kiállításra érkezik.",
            "Лиза приходит на выставку."
          ],
          [
            "A bejáratnál elolvassa a szabályokat.",
            "У входа она читает правила."
          ],
          [
            "A teremben szabad fényképezni, de vaku nélkül.",
            "В зале можно фотографировать, но без вспышки."
          ],
          [
            "Enni és inni csak az előtérben lehet.",
            "Есть и пить можно только в вестибюле."
          ],
          [
            "A táskáját nem kell a ruhatárban hagynia.",
            "Ей не нужно оставлять сумку в гардеробе."
          ],
          [
            "Liza betartja a szabályokat, és megnézi a képeket.",
            "Лиза соблюдает правила и рассматривает картины."
          ]
        ],
        "q": "Можно ли фотографировать в зале?",
        "options": [
          "Да, без вспышки.",
          "Нет, нельзя.",
          "Только со вспышкой."
        ],
        "answer": 0
      },
      "composition": [
        "Правила и запреты",
        "Напишите пять правил для вымышленного учебного помещения.",
        "Itt szabad … / Tilos … / Nem kell …"
      ],
      "min": 5
    },
    "translations": [
      "Здесь можно фотографировать?",
      "Да, но без вспышки.",
      "Мне нужно сдать сумку?",
      "Нет, не нужно."
    ],
    "check": {
      "q": "___ jegyet venni. (Не нужно покупать билет.)",
      "a": [
        "Nem kell",
        "Tilos",
        "Kell"
      ],
      "ok": 0,
      "why": "Nem kell означает отсутствие необходимости."
    },
    "writingTranslations": [
      "Здесь разрешено …",
      "Запрещено …",
      "Не нужно …"
    ],
    "choiceTranslations": [
      "не нужно",
      "запрещено",
      "нужно"
    ]
  },
  {
    "id": "shopping-online",
    "hu": "Internetes rendelés",
    "lesson": {
      "title": "Заказ через интернет",
      "goal": "Уточните состояние заказа и доставки.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "rendelés",
        "szállítás",
        "csomagszám",
        "értesítés",
        "késik",
        "átvétel"
      ],
      "extra": [
        [
          "rendelés",
          "заказ",
          "Megnézem a rendelést.",
          "Я проверю заказ."
        ],
        [
          "szállítás",
          "доставка",
          "Mikor lesz a szállítás?",
          "Когда будет доставка?"
        ],
        [
          "csomagszám",
          "номер посылки",
          "Megvan a csomagszám.",
          "У меня есть номер посылки."
        ],
        [
          "értesítés",
          "уведомление",
          "Értesítést kaptam.",
          "Я получил(а) уведомление."
        ],
        [
          "késik",
          "опаздывать",
          "Késik a csomag.",
          "Посылка задерживается."
        ],
        [
          "átvétel",
          "получение",
          "Hol lesz az átvétel?",
          "Где будет получение?"
        ]
      ],
      "grammar": [
        "Уже, ещё нет; местные окончания · már, még nem, -on/-en/-ön",
        "Már megérkezett — уже прибыл; még nem érkezett meg — ещё не прибыл. При отрицании приставка обычно отделяется.",
        "Már megérkezett a csomag. — Még nem érkezett meg."
      ],
      "grammarTable": [
        [
          "Már megérkezett a csomag.",
          "Посылка уже пришла.",
          "már"
        ],
        [
          "Még nem érkezett meg.",
          "Она ещё не пришла.",
          "még nem + глагол + приставка"
        ],
        [
          "Holnap átveszem.",
          "Завтра я её заберу.",
          "настоящее со значением будущего"
        ]
      ],
      "preparation": [
        [
          "Már megérkezett a csomag.",
          "Посылка уже пришла.",
          "már"
        ],
        [
          "Még nem érkezett meg.",
          "Она ещё не пришла.",
          "még nem + глагол + приставка"
        ],
        [
          "Holnap átveszem.",
          "Завтра я её заберу.",
          "настоящее со значением будущего"
        ]
      ],
      "dialogue": [
        "Megérkezett már a rendelésem?",
        "Még nem, holnap várható.",
        "Kapok róla értesítést?",
        "Igen, e-mailben."
      ],
      "reading": {
        "lines": [
          [
            "Marina az interneten rendelt egy magyar nyelvkönyvet.",
            "Марина заказала учебник венгерского в интернете."
          ],
          [
            "A rendelésről e-mailt kapott.",
            "Она получила письмо о заказе."
          ],
          [
            "A könyv még nem érkezett meg.",
            "Книга ещё не пришла."
          ],
          [
            "Marina ellenőrzi a csomagszámot.",
            "Марина проверяет номер посылки."
          ],
          [
            "Az értesítés szerint másnap lesz az átvétel.",
            "Согласно уведомлению, получение будет на следующий день."
          ],
          [
            "Marina örül, mert hétvégén már tanulhat a könyvből.",
            "Марина рада, потому что на выходных уже сможет заниматься по книге."
          ]
        ],
        "q": "Что заказала Марина?",
        "options": [
          "Учебник венгерского.",
          "Телефон.",
          "Куртку."
        ],
        "answer": 0
      },
      "composition": [
        "Заказ через интернет",
        "Напишите вежливый запрос о задержавшемся заказе.",
        "Rendeltem … / Még nem … / Holnap …"
      ],
      "min": 5
    },
    "translations": [
      "Мой заказ уже пришёл?",
      "Ещё нет, ожидается завтра.",
      "Я получу уведомление?",
      "Да, по электронной почте."
    ],
    "check": {
      "q": "Még nem ___ meg a csomag.",
      "a": [
        "érkezett",
        "érkezik el",
        "megérkezett"
      ],
      "ok": 0,
      "why": "При отрицании meg отделяется: nem érkezett meg."
    },
    "writingTranslations": [
      "Я заказал(а) …",
      "Ещё не …",
      "Завтра …"
    ],
    "choiceTranslations": [
      "прибыл",
      "отправляется",
      "прибыл (с приставкой)"
    ]
  },
  {
    "id": "help-neighbour",
    "hu": "Szomszédok és kölcsönös segítség",
    "lesson": {
      "title": "Соседи и взаимопомощь",
      "goal": "Попросите о помощи и предложите помощь другому.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "szomszéd",
        "segítség",
        "kölcsönad",
        "létra",
        "egymás",
        "visszaad"
      ],
      "extra": [
        [
          "szomszéd",
          "сосед",
          "Ismerem a szomszédomat.",
          "Я знаю своего соседа."
        ],
        [
          "segítség",
          "помощь",
          "Köszönöm a segítséget.",
          "Спасибо за помощь."
        ],
        [
          "kölcsönad",
          "одалживать",
          "Kölcsönadom a létrát.",
          "Я одолжу лестницу."
        ],
        [
          "létra",
          "лестница",
          "Kell egy létra.",
          "Нужна лестница."
        ],
        [
          "egymás",
          "друг друга",
          "Segítünk egymásnak.",
          "Мы помогаем друг другу."
        ],
        [
          "visszaad",
          "возвращать",
          "Este visszaadom.",
          "Вечером я верну."
        ]
      ],
      "grammar": [
        "Взаимные действия и совместность · egymás és -val/-vel",
        "Egymásnak — друг другу; egymással — друг с другом. -val/-vel обычно уподобляется конечной согласной: szomszéd → szomszéddal.",
        "A szomszédommal beszélgetek. — Segítünk egymásnak."
      ],
      "grammarTable": [
        [
          "A szomszédommal beszélgetek.",
          "Я разговариваю с соседом.",
          "-val/-vel"
        ],
        [
          "Segítünk egymásnak.",
          "Мы помогаем друг другу.",
          "получатель"
        ],
        [
          "Megbeszéljük egymással.",
          "Мы обсуждаем это друг с другом.",
          "совместность"
        ]
      ],
      "preparation": [
        [
          "A szomszédommal beszélgetek.",
          "Я разговариваю с соседом.",
          "-val/-vel"
        ],
        [
          "Segítünk egymásnak.",
          "Мы помогаем друг другу.",
          "получатель"
        ],
        [
          "Megbeszéljük egymással.",
          "Мы обсуждаем это друг с другом.",
          "совместность"
        ]
      ],
      "dialogue": [
        "Kölcsönadnád a létrádat?",
        "Persze, tessék!",
        "Este visszaadom.",
        "Rendben, nincs sürgős dolgom vele."
      ],
      "reading": {
        "lines": [
          [
            "Pavel a lakásában szeretne egy képet a falra tenni.",
            "Павел хочет повесить картину на стену в квартире."
          ],
          [
            "Nincs otthon létrája, ezért bekopog a szomszédjához.",
            "У него дома нет лестницы, поэтому он стучится к соседу."
          ],
          [
            "A szomszéd szívesen kölcsönadja a létrát.",
            "Сосед охотно одалживает лестницу."
          ],
          [
            "Pavel megígéri, hogy este visszaadja.",
            "Павел обещает вернуть её вечером."
          ],
          [
            "Másnap a szomszéd segítséget kér egy nehéz dobozhoz.",
            "На следующий день сосед просит помочь с тяжёлой коробкой."
          ],
          [
            "Pavel segít neki, mert jó, ha a szomszédok segítenek egymásnak.",
            "Павел помогает ему, потому что хорошо, когда соседи помогают друг другу."
          ]
        ],
        "q": "Что Павел просит одолжить?",
        "options": [
          "Лестницу.",
          "Книгу.",
          "Велосипед."
        ],
        "answer": 0
      },
      "composition": [
        "Соседи и взаимопомощь",
        "Составьте диалог с соседом о взаимной помощи.",
        "A szomszédommal … / Kölcsönkértem … / Segítünk …"
      ],
      "min": 5
    },
    "translations": [
      "Не одолжишь мне свою лестницу?",
      "Конечно, пожалуйста!",
      "Вечером я верну её.",
      "Хорошо, она мне срочно не нужна."
    ],
    "check": {
      "q": "Segítünk ___. (друг другу)",
      "a": [
        "egymásnak",
        "egymástól",
        "egymáshoz"
      ],
      "ok": 0,
      "why": "Глагол segít требует формы «кому?» с -nak/-nek: segít valakinek, segítünk egymásnak."
    },
    "writingTranslations": [
      "С соседом …",
      "Я попросил(а) одолжить …",
      "Мы помогаем …"
    ],
    "choiceTranslations": [
      "друг другу",
      "друг от друга",
      "друг к другу"
    ]
  },
  {
    "id": "a2-recap",
    "hu": "A2 összefoglalás – egy hét Magyarországon",
    "lesson": {
      "title": "Повторение A2: неделя в Венгрии",
      "goal": "Объедините рассказ о прошлом, планах, просьбах и опыте.",
      "bridge": "Вспомните знакомые слова и конструкции.",
      "words": [
        "élmény",
        "szervez",
        "megold",
        "önálló",
        "gyakorol",
        "cél"
      ],
      "extra": [
        [
          "élmény",
          "впечатление",
          "Jó élmény volt.",
          "Это было приятное впечатление."
        ],
        [
          "szervez",
          "организовывать",
          "Programot szervezünk.",
          "Мы организуем мероприятие."
        ],
        [
          "megold",
          "решать",
          "Megoldottuk a problémát.",
          "Мы решили проблему."
        ],
        [
          "önálló",
          "самостоятельный",
          "Önálló vagyok.",
          "Я самостоятельный(-ая)."
        ],
        [
          "gyakorol",
          "практиковать",
          "Mindennap gyakorlok.",
          "Я практикуюсь каждый день."
        ],
        [
          "cél",
          "цель",
          "Van egy célom.",
          "У меня есть цель."
        ]
      ],
      "grammar": [
        "Повторение: прошедшее, будущее, условное наклонение · múlt, jövő, feltételes",
        "Tegnap dolgoztam — прошлое; holnap dolgozni fogok — будущее; szeretnék pihenni — желание. Выбирайте форму по смыслу и определённости объекта.",
        "Tegnap megvettem a jegyet. — Holnap utazni fogok."
      ],
      "grammarTable": [
        [
          "Tegnap megvettem a jegyet.",
          "Вчера я купил(а) билет.",
          "прошедшее, определённый объект"
        ],
        [
          "Holnap utazni fogok.",
          "Завтра я поеду.",
          "будущее"
        ],
        [
          "Szeretnék többet beszélni.",
          "Я хотел(а) бы больше говорить.",
          "желание"
        ]
      ],
      "preparation": [
        [
          "Tegnap megvettem a jegyet.",
          "Вчера я купил(а) билет.",
          "прошедшее, определённый объект"
        ],
        [
          "Holnap utazni fogok.",
          "Завтра я поеду.",
          "будущее"
        ],
        [
          "Szeretnék többet beszélni.",
          "Я хотел(а) бы больше говорить.",
          "желание"
        ]
      ],
      "dialogue": [
        "Mit csináltál ezen a héten?",
        "Beiratkoztam egy tanfolyamra.",
        "És mit tervezel hétvégére?",
        "Ha ráérek, múzeumba megyek."
      ],
      "reading": {
        "lines": [
          [
            "Anna egy hete érkezett Magyarországra.",
            "Анна приехала в Венгрию неделю назад."
          ],
          [
            "Hétfőn beiratkozott egy magyar nyelvtanfolyamra.",
            "В понедельник она записалась на курсы венгерского."
          ],
          [
            "Kedden a piacon vásárolt, és magyarul kért segítséget.",
            "Во вторник она делала покупки на рынке и попросила помощи по-венгерски."
          ],
          [
            "Szerdán a kollégájával megbeszélt egy közös programot.",
            "В среду она договорилась с коллегой о совместном мероприятии."
          ],
          [
            "Hétvégén múzeumba szeretne menni, ha lesz ideje.",
            "На выходных она хочет пойти в музей, если будет время."
          ],
          [
            "Büszke arra, hogy egyre több helyzetet önállóan old meg.",
            "Она гордится тем, что всё больше ситуаций решает самостоятельно."
          ]
        ],
        "q": "Что Анна сделала в понедельник?",
        "options": [
          "Записалась на языковые курсы.",
          "Поехала в музей.",
          "Купила телефон."
        ],
        "answer": 0
      },
      "composition": [
        "Повторение A2: неделя в Венгрии",
        "Напишите 8–10 предложений о своей неделе, планах и достижениях. Это самопроверка, не экзамен.",
        "Ezen a héten … / Hétvégén … / Szeretnék …"
      ],
      "min": 8
    },
    "translations": [
      "Что ты делал(а) на этой неделе?",
      "Я записался(-ась) на курсы.",
      "А что планируешь на выходные?",
      "Если буду свободен(-на), пойду в музей."
    ],
    "check": {
      "q": "Tegnap ___ a jegyet. (én, múlt idő)",
      "a": [
        "megvettem",
        "megveszem",
        "megvenni"
      ],
      "ok": 0,
      "why": "Tegnap требует прошедшего времени; a jegyet — определённый объект."
    },
    "writingTranslations": [
      "На этой неделе …",
      "На выходных …",
      "Я хотел(а) бы …"
    ],
    "choiceTranslations": [
      "я купил(а)",
      "я куплю",
      "купить"
    ]
  }
]);
  return units;
})();

// Optional, lesson-specific A2 phrase retrieval. The original card and quiz IDs remain unchanged.
window.A2ContextPhrases = {
  "core-1": [
    "Visszahívnál később?",
    "Ты мог(ла) бы перезвонить позже?",
    "visszahív – перезвонить; -nál выражает просьбу"
  ],
  "core-2": [
    "Mikor költözhetünk be?",
    "Когда мы можем въехать?",
    "beköltözik – въезжать; -het указывает на возможность"
  ],
  "core-3": [
    "Tegnap korábban értem haza.",
    "Вчера я вернулся(-ась) домой раньше.",
    "hazaér – добираться домой; korábban – раньше"
  ],
  "parcel": [
    "Hol vehetem át a csomagot?",
    "Где я могу забрать посылку?",
    "átvesz – забрать, получить; hol? – где?"
  ],
  "appointment": [
    "Áttehetnénk az időpontot péntekre?",
    "Могли бы мы перенести запись на пятницу?",
    "áttesz – перенести; péntekre – на пятницу"
  ],
  "market": [
    "Mennyibe kerül egy kiló körte?",
    "Сколько стоит килограмм груш?",
    "mennyibe kerül – сколько стоит"
  ],
  "train": [
    "Melyik vágányról indul a vonat?",
    "С какого пути отправляется поезд?",
    "vágányról: откуда? -ról/-ről"
  ],
  "repair": [
    "Csöpög a csap, ezért szerelőt hívtam.",
    "Кран капает, поэтому я вызвал(а) мастера.",
    "csöpög – капать; ezért – поэтому"
  ],
  "invitation": [
    "Mit vigyek magammal a vacsorára?",
    "Что мне взять с собой на ужин?",
    "magammal – с собой; vigyek – форма просьбы о совете"
  ],
  "lost": [
    "Nem találom a pénztárcámat.",
    "Я не могу найти свой кошелёк.",
    "pénztárca – кошелёк; -mat – мой предмет как дополнение"
  ],
  "pharmacy": [
    "El tudná magyarázni az utasítást?",
    "Не могли бы вы объяснить инструкцию?",
    "elmagyaráz – объяснить; tudná – вежливая просьба"
  ],
  "clothes": [
    "Van ebből egy nagyobb méret?",
    "Есть ли это на размер больше?",
    "ebből – из этого / этой модели; nagyobb – больше"
  ],
  "workhelp": [
    "Meg tudnád mutatni, hogyan működik?",
    "Можешь показать, как это работает?",
    "működik – работать; hogyan – как"
  ],
  "new-colleague": [
    "Bemutatom az új kollégát a többieknek.",
    "Я представлю нового коллегу остальным.",
    "bemutat valakit valakinek – знакомить кого-то с кем-то"
  ],
  "weekday": [
    "Munka után bevásárolni szoktam.",
    "После работы я обычно хожу за покупками.",
    "bevásárol – покупать продукты; szoktam + инфинитив"
  ],
  "neighbourhood": [
    "Gyalog tíz perc a megálló.",
    "До остановки десять минут пешком.",
    "gyalog – пешком; megálló – остановка"
  ],
  "culture-leisure": [
    "Elfogytak a jegyek a koncertre.",
    "Билеты на концерт закончились.",
    "elfogy – закончиться; koncertre – на концерт"
  ],
  "doctor": [
    "Két napja fáj a torkom.",
    "У меня уже два дня болит горло.",
    "torkom – моё горло; két napja – уже два дня"
  ],
  "emotions": [
    "Örülök a jó hírnek.",
    "Я рад(а) хорошей новости.",
    "örül valaminek – радоваться чему-либо"
  ],
  "technology": [
    "Nem csatlakozik a telefonom a hálózathoz.",
    "Мой телефон не подключается к сети.",
    "csatlakozik valamihez – подключаться к чему-либо"
  ],
  "wishes": [
    "Szívesen laknék egy kertes házban.",
    "Я с удовольствием жил(а) бы в доме с садом.",
    "laknék – жил(а) бы; kertes ház – дом с садом"
  ],
  "lost-past": [
    "Csak otthon vettem észre, hogy nincs meg a kulcsom.",
    "Только дома я заметил(а), что ключа нет.",
    "észrevesz – заметить; nincs meg – не находится"
  ],
  "market-quantity": [
    "Készpénzzel vagy kártyával fizethetünk?",
    "Можем заплатить наличными или картой?",
    "készpénz – наличные; kártyával – картой"
  ],
  "weekend-future": [
    "Ha jó idő lesz, kirándulni fogunk.",
    "Если будет хорошая погода, мы поедем на прогулку.",
    "kirándul – отправляться на прогулку; fogunk + инфинитив"
  ],
  "travel-personal": [
    "Mikor kell átszállnom?",
    "Когда мне нужно пересесть?",
    "átszállnom – мне пересесть; kell + личный инфинитив"
  ],
  "professions-role": [
    "Pincérként dolgoztam két évig.",
    "Я работал(а) официантом два года.",
    "pincérként – в качестве официанта; két évig – два года"
  ],
  "family-possessive": [
    "A nagyszüleim vidéken élnek.",
    "Мои бабушка и дедушка живут за городом.",
    "nagyszüleim – мои бабушка и дедушка; vidéken – вне столицы, в провинции"
  ],
  "memorable-day": [
    "A séta után végül hazatértünk.",
    "После прогулки мы в конце концов вернулись домой.",
    "hazatér – вернуться домой; végül – в конце концов"
  ],
  "restaurant-order": [
    "Kérhetünk külön számlát?",
    "Можем ли мы попросить отдельные счета?",
    "külön – отдельно; kérhetünk – можем попросить"
  ],
  "city-village": [
    "A faluban kevesebb a zaj, mint a városban.",
    "В деревне меньше шума, чем в городе.",
    "kevesebb – меньше; mint – чем"
  ],
  "clothing-description": [
    "Ezek a cipők kényelmesebbek.",
    "Эти туфли удобнее.",
    "kényelmes – удобный; kényelmesebbek – удобнее, мн. ч."
  ],
  "hotel-planning": [
    "Két éjszakára foglaltunk szobát.",
    "Мы забронировали номер на две ночи.",
    "foglal – бронировать; -ra/-re: на какой срок"
  ],
  "unexpected-meeting": [
    "Három éve nem láttuk egymást.",
    "Мы не виделись три года.",
    "három éve – три года; egymást – друг друга"
  ],
  "life-experience": [
    "Még soha nem jártam Pécsen.",
    "Я ещё ни разу не был(а) в Пече.",
    "jár valahol – бывать где-либо; még soha – ещё никогда"
  ],
  "library": [
    "Meghosszabbíthatom a kölcsönzést?",
    "Могу ли я продлить срок пользования книгой?",
    "meghosszabbít – продлить; kölcsönzés – пользование взятой книгой"
  ],
  "weather-change": [
    "A vihar miatt elhalasztjuk a programot.",
    "Из-за грозы мы перенесём мероприятие.",
    "elhalaszt – отложить; miatt – из-за"
  ],
  "moving-home": [
    "A dobozokat a szekrény mellé tesszük.",
    "Мы поставим коробки рядом со шкафом.",
    "mellé – куда?; tesz – класть, ставить"
  ],
  "course-enrolment": [
    "Melyik csoportba jelentkezhetek?",
    "В какую группу я могу записаться?",
    "csoportba – в группу; jelentkezhet – может записаться"
  ],
  "gift": [
    "Mit vegyek a testvéremnek?",
    "Что купить брату или сестре?",
    "vesz → vegyek; testvéremnek – моему брату / моей сестре"
  ],
  "sports": [
    "Bérelhetünk pályát egy órára?",
    "Можем арендовать площадку на час?",
    "bérel – арендовать; egy órára – на час"
  ],
  "directions": [
    "A gyógyszertár a bankkal szemben van.",
    "Аптека напротив банка.",
    "valamivel szemben – напротив чего-либо"
  ],
  "phone-message": [
    "Megmondaná neki, hogy kerestem?",
    "Не могли бы Вы передать, что я звонил(а)?",
    "keres valakit – искать / пытаться связаться; hogy – что"
  ],
  "rules": [
    "Ide csak jeggyel szabad belépni.",
    "Сюда можно входить только с билетом.",
    "jeggyel – с билетом; szabad + инфинитив"
  ],
  "shopping-online": [
    "Mikorra várható a kiszállítás?",
    "К какому сроку ожидается доставка?",
    "kiszállítás – доставка; mikorra – к какому сроку"
  ],
  "help-neighbour": [
    "Visszaadom, amint végeztem vele.",
    "Верну, как только закончу пользоваться.",
    "amint – как только; végez valamivel – закончить что-либо"
  ],
  "a2-recap": [
    "Ha valamit nem értek, megkérem, hogy ismételje meg.",
    "Если я чего-то не понимаю, я прошу повторить.",
    "megkér valakit – попросить кого-либо; ismétel – повторять"
  ]
};

// Optional independent reading; the dialogue and its recorded sentences are unchanged.
window.A2IndependentReading = {
  "parcel": {
    "lines": [
      [
        "Anna üzenetet kapott, hogy megérkezett a csomagja.",
        "Анна получила сообщение о том, что пришла её посылка."
      ],
      [
        "A posta délután ötig van nyitva.",
        "Почта открыта до пяти вечера."
      ],
      [
        "Anna négykor végez a munkahelyén, ezért rögtön a postára megy.",
        "Анна заканчивает работу в четыре, поэтому сразу идёт на почту."
      ],
      [
        "A kód a telefonján van, de az igazolványát is magával viszi.",
        "Код у неё в телефоне, но она берёт с собой и удостоверение личности."
      ],
      [
        "A csomagot még aznap át tudja venni.",
        "Она сможет забрать посылку в тот же день."
      ]
    ],
    "q": "Почему Анна идёт на почту сразу после работы?",
    "options": [
      "Почта закрывается в пять.",
      "Она забыла телефон дома.",
      "Ей нужно выйти на работу в пять."
    ],
    "answer": 0,
    "explanation": "В тексте сказано, что Анна заканчивает работу в четыре, а почта открыта только до пяти."
  },
  "appointment": {
    "lines": [
      [
        "Péter kedden délelőtt tízre kapott időpontot a rendelőbe.",
        "Петер записался на приём в поликлинику на вторник, на десять утра."
      ],
      [
        "Kedden azonban dolgoznia kell.",
        "Однако во вторник ему нужно работать."
      ],
      [
        "Telefonon megkérdezi, van-e szabad időpont szerdára.",
        "По телефону он спрашивает, есть ли свободное время на среду."
      ],
      [
        "Szerdán délelőtt nem ér rá, de kettőtől négyig szabad.",
        "В среду утром он занят, но с двух до четырёх свободен."
      ],
      [
        "A rendelőben szerdán háromra tudnak neki időpontot adni.",
        "В поликлинике ему могут назначить приём на среду, на три часа."
      ]
    ],
    "q": "Какой новый час приёма подходит Петеру?",
    "options": [
      "В среду в три часа дня.",
      "В среду в десять утра.",
      "Во вторник в три часа дня."
    ],
    "answer": 0,
    "explanation": "В среду Петер свободен с двух до четырёх, а поликлиника предлагает три часа."
  },
  "market": {
    "lines": [
      [
        "Júlia a piacon kétféle almát néz.",
        "Юлия смотрит на рынке два сорта яблок."
      ],
      [
        "A piros alma édesebb, de egy kiló hatszáz forintba kerül.",
        "Красные яблоки слаще, но килограмм стоит шестьсот форинтов."
      ],
      [
        "A zöld alma kilója négyszáz forint.",
        "Килограмм зелёных яблок стоит четыреста форинтов."
      ],
      [
        "Júlia süteményt szeretne sütni, ezért nem fontos neki, hogy édes legyen az alma.",
        "Юлия хочет испечь пирог, поэтому ей неважно, чтобы яблоки были сладкими."
      ],
      [
        "Két kiló zöld almát vesz.",
        "Она покупает два килограмма зелёных яблок."
      ]
    ],
    "q": "Сколько Юлия заплатит за яблоки?",
    "options": [
      "800 форинтов.",
      "1200 форинтов.",
      "400 форинтов."
    ],
    "answer": 0,
    "explanation": "Килограмм зелёных яблок стоит 400 форинтов, а Юлия берёт два килограмма."
  },
  "train": {
    "lines": [
      [
        "Bálint vonattal utazik Szegedre.",
        "Балинт едет на поезде в Сегед."
      ],
      [
        "Kecskeméten át kell szállnia.",
        "В Кечкемете ему нужно сделать пересадку."
      ],
      [
        "Az első vonat tíz percet késik.",
        "Первый поезд опаздывает на десять минут."
      ],
      [
        "A következő vonat csak fél óra múlva indul, így még van ideje.",
        "Следующий поезд отправляется только через полчаса, так что у него ещё есть время."
      ],
      [
        "Megnézi a kijelzőt, és elindul a harmadik vágányhoz.",
        "Он смотрит на табло и идёт к третьему пути."
      ]
    ],
    "q": "Почему Балинт не беспокоится из-за задержки?",
    "options": [
      "До отправления следующего поезда ещё полчаса.",
      "Его поезд идёт без пересадки.",
      "Его поезд отправляется с первого пути."
    ],
    "answer": 0,
    "explanation": "Он успевает пересесть: следующий поезд отправится только через полчаса."
  },
  "repair": {
    "lines": [
      [
        "Eszter reggel észreveszi, hogy csöpög a konyhai csap.",
        "Утром Эстер замечает, что на кухне капает кран."
      ],
      [
        "Azért hívja a szerelőt, mert nem tudja megjavítani.",
        "Она вызывает мастера, потому что сама не может его починить."
      ],
      [
        "A szerelő négykor tudna jönni, de Eszter akkor még dolgozik.",
        "Мастер мог бы прийти в четыре, но Эстер в это время ещё работает."
      ],
      [
        "Megbeszélik, hogy a szerelő este hat után érkezik.",
        "Они договариваются, что мастер придёт после шести вечера."
      ],
      [
        "Eszter addig elzárja a vizet.",
        "До этого Эстер перекрывает воду."
      ]
    ],
    "q": "Почему мастер придёт после шести?",
    "options": [
      "В четыре Эстер ещё на работе.",
      "Утром мастер уже починил кран.",
      "Эстер хочет купить новый кран в шесть."
    ],
    "answer": 0,
    "explanation": "Мастер предложил четыре часа, но Эстер в это время ещё работает."
  },
  "invitation": {
    "lines": [
      [
        "Anna szombat estére meghívja Dórát vacsorára.",
        "Анна приглашает Дору на ужин в субботу вечером."
      ],
      [
        "Dóra szívesen elmegy, de szombaton délután dolgozik.",
        "Дора с удовольствием придёт, но в субботу днём она работает."
      ],
      [
        "Ha ötkor végez, otthon süt egy süteményt.",
        "Если она закончит в пять, дома испечёт пирог."
      ],
      [
        "Ha később végez, a cukrászdában vesz desszertet.",
        "Если закончит позже, купит десерт в кондитерской."
      ],
      [
        "Anna azt mondja, hogy mindkét megoldás jó.",
        "Анна говорит, что оба варианта подходят."
      ]
    ],
    "q": "Что сделает Дора, если закончит работу позже пяти?",
    "options": [
      "Купит десерт в кондитерской.",
      "Испечёт пирог дома.",
      "Откажется от приглашения."
    ],
    "answer": 0,
    "explanation": "Дора планирует печь только в том случае, если закончит в пять; иначе она купит десерт."
  },
  "lost": {
    "lines": [
      [
        "Márk a buszon felejtette a táskáját.",
        "Марк забыл свою сумку в автобусе."
      ],
      [
        "A táska fekete, két zsebe van, és egy kék kulcstartó van rajta.",
        "Сумка чёрная, у неё два кармана и на ней синий брелок."
      ],
      [
        "A talált tárgyak irodájában két fekete táskát mutatnak neki.",
        "В бюро находок ему показывают две чёрные сумки."
      ],
      [
        "Az egyiken piros, a másikon kék kulcstartó van.",
        "На одной красный брелок, на другой синий."
      ],
      [
        "Márk a másodikat ismeri fel.",
        "Марк узнаёт вторую сумку."
      ]
    ],
    "q": "По какому признаку Марк отличает свою сумку от другой чёрной сумки?",
    "options": [
      "По синему брелоку.",
      "По красному брелоку.",
      "По чёрному цвету."
    ],
    "answer": 0,
    "explanation": "Обе сумки чёрные, но у сумки Марка синий брелок."
  },
  "pharmacy": {
    "lines": [
      [
        "Irina a gyógyszertárban kapott egy doboz gyógyszert.",
        "Ирина получила в аптеке упаковку лекарства."
      ],
      [
        "Otthon megpróbálja elolvasni a magyar nyelvű tájékoztatót.",
        "Дома она пытается прочитать инструкцию на венгерском языке."
      ],
      [
        "Néhány szót nem ért, ezért nem biztos benne, jól értette-e.",
        "Она не понимает нескольких слов, поэтому не уверена, правильно ли поняла инструкцию."
      ],
      [
        "Visszamegy a gyógyszertárba, és megkérdezi a gyógyszerészt.",
        "Она возвращается в аптеку и спрашивает фармацевта."
      ],
      [
        "Megkéri, hogy magyarázza el neki az utasítást egyszerűen.",
        "Она просит объяснить ей инструкцию простыми словами."
      ]
    ],
    "q": "Зачем Ирина возвращается в аптеку?",
    "options": [
      "Чтобы уточнить непонятную инструкцию.",
      "Чтобы купить новую коробку для лекарства.",
      "Чтобы вернуть лекарство, потому что оно ей не нравится."
    ],
    "answer": 0,
    "explanation": "Ирина не поняла несколько слов и хочет удостовериться, что правильно поняла инструкцию."
  },
  "clothes": {
    "lines": [
      [
        "Kata téli kabátot keres egy ruhaboltban.",
        "Ката ищет зимнее пальто в магазине одежды."
      ],
      [
        "A barna kabát tetszik neki, de a negyvenes méret túl szűk.",
        "Ей нравится коричневое пальто, но сороковой размер слишком тесен."
      ],
      [
        "Az eladó hoz egy ugyanilyen kabátot negyvenkettes méretben.",
        "Продавец приносит такое же пальто сорок второго размера."
      ],
      [
        "Kata felpróbálja, és ez már kényelmes.",
        "Ката примеряет его, и оно уже удобное."
      ],
      [
        "Végül ezt veszi meg, nem a drágább kék kabátot.",
        "В итоге она покупает его, а не более дорогое синее пальто."
      ]
    ],
    "q": "Какое пальто покупает Ката?",
    "options": [
      "Коричневое, 42-го размера.",
      "Коричневое, 40-го размера.",
      "Синее, более дорогое."
    ],
    "answer": 0,
    "explanation": "Коричневое пальто 40-го размера было тесным, а 42-го — удобным."
  },
  "workhelp": {
    "lines": [
      [
        "András új feladatot kapott a munkahelyén.",
        "Андраш получил новое задание на работе."
      ],
      [
        "A feladatot délután háromig be kell fejeznie.",
        "Ему нужно закончить задание к трём часам дня."
      ],
      [
        "Nem érti az egyik szabályt, ezért segítséget kér a kollégájától.",
        "Он не понимает одно правило и поэтому просит коллегу о помощи."
      ],
      [
        "A kollégája kettőkor ér rá, és megmutat neki egy példát.",
        "Коллега свободен в два часа и показывает ему пример."
      ],
      [
        "András ezután önállóan fejezi be a munkát.",
        "После этого Андраш самостоятельно заканчивает работу."
      ]
    ],
    "q": "Какую именно помощь получает Андраш?",
    "options": [
      "Коллега показывает ему пример.",
      "Коллега выполняет за него всё задание.",
      "Коллега переносит срок выполнения на завтра."
    ],
    "answer": 0,
    "explanation": "Коллега объясняет на примере, после чего Андраш заканчивает работу самостоятельно."
  },
  "new-colleague": {
    "lines": [
      [
        "Üzenet az új kollégának: hétfőn nyolckor kezdünk.",
        "Сообщение новому коллеге: в понедельник мы начинаем в восемь."
      ],
      [
        "Az öltöző a konyha mellett van.",
        "Раздевалка находится рядом с кухней."
      ],
      [
        "Délelőtt megmutatom neked a pékséget, és elmagyarázom a feladataidat.",
        "В первой половине дня я покажу тебе пекарню и объясню твои задачи."
      ],
      [
        "Délben fél óra ebédszünetünk lesz.",
        "В полдень у нас будет получасовой обеденный перерыв."
      ],
      [
        "Kérlek, hétfőn érkezz tíz perccel korábban!",
        "Пожалуйста, в понедельник приходи на десять минут раньше!"
      ]
    ],
    "q": "Во сколько новому коллеге нужно прийти?",
    "options": [
      "В 7:50.",
      "В 8:10.",
      "В 12:00."
    ],
    "answer": 0,
    "explanation": "Работа начинается в восемь, но коллегу просят прийти на десять минут раньше."
  },
  "weekday": {
    "lines": [
      [
        "Hétfőn és szerdán Judit nyolctól négyig dolgozik.",
        "По понедельникам и средам Юдит работает с восьми до четырёх."
      ],
      [
        "Kedden és csütörtökön korábban kezd, és háromkor végez.",
        "По вторникам и четвергам она начинает раньше и заканчивает в три."
      ],
      [
        "Kedden munka után magyarórára jár.",
        "По вторникам после работы она ходит на занятия по венгерскому."
      ],
      [
        "Csütörtökön általában otthon főz, mert aznap nincs órája.",
        "По четвергам она обычно готовит дома, потому что в этот день у неё нет занятий."
      ],
      [
        "A barátja csütörtök délután négykor szeretne találkozni vele.",
        "Её друг хочет встретиться с ней в четверг в четыре часа дня."
      ]
    ],
    "q": "Почему встреча в четверг в четыре возможна?",
    "options": [
      "Юдит в четверг не работает.",
      "Юдит заканчивает работу в три, и занятий у неё нет.",
      "Её занятие по венгерскому заканчивается в четыре."
    ],
    "answer": 1,
    "explanation": "В четверг работа заканчивается в три, а языковых занятий в этот день нет."
  },
  "neighbourhood": {
    "lines": [
      [
        "Kiadó lakás egy csendes utcában, a második emeleten.",
        "Сдаётся квартира на тихой улице, на третьем этаже по российскому счёту (második emelet)."
      ],
      [
        "Az épület földszintjén egy kis élelmiszerbolt működik.",
        "На уровне земли в здании работает небольшой продуктовый магазин."
      ],
      [
        "A buszmegálló az utca túloldalán van.",
        "Автобусная остановка находится на противоположной стороне улицы."
      ],
      [
        "A lakás közelében nincs parkolóhely, de a főtér öt perc gyalog.",
        "Рядом с квартирой нет места для парковки, зато до главной площади пять минут пешком."
      ],
      [
        "A lakás olyan embernek ideális, aki gyalog vagy busszal közlekedik.",
        "Квартира идеально подходит тому, кто передвигается пешком или на автобусе."
      ]
    ],
    "q": "Кому больше всего подойдёт эта квартира?",
    "options": [
      "Человеку, которому обязательно нужна парковка возле дома.",
      "Человеку, которому нужна квартира на уровне земли.",
      "Человеку, который ездит на автобусе и часто ходит пешком."
    ],
    "answer": 2,
    "explanation": "Остановка рядом, до площади можно дойти пешком, но парковки поблизости нет."
  },
  "culture-leisure": {
    "lines": [
      [
        "Szombaton szabadtéri koncert lesz a városi parkban.",
        "В субботу в городском парке состоится концерт под открытым небом."
      ],
      [
        "A bejáratot délután ötkor nyitják ki, a zene hatkor kezdődik.",
        "Вход открывают в пять часов дня, музыка начинается в шесть."
      ],
      [
        "Jó időben a koncertet megtartják, rossz idő esetén a művelődési házban lesz.",
        "В хорошую погоду концерт пройдёт на улице, при плохой погоде — в доме культуры."
      ],
      [
        "A már megvásárolt jegyek mindkét helyszínen érvényesek.",
        "Уже купленные билеты действительны в обоих местах."
      ],
      [
        "Eső esetén az új helyszínt a város honlapján is közzéteszik.",
        "В случае дождя новое место проведения также объявят на сайте города."
      ]
    ],
    "q": "Что делать человеку, который купил билет, если в субботу дождь?",
    "options": [
      "Проверить место проведения, не покупая новый билет.",
      "Купить второй билет в дом культуры.",
      "Считать, что концерт обязательно отменён."
    ],
    "answer": 0,
    "explanation": "При плохой погоде концерт перенесут в дом культуры, а уже купленные билеты останутся действительными."
  },
  "doctor": {
    "lines": [
      [
        "Időpont-emlékeztető: vizsgálata kedd délután kettőkor lesz.",
        "Напоминание о записи: ваш осмотр состоится во вторник в два часа дня."
      ],
      [
        "Kérjük, érkezzen tíz perccel korábban a rendelőbe!",
        "Пожалуйста, приходите в поликлинику на десять минут раньше!"
      ],
      [
        "Hozza magával az igazolványát és a szükséges iratait!",
        "Возьмите с собой удостоверение личности и необходимые документы!"
      ],
      [
        "Ha nem tud jönni, telefonon jelezze a rendelőnek!",
        "Если вы не можете прийти, сообщите об этом в поликлинику по телефону!"
      ],
      [
        "A recepción mondja meg a nevét és az időpontját!",
        "В регистратуре назовите своё имя и время записи!"
      ]
    ],
    "q": "Что нужно сделать, если пациент не сможет прийти?",
    "options": [
      "Прийти в среду без записи.",
      "Позвонить в поликлинику.",
      "Отправить документы другому пациенту."
    ],
    "answer": 1,
    "explanation": "В напоминании прямо сказано, что при невозможности прийти нужно сообщить об этом по телефону."
  },
  "emotions": {
    "lines": [
      [
        "Réka egész délelőtt ideges volt a magyar nyelvi feladat miatt.",
        "Река всю первую половину дня нервничала из-за задания по венгерскому языку."
      ],
      [
        "A barátnője felajánlotta, hogy ebéd után együtt gyakorolnak.",
        "Подруга предложила вместе потренироваться после обеда."
      ],
      [
        "Réka először félt a hibáktól, de a gyakorlás után már nyugodtabb lett.",
        "Сначала Река боялась ошибок, но после тренировки стала спокойнее."
      ],
      [
        "Délután sikerült önállóan elmondania a mondatokat.",
        "Днём ей удалось самостоятельно произнести предложения."
      ],
      [
        "Este büszke volt magára, és megköszönte a segítséget.",
        "Вечером она гордилась собой и поблагодарила за помощь."
      ]
    ],
    "q": "Что помогло Реке стать спокойнее?",
    "options": [
      "Отмена языкового задания.",
      "Покупка нового учебника.",
      "Совместная тренировка с подругой."
    ],
    "answer": 2,
    "explanation": "В тексте сказано, что после совместной тренировки Река стала спокойнее и смогла говорить самостоятельно."
  },
  "technology": {
    "lines": [
      [
        "Kati új képet szeretne készíteni a telefonjával.",
        "Кати хочет сделать новую фотографию на телефоне."
      ],
      [
        "Az akkumulátor teljesen fel van töltve.",
        "Аккумулятор полностью заряжен."
      ],
      [
        "A készülék azt jelzi, hogy nincs elég szabad tárhely.",
        "Устройство сообщает, что свободного места для хранения данных недостаточно."
      ],
      [
        "Kati a régi fényképeket először átmásolja a számítógépére.",
        "Кати сначала копирует старые фотографии на компьютер."
      ],
      [
        "Ezután töröl néhány már átmásolt képet a telefonjáról, és újra próbálkozik.",
        "Затем она удаляет с телефона несколько уже скопированных фотографий и пробует снова."
      ]
    ],
    "q": "Почему Кати вначале не могла сделать новую фотографию?",
    "options": [
      "На телефоне не хватало свободного места.",
      "Аккумулятор был разряжен.",
      "Она забыла телефон на работе."
    ],
    "answer": 0,
    "explanation": "Аккумулятор заряжен, а устройство сообщает, что не хватает свободного места."
  },
  "wishes": {
    "lines": [
      [
        "Andrej egy erkélyes lakásban él, de saját kertre vágyik.",
        "Андрей живёт в квартире с балконом, но мечтает о собственном саде."
      ],
      [
        "Ha lenne kertje, zöldségeket és gyümölcsfákat ültetne.",
        "Если бы у него был сад, он посадил бы овощи и фруктовые деревья."
      ],
      [
        "Most még nem tudna kertes házat venni.",
        "Пока он не смог бы купить дом с садом."
      ],
      [
        "A szomszédja mutatott neki egy közösségi kertet a közelben.",
        "Сосед показал ему общественный сад поблизости."
      ],
      [
        "Andrej úgy döntött, hogy tavasszal ott kezd kertészkedni.",
        "Андрей решил, что весной начнёт заниматься садоводством там."
      ]
    ],
    "q": "Как Андрей может приблизиться к своей мечте уже весной?",
    "options": [
      "Купить большой дом с садом.",
      "Начать заниматься садоводством в общественном саду.",
      "Отказаться от выращивания растений."
    ],
    "answer": 1,
    "explanation": "Пока он не может купить дом, но поблизости есть общественный сад, где он решил начать работу весной."
  },
  "lost-past": {
    "lines": [
      [
        "Nóra tegnap a könyvtárban olvasott, majd beült egy kávézóba.",
        "Вчера Нора читала в библиотеке, а затем зашла в кафе."
      ],
      [
        "Otthon észrevette, hogy nincs nála a pénztárcája.",
        "Дома она заметила, что кошелька при ней нет."
      ],
      [
        "Felidézte, hogy a kávézóban a telefonjával fizetett, a pénztárcáját elő sem vette.",
        "Она вспомнила, что в кафе платила телефоном и даже не доставала кошелёк."
      ],
      [
        "Emlékezett arra is, hogy a könyvtárban a pultra tette a tagsági kártyáját és a pénztárcáját.",
        "Она также вспомнила, что в библиотеке положила на стойку читательский билет и кошелёк."
      ],
      [
        "Visszament a könyvtárba, ahol a könyvtáros már félretette a pénztárcát.",
        "Она вернулась в библиотеку, где библиотекарь уже отложил кошелёк для неё."
      ]
    ],
    "q": "Почему Нора вернулась в библиотеку?",
    "options": [
      "В кафе она оплачивала заказ наличными.",
      "Она нашла кошелёк дома.",
      "Она вспомнила, что положила кошелёк на стойку в библиотеке."
    ],
    "answer": 2,
    "explanation": "Нора платила в кафе телефоном, но вспомнила, что в библиотеке положила кошелёк на стойку."
  },
  "market-quantity": {
    "lines": [
      [
        "Zsófi két vendéget vár vacsorára.",
        "Зофи ждёт двух гостей на ужин."
      ],
      [
        "A piacon három paradicsomot és két fej hagymát vesz.",
        "На рынке она покупает три помидора и две луковицы."
      ],
      [
        "A sajt kilója négyezer forint, ő pedig csak húsz dekát kér.",
        "Килограмм сыра стоит четыре тысячи форинтов, а она просит только двести граммов."
      ],
      [
        "A pékségben hat kiflit vásárol, mert mindenki kettőt eszik majd.",
        "В пекарне она покупает шесть рогаликов, потому что каждый съест по два."
      ],
      [
        "A pénztárnál kártyával fizet.",
        "На кассе она расплачивается картой."
      ]
    ],
    "q": "Сколько Зофи заплатит только за сыр?",
    "options": [
      "800 форинтов.",
      "4000 форинтов.",
      "2000 форинтов."
    ],
    "answer": 0,
    "explanation": "Двадцать декаграммов — это 200 граммов, то есть пятая часть килограмма. 4000 ÷ 5 = 800."
  }
};
