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
  unit('parcel','Получение посылки','Csomagátvétel','Уточните, чем подтвердить получение посылки.','Вспомните A1: Egy zsemlét kérek. — «Мне одну булочку, пожалуйста». Теперь вежливо попросите выдать свою посылку.',
`csomag|посылка|Megjött a csomag.|Посылка пришла.
átvesz|получать, забирать|Átveszem a csomagot.|Я заберу посылку.
kód|код|Hol a kód?|Где код?
igazolvány|удостоверение|Itt az igazolványom.|Вот моё удостоверение.
mutat|показывать|Mutatom az üzenetet.|Показываю сообщение.
aláír|подписывать|Itt írok alá.|Я распишусь здесь.`,
  ['Вежливая просьба · Szeretnék','Szeretnék + инфинитив передаёт «я хотел(а) бы». Сравните: Szeretnék átvenni egy csomagot. — Я хотел(а) бы забрать посылку. Szeretném átvenni a csomagomat. — Я хотел(а) бы забрать свою посылку. Egy csomagot — неопределённый объект, a csomagomat — определённый объект с притяжательным суффиксом. Поэтому меняется форма szeretnék / szeretném. Megmutatná a kódot? — вежливая просьба; Hol írjam alá? — где мне расписаться?'],
  [['Szeretnék átvenni egy csomagot.','Я хотел(а) бы забрать посылку.','egy csomagot — одну посылку'],['Megmutatná a kódot?','Не могли бы вы показать код?','-ná выражает вежливую просьбу'],['Elég a telefonomon megmutatni?','Достаточно показать на телефоне?','elég + инфинитив — достаточно сделать'],['Igen, utána itt írjon alá.','Да, потом распишитесь здесь.','írjon alá — распишитесь']],
  ['Что нужно сделать после показа кода?','Расписаться.','Заплатить.','Позвонить.'],
  ['___ átvenni egy csomagot. (Я хотел бы…)','Szeretnék','Szeretném','Szeretnél','Egy csomagot — неопределённый объект, поэтому szeretnék.'],
  ['На почте','Представьте, что вы пришли за своей посылкой. Скажите, что хотите её забрать, предложите показать удостоверение и код, уточните, достаточно ли показать код на телефоне, и спросите, где расписаться. Не вводите настоящий код или свои персональные данные. По желанию, устно: 1) попросите выдать посылку; 2) уточните, что показать; 3) спросите, где расписаться.','Szeretném átvenni a csomagomat. / Itt van az igazolványom. / Itt van a kód is. / Elég a telefonomon megmutatni? / Hol írjam alá?']);
  units[units.length-1].writingTranslations=['Я хотел(а) бы забрать свою посылку.','Вот моё удостоверение.','Вот и код.','Достаточно показать его на телефоне?','Где мне расписаться?'];
  unit('appointment','Перенос встречи','Időpont-módosítás','Предложите другое время и объясните причину.','Вспомните A1: Mikor? — «Когда?», Kedden — «во вторник». Теперь предложите другой день и точное время.',
`időpont|назначенное время|Van szabad időpont?|Есть свободное время для записи?
módosít|изменять|Módosítom a foglalást.|Я изменяю бронирование.
délelőtt|до полудня, в первой половине дня|Délelőtt dolgozom.|Я работаю в первой половине дня.
délután|после полудня, во второй половине дня|Délután ráérek.|После полудня я свободен / свободна.
ráér|быть свободным, иметь время|Mikor érsz rá?|Когда ты свободен / свободна?
megfelel|подходить|Megfelel a kedd?|Вторник подойдёт?`,
  ['От и до · -tól/-től, -ig','Для начала интервала используйте -tól/-től, для конца — -ig: Kettőtől négyig — с двух до четырёх. Mikortól? — с какого времени? Meddig? — до какого времени? Háromkor — в три часа (точка, а не промежуток). Kedden — во вторник; a keddi időpont — запись на вторник.'],
  [['Módosíthatjuk a keddi időpontot?','Можем перенести встречу, назначенную на вторник?','-hat — возможность'],['Mikor ér rá szerdán?','Когда вы свободны в среду?','szerdán — в среду'],['Kettőtől négyig ráérek.','Я свободен с двух до четырёх.','kettő → kettőtől'],['Akkor találkozzunk háromkor!','Тогда встретимся в три!','-kor — в указанное время']],
  ['Какое время предложили в конце?','В среду в три.','Во вторник в три.','В среду в четыре.'],
  ['Kettőtől ___ ráérek. (до четырёх)','négyig','négytől','négykor','Конец интервала обозначает -ig.'],
  ['Новое время','Представьте, что вам нужно перенести запись. Напишите вежливое сообщение: попросите изменить назначенное на вторник время, объясните причину, предложите интервал в среду, уточните конкретное время и поблагодарите. По желанию, устно: 1) попросите перенести запись; 2) назовите интервал; 3) согласуйте конкретный час.','Szeretném módosítani a keddi időpontot. / Kedden délelőtt dolgozom. / Szerdán kettőtől négyig ráérek. / Megfelel Önnek szerdán háromkor? / Köszönöm a segítségét!']);
  units[units.length-1].writingTranslations=['Я хотел(а) бы перенести запись со вторника.','Во вторник до обеда я работаю.','В среду я свободен(-на) с двух до четырёх.','Вам подойдёт среда в три часа?','Спасибо за помощь!'];
  unit('market','На рынке','A piacon','Сравните цены и выберите товар.','Вспомните A1: Mennyibe kerül? — «Сколько стоит?». Теперь сравните два товара по цене и вкусу.',
`alma|яблоко|Friss az alma.|Яблоки свежие.
körte|груша|Édes a körte.|Груша сладкая.
olcsó|дешёвый|Ez olcsó.|Это дёшево.
drága|дорогой|A szőlő drága.|Виноград дорогой.
édes|сладкий|Ez édesebb.|Это слаще.
kiló|килограмм|Két kilót kérek.|Мне два килограмма, пожалуйста.`,
  ['Сравнение · -bb és -nál/-nél','Olcsóbb — дешевле, édesebb — слаще. A körte édesebb, mint az alma = A körte édesebb az almánál. Можно использовать mint (чем) или -nál/-nél у объекта сравнения. Háromszáz forinttal olcsóbb — на триста форинтов дешевле: -val/-vel показывает разницу. Kilónként — за килограмм.'],
  [['Melyik alma édesebb?','Какое яблоко слаще?','édes → édesebb'],['A piros édesebb a zöldnél.','Красное слаще зелёного.','zöld → zöldnél'],['És melyik olcsóbb?','А какое дешевле?','olcsó → olcsóbb'],['A zöld olcsóbb, mint a piros.','Зелёное дешевле красного.','mint — чем']],
  ['Какие яблоки выбрать, если важнее цена?','Зелёные яблоки.','Красные яблоки.','Оба стоят одинаково.'],
  ['A piros édesebb a ___. (чем зелёное)','zöldnél','zöldből','zöldig','У слова zöld гласная переднего ряда, поэтому -nél.'],
  ['Две покупки','Представьте рынок: яблоки стоят 600 Ft/кг, груши — 900 Ft/кг и слаще. Спросите цену, назовите обе цены, сравните вкус и разницу в цене, затем выберите товар с объяснением. Это учебные, вымышленные цены. По желанию, устно: 1) спросите цену; 2) сравните товары; 3) закажите один из них и объясните выбор.','Mennyibe kerül egy kiló alma? / Az alma kilója hatszáz forint, a körtéé kilencszáz. / A körte édesebb, mint az alma. / Az alma háromszáz forinttal olcsóbb kilónként. / Az almából kérek egy kilót, mert olcsóbb.']);
  units[units.length-1].writingTranslations=['Сколько стоит килограмм яблок?','Килограмм яблок стоит шестьсот форинтов, груш — девятьсот.','Груши слаще яблок.','Яблоки на триста форинтов дешевле за килограмм.','Мне килограмм яблок, пожалуйста, потому что они дешевле.'];
  unit('train','Поездка с пересадкой','Utazás átszállással','Узнайте, где нужно пересесть и сколько времени есть.','Вспомните A1: Hová mész? — «Куда ты идёшь/едешь?». Теперь уточните, где и когда нужно пересесть.',
`vonat|поезд|Késik a vonat.|Поезд опаздывает.
vágány|путь на станции|Ez a második vágány.|Это второй путь.
átszáll|делать пересадку|Itt szállok át.|Здесь я пересаживаюсь.
késik|опаздывать|A busz tíz percet késik.|Автобус опаздывает на десять минут.
elér|успевать на транспорт|Elérjük a vonatot.|Мы успеем на поезд.
jegy|билет|Van már jegyem.|У меня уже есть билет.`,
  ['Необходимость · kell','Kell + инфинитив — нужно что-то сделать. Át kell szállni. — Нужно пересесть. В вопросе Hol kell átszállni? приставка át остаётся при инфинитиве; в Hol szállunk át? она стоит после личной формы глагола. Melyik vágányról? — с какого пути? Mennyi időnk van az átszállásra? — сколько у нас времени на пересадку? Не путайте место отправления (-ról/-ről) и время на действие (-ra/-re).'],
  [['Át kell szállni Szeged felé?','По пути в Сегед нужна пересадка?','át + kell + szállni'],['Igen, Kecskeméten kell átszállni.','Да, нужно пересесть в Кечкемете.','В фокусе место пересадки.'],['Mennyi időnk van?','Сколько у нас времени?','időnk — наше время'],['Tíz percünk van a következő vonatig.','У нас десять минут до следующего поезда.','vonatig — до поезда']],
  ['Сколько времени на пересадку?','Десять минут.','Два часа.','Пересадки нет.'],
  ['Hol kell ___? (пересесть)','átszállni','átszállok','átszállunk','После kell здесь требуется инфинитив на -ni.'],
  ['Мой маршрут','Разыграйте вымышленную поездку на поезде. Назовите пункт назначения, спросите, где пересесть, ответьте на этот вопрос, спросите, сколько времени на пересадку, и назовите время. По желанию, устно: 1) спросите о пересадке; 2) назовите её место; 3) уточните время и скажите, успеваете ли вы. Это вымышленный маршрут, не реальное расписание.','Szegedre szeretnék utazni. / Hol kell átszállni? / Kecskeméten kell átszállni. / Mennyi időnk van az átszállásra? / Tíz percünk van az átszállásra.']);
  units[units.length-1].writingTranslations=['Я хотел(а) бы поехать в Сегед.','Где нужно пересесть?','Нужно пересесть в Кечкемете.','Сколько у нас времени на пересадку?','У нас десять минут на пересадку.'];
  unit('repair','Ремонт в квартире','Javítás a lakásban','Сообщите о неисправности и договоритесь о визите.','Вспомните A1: Nincs meleg víz — «Нет горячей воды». Теперь не только назовите неисправность, но и объясните причину обращения и договоритесь о времени.',
`csap|кран|Csöpög a csap.|Кран капает.
szerelő|мастер|Megjött a szerelő.|Мастер пришёл.
javítás|ремонт|Meddig tart a javítás?|Сколько продлится ремонт?
elromlik|сломаться|Elromlott a mosógép.|Стиральная машина сломалась.
víz|вода|Nincs meleg víz.|Нет горячей воды.
azért|поэтому, с той целью|Azért hívlak, mert baj van.|Звоню тебе, потому что возникла проблема.`,
  ['Причина и следствие · mert, ezért','Mert вводит причину, ezért — следствие: Hívom a szerelőt, mert csöpög a csap. Csöpög a csap, ezért hívom a szerelőt. Azért írok, mert… — я пишу, потому что… Сравните hatkor — в шесть, hat után — после шести. Ki tudna jönni? — не могли бы вы приехать?'],
  [['Miért hívott?','Почему вы позвонили?','miért? — почему?'],['Azért, mert csöpög a csap.','Потому что кран капает.','azért, mert — потому что'],['Most dolgozom, ezért csak este tudok menni.','Сейчас я работаю, поэтому смогу прийти только вечером.','ezért — поэтому'],['Rendben, hat után otthon leszek.','Хорошо, после шести я буду дома.','leszek — буду']],
  ['Когда хозяин будет дома?','После шести вечера.','До обеда.','Только завтра.'],
  ['Hívom a szerelőt, ___ csöpög a csap.','mert','ezért','pedig','Капающий кран — причина звонка: mert.'],
  ['Сообщение мастеру','Представьте бытовую неисправность. Напишите мастеру пять фраз: почему обращаетесь, что именно не получается, что хотите согласовать, когда будете дома и может ли мастер приехать в это время. По желанию, устно: 1) назовите причину с mert; 2) объясните следствие с ezért; 3) вежливо согласуйте время.','Azért írok, mert csöpög a csap. / Nem tudom rendesen elzárni. / Ezért szeretnék időpontot egyeztetni. / Hat után otthon leszek. / Ki tudna jönni ma este?']);
  units[units.length-1].writingTranslations=['Я пишу, потому что кран капает.','Я не могу нормально его закрыть.','Поэтому я хотел(а) бы согласовать время визита.','После шести я буду дома.','Не могли бы вы приехать сегодня вечером?'];
  unit('invitation','Приглашение в гости','Vendégség','Примите приглашение и предложите помощь.','Вспомните A1: Hány órakor? — «Во сколько?». Теперь примите приглашение, уточните время и предложите помощь при реальном условии.',
`vendég|гость|Vendégek jönnek.|Придут гости.
meghív|приглашать|Meghívlak vacsorára.|Приглашаю тебя на ужин.
desszert|десерт|Kész a desszert.|Десерт готов.
sütemény|пирожное, выпечка|Süteményt hozok.|Я принесу выпечку.
segít|помогать|Segítek neked.|Я тебе помогу.
szívesen|с удовольствием|Szívesen megyek.|С удовольствием приду.`,
  ['Реальное условие · ha','Если условие реально, о будущем часто говорят в настоящем времени в обеих частях: Ha ráérek, elmegyek. — Если буду свободен(-на), пойду. Ставим запятую между частями. Vigyek valamit? — Мне что-нибудь принести (туда, где вы будете)? Хозяин отвечает: Hozz süteményt! — Принеси выпечку (сюда, к нам).'],
  [['Eljössz szombaton vacsorára?','Придёшь в субботу на ужин?','eljössz — придёшь'],['Szívesen! Vigyek valamit?','С удовольствием! Что-нибудь принести?','vigyek? — мне принести?'],['Ha van időd, hozz süteményt!','Если есть время, принеси выпечку!','ha — если'],['Ha korán végzek, sütök egy tortát.','Если закончу рано, испеку торт.','sütök — испеку']],
  ['При каком условии гость испечёт торт?','Если рано закончит.','Если ужин отменят.','Если будет воскресенье.'],
  ['___ van időd, hozz süteményt! (Если…)','Ha','Mert','Ezért','Ha вводит условие.'],
  ['Ответ на приглашение','Друг пригласил вас на ужин. Поблагодарите, примите приглашение, уточните время, предложите что-нибудь принести и назовите реальное условие, при котором приготовите десерт. По желанию, устно: 1) примите приглашение; 2) уточните время; 3) предложите помощь с помощью ha.','Köszönöm a meghívást! / Szívesen elmegyek. / Hány órakor kezdődik a vacsora? / Vigyek valamit? / Ha korán végzek, sütök egy tortát.']);
  units[units.length-1].writingTranslations=['Спасибо за приглашение!','С удовольствием приду.','Во сколько начинается ужин?','Мне что-нибудь принести?','Если закончу рано, испеку торт.'];
  unit('lost','В бюро находок','Talált tárgyak','Опишите потерянную вещь и отличите её от похожей.','Вспомните A1: Hol a kulcsom? — «Где мой ключ?». Теперь не просто назовите пропажу, а отличите свою вещь от чужой.',
`táska|сумка|Ez a táskám.|Это моя сумка.
kulcs|ключ|Hol a kulcsom?|Где мой ключ?
elveszít|терять|Elveszítettem a táskámat.|Я потерял(а) сумку.
talál|находить|Találtam egy kulcsot.|Я нашёл / нашла ключ.
fekete|чёрный|A táskám fekete.|Моя сумка чёрная.
zseb|карман|A zsebemben van.|Это у меня в кармане.`,
  ['Принадлежность · az enyém','A táskám — моя сумка. Вместо повторения существительного: Ez az enyém — это моё; Ez a tiéd? — это твоё?; Ez az öné? — это ваше (вежливо)? Род не различается. Az enyémen két zseb van — на моей два кармана: к enyém присоединяется окончание -en, отвечающее на hol? (где?). Rajta — на нём/ней.'],
  [['Elveszítettem a fekete táskámat.','Я потерял(а) свою чёрную сумку.','táska → táskám → táskámat'],['Ez a táska az öné?','Это ваша сумка?','az öné — ваша'],['Nem, az enyémen két zseb van.','Нет, у моей сумки два кармана.','enyém + -en — на моей'],['Akkor nézze meg ezt a másikat!','Тогда посмотрите на другую сумку!','ezt a másikat — эту другую']],
  ['Как отличить нужную сумку?','На ней два кармана.','У неё нет карманов.','Она красная.'],
  ['Ez a táska ___. (Эта сумка моя.)','az enyém','az öné','a tiéd','Az enyém обозначает принадлежность говорящему.'],
  ['Опознание пропавшей вещи','Представьте, что в бюро находок вам показывают похожую сумку, но она не ваша. Назовите пропажу и место, где оставили вещь, объясните, что показанная сумка чужая, и назовите две особые приметы своей. По желанию, устно: 1) сообщите о пропаже; 2) отличите чужую вещь от своей с enyém; 3) назовите две приметы.','Tegnap elveszítettem a táskámat. / A buszon hagytam. / Ez nem az enyém. / Az enyémen két zseb van. / Egy piros kulcstartó is van rajta.']);
  units[units.length-1].writingTranslations=['Вчера я потерял(а) свою сумку.','Я оставил(а) её в автобусе.','Это не моя.','На моей сумке два кармана.','На ней также есть красный брелок.'];

  unit('pharmacy','В аптеке','A gyógyszertárban','Узнайте, где найти инструкцию, и попросите фармацевта объяснить её.','Вспомните A1: Nem értem — «Я не понимаю». В аптеке уточняем, где инструкция, и вежливо просим объяснить непонятное.',
`gyógyszertár|аптека|Hol van a gyógyszertár?|Где аптека?
gyógyszer|лекарство|Itt a gyógyszer.|Вот лекарство.
utasítás|инструкция|Elolvasom az utasítást.|Я прочитаю инструкцию.
doboz|коробка|A dobozon van az utasítás.|Инструкция на коробке.
megkérdez|спрашивать|Megkérdezem a gyógyszerészt.|Я спрошу фармацевта.
gyógyszerész|фармацевт|A gyógyszerész segít.|Фармацевт помогает.`,
  ['Повелительное наклонение · вежливое обращение','При обращении на «вы» используются формы третьего лица: várjon, kérdezzen. С неопределённым дополнением: Magyarázzon el egy mondatot! С определённым: Magyarázza el ezt a mondatot! В этих просьбах приставка el стоит после глагола. Betegtájékoztató — листок-вкладыш для пациента.'],
  [['Hol találom az utasítást?','Где мне найти инструкцию?','találom — определённое спряжение'],['Olvassa el a dobozon lévő utasítást!','Прочитайте инструкцию на коробке!','olvassa el — вежливое побуждение'],['És ha nem értem?','А если я не понимаю?','ha — если'],['Kérdezze meg a gyógyszerészt!','Спросите фармацевта!','kérdezze meg — определённое спряжение']],
  ['К кому обратиться, если инструкция непонятна?','К фармацевту.','К водителю.','К продавцу одежды.'],
  ['___ el az utasítást! (Прочитайте!)','Olvassa','Olvasol','Olvastam','Az utasítást — определённое дополнение; при вежливом обращении нужна форма olvassa.'],
  ['В аптеке','Представьте вымышленную ситуацию в аптеке: спросите, где листок-вкладыш, попросите показать его, скажите, что не понимаете одно предложение, попросите объяснить и поблагодарите. Это языковое упражнение, не медицинская консультация. По желанию, устно: 1) спросите, где инструкция; 2) вежливо попросите объяснить конкретную фразу; 3) поблагодарите.','Hol találom a betegtájékoztatót? / Meg tudná mutatni? / Nem értem ezt a mondatot. / Kérem, magyarázza el! / Köszönöm szépen!']);
  units[units.length-1].writingTranslations=['Где мне найти листок-вкладыш?','Не могли бы вы показать его?','Я не понимаю это предложение.','Пожалуйста, объясните его!','Большое спасибо!'];
  unit('clothes','Покупка одежды','Ruhavásárlás','Уточните размер и решите, какую вещь купить.','Вспомните A1: Egy zsemlét kérek — «Мне, пожалуйста, булочку». Та же форма в магазине одежды: Egy kabátot kérek. Теперь спросите, можно ли примерить именно это пальто, и выберите размер.',
`méret|размер|Ez a méretem.|Это мой размер.
felpróbál|примерять|Felpróbálok egy kabátot.|Я примерю пальто.
kabát|пальто, куртка|Ez a kabát meleg.|Это пальто тёплое.
próbafülke|примерочная|Hol a próbafülke?|Где примерочная?
szűk|тесный|Ez túl szűk.|Это слишком тесное.
megvesz|покупать|Megveszem ezt a kabátot.|Я куплю это пальто.`,
  ['Два спряжения · veszek / veszem','С одним и тем же глаголом: megveszek egy kabátot — куплю какое-нибудь пальто; megveszem ezt a kabátot — куплю это пальто. Egy kabátot — неопределённое дополнение; ezt a kabátot — определённое. Felpróbálhatok egy kabátot? — можно примерить какое-нибудь пальто? Felpróbálhatom ezt a kabátot? — можно примерить это пальто? Egy számmal nagyobb — на один размер больше.'],
  [['Felpróbálhatom ezt a kabátot?','Можно примерить это пальто?','ezt a kabátot — определённый объект'],['Persze, ott van a próbafülke.','Конечно, примерочная там.','ott van — находится там'],['Ez túl szűk. Van nagyobb méret?','Оно слишком тесное. Есть размер побольше?','nagyobb — больше'],['Igen, tessék, itt van.','Да, пожалуйста, вот оно.','tessék — пожалуйста'],['Köszönöm, ezt megveszem.','Спасибо, я куплю это пальто.','megveszem — определённое спряжение']],
  ['Почему покупатель просит другой размер?','Пальто тесное.','Пальто слишком дорогое.','Примерочная закрыта.'],
  ['Ezt a kabátot ___. (Я куплю это пальто.)','megveszem','megveszek','megveszel','Ezt a kabátot — определённое дополнение; форма первого лица единственного числа — megveszem.'],
  ['В магазине одежды','Сыграйте покупателя: скажите, что ищете пальто, попросите разрешения примерить конкретное пальто, объясните, что оно тесное, спросите размер побольше и сообщите о выборе. По желанию, устно: 1) попросите разрешения примерить вещь; 2) объясните, почему нужен другой размер; 3) после воображаемой примерки решите, купите её или нет.','Egy kabátot keresek. / Felpróbálhatom ezt a kabátot? / Ez túl szűk. / Van egy számmal nagyobb? / Köszönöm, ez már jó, ezt megveszem.']);
  units[units.length-1].writingTranslations=['Я ищу пальто.','Можно примерить это пальто?','Оно слишком тесное.','Есть на размер больше?','Спасибо, это уже подходит, я его куплю.'];
  unit('workhelp','Просьба о помощи на работе','Segítségkérés a munkahelyen','Вежливо попросите коллегу о помощи.','Вспомните A1: Tudsz segíteni? — «Можешь помочь?». Теперь смягчите просьбу и уточните, что именно непонятно.',
`kolléga|коллега|A kollégám segít.|Мой коллега помогает.
feladat|задание|Nehéz a feladat.|Задание трудное.
megmutat|показывать|Megmutatom a példát.|Я покажу пример.
elmagyaráz|объяснять|Elmagyarázom a szabályt.|Я объясню правило.
perc|минута|Van öt perced?|У тебя есть пять минут?
befejez|заканчивать|Befejezem a munkát.|Я закончу работу.`,
  ['Вежливая просьба · -na/-ne','Tudnál segíteni? — Не мог бы ты помочь? При обращении на «вы»: Tudna segíteni? Megmutatnál egy példát? — Не мог бы ты показать какой-нибудь пример? Megmutatnád a példát? — Не мог бы ты показать этот пример? При определённом прямом дополнении меняется форма глагола. При обращении на «вы»: Megmutatná a példát?'],
  [['Tudnál egy percre segíteni?','Не мог(ла) бы ты помочь на минутку?','tudnál — обращение на ты'],['Persze. Mi a probléma?','Конечно. В чём проблема?','mi — что'],['Megmutatnád a példát?','Не мог(ла) бы ты показать этот пример?','megmutatnád — определённое спряжение'],['Igen, utána befejezheted a feladatot.','Да, потом сможешь закончить задание.','-het — возможность']],
  ['О чём просит коллега?','Показать пример.','Купить билет.','Перенести встречу.'],
  ['___ segíteni? (Не мог бы ты помочь?)','Tudnál','Tudna','Tudnék','Tudnál — условное наклонение, второе лицо единственного числа; обращение на ты.'],
  ['Просьба коллеге','Представьте, что вы не поняли задание. Обратитесь к коллеге на «ты»: спросите, есть ли минутка, попросите помочь, объясните затруднение, попросите показать пример и поблагодарите. По желанию, устно: 1) произнесите просьбу на «ты»; 2) повторите её на «вы»; 3) проверьте, правильно ли выбрали форму для a példát.','Van egy perced? / Tudnál segíteni? / Nem értem ezt a feladatot. / Megmutatnád a példát? / Köszönöm szépen!']);
  units[units.length-1].writingTranslations=['У тебя есть минутка?','Не мог бы ты помочь?','Я не понимаю это задание.','Не мог бы ты показать пример?','Большое спасибо!'];
  // Reuse verified bilingual source readings; existing IDs and order remain unchanged.
  units.push(...[
  {
    "id": "new-colleague",
    "hu": "Új kolléga érkezik",
    "lesson": {
      "title": "Новый коллега",
      "goal": "Представьтесь коллеге, расскажите о прошлом и планах.",
      "bridge": "Вспомните A1: Péter vagyok — «Я Петер». Теперь при знакомстве расскажите, где работаете сейчас, чем занимались вчера и что будете делать завтра.",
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
        "Сравните три времени у одного глагола: most dolgozom — сейчас работаю, tegnap dolgoztam — вчера работал(а), holnap dolgozni fogok — завтра буду работать. Прошедшее время часто содержит -t/-tt; согласуйте форму с лицом. Будущее можно выразить также настоящим с указанием времени: Holnap dolgozom. Ebédidőben találkozunk — договорённость на будущее.",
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
        "Представьтесь новому коллеге на вымышленном рабочем месте. Напишите пять коротких предложений: имя, где сейчас работаете, чем занимались вчера, что будете делать завтра и предложение встретиться в обеденный перерыв. По желанию, устно: 1) представьтесь; 2) расскажите о вчерашнем дне и завтрашнем плане; 3) договоритесь, когда увидитесь.",
        "Péter vagyok. / Egy pékségben dolgozom. / Tegnap a konyhában dolgoztam. / Holnap dolgozni fogok. / Ebédidőben találkozzunk!"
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
      "Я Петер.",
      "Я работаю в пекарне.",
      "Вчера я работал(а) на кухне.",
      "Завтра я буду работать.",
      "Давай встретимся в обеденный перерыв!"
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
      "bridge": "Вспомните A1: Hétkor kelek fel. — «Я встаю в семь». Теперь расскажите не только о времени, но и о том, что обычно делаете и что сегодня будет иначе.",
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
        "Szoktam + инфинитив обозначает привычку в настоящем: Reggel teát szoktam inni. Не путайте эту конструкцию с рассказом о вчерашнем дне. Nyolckor — в восемь; nyolctól négyig — с восьми до четырёх. Általában — обычно, néha — иногда, soha nem — никогда не.",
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
        "Напишите пять предложений о своём обычном буднем дне или о вымышленном герое: когда встаёте, что обычно делаете утром, с какого до какого часа работаете или учитесь, что иногда делаете вечером и что сегодня будет иначе. По желанию, устно: 1) расскажите о двух привычках; 2) назовите промежуток времени; 3) объясните изменение сегодняшнего плана.",
        "Hétkor kelek fel. / Reggel általában teát szoktam inni. / Nyolctól négyig dolgozom. / Munka után néha magyarórára járok. / Ma azonban később megyek haza, mert találkozom egy barátommal."
      ],
      "min": 5,
      "sourceLesson": 2
    },
    "translations": [
      "Анна: Когда ты обычно возвращаешься домой?",
      "Максим: Обычно около пяти.",
      "Анна: А сегодня?",
      "Максим: Сегодня позже, потому что встречаюсь с другом.",
      "Анна: Тогда приятно провести время!",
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
      "Я встаю в семь.",
      "Утром я обычно пью чай.",
      "Я работаю с восьми до четырёх.",
      "После работы я иногда хожу на занятия по венгерскому.",
      "Но сегодня я вернусь домой позже, потому что встречаюсь с другом."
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
      "bridge": "Вспомните A1: Hol van a bolt? — «Где магазин?». Теперь уточните, где находится здание, куда идти и сколько времени займёт дорога.",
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
          "Я живу на втором этаже по венгерскому счёту (на третьем по российскому)."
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
        "Hol? — где: a piacon; hová? — куда: a piacra; honnan? — откуда: a piacról. Az utca végén — в конце улицы (место), az utca végéig — до конца улицы (граница движения). A gyógyszertárral szemben — напротив аптеки. В Венгрии földszint — этаж на уровне земли (0), első emelet — следующий этаж, második emelet — третий по обычному российскому счёту.",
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
            "Её квартира находится на тихой улице, на втором этаже по венгерскому счёту (на третьем по российскому)."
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
        "Представьте, что новый знакомый хочет узнать, где вы живёте и как дойти до магазина. Напишите пять фраз: на каком этаже вы живёте (по венгерскому счёту), что есть перед домом, где магазин, как туда дойти и сколько времени займёт дорога. По желанию, устно: 1) покажите на воображаемом плане два места; 2) объясните маршрут от дома; 3) уточните время в пути.",
        "A második emeleten lakom. / A ház előtt buszmegálló van. / A bolt a gyógyszertárral szemben van. / Menjen egyenesen az utca végéig, aztán forduljon jobbra! / Öt perc gyalog."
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
      "Я живу на втором этаже по венгерскому счёту (на третьем по российскому).",
      "Перед домом есть автобусная остановка.",
      "Магазин находится напротив аптеки.",
      "Идите прямо до конца улицы, затем поверните направо!",
      "Пять минут пешком."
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
      "bridge": "Вспомните A1: Szeretek zenét hallgatni — «Я люблю слушать музыку». Теперь скажите, какая музыка вам нравится, и пригласите друга на концерт.",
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
        "Szeretek + инфинитив выражает любимое занятие: Szeretek zenét hallgatni. Szeretem употребляется с определённым дополнением, в том числе с целой категорией: Szeretem a zenét — «Я люблю музыку». У tetszik строение похоже на русское «мне нравится»: Nekem tetszik ez a dal (одна песня), Nekem tetszenek ezek a dalok (несколько песен).",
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
            "На прошлой неделе Аги, коллега Кати, пригласила её на музыкальный вечер под открытым небом."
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
        "Напишите пять фраз в сообщении другу. 1) Назовите любимое занятие с szeretek + инфинитивом. 2) Назовите музыку или кино, которые любите, с szeretem + определённым дополнением. 3) Скажите, что вам нравятся несколько песен или фильмов (tetszenek). 4) Пригласите друга на вымышленное мероприятие. 5) Предложите точное время и место встречи. По желанию, устно: 1) расскажите о своих предпочтениях; 2) пригласите друга; 3) предложите время и место.",
        "Szeretek zenét hallgatni. / Nagyon szeretem a magyar zenét. / Tetszenek ezek a dalok. / Van kedved szombaton koncertre menni? / Találkozzunk fél hatkor a bejáratnál!"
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
      "why": "Szeretek уже выражает первое лицо («я люблю»), поэтому глагол действия hallgatni стоит в инфинитиве. Hallgatok — «я слушаю», hallgattam — «я слушал(а)»: это самостоятельные личные формы, а не второй глагол в этой модели."
    },
    "writingTranslations": [
      "Я люблю слушать музыку.",
      "Я очень люблю венгерскую музыку.",
      "Мне нравятся эти песни.",
      "Хочешь сходить на концерт в субботу?",
      "Давай встретимся в половине шестого у входа!"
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
      "bridge": "Вспомните A1: a fejem — «моя голова». Чтобы объяснить жалобу, скажите Fáj a fejem — «У меня болит голова». Теперь добавьте, как давно вы себя плохо чувствуете.",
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
        "В русском «у меня болит голова» принадлежность выражается словами «у меня». В венгерском — окончанием: a fejem. Если болит одна часть тела, используйте fáj; если несколько — fájnak. Fáj a fejem — «У меня болит голова»; Fájnak az izmaim — «У меня болят мышцы». Личный инфинитив обозначает, кто должен что-то сделать: Mit kell magammal hoznom? — «Что мне нужно взять с собой?»",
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
            "Администратор спросил, как давно её беспокоят симптомы."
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
        "Составьте вымышленный диалог из пяти реплик. 1) Пациент вежливо просит записать его на приём. 2) Регистратор спрашивает, когда появились жалобы. 3) Пациент называет срок и два симптома: fáj + единственное число, fájnak + множественное. 4) Регистратор предлагает время. 5) Пациент подтверждает время и спрашивает, что нужно взять с собой (kell + личный инфинитив). Это языковая тренировка, не медицинская консультация; реальные медицинские данные не нужны. По желанию, устно: 1) попросите записать вас; 2) опишите вымышленные жалобы; 3) подтвердите время и уточните, что взять.",
        "Jó napot kívánok! Szeretnék időpontot kérni. / Mióta vannak panaszai? / Tegnap óta fáj a fejem, és fájnak az izmaim. / Holnap tízkor tudjuk fogadni. / Köszönöm, megfelel. Mit kell magammal hoznom?"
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
      "q": "Fáj a ___. (У меня болит голова.)",
      "a": [
        "fejem",
        "fejed",
        "feje"
      ],
      "ok": 0,
      "why": "A fejem — «моя голова»: -em выражает первое лицо. A fejed — «твоя голова»; a feje — «его или её голова». При единственном подлежащем: fáj."
    },
    "writingTranslations": [
      "Добрый день! Я хотел(а) бы записаться на приём.",
      "Как давно вас беспокоят симптомы?",
      "Со вчерашнего дня у меня болит голова и болят мышцы.",
      "Мы можем принять вас завтра в десять.",
      "Спасибо, мне подходит. Что мне нужно взять с собой?"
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
      "bridge": "Вспомните A1: Miért? — Почему? Ответьте на вопрос Miért vagy ideges? («Почему ты нервничаешь?»): назовите причину с mert («потому что»).",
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
        "Запоминайте венгерские выражения вместе с вопросом и окончанием. Örülök minek? — «Чему я рад(а)?»: a segítségnek (-nak/-nek). Félek mitől? — «Чего я боюсь?»: a vizsgától (-tól/-től). Büszke vagyok mire? — «Чем / кем я горжусь?»: magamra (-ra/-re). Сравните с русскими вопросами: окончания нельзя переводить буквально. Причину можно добавить с mert.",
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
        "Напишите пять реплик, которые можно сказать другу до и после совместной подготовки к экзамену или выступлению. 1) Назовите своё чувство и причину с mert. 2) Скажите, чего боитесь (fél… -tól/-től). 3) Попросите друга потренироваться вместе. 4) Скажите, чему вы рады (örül… -nak/-nek). 5) Скажите, что успокоились (megnyugszik) и чем гордитесь (büszke… -ra/-re). Можно выдумать ситуацию. По желанию, устно: 1) назовите чувство; 2) объясните причину и попросите помочь; 3) скажите, как изменилось ваше настроение.",
        "Ma ideges vagyok, mert délután vizsgázom. / Félek a vizsgától. / Gyakorolsz velem egy kicsit? / Örülök a segítségednek. / Most már megnyugodtam, és büszke vagyok magamra."
      ],
      "min": 5,
      "sourceLesson": 10
    },
    "translations": [
      "Ева: Привет, Аня!",
      "Что случилось?",
      "Вижу, ты очень нервничаешь.",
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
      "why": "Örülök minek? — «Чему я рад(а)?» Здесь нужно -nak/-nek: a jó hírnek. В слове hír гласная переднего ряда í, и форма этого слова — hírnek. Сравните другие выражения: fél valamitől, büszke valamire."
    },
    "writingTranslations": [
      "Сегодня я нервничаю, потому что днём у меня экзамен.",
      "Я боюсь экзамена.",
      "Потренируешься со мной немного?",
      "Я рад(а) твоей помощи.",
      "Теперь я уже успокоился (успокоилась) и горжусь собой."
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
      "bridge": "Вспомните A1: Nem értem. — «Я не понимаю». Теперь попросите помочь: Tudsz segíteni? — «Можешь помочь?» Дайте инструкции в ответ.",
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
        "В обычной просьбе или инструкции приставка часто стоит после глагола: Kapcsold be a telefont! Сравните с неопределённым дополнением: Nyiss meg egy böngészőt! («Открой браузер!») и с конкретным: Nyisd meg az óra linkjét! («Открой ссылку на урок!»). Отрицательная инструкция начинается с ne: Ne kapcsold ki!",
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
        "Напишите пять реплик для двух собеседников. 1) Первый называет проблему с телефоном. 2) Второй даёт инструкцию для подключения к интернету. 3) Он просит открыть любой браузер (egy…). 4) Он просит открыть конкретную ссылку (az…). 5) Он говорит, чего не делать во время урока (ne…). Рассмотрите формы повелительного наклонения и положение приставок. По желанию, устно: 1) сообщите о проблеме; 2) дайте три инструкции; 3) добавьте отрицательную инструкцию.",
        "Nem tudom megnyitni az online órát a telefonomon. / Kapcsold be a wifit! / Nyiss meg egy böngészőt! / Nyisd meg az óra linkjét! / Ne kapcsold ki a wifit az óra alatt!"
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
      "q": "___ be a telefont! (Включи телефон! Обращение на «ты».)",
      "a": [
        "Kapcsold",
        "Kapcsolj",
        "Kapcsolsz"
      ],
      "ok": 0,
      "why": "Kapcsold — повелительная форма второго лица с определённым дополнением (a telefont). Kapcsolj — повелительная форма с неопределённым дополнением, а kapcsolsz значит «ты включаешь» в настоящем времени, не просьба."
    },
    "writingTranslations": [
      "Не могу открыть онлайн-урок на телефоне.",
      "Включи Wi-Fi!",
      "Открой браузер!",
      "Открой ссылку на урок!",
      "Не отключай Wi-Fi во время урока!"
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
      "bridge": "Вспомните szeretnék («я хотел(а) бы»). Назовите желание и сравните с воображаемым результатом: Ha több időm lenne, többet olvasnék — «Если бы у меня было больше времени, я бы больше читал(а)».",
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
        "В воображаемой ситуации ставим глагол в условное наклонение и после ha, и в результате: Ha lenne kertem, virágokat ültetnék. Здесь мы представляем, что у нас есть сад. Само слово ha может означать и «если», и «если бы»: смотрите на формы глаголов. Сравните результаты: elolvasnék egy könyvet («я бы прочитал(а) книгу»), но elolvasnám ezt a könyvet («я бы прочитал(а) эту книгу»). Дополнение меняет окончание.",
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
        "Напишите пять предложений. 1) Назовите желание с szeretnék. 2) Скажите, чего сейчас не хватает. 3) Придумайте воображаемое условие с ha и результат с неопределённым дополнением (egy…). 4) Придумайте другое условие и результат с конкретным дополнением (ezt a…). 5) Добавьте, что ещё вы сделали бы с удовольствием. Проверьте формы после ha и в результате: здесь речь о воображаемой, а не о реальной ситуации. По желанию, устно: 1) назовите желание; 2) скажите, что бы вы сделали; 3) повторите ответ с конкретным дополнением.",
        "Szeretnék többet olvasni. / Most kevés szabadidőm van. / Ha több időm lenne, elolvasnék egy rövid regényt. / Ha lenne egy szabad hétvégém, elolvasnám ezt a könyvet. / Szívesen beszélgetnék róla a barátaimmal."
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
      "q": "Ha lenne kertem, virágokat ___. (Если бы у меня был сад, я бы посадил(а) цветы.)",
      "a": [
        "ültetnék",
        "ültetné",
        "ültetnének"
      ],
      "ok": 0,
      "why": "Ültetnék — «я бы посадил(а)»: это воображаемый результат, а не план. Окончание -nék здесь указывает на первое лицо и неопределённое спряжение: virágokat стоит без определённого артикля."
    },
    "writingTranslations": [
      "Я хотел(а) бы больше читать.",
      "Сейчас у меня мало свободного времени.",
      "Если бы у меня было больше времени, я бы прочитал(а) короткий роман.",
      "Если бы у меня были свободные выходные, я бы прочитал(а) эту книгу.",
      "Я бы с удовольствием обсудил(а) её с друзьями."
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
      "goal": "Опишите потерянную вещь и расскажите, где и когда вы её оставили.",
      "bridge": "Вспомните A1: Hol van a kulcs? — «Где ключ?» Теперь расскажите о прошлом: Hol hagytam a kulcsot? — «Где я оставил(а) ключ?»",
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
        "В прошедшем времени выбор спряжения тоже зависит от дополнения: Megtaláltam a táskámat — «Я нашёл/нашла свою сумку»; Találtam egy táskát — «Я нашёл/нашла какую-то сумку». При отрицании в этой модели приставка идёт после глагола: Még nem találtam meg a táskámat. У некоторых глаголов меняется основа: vesz → vett, megy → ment.",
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
        "Напишите 5–8 предложений для бюро находок: где и когда вы оставили вещь, как она выглядит, что было внутри, когда вы заметили пропажу и нашли ли вещь. Если ещё не нашли, попросите помочь. Используйте хотя бы одну фразу в прошлом с конкретной вещью (a táskámat) и одну фразу с nem. Можно выдумать детали. По желанию, устно: 1) опишите вещь; 2) назовите место и время; 3) попросите помочь или скажите, что вещь нашлась.",
        "Tegnap este a buszon hagytam a táskámat. / Egy fekete hátizsákot keresek. / Egy piros füzet volt benne. / Leszállás után vettem észre, hogy nincs nálam. / Még nem találtam meg a táskámat; tudna segíteni?"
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
      "q": "Nem ___ fel a kávézót. (Я не позвонил(а) в кафе.)",
      "a": [
        "hívtam",
        "felhívom",
        "hívok"
      ],
      "ok": 0,
      "why": "Сравните Felhívtam a kávézót и Nem hívtam fel a kávézót. В отрицательном примере fel стоит после глагола, а hívtam передаёт «я позвонил(а)» в прошедшем времени с конкретным дополнением a kávézót."
    },
    "writingTranslations": [
      "Вчера вечером я оставил(а) свою сумку в автобусе.",
      "Я ищу чёрный рюкзак.",
      "В нём была красная тетрадь.",
      "Когда я вышел (вышла) из автобуса, заметил(а), что рюкзака при мне нет.",
      "Я ещё не нашёл (не нашла) свою сумку. Не могли бы вы помочь?"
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
      "bridge": "Вспомните A1: Egy almát kérek. — Мне одно яблоко, пожалуйста. Теперь измените количество: három almát, fél kiló almát. Окончание -t не исчезает.",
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
        "По-русски «три яблока», по-венгерски после числа — единственное число: három alma. В заказе нужно дополнение с -t: három almát, fél kiló almát. Если товар уже назван, можно сказать только fél kilót kérek: -t теперь на слове kiló. Способы оплаты: kártyával («картой»), készpénzzel («наличными»).",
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
        "Напишите пять реплик для покупки на рынке. 1) Спросите цену. 2) Ответьте за продавца: назовите цену за килограмм. 3) Закажите первый продукт по весу. 4) Закажите второй продукт поштучно. 5) Спросите, можно ли оплатить одним из двух способов: картой или наличными. Проверьте единственное число существительного после количества и окончание -t у дополнения. По желанию, устно: 1) спросите цену; 2) закажите оба продукта; 3) уточните способ оплаты.",
        "Mennyibe kerül az alma? / Hatszáz forint kilója. / Fél kiló almát kérek. / Három fej hagymát is kérek. / Fizethetek kártyával?"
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
      "why": "После három существительное стоит в единственном числе. После kérek нужно прямое дополнение: almát. Almákat — множественное число с -t, а alma — форма без -t.",
      "a2Repair": {
        "1": {
          "reason": "Almákat — форма множественного числа с -t. После числительного három множественное число не нужно: по-венгерски három alma, в заказе három almát.",
          "q": "Kérek két ___. (рогалик)",
          "answers": [
            "kiflit",
            "Kérek két kiflit",
            "Két kiflit kérek"
          ],
          "common": {
            "kifliket": "После két не ставим существительное во множественное число.",
            "kifli": "В заказе нужно дополнение с -t."
          },
          "why": "После két — единственное число, а kérek требует винительного падежа: két kiflit."
        },
        "2": {
          "reason": "Alma — форма без окончания дополнения. После kérek нужно almát: перед -t конечное a становится á.",
          "q": "Fél kiló ___ kérek. (сыр)",
          "answers": [
            "sajtot",
            "Fél kiló sajtot kérek",
            "Kérek fél kiló sajtot"
          ],
          "common": {
            "sajt": "После kérek нужно дополнение с -t.",
            "sajtokat": "После обозначения количества здесь не нужно множественное число."
          },
          "why": "Fél kiló sajtot kérek: после количества — единственное число, у дополнения окончание -ot."
        }
      }
    },
    "writingTranslations": [
      "Сколько стоят яблоки?",
      "Шестьсот форинтов за килограмм.",
      "Полкилограмма яблок, пожалуйста.",
      "И ещё три луковицы, пожалуйста.",
      "Можно оплатить картой?"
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
      "bridge": "Вспомните holnap («завтра») и Ha lenne … из урока о желаниях («Если бы был(о) …»). Теперь составьте запасной план на случай, который действительно может наступить.",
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
        "Будущее можно выразить настоящим временем с указанием времени или конструкцией fog + инфинитив. Сравните: Ha lenne kertem, virágokat ültetnék. — воображаемая ситуация; Ha esik az eső, otthon maradunk. — реальный запасной план. Во втором примере esik и maradunk стоят в настоящем времени, хотя речь о будущем.",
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
        "Напишите другу пять фраз: 1) предложите занятие на субботу; 2) назовите время и место встречи; 3) предложите запасной план на случай дождя (ha + настоящее время); 4) сообщите свой план на воскресенье (fog + инфинитив); 5) спросите, подходит ли другу ваш план. Для самопроверки найдите предложение с ha: дождь действительно возможен, поэтому в этой фразе не нужно «бы». По желанию, устно: 1) предложите время и место; 2) назовите запасной план; 3) уточните, подходит ли он другу.",
        "Szombaton biciklizünk a Tisza mellett. / Tízkor találkozzunk a hídnál! / Ha esik az eső, biciklizés helyett múzeumba megyünk. / Vasárnap a családommal fogok ebédelni. / Neked megfelel a szombati terv?"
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
      "why": "В конструкции fogok + инфинитив лицо выражает fogok, а действие — sütni. Sütök означает «я пеку» или в контексте «я испеку», sütöttem — «я пёк / пекла»; обе формы употребляются без fogok."
    },
    "writingTranslations": [
      "В субботу покатаемся на велосипедах вдоль Тисы.",
      "Давай встретимся в десять у моста!",
      "Если пойдёт дождь, вместо велопрогулки пойдём в музей.",
      "В воскресенье буду обедать с семьёй.",
      "Тебе подходит план на субботу?"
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
      "bridge": "Вспомните A1: Mikor indul a vonat? — «Когда отправляется поезд?» Теперь уточните, где нам нужно пересесть и сколько минут есть на пересадку. По желанию, 30 секунд (A2, урок 7): вспомните, как сказать «железнодорожный путь» и «пересесть». Проверьте себя по карточке и диалогу.",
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
        "Личное окончание показывает, кто должен пересесть: Át kell szállnom — мне, Át kell szállnod — тебе, Át kell szállnunk — нам. В вопросе Hol kell átszállnunk? («Где нам пересесть?») át стоит вместе с инфинитивом; без вопросительного слова в модели Át kell szállnunk части разделены. Hány percünk van az átszállásra? — «Сколько у нас минут на пересадку?»",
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
        "Опишите в пяти предложениях вымышленную поездку на выходные. 1) Назовите место, день и транспорт. 2) Скажите, где вам нужно пересесть (át kell szállnunk). 3) Укажите время на пересадку у первого варианта. 4) Выберите один из двух вариантов и объясните почему: на пересадку 8 или 20 минут. 5) Скажите, что будете делать после приезда. Это учебные данные, не расписание. По желанию, устно: 1) вспомните вопрос из урока 7 и спросите, где нам пересесть; 2) уточните путь отправления и время на пересадку; 3) объясните свой выбор. Сверьте вопросы с диалогом и моделями.",
        "Szombaton vonattal utazunk Pécsre. / Sárbogárdon át kell szállnunk. / Az első járatnál nyolc percünk van az átszállásra. / A második járatot választjuk, mert annál húsz percünk van. / Pécsen először a szállodába megyünk."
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
      "q": "Át kell ___. (Нам нужно пересесть.)",
      "a": [
        "szállnunk",
        "szállnom",
        "szállnod"
      ],
      "ok": 0,
      "why": "В русском «нам» указывает на первое лицо множественного числа (mi — «мы»), поэтому нужна форма szállnunk: нам нужно пересесть. Szállnom — мне, szállnod — тебе. Kell не меняется."
    },
    "writingTranslations": [
      "В субботу мы едем в Печ на поезде.",
      "Нам нужно пересесть в Шарбогарде.",
      "На первом рейсе у нас восемь минут на пересадку.",
      "Мы выбираем второй вариант, потому что тогда у нас двадцать минут на пересадку.",
      "В Пече мы сначала пойдём в гостиницу."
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
      "bridge": "Вспомните: Hol dolgozol? — «Где ты работаешь?» Теперь скажите, кем вы работаете: raktárosként dolgozom — «я работаю кладовщиком». Затем добавьте умение: tudok + инфинитив.",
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
        "На вопрос «кем вы работаете?» в венгерском можно ответить с -ként: raktárosként dolgozom. Суффикс не меняется по гармонии гласных: tanárként, mérnökként. Чтобы сказать, что вы умеете делать, используйте tudok + инфинитив: Tudok árut átvenni.",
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
            "На следующей неделе его приглашают на собеседование."
          ],
          [
            "Előtte a feleségével gyakorolja, hogyan mutassa be magyarul a korábbi munkáját.",
            "Перед собеседованием он вместе с женой тренируется рассказывать по-венгерски о своей прежней работе."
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
        "Представьте, что звоните по поводу вакансии. Напишите пять коротких фраз: 1) поздоровайтесь и назовите вакансию; 2) скажите, кем и сколько времени работали (-ként); 3) назовите один навык (tudok + инфинитив); 4) спросите, когда начинается смена; 5) узнайте, куда отправить резюме. Можно использовать вымышленные данные. По желанию, устно: 1) назовите вакансию; 2) расскажите об опыте и навыке; 3) задайте оба вопроса.",
        "Jó napot, a raktárosi állás miatt telefonálok. / Két évig raktárosként dolgoztam. / Tudok árut átvenni. / Mikor kezdődik a műszak? / Hová küldhetem az önéletrajzomat?"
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
      "why": "Recepciósként отвечает на вопрос «кем она работает?», поэтому нужен -ként. -ból/-ből отвечает на «откуда?», а -hoz/-hez/-höz — на «к кому или к чему?»."
    },
    "writingTranslations": [
      "Добрый день! Звоню по поводу вакансии кладовщика.",
      "Я два года работал(а) кладовщиком.",
      "Я умею принимать товар.",
      "Когда начинается смена?",
      "Куда я могу отправить резюме?"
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
      "goal": "Расскажите, кто из ваших близких придёт, и пригласите друга на семейный обед.",
      "bridge": "Вспомните A1: Van testvéred? — «У тебя есть брат или сестра?» Теперь сравните a testvérem («мой брат / моя сестра») и a testvéreim («мои братья и / или сёстры»).",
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
        "Сравните barátom («мой друг») и barátaim («мои друзья»). В barátaim элемент -i- показывает, что друзей несколько, а -m — что речь о моих друзьях. Сравните также testvérem → testvéreim, könyvem → könyveim. После числительного используйте форму единственного числа: Két testvérem van — «У меня двое братьев или сестёр».",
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
            "Они договариваются снова встретиться в следующем месяце, на этот раз у Евы."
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
        "Напишите другу пять предложений с приглашением на обед. 1) Назовите день. 2) Скажите, кто из близких готовит: один человек. 3) Скажите, кто ещё придёт: употребите две формы со значением «мои» для нескольких людей, например testvéreim (-eim) и barátaim (-aim). 4) Пригласите друга. 5) Назовите время. Можно придумать семью и гостей. По желанию, устно: 1) назовите гостя или гостей; 2) пригласите друга; 3) уточните время.",
        "Vasárnap családi ebédet szervezünk. / A nagymamám főz. / A testvéreim és a barátaim is jönnek. / Van kedved eljönni? / Délre várunk."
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
      "q": "Ők az én ___. (Это мои друзья.)",
      "a": [
        "barátaim",
        "barátom",
        "barátja"
      ],
      "ok": 0,
      "why": "Barátaim — «мои друзья» (несколько); barátom — «мой друг» (один), а barátja — «его или её друг» (один). В задании Ők («они») указывает на нескольких друзей, az én («мои») — на того, чьи это друзья."
    },
    "writingTranslations": [
      "В воскресенье мы устраиваем семейный обед.",
      "Готовит моя бабушка.",
      "Придут мои братья и сёстры, а также друзья.",
      "Хочешь прийти?",
      "Ждём тебя к полудню."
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
      "bridge": "Вспомните A1: Mikor? — Tegnap. Назовите день поездки, затем расскажите о событиях по порядку: először → aztán → végül.",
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
        "Для последовательности используйте először («сначала»), aztán («потом»), végül («в конце»). Чтобы объяснить, почему что-то произошло, после события назовите причину с mert («потому что»). Чтобы сказать, что произошло из-за этого, начните с причины и добавьте следствие с ezért («поэтому»).",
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
        "Напишите пять предложений о реальной или вымышленной поездке. 1) Скажите, когда вы ездили. 2) Что сделали сначала и почему? Используйте először и mert. 3) Что изменилось и что вы сделали поэтому? Используйте aztán и ezért. 4) Чем закончилась поездка? Используйте végül. 5) Скажите, какое впечатление она оставила. По желанию, устно: 1) перескажите три события по порядку; 2) объясните одну причину; 3) назовите одно следствие.",
        "Szombaton kirándulni mentünk. / Először a múzeumba mentünk, mert esett az eső. / Aztán elállt az eső, ezért sétáltunk egyet a városban. / Végül beültünk egy kávézóba. / Nagyon jól éreztük magunkat."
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
      "why": "Esett az eső — причина: шёл дождь. Később indultunk — следствие: мы выехали позже. Между причиной и следствием нужно ezért («поэтому»). Чтобы начать со следствия, скажите: Később indultunk, mert esett az eső."
    },
    "writingTranslations": [
      "В субботу мы поехали на экскурсию.",
      "Сначала мы пошли в музей, потому что шёл дождь.",
      "Потом дождь перестал идти, поэтому мы немного погуляли по городу.",
      "В конце мы зашли в кафе.",
      "Мы отлично провели время."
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
      "bridge": "Вспомните A1: Egy zsemlét kérek. — Мне булочку, пожалуйста. В ресторане по той же модели: Egy levest kérek. Если показываете на конкретное блюдо в меню: Ezt a levest kérem.",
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
        "По-русски оба заказа можно начать со слова «мне». По-венгерски форма меняется: egy levest → kérek (один суп), ezt a levest → kérem (вот этот суп). Ebből и abból обозначают, из чего выбирают: «из этого» и «из того».",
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
        "q": "Что попросили при оплате?",
        "options": [
          "Отдельные счета.",
          "Один общий счёт.",
          "Скидку."
        ],
        "answer": 0
      },
      "composition": [
        "Заказ в ресторане",
        "Составьте диалог из пяти реплик. Официант принимает заказ; гость заказывает напиток с kérek и показывает на конкретное блюдо в меню с kérem. В конце гость просит рассчитаться отдельно, а официант подтверждает. Выберите свои напиток и блюдо. По желанию, устно: 1) закажите напиток; 2) укажите блюдо в меню; 3) попросите рассчитаться отдельно.",
        "Jó napot! Mit hozhatok? / Egy pohár vizet kérek. / Ezt a levest kérem. / Külön szeretnénk fizetni. / Rendben, hozom a számlákat."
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
      "q": "Ezt a levest ___. (Мне вот этот суп, пожалуйста.)",
      "a": [
        "kérem",
        "kérek",
        "kérsz"
      ],
      "ok": 0,
      "why": "Ezt a levest — конкретный суп, поэтому в первом лице нужно kérem. С egy levest было бы kérek. Kérsz — это «ты просишь», а здесь говорящий заказывает суп для себя, то есть речь о первом лице."
    },
    "writingTranslations": [
      "Добрый день! Что вам принести?",
      "Мне стакан воды, пожалуйста.",
      "Мне вот этот суп, пожалуйста.",
      "Мы хотели бы заплатить отдельно.",
      "Хорошо, я принесу счета."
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
      "bridge": "Вспомните A1: Itt lakom. — Я живу здесь. Затем назовите два места: a városban — в городе, a faluban — в деревне. Теперь сравните их.",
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
        "Для сравнения используйте форму на -bb и mint («чем»): csendesebb, mint a város. Jó → jobb, sok → több. Sokkal означает «намного», viszont противопоставляет два факта («зато», «однако»). Legjobb — «лучший», когда вы выбираете из нескольких вариантов.",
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
        "Напишите пять фраз о двух реальных или вымышленных местах: кратко представьте их, сравните по двум признакам (например, жильё и транспорт), назовите один минус и объясните, где вам было бы лучше жить. Используйте mint («чем»), sokkal («намного») и viszont («зато», «однако»). По желанию, устно: 1) сравните места; 2) назовите один минус; 3) объясните свой выбор.",
        "Egy kis falut és egy közeli várost hasonlítok össze. / A falu csendesebb, mint a város. / A városban sokkal több a munkalehetőség. / A városban viszont drágábbak a lakások. / Én inkább a faluban élnék, mert fontos nekem a nyugalom."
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
      "why": "Legjobb — «лучший», jobb — «лучше / более хороший», jó — «хороший». Здесь нужно назвать лучший вариант: Ez a legjobb megoldás."
    },
    "writingTranslations": [
      "Я сравниваю небольшую деревню и расположенный поблизости город.",
      "Деревня тише города.",
      "В городе намного больше возможностей найти работу.",
      "Однако жильё в городе дороже.",
      "Я предпочёл бы / предпочла бы жить в деревне, потому что для меня важен покой."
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
      "bridge": "Вспомните A1: Ez egy kék kabát. — Это синее пальто. Теперь скажите о нескольких пальто: kék kabátok («синие пальто»), но A kabátok kékek («пальто синие»). По желанию, 30 секунд (A2, урок 12): вспомните глагол «примерить» и найдите его форму в последней реплике диалога.",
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
        "В русском «синие» имеет форму множественного числа и в «синие пальто», и в «пальто синие». В венгерском перед существительным прилагательное не меняется: kék kabátok. Если прилагательное само сообщает признак, нужна форма множественного числа: A kabátok kékek. Jól áll neked значит «тебе идёт», а túl bő — «слишком свободный».",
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
        "Напишите пять фраз о примерке. 1) Скажите, какую одежду ищете: прилагательное перед существительным во множественном числе (само прилагательное не получает окончания множественного числа). 2) Назовите цвет нескольких вещей: теперь прилагательное — сказуемое. 3) Скажите, что не подходит по размеру. 4) Скажите, что вам идёт. 5) Выберите одну вещь и объясните почему. По желанию, устно: 1) опишите две вещи; 2) как в уроке 12, попросите примерить конкретное пальто и скажите, что вам не подходит; 3) объясните свой выбор.",
        "Kék kabátokat keresek. / Ezek a kabátok kékek. / Ez a kabát túl bő. / A sötétkék kabát jól áll nekem. / A sötétkéket választom, mert kényelmes."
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
      "why": "Здесь признак — сказуемое, поэтому нужно kékek: A kabátok kékek. Kék без окончания подходит перед существительным: kék kabátok. Kéket — форма винительного падежа, например Sötétkéket szeretnék.",
      "a2Repair": {
        "1": {
          "reason": "Kék перед существительным не меняется: kék kabátok. Но в A kabátok ___ прилагательное — сказуемое во множественном числе.",
          "q": "A csizmák ___. (удобные)",
          "answers": [
            "kényelmesek",
            "A csizmák kényelmesek",
            "Kényelmesek a csizmák"
          ],
          "common": {
            "kényelmes": "Это форма единственного числа. Здесь несколько сапог.",
            "kényelmeset": "Это винительный падеж; здесь нужен признак в роли сказуемого."
          },
          "why": "Kényelmes csizmák — «удобные сапоги»; A csizmák kényelmesek — «сапоги удобные»."
        },
        "2": {
          "reason": "Kéket — винительный падеж (например, Kéket szeretnék). Здесь не выбирают вещь, а описывают несколько пальто: kékek.",
          "q": "A kabátok ___. (тесные)",
          "answers": [
            "szűkek",
            "A kabátok szűkek",
            "Szűkek a kabátok"
          ],
          "common": {
            "szűket": "Так выглядит винительный падеж: Szűket választottam. В данном вопросе не нужно окончание -t.",
            "szűk": "Прилагательное перед существительным не меняется, но здесь нужно сказуемое во множественном числе."
          },
          "why": "Szűk kabátok — «тесные пальто»; A kabátok szűkek — «пальто тесные»."
        }
      }
    },
    "writingTranslations": [
      "Я ищу синие пальто.",
      "Эти пальто синие.",
      "Это пальто слишком широкое.",
      "Тёмно-синее пальто мне идёт.",
      "Я выберу тёмно-синее, потому что оно удобное."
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
      "bridge": "Вспомните A1: Mikor? — Pénteken. Когда? — В пятницу. Теперь добавьте длительность: Hány éjszakára? — Két éjszakára. На сколько ночей? — На две.",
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
          "Бронь уже есть."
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
        "Pénteken — «в пятницу», день приезда; két éjszakára — «на две ночи», срок бронирования; péntektől vasárnapig — «с пятницы до воскресенья», границы проживания. Чтобы уточнить, входит ли завтрак в цену, спросите: Az ár tartalmazza a reggelit?",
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
        "Напишите в гостиницу пять коротких фраз: 1) поздоровайтесь и узнайте, есть ли номер на двоих; 2) назовите конкретные даты заезда и выезда; 3) укажите число ночей; 4) спросите, входит ли завтрак в цену; 5) попросите подтвердить наличие номера. Даты и число ночей должны совпадать. По желанию, устно: 1) назовите даты и число ночей; 2) задайте вопрос про завтрак; 3) повторите запрос без подсказки.",
        "Jó napot kívánok! Van szabad kétágyas szobájuk? / Június 12-én érkeznénk, és június 14-én indulnánk. / Két éjszakára szeretnék szobát foglalni. / Az ár tartalmazza a reggelit? / Kérem, írják meg, hogy van-e szabad szobájuk."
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
      "why": "Hány éjszakára? — «На сколько ночей?»: két éjszakára. -ban/-ben отвечает на вопрос «где?», -ból/-ből — «откуда?». Здесь нужен срок бронирования."
    },
    "writingTranslations": [
      "Добрый день! У вас есть свободный двухместный номер?",
      "Мы хотели бы приехать 12 июня, а уехать 14 июня.",
      "Я хотел(а) бы забронировать номер на две ночи.",
      "В стоимость входит завтрак?",
      "Пожалуйста, сообщите, есть ли у вас свободный номер."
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
      "goal": "Скажите, когда произошло событие и как давно продолжается то, что началось тогда.",
      "bridge": "Вспомните A1: Mikor? — Tegnap. Теперь сравните два вопроса: Mikor érkeztél? — Когда ты приехал(а)? Mióta élsz itt? — Как давно ты здесь живёшь?",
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
          "Я встретил(а) знакомого человека."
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
        "Вопрос Mikor? — «когда?»: Két évvel ezelőtt érkeztem. Вопрос Mióta? — «как давно?»: Két éve itt élek. Форма két éve сама по себе может означать и «два года назад», и «уже два года»: с érkeztem это момент в прошлом, с itt élek — срок, который продолжается сейчас. Azóta связывает эти моменты: «с тех пор».",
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
        "Напишите пять реплик. Вы случайно встретились: поздоровайтесь, спросите, когда собеседник приехал, а затем — как давно он здесь живёт. В ответах укажите один и тот же срок и скажите, что собеседник делает с тех пор. По желанию, устно: 1) задайте оба вопроса; 2) ответьте без подсказки; 3) проверьте, где момент в прошлом, а где действие продолжается.",
        "Szia, de jó, hogy látlak! Mikor érkeztél? / Két évvel ezelőtt érkeztem. / És mióta élsz itt? / Két éve itt élek. / Azóta magyarul tanulok."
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
      "why": "Ezelőtt означает «назад»: Két évvel ezelőtt érkeztem. Óta значит «с какого-то момента» (szeptember óta — с сентября), múlva — «через» (két év múlva — через два года)."
    },
    "writingTranslations": [
      "Привет, как здорово тебя видеть! Когда ты приехал(а)?",
      "Я приехал(а) два года назад.",
      "А как давно ты здесь живёшь?",
      "Я живу здесь уже два года.",
      "С тех пор я учу венгерский."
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
      "bridge": "Вспомните A1: Mikor? — Tegnap. Затем вспомните урок 33: Azóta magyarul tanulok. Теперь не называйте дату: скажите, что вы уже сделали к сегодняшнему дню.",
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
          "К настоящему моменту я прочитал(а) две книги."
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
        "Когда речь о том, что вы сделали или не сделали к настоящему моменту, здесь используется прошедшее время. Már — «уже», még nem — «ещё не», még soha nem — «ещё ни разу не». Eddig помогает подвести итог: «к настоящему моменту». Не путайте Még nem voltam Egerben («я ещё не был(а) в Эгере») с Szeretnék elutazni Egerbe («я хотел(а) бы поехать в Эгер»): первое — об опыте, второе — о желании.",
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
        "Напишите пять фраз о своём реальном или вымышленном опыте: 1) что вы уже сделали; 2) что получилось впервые и когда; 3) сколько раз или сколько всего вы сделали к этому моменту; 4) чего вы ещё ни разу не пробовали; 5) что хотели бы сделать дальше. По желанию, устно: 1) спросите «… már?»; 2) ответьте «Már…» или «Még nem…»; 3) отдельно назовите желание с szeretnék.",
        "Már jártam Szegeden. / Tavaly először ettem halászlevet. / Eddig két magyar könyvet olvastam el. / Még soha nem írtam magyarul hivatalos e-mailt. / Szeretnék megtanulni magyarul e-mailt írni."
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
      "why": "Для значения «ещё ни разу не» нужна вся конструкция: Még soha nem voltam ott. Már означает «уже» и не заменяет nem."
    },
    "writingTranslations": [
      "Я уже побывал(а) в Сегеде.",
      "В прошлом году я впервые попробовал(а) венгерский рыбный суп.",
      "К настоящему моменту я прочитал(а) две книги на венгерском.",
      "Я ещё ни разу не писал(а) официальное письмо по электронной почте на венгерском.",
      "Я хотел(а) бы научиться писать электронные письма по-венгерски."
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
      "goal": "Узнайте, до какого дня можно оставить книгу у себя, и скажите, к какому дню вернёте её.",
      "bridge": "На A1 вы уже отвечали на Mikor? («Когда?»): pénteken — «в пятницу». Теперь различите «до пятницы» и «к пятнице».",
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
        "Meddig? — до какого момента продолжается действие или состояние? Péntekig — до пятницы. Mikorra? — к какому моменту нужно закончить действие? Péntekre — к пятнице, можно раньше. С числом -ra/-re может обозначать длительность: két hétre — на две недели.",
        "Péntekig nálam lehet a könyv. — Péntekre visszahozom."
      ],
      "grammarTable": [
        [
          "Péntekig nálam lehet a könyv.",
          "Книга может оставаться у меня до пятницы.",
          "meddig? — как долго книга может оставаться у вас"
        ],
        [
          "Péntekre visszahozom.",
          "Я верну её к пятнице.",
          "mikorra? — к какому дню вы обещаете её вернуть"
        ],
        [
          "Két hétre kölcsönzöm ki.",
          "Я беру её на две недели.",
          "на какой срок берёте книгу: две недели"
        ]
      ],
      "preparation": [
        [
          "Péntekig nálam lehet a könyv.",
          "Книга может оставаться у меня до пятницы.",
          "meddig? — как долго книга может оставаться у вас"
        ],
        [
          "Péntekre visszahozom.",
          "Я верну её к пятнице.",
          "mikorra? — к какому дню вы обещаете её вернуть"
        ],
        [
          "Két hétre kölcsönzöm ki.",
          "Я беру её на две недели.",
          "на какой срок берёте книгу: две недели"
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
        "Представьте, что берёте в библиотеке роман или путеводитель. Напишите короткий диалог из пяти реплик: попросите книгу; спросите, до какого дня можно оставить её у себя; назовите ответ библиотекаря; скажите, к какому дню вернёте книгу; поблагодарите. В самопроверке найдите две разные формы: meddig? → -ig, mikorra? → -ra/-re. По желанию, устно: 1) попросите книгу; 2) уточните срок; 3) скажите, к какому дню вернёте книгу.",
        "Szeretnék kikölcsönözni egy könyvet. / Meddig lehet nálam a könyv? / Péntekig lehet Önnél. / Péntekre visszahozom. / Köszönöm szépen!"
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
      "why": "Здесь книга может оставаться у вас до пятницы: péntekig отвечает на meddig?. Péntekre отвечает на mikorra?: к пятнице книга уже будет возвращена."
    },
    "writingTranslations": [
      "Я хотел(а) бы взять книгу.",
      "До какого дня я могу оставить книгу у себя?",
      "Она может быть у вас до пятницы.",
      "Я верну её к пятнице.",
      "Большое спасибо!"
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
      "bridge": "Вспомните: Esik az eső. («Идёт дождь.») Теперь не просто назовите погоду, а объясните, почему меняется план.",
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
        "Напишите пять предложений: вы хотите пойти гулять, но дует сильный ветер. Назовите желаемый план, погоду, причину отмены прогулки, другое занятие и время встречи. По желанию, устно: 1) назовите план; 2) объясните изменение с miatt или ezért; 3) предложите альтернативу.",
        "A parkba szeretnék menni. / Ma erős szél fúj. / A szél miatt elmarad a séta. / Helyette moziba megyünk. / Ezért találkozzunk a mozi előtt háromkor!"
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
      "q": "Укажите причину отмены: Az erős szél ___ elmarad a program.",
      "a": [
        "miatt",
        "után",
        "alatt"
      ],
      "ok": 0,
      "why": "Miatt — причина («из-за»): az erős szél miatt. Után означает «после», alatt — «во время»; они указывают на время, а не на причину отмены."
    },
    "writingTranslations": [
      "Я хотел(а) бы пойти в парк.",
      "Сегодня дует сильный ветер.",
      "Из-за ветра прогулка отменяется.",
      "Вместо этого мы пойдём в кино.",
      "Поэтому давай встретимся перед кинотеатром в три!"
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
      "goal": "Скажите, где стоят вещи, куда их ставят и откуда их убирают.",
      "bridge": "Вспомните: a szobában / a szobába / a szobából («в комнате / в комнату / из комнаты»). Те же три вопроса задайте о месте рядом с предметом, движении к нему и от него.",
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
        "Напишите пять предложений о вымышленном переезде: назовите, где стоит шкаф, где кресло, откуда и куда переносите коробки и где они будут. По желанию, устно: 1) ответьте на Hol?; 2) на Honnan?; 3) на Hová?",
        "A szekrény az ajtó mellett áll. / A fotel az ablaknál van. / A dobozokat az ajtótól viszem el. / Az ablakhoz teszem őket. / A dobozok az ablaknál lesznek."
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
      "Шкаф стоит рядом с дверью.",
      "Кресло находится у окна.",
      "Я уношу коробки от двери.",
      "Я ставлю их к окну.",
      "Коробки будут у окна."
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
      "bridge": "Вспомните вопрос о времени: Hány órakor kezdődik? («Во сколько начинается?») Теперь уточните расписание курса и различите, как сказать «записаться» и «участвовать».",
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
        "Напишите пять коротких фраз вежливого письма: назовите интересующий курс, скажите, когда свободны, спросите время начала, спросите цену и сообщите о желании записаться. По желанию, устно: 1) назовите курс; 2) задайте два вопроса; 3) скажите, что хотите записаться.",
        "A magyar nyelvtanfolyam iránt érdeklődöm. / Munka után ráérek. / Hány órakor kezdődik a tanfolyam? / Mennyibe kerül a tanfolyam? / Szeretnék jelentkezni a tanfolyamra."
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
      "Я интересуюсь курсом венгерского языка.",
      "После работы я свободен(-на).",
      "Во сколько начинается курс?",
      "Сколько стоит курс?",
      "Я хотел(а) бы записаться на курс."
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
      "bridge": "Вспомните: egy könyvet («книгу») отвечает на вопрос «что?». В магазине подарков добавьте второй вопрос: «кому я её покупаю?».",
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
            "Viktor szeret főzni, ezért Liza egy szakácskönyvet választ.",
            "Виктор любит готовить, поэтому Лиза выбирает кулинарную книгу."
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
        "Напишите пять фраз о покупке подарка другу: скажите, кому покупаете подарок, что выбираете, почему, спросите о подарочной упаковке и скажите, когда вручите. По желанию, устно: 1) назовите получателя; 2) объясните выбор; 3) попросите упаковать подарок.",
        "A barátomnak veszek ajándékot. / Neki egy könyvet választok. / Szeret olvasni, ezért ezt veszem meg. / Be tudná csomagolni ajándéknak? / Este odaadom neki a könyvet."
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
      "Я покупаю подарок другу.",
      "Для него я выбираю книгу.",
      "Он любит читать, поэтому я куплю именно эту книгу.",
      "Не могли бы вы упаковать её как подарок?",
      "Вечером я подарю ему книгу."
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
      "bridge": "Вспомните: szeretek + инфинитив («мне нравится что-то делать»). В этом уроке различите: мне нравится, я умею и это разрешено.",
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
        "q": "Что Максим умеет делать?",
        "options": [
          "Плавать.",
          "Кататься на лыжах.",
          "Играть в теннис."
        ],
        "answer": 0
      },
      "composition": [
        "Спорт и способности",
        "Напишите пять фраз о вымышленных спортивных привычках: что вам нравится; что вы умеете и чего не умеете; как часто занимаетесь спортом; что разрешено в спортивном центре; что вы можете делать сегодня. По желанию, устно: 1) назовите любимое занятие; 2) расскажите о своих умениях; 3) уточните, что здесь разрешено.",
        "Szeretek úszni. / Tudok úszni, de nem tudok síelni. / Hetente kétszer járok uszodába. / Itt lehet úszni este is. / Ma este is úszhatok."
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
      "Мне нравится плавать.",
      "Я умею плавать, но не умею кататься на лыжах.",
      "Я хожу в бассейн два раза в неделю.",
      "Здесь можно плавать и вечером.",
      "Сегодня вечером я тоже могу плавать."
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
      "bridge": "Вспомните: Hol van a posta? («Где почта?») Теперь объясните дорогу: используйте ориентир и укажите, где находится нужное место или куда надо идти.",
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
        "Составьте пять фраз: человек стоит на остановке и ищет магазин. Спросите, где магазин, укажите направление, ориентир, поворот и расположение магазина. По желанию, устно: 1) задайте вопрос; 2) объясните путь до ориентира; 3) скажите, где магазин.",
        "Hol van a bolt? / Menjen egyenesen a kereszteződésig! / A kereszteződésnél forduljon jobbra! / Menjen el a posta mellett! / A bolt a posta mögött van."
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
      "Где магазин?",
      "Идите прямо до перекрёстка!",
      "На перекрёстке поверните направо!",
      "Пройдите мимо почты!",
      "Магазин находится за почтой."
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
      "goal": "Передайте телефонное сообщение: кто звонил, что сообщил и во сколько он придёт.",
      "bridge": "Вспомните: négykor — «в четыре». Теперь передайте это время в сообщении от другого человека: важно не перепутать, кто придёт.",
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
        "Azt mondta, hogy … передаёт содержание речи. Когда Анна говорит о себе, она говорит jövök («я приду»). Когда вы передаёте её слова, говорите jön («она придёт»). Azt mondta стоит в прошедшем, но приход ещё впереди: jön не нужно заменять прошедшим временем.",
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
        "Напишите сообщение для отсутствующего коллеги: Марта позвонила вам и сказала: „Négykor érkezem. Később visszahívlak.” Напишите пять фраз: кто звонил, во сколько придёт, что сообщил о повторном звонке, кому именно перезвонит; в конце попросите коллегу дождаться Марты. По желанию, устно: 1) прочитайте записку Марты; 2) отложите её и передайте обе фразы по-венгерски от третьего лица; 3) проверьте, назвали ли вы Марту, четыре часа и кто кому перезвонит. Это устная самопроверка без записи.",
        "Márta telefonált, amíg távol voltál. / Azt mondta, hogy négykor érkezik. / Azt is mondta, hogy később visszahív. / Engem hív vissza, nem téged. / Kérlek, várd meg Mártát!"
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
      "why": "Hogy вводит содержание сообщения: Петер говорит érkezem («я приду»), а тот, кто передаёт его слова, говорит érkezik («он придёт»)."
    },
    "writingTranslations": [
      "Марта звонила, пока тебя не было.",
      "Она сказала, что придёт в четыре.",
      "Она также сказала, что перезвонит позже.",
      "Она перезвонит мне, а не тебе.",
      "Пожалуйста, дождись Марты!"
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
      "goal": "Поймите и объясните простые правила: что можно, что запрещено и что делать необязательно.",
      "bridge": "Вспомните знакомое kell («нужно»). Теперь различите три ситуации: действие разрешено, запрещено или необязательно.",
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
        "Szabad + инфинитив — «можно»; tilos + инфинитив — «нельзя, запрещено»; nem kell + инфинитив — «не нужно, необязательно». Не путайте «не нужно покупать билет» с «запрещено покупать билет»: в первом случае обязанности нет, во втором действие запрещено.",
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
        "Представьте воображаемый читальный зал. Напишите пять правил, среди них хотя бы одно разрешение (szabad), один запрет (tilos) и одно необязательное действие (nem kell). По желанию, устно: 1) выберите по одному правилу каждого типа; 2) объясните их новому посетителю по-венгерски, не читая текст; 3) проверьте, сможет ли он отличить «можно», «запрещено» и «необязательно». Это самопроверка без записи.",
        "Itt szabad olvasni. / Tilos hangosan telefonálni. / Nem kell jegyet venni. / Szabad jegyzetelni. / Tilos enni."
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
      "why": "Nem kell jegyet venni — билет покупать не обязательно. Tilos jegyet venni означало бы, что покупать его запрещено. Здесь нужен первый смысл."
    },
    "writingTranslations": [
      "Здесь можно читать.",
      "Запрещено громко говорить по телефону.",
      "Не нужно покупать билет.",
      "Можно делать заметки.",
      "Запрещено есть."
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
      "goal": "Сообщите о задержке заказа и вежливо уточните срок и место получения.",
      "bridge": "Вспомните: nem értem («я не понимаю»). Теперь проследите, где стоит приставка, когда сообщаете, что посылка ещё не пришла. По желанию, 30 секунд (A2, урок 4): вспомните «посылка» и «забрать посылку»; найдите эти слова в образце письма.",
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
          "Где можно будет забрать посылку?"
        ]
      ],
      "grammar": [
        "Már, még nem: отделение глагольной приставки",
        "Már megérkezett — уже прибыл; még nem érkezett meg — ещё не прибыл. При отрицании в этом примере meg стоит отдельно после глагола: megérkezett → még nem érkezett meg.",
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
        "Напишите вежливое письмо о задержавшемся заказе. 1) Поздоровайтесь и назовите заказ и вымышленный номер посылки. 2) Скажите, что получили уведомление, но посылка ещё не пришла. 3) Уточните, когда и где её можно забрать, и поблагодарите. В самопроверке найдите még nem и проверьте, где стоит meg. По желанию, устно: 1) назовите вымышленный заказ; 2) объясните, что ещё не произошло; 3) как в уроке 4, уточните, когда и где забрать посылку. Сверьте с четвёртой фразой образца; csomagszám — номер посылки, kód — код получения. Не используйте реальные номера заказов или личные данные.",
        "Jó napot kívánok! / A megrendelt könyv csomagszáma MINTA123. / Értesítést kaptam, de a csomag még nem érkezett meg. / Mikor és hol vehetem át? / Köszönöm a segítségét!"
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
      "why": "Már megérkezett — «уже пришла». В предложении Még nem érkezett meg — «ещё не пришла» — meg уже стоит после глагола, поэтому перед ним приставку не повторяем."
    },
    "writingTranslations": [
      "Здравствуйте!",
      "Номер посылки с заказанной книгой — MINTA123 (пример).",
      "Я получил(а) уведомление, но посылка ещё не пришла.",
      "Когда и где я могу её забрать?",
      "Спасибо за помощь!"
    ],
    "choiceTranslations": [
      "прибыл",
      "наступает (о времени или моменте; здесь не подходит)",
      "прибыл (с приставкой)"
    ]
  },
  {
    "id": "help-neighbour",
    "hu": "Szomszédok és kölcsönös segítség",
    "lesson": {
      "title": "Соседи и взаимопомощь",
      "goal": "Попросите вещь на время, договоритесь о возврате и предложите помощь в ответ.",
      "bridge": "Вспомните: Köszönöm! («Спасибо!») Теперь разыграйте шаг до благодарности: попросите соседа о небольшой услуге и предложите помощь в ответ.",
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
          "давать на время",
          "Kölcsönadom a létrát.",
          "Я дам лестницу на время."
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
            "Сосед охотно даёт Павлу лестницу на время."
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
        "Разыграйте разговор с соседом: вам нужна книга на один день. Напишите пять реплик. Попросите книгу на время (kölcsönkér), согласитесь дать её от лица соседа (kölcsönad), договоритесь о возврате, поблагодарите и предложите помощь. По желанию, устно: 1) выберите, кто просит первым; 2) произнесите обе роли, затем поменяйте их; 3) проверьте, кто даёт вещь и кто её возвращает. Это самопроверка без записи.",
        "Kölcsönkérhetem a könyvet? / Persze, kölcsönadom. / Holnap visszaadom. / Köszönöm! / Segíthetek valamiben?"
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
      "Можно взять книгу на время?",
      "Конечно, дам её на время.",
      "Завтра я её верну.",
      "Спасибо!",
      "Могу чем-нибудь помочь?"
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
      "goal": "Расскажите о прошлом событии и своём опыте, назовите план и вежливо попросите о помощи.",
      "bridge": "На A1 вы различали tegnap («вчера») и holnap («завтра»). На A2 вы уже просили о помощи вежливо: Tudna segíteni? Теперь соедините рассказ, план и просьбу.",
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
        "Tegnap dolgoztam — прошлое; holnap dolgozni fogok — будущее; szeretnék pihenni — желание. Szeretnék выражает ваше желание, а Tudna segíteni? — вежливая просьба к собеседнику, с которым вы на «вы».",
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
        ],
        [
          "Tudna segíteni?",
          "Не могли бы вы помочь?",
          "вежливая просьба к собеседнику"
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
        ],
        [
          "Tudna segíteni?",
          "Не могли бы вы помочь?",
          "вежливая просьба к собеседнику"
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
        "Напишите 8–10 предложений о реальной или вымышленной неделе в Венгрии. Кнопка проверяет оформление и минимум восемь разных предложений, а не грамматику или смысл. Расскажите, что сделали и какое впечатление это оставило. Назовите план на выходные. Включите одну вежливую просьбу, которую можно было бы сказать в этой ситуации. По желанию, устно: 1) уберите текст; 2) за минуту расскажите о событии, впечатлении и плане, затем обратитесь к собеседнику с просьбой; 3) проверьте, прозвучали ли все четыре пункта. Это самопроверка, не экзамен.",
        "Ezen a héten Szegedre utaztam. / A barátommal találkoztam a városban. / Megnéztük a múzeumot. / Jó élmény volt, mert sok érdekes dolgot láttunk. / Még nem voltam a vadasparkban. / Hétvégén oda szeretnék menni. / Tudna segíteni? / Melyik busszal juthatok el oda?"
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
      "q": "Tegnap ___ a jegyet. (Вчера я купил(а) билет.)",
      "a": [
        "megvettem",
        "megveszem",
        "megvenni"
      ],
      "ok": 0,
      "why": "Tegnap требует прошедшего времени; a jegyet — определённый объект."
    },
    "writingTranslations": [
      "На этой неделе я ездил(а) в Сегед.",
      "Я встретился(-лась) с другом в городе.",
      "Мы посетили музей.",
      "Было здорово, потому что мы увидели много интересного.",
      "Я ещё не был(а) в зоопарке.",
      "На выходных я хотел(а) бы туда сходить.",
      "Не могли бы вы помочь?",
      "На каком автобусе я могу туда добраться?"
    ],
    "choiceTranslations": [
      "я купил(а)",
      "я куплю",
      "купить"
    ]
  }
]);
  // Optional transfer on the existing wrong answers, with unchanged required checks.
  const contrastRepairs = {
    "parcel": {
      "1": {
        "reason": "Szeretném требует определённого дополнения, например a csomagomat. В основном вопросе egy csomagot — неопределённое дополнение.",
        "q": "___ megmutatni egy üzenetet. (Я хотел(а) бы показать одно сообщение.)",
        "answers": [
          "szeretnék",
          "Szeretnék megmutatni egy üzenetet",
          "Egy üzenetet szeretnék megmutatni"
        ],
        "common": {
          "szeretném": "Egy üzenetet — неопределённое дополнение, нужна форма szeretnék.",
          "szeretnél": "Szeretnél — форма второго лица («ты хотел(а) бы»)."
        },
        "why": "Первое лицо с неопределённым дополнением: szeretnék."
      },
      "2": {
        "reason": "Szeretnél — это «ты хотел(а) бы», а в вопросе говорит сам человек: én. С определённым дополнением в первом лице нужна форма szeretném.",
        "q": "___ megmutatni az igazolványomat. (Я хотел(а) бы показать своё удостоверение.)",
        "answers": [
          "szeretném",
          "Szeretném megmutatni az igazolványomat",
          "Az igazolványomat szeretném megmutatni"
        ],
        "common": {
          "szeretnél": "Здесь речь о себе (én), а не о собеседнике (te).",
          "szeretnék": "Az igazolványomat — определённое дополнение с притяжательным суффиксом."
        },
        "why": "Первое лицо с определённым дополнением: szeretném."
      }
    },
    "neighbourhood": {
      "1": {
        "reason": "A piacon — на рынке (где?). В основном вопросе megyek обозначает движение к месту: куда? A piacra.",
        "q": "A ___ megyek. (tér — площадь; иду на площадь.)",
        "answers": [
          "térre",
          "A térre megyek",
          "Megyek a térre"
        ],
        "common": {
          "téren": "Téren отвечает на hol? — где?",
          "térről": "Térről отвечает на honnan? — откуда?"
        },
        "why": "Hová? — куда? Tér → térre."
      },
      "2": {
        "reason": "A piacról — с рынка (откуда?). В основном вопросе нужен пункт назначения: a piacra. Сравните с движением в обратном направлении.",
        "q": "A ___ jövök. (tér — площадь; иду с площади.)",
        "answers": [
          "térről",
          "A térről jövök",
          "Jövök a térről"
        ],
        "common": {
          "térre": "Térre обозначает направление к площади.",
          "téren": "Téren обозначает нахождение на площади."
        },
        "why": "Honnan? — откуда? Tér → térről."
      }
    },
    "restaurant-order": {
      "1": {
        "reason": "Kérek употребляется с неопределённым дополнением, например egy levest. Ezt a levest — конкретный суп, поэтому kérem.",
        "q": "Ezt a desszertet ___. (Я хочу именно этот десерт.)",
        "answers": [
          "kérem",
          "Ezt a desszertet kérem",
          "Kérem ezt a desszertet"
        ],
        "common": {
          "kérek": "Ezt a desszertet — определённое дополнение.",
          "kérsz": "Kérsz — второе лицо, а здесь én."
        },
        "why": "Конкретный предмет с ezt a требует определённого спряжения: kérem."
      },
      "2": {
        "reason": "Kérsz — «ты просишь». В основном вопросе én — «я». С неопределённым дополнением в первом лице употребляется kérek.",
        "q": "Egy előételt ___. (Мне одну закуску, пожалуйста.)",
        "answers": [
          "kérek",
          "Egy előételt kérek",
          "Kérek egy előételt"
        ],
        "common": {
          "kérsz": "В заказе вы говорите о себе, поэтому нужно первое лицо.",
          "kérem": "Egy előételt — неопределённое дополнение, нужна форма kérek."
        },
        "why": "Egy + предмет: kérek в первом лице."
      }
    },
    "moving-home": {
      "1": {
        "reason": "Az ablakhoz — к окну (куда?). В основном вопросе van указывает на место: az ablaknál (где?).",
        "q": "A doboz az ___ van. (ajtó — дверь; коробка у двери.)",
        "answers": [
          "ajtónál",
          "A doboz az ajtónál van",
          "Az ajtónál van a doboz"
        ],
        "common": {
          "ajtóhoz": "Ajtóhoz — к двери (куда?).",
          "ajtótól": "Ajtótól — от двери (откуда?)."
        },
        "why": "Hol? — где? Ajtó → ajtónál."
      },
      "2": {
        "reason": "Az ablaktól — от окна (откуда?). В основном вопросе кресло находится у окна: az ablaknál. Теперь обозначьте направление к другому предмету.",
        "q": "A dobozt az ___ viszem. (ajtó — дверь; несу коробку к двери.)",
        "answers": [
          "ajtóhoz",
          "A dobozt az ajtóhoz viszem",
          "Az ajtóhoz viszem a dobozt"
        ],
        "common": {
          "ajtótól": "Ajtótól — от двери, не к ней.",
          "ajtónál": "Ajtónál — у двери (место, не направление)."
        },
        "why": "Hová? — куда? Ajtó → ajtóhoz."
      }
    },
    "lost-past": {
      "1": {
        "reason": "Felhívom — настоящее время («я звоню»). В основном вопросе требуется прошлое время (múlt idő), а fel уже стоит после глагола: nem hívtam fel.",
        "q": "Tegnap nem ___ fel az eladót. (Вчера я не позвонил(а) продавцу.)",
        "answers": [
          "hívtam",
          "Tegnap nem hívtam fel az eladót",
          "Az eladót tegnap nem hívtam fel"
        ],
        "common": {
          "felhívtam": "Приставка fel уже стоит после пропуска, не повторяйте её.",
          "hívom": "Tegnap и русская подсказка требуют прошедшего времени."
        },
        "why": "Нейтральное отрицание в этой модели: nem + hívtam + fel."
      },
      "2": {
        "reason": "Hívok — неопределённое спряжение настоящего времени. В основном вопросе нужен прошлый звонок конкретному адресату: nem hívtam fel a kávézót.",
        "q": "Még nem ___ meg a kulcsot. (Я ещё не нашёл / не нашла ключ.)",
        "answers": [
          "találtam",
          "Még nem találtam meg a kulcsot",
          "A kulcsot még nem találtam meg"
        ],
        "common": {
          "találom": "Форма настоящего времени; здесь сообщаем о том, что ещё не произошло.",
          "megtaláltam": "Приставка meg уже дана после пропуска."
        },
        "why": "Még nem + találtam + meg: ещё не нашёл / не нашла."
      }
    },
    "unexpected-meeting": {
      "1": {
        "reason": "Óta — «с какого-то момента»; это начало продолжающегося действия. Két évvel ezelőtt обозначает момент события в прошлом. Теперь обозначьте начало продолжающегося действия.",
        "q": "Szeptember ___ itt élek. (Я живу здесь с сентября.)",
        "answers": [
          "óta",
          "Szeptember óta itt élek",
          "Itt élek szeptember óta"
        ],
        "common": {
          "ezelőtt": "Ezelőtt обозначает прошедший момент и употребляется с промежутком, например két évvel ezelőtt.",
          "múlva": "Múlva обозначает момент через некоторый промежуток времени, а здесь действие началось в сентябре."
        },
        "why": "Mióta? — с какого момента? Szeptember óta."
      },
      "2": {
        "reason": "Múlva — «через» некоторый промежуток времени. Основной вопрос относится к прошлому: két évvel ezelőtt. Теперь назовите будущий момент.",
        "q": "Két hét ___ találkozunk. (Мы встретимся через две недели.)",
        "answers": [
          "múlva",
          "Két hét múlva találkozunk",
          "Találkozunk két hét múlva"
        ],
        "common": {
          "ezelőtt": "Ezelőtt относится к прошлому; например két héttel ezelőtt.",
          "óta": "Óta обозначает прошедшее начало продолжающегося действия, не момент будущей встречи."
        },
        "why": "Mikor? — когда в будущем? Két hét múlva."
      }
    },
    "library": {
      "1": {
        "reason": "Péntekre указывает на срок к пятнице, например когда книга будет возвращена. В основном вопросе важно, до какого момента книга может оставаться у читателя.",
        "q": "A könyv ___ lehet nálam. (Книга может оставаться у меня до понедельника; hétfő.)",
        "answers": [
          "hétfőig",
          "A könyv hétfőig lehet nálam",
          "Hétfőig lehet nálam a könyv"
        ],
        "common": {
          "hétfőre": "Hétfőre обозначает срок к понедельнику, а здесь спрашиваем о длительности состояния.",
          "hétfőtől": "Hétfőtől — с понедельника, это начало периода."
        },
        "why": "Meddig? — до какого момента? Hétfőig."
      },
      "2": {
        "reason": "Péntektől указывает на начало периода (с пятницы), а péntekig — на его конец (до пятницы). Теперь укажите начало периода пользования книгой.",
        "q": "___ nálam lesz a könyv. (Книга будет у меня начиная со вторника; kedd.)",
        "answers": [
          "keddtől",
          "Keddtől nálam lesz a könyv",
          "A könyv keddtől nálam lesz"
        ],
        "common": {
          "keddig": "Keddig — до вторника, это конец периода.",
          "keddre": "Keddre — к вторнику, срок, а не начало периода."
        },
        "why": "Mikortól? — с какого момента? Keddtől."
      }
    },
    "shopping-online": {
      "1": {
        "reason": "Érkezik — настоящее время; el здесь ещё и лишняя приставка. В основном задании посылка ещё не пришла: még nem érkezett meg. Теперь сообщите о состоявшемся событии.",
        "q": "A rendelésem tegnap ___. (Мой заказ вчера прибыл.)",
        "answers": [
          "megérkezett",
          "A rendelésem tegnap megérkezett",
          "Tegnap megérkezett a rendelésem"
        ],
        "common": {
          "megérkezik": "Настоящее время; вчера нужно прошедшее.",
          "megérkeznek": "Настоящее время и множественное число, а rendelés здесь в единственном числе."
        },
        "why": "В этой утвердительной модели приставка пишется вместе с глаголом: megérkezett."
      },
      "2": {
        "reason": "Megérkezett правильно в утвердительной фразе, но в основном вопросе meg уже стоит после пропуска. В нейтральном отрицании приставку не повторяют.",
        "q": "A rendelésem még nem ___ meg. (Мой заказ ещё не прибыл.)",
        "answers": [
          "érkezett",
          "A rendelésem még nem érkezett meg",
          "Még nem érkezett meg a rendelésem"
        ],
        "common": {
          "megérkezett": "Meg уже стоит после пропуска, не повторяйте приставку.",
          "érkezik": "Форма настоящего времени; здесь сообщаем, что событие ещё не произошло."
        },
        "why": "Még nem + érkezett + meg: ещё не пришёл."
      }
    },
    "workhelp": {
      "1": {
        "reason": "Tudna — вежливое обращение на «вы», а Tudnál — на «ты». Сравните эти формы теперь с просьбой показать пример на «вы».",
        "q": "___ a példát? (Не могли бы Вы показать этот пример?)",
        "answers": [
          "Megmutatná",
          "Megmutatná a példát",
          "A példát megmutatná"
        ],
        "common": {
          "megmutatnád": "Форма на «ты». При обращении на «вы» здесь нужна megmutatná.",
          "megmutatna": "Это неопределённое спряжение; a példát — определённое дополнение."
        },
        "why": "Обращение на «вы» + определённое дополнение: megmutatná a példát."
      },
      "2": {
        "reason": "Tudnék — я мог бы, Tudnál — ты мог бы. В просьбе к коллеге нужно второе лицо. Попробуйте попросить знакомого объяснить правило.",
        "q": "___ a szabályt? (Не мог бы ты объяснить это правило?)",
        "answers": [
          "Elmagyaráznád",
          "Elmagyaráznád a szabályt",
          "A szabályt elmagyaráznád"
        ],
        "common": {
          "elmagyaráznám": "Это «я бы объяснил(а)», а просьба обращена к собеседнику.",
          "elmagyaráznál": "Это форма на «ты», но неопределённого спряжения; a szabályt требует определённого."
        },
        "why": "Elmagyaráznád — второе лицо и определённое дополнение."
      }
    },
    "doctor": {
      "1": {
        "reason": "Fejed — твоя голова, fejem — моя. В русском «у меня болит» произносится отдельно, а в венгерском принадлежность выражает окончание существительного.",
        "q": "Fáj a ___. (У меня болит горло; torok.)",
        "answers": [
          "torkom",
          "Fáj a torkom",
          "A torkom fáj"
        ],
        "common": {
          "torkod": "Это твоё горло; -od относится к собеседнику.",
          "torka": "Это его или её горло; здесь «моё»."
        },
        "why": "Torok → torkom: моё горло; fáj стоит в единственном числе."
      },
      "2": {
        "reason": "Feje — его или её голова, fejem — моя. Теперь сравните с несколькими частями тела, принадлежащими мне.",
        "q": "Fájnak a ___. (У меня болят ноги; láb.)",
        "answers": [
          "lábaim",
          "Fájnak a lábaim",
          "A lábaim fájnak"
        ],
        "common": {
          "lába": "Это его или её нога; здесь мои ноги.",
          "lábam": "Lábam может означать и одну ногу, и обе ноги; о парных частях тела по-венгерски часто говорят в единственном числе: Fáj a lábam. Но в этом предложении fájnak требует множественного подлежащего: lábaim."
        },
        "why": "Lábaim — мои ноги: несколько предметов, один владелец (я). Fájnak — множественное число."
      }
    },
    "travel-personal": {
      "1": {
        "reason": "Szállnom означает «мне пересесть», szállnunk — «нам пересесть». Kell не меняется; личное окончание стоит на инфинитиве.",
        "q": "Meg kell ___ a jegyet. (Нам нужно купить билет; megvesz.)",
        "answers": [
          "vennünk",
          "Meg kell vennünk a jegyet",
          "A jegyet meg kell vennünk"
        ],
        "common": {
          "vennem": "Это «мне купить», а здесь «нам».",
          "venned": "Это «тебе купить», а здесь «нам»."
        },
        "why": "Vennünk — нам купить; kell остаётся неизменным, meg в этой модели отделяется."
      },
      "2": {
        "reason": "Szállnod — тебе пересесть, szállnunk — нам. Теперь задайте вопрос одному знакомому: где ему нужно пересесть?",
        "q": "Hol kell ___? (Где тебе нужно пересесть?)",
        "answers": [
          "átszállnod",
          "Hol kell átszállnod",
          "Neked hol kell átszállnod"
        ],
        "common": {
          "átszállnunk": "Это «нам пересесть», а вопрос к одному собеседнику.",
          "átszállnom": "Это «мне пересесть», а не «тебе»."
        },
        "why": "Hol kell átszállnod? — тебе; приставка át вместе с инфинитивом в этом вопросе."
      }
    },
    "family-possessive": {
      "1": {
        "reason": "Barátom — один мой друг, barátaim — несколько моих друзей. Перенесите этот контраст на слово testvér.",
        "q": "Ők a ___. (Это мои братья и сёстры; testvér.)",
        "answers": [
          "testvéreim",
          "Ők a testvéreim",
          "Ők az én testvéreim"
        ],
        "common": {
          "testvérem": "Один мой брат или одна моя сестра, а ők — несколько человек.",
          "testvérei": "Это его или её братья и сёстры; нужен владелец «я»."
        },
        "why": "Testvéreim: -i- несколько, -m обозначает владельца «я»."
      },
      "2": {
        "reason": "Barátja — его или её друг; barátaim — мои друзья. Сначала определите владельца, затем количество. Теперь назовите один принадлежащий вам предмет.",
        "q": "Ez a ___. (Это моя книга; könyv.)",
        "answers": [
          "könyvem",
          "Ez a könyvem",
          "Ez az én könyvem"
        ],
        "common": {
          "könyve": "Это его или её книга, не моя.",
          "könyveim": "Это несколько моих книг, а ez указывает на одну."
        },
        "why": "Könyvem — одна моя книга; -em обозначает владельца «я»."
      }
    },
    "pharmacy": {
      "1": {
        "reason": "Olvasol — «ты читаешь», форма настоящего времени. Olvassa el — вежливая просьба или инструкция на «вы». Теперь попросите показать коробку.",
        "q": "___ meg a dobozt! (Покажите коробку!; megmutat.)",
        "answers": [
          "mutassa",
          "Mutassa meg a dobozt",
          "Kérem, mutassa meg a dobozt"
        ],
        "common": {
          "mutatja": "Это форма настоящего времени: он/она показывает, не просьба.",
          "mutasson": "Вежливая просьба, но без определённого дополнения; здесь a dobozt."
        },
        "why": "Mutassa meg — вежливая просьба с определённым дополнением; meg стоит после глагола."
      },
      "2": {
        "reason": "Olvastam — «я прочитал(а)», прошедшее время. В основном вопросе требуется обращение на «вы» в повелительном наклонении. Теперь попросите объяснить одно предложение текста.",
        "q": "___ el egy mondatot! (Объясните одно предложение!; elmagyaráz.)",
        "answers": [
          "magyarázzon",
          "Magyarázzon el egy mondatot",
          "Kérem, magyarázzon el egy mondatot"
        ],
        "common": {
          "magyarázza": "Это определённое спряжение; egy mondatot — неопределённое дополнение.",
          "magyaráztam": "Это «я объяснил(а)», прошедшее время."
        },
        "why": "Magyarázzon el egy mondatot: обращение на «вы» + неопределённое дополнение."
      }
    },
    "technology": {
      "1": {
        "reason": "Kapcsolj — повелительное наклонение на «ты» с неопределённым дополнением; kapcsold — с определённым. Перенесите это различие на знакомое действие «открыть».",
        "q": "___ meg a linket! (Открой ссылку!; megnyit.)",
        "answers": [
          "nyisd",
          "Nyisd meg a linket",
          "Kérlek, nyisd meg a linket"
        ],
        "common": {
          "nyiss": "Это неопределённая форма, например nyiss meg egy böngészőt. Здесь a linket.",
          "nyitod": "Это настоящее время, а здесь инструкция."
        },
        "why": "Nyisd meg a linket — определённое дополнение. С приставкой после глагола."
      },
      "2": {
        "reason": "Kapcsolsz — настоящее время «ты включаешь», а Kapcsold be! — инструкция. Попробуйте дать другую инструкцию с определённым дополнением.",
        "q": "___ fel a telefont! (Заряди телефон!; feltölt.)",
        "answers": [
          "töltsd",
          "Töltsd fel a telefont",
          "Kérlek, töltsd fel a telefont"
        ],
        "common": {
          "töltöd": "Это настоящее время: ты заряжаешь; здесь нужно повелительное наклонение.",
          "tölts": "Это неопределённая форма, а a telefont — определённое дополнение."
        },
        "why": "Töltsd fel a telefont: повелительное наклонение на «ты», определённое дополнение."
      }
    },
    "gift": {
      "1": {
        "reason": "Pétertől — от Петера (источник); Péternek — Петеру (получатель). В русском «Анне» и в венгерском Annának указывают, кому достаётся подарок.",
        "q": "___ adok egy könyvet. (Я дарю Анне книгу; Anna.)",
        "answers": [
          "annának",
          "Annának adok egy könyvet",
          "Egy könyvet adok Annának"
        ],
        "common": {
          "annától": "Это «от Анны»; здесь Анна получает книгу.",
          "annához": "Это «к Анне», направление, а не получатель."
        },
        "why": "Kinek adok könyvet? Annának. Anna + -nak, конечное a становится á."
      },
      "2": {
        "reason": "Péterhez — к Петеру (направление); Péternek — Петеру (получатель). В предложении о подарке спросите, кому он предназначен, а не к кому идут.",
        "q": "A ___ választok ajándékot. (Я выбираю подарок своему брату/сестре; testvérem.)",
        "answers": [
          "testvéremnek",
          "A testvéremnek választok ajándékot",
          "Ajándékot választok a testvéremnek"
        ],
        "common": {
          "testvéremhez": "Это «к моему брату/моей сестре»; здесь получатель подарка.",
          "testvéremtől": "Это «от моего брата/моей сестры»; здесь подарок для него/неё."
        },
        "why": "Kinek? A testvéremnek; сначала принадлежность -em, затем -nek."
      }
    },
    "help-neighbour": {
      "1": {
        "reason": "Egymástól — друг от друга (источник), egymásnak — друг другу. Segítünk egymásnak, но kérünk segítséget egymástól. Выберите форму для просьбы о помощи.",
        "q": "___ kérünk segítséget. (Мы просим помощи друг у друга.)",
        "answers": [
          "egymástól",
          "Egymástól kérünk segítséget",
          "Segítséget kérünk egymástól"
        ],
        "common": {
          "egymásnak": "Это «друг другу». При просьбе о помощи спрашиваем: kitől? — у кого?",
          "egymáshoz": "Это «друг к другу», направление, не источник помощи."
        },
        "why": "Kitől kérünk segítséget? Egymástól. Kinek segítünk? Egymásnak."
      },
      "2": {
        "reason": "Egymáshoz — друг к другу (направление), egymásnak — друг другу (получатель). При разговоре друг с другом нужен ещё один падеж: egymással.",
        "q": "___ beszélgetünk. (Мы разговариваем друг с другом.)",
        "answers": [
          "egymással",
          "Egymással beszélgetünk",
          "Beszélgetünk egymással"
        ],
        "common": {
          "egymáshoz": "Это «друг к другу», направление; beszélget valakivel — разговаривать с кем-то.",
          "egymásnak": "Это «друг другу», а здесь «друг с другом»."
        },
        "why": "Kivel beszélgetünk? Egymással. -val/-vel уподобляется конечной согласной."
      }
    }
  };
  for(const [id,repair] of Object.entries(contrastRepairs)) units.find(u=>u.id===id).check.a2Repair=repair;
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

// PR56 A2 vocabulary route: original short texts and optional productive models.
// Existing grammar/reading, scored questions, audio texts and card indices are unchanged.
(()=>{
 const additions={
  "weekend-future": {
    "models": [
      [
        "A közös program attól függ, milyen lesz az idő.",
        "Совместная программа зависит от того, какая будет погода.",
        "közös program — совместное мероприятие; attól függ — зависит от этого."
      ],
      [
        "Ha esik az eső, Dima elhalasztja a kirándulást.",
        "Если пойдёт дождь, Дима отложит поездку.",
        "elhalasztja a kirándulást — отложит поездку; в реальном условии ha + настоящее время."
      ],
      [
        "Vasárnap kulturális programot választunk.",
        "В воскресенье мы выберем культурное мероприятие.",
        "kulturális program → kulturális programot: винительный падеж; настоящее время с будущим значением."
      ]
    ],
    "lines": [
      [
        "Judit és Oleg hétvégére közös programot terveznek.",
        "Юдит и Олег планируют совместное мероприятие на выходные."
      ],
      [
        "Szombatra szabadtéri kirándulást szeretnének szervezni.",
        "На субботу они хотят организовать прогулку на природе."
      ],
      [
        "A döntés attól függ, milyen lesz az idő.",
        "Решение зависит от того, какая будет погода."
      ],
      [
        "Ha esik az eső, Judit elhalasztja a kirándulást.",
        "Если пойдёт дождь, Юдит отложит поездку."
      ],
      [
        "Vasárnap akkor is lesz kulturális program: elmennek egy kiállításra.",
        "В воскресенье в любом случае будет культурное мероприятие: они пойдут на выставку."
      ]
    ],
    "q": "Что они сделают в субботу, если пойдёт дождь?",
    "options": [
      "Пойдут на пляж.",
      "Отложат поездку на природу.",
      "Отменят воскресную выставку."
    ],
    "answer": 1,
    "explanation": "Judit elhalasztja a kirándulást — Юдит отложит прогулку. Воскресная выставка остаётся в плане."
  },
  "travel-personal": {
    "models": [
      [
        "A késés miatt át kell szállnunk egy másik vonatra.",
        "Из-за задержки нам нужно пересесть на другой поезд.",
        "késés miatt — из-за задержки; átszállnunk — нам нужно пересесть."
      ],
      [
        "Az átszállási idő tíz perc, ezért sietnünk kell.",
        "Время на пересадку — десять минут, поэтому нам нужно спешить.",
        "átszállási idő — время на пересадку; sietnünk — нам спешить."
      ],
      [
        "A csatlakozás miatt korábban kell indulnunk.",
        "Из-за стыковки нам нужно отправиться раньше.",
        "csatlakozás — стыковка, пересадка; indulnunk — нам отправиться."
      ],
      [
        "Visszaútra is jegyet kell vennünk.",
        "Нам нужно купить билет и на обратный путь.",
        "visszaútra jegyet vesz — покупать обратный билет; vennünk — нам купить."
      ]
    ],
    "lines": [
      [
        "Tamás és Olga egy másik városba utaznak vonattal.",
        "Тамаш и Ольга едут на поезде в другой город."
      ],
      [
        "A késés miatt nem érik el az eredeti csatlakozást.",
        "Из-за задержки они не успевают на первоначальную пересадку."
      ],
      [
        "A pénztárnál másik útvonalat javasolnak nekik.",
        "В кассе им предлагают другой маршрут."
      ],
      [
        "Az új átszállási idő húsz perc.",
        "Новое время на пересадку — двадцать минут."
      ],
      [
        "A visszaútra is jegyet kell venniük, ezért a pénztárnál maradnak.",
        "Им также нужно купить билет обратно, поэтому они остаются у кассы."
      ]
    ],
    "q": "Сколько времени у них будет на новую пересадку?",
    "options": [
      "Десять минут.",
      "Один час.",
      "Двадцать минут."
    ],
    "answer": 2,
    "explanation": "Az új átszállási idő húsz perc — новое время на пересадку составляет двадцать минут."
  },
  "professions-role": {
    "models": [
      [
        "Az álláshirdetés szerint raktárosként dolgozhatok.",
        "Согласно объявлению о вакансии, я могу работать кладовщиком.",
        "álláshirdetés — объявление о вакансии; raktárosként — в качестве кладовщика."
      ],
      [
        "Van munkatapasztalatom, ezért szerelőként szeretnék dolgozni.",
        "У меня есть опыт работы, поэтому я хотел(а) бы работать механиком.",
        "munkatapasztalat → munkatapasztalatom — мой опыт работы; -ként обозначает роль."
      ],
      [
        "Részmunkaidőben szeretnék dolgozni.",
        "Я хотел(а) бы работать неполный рабочий день.",
        "részmunkaidő → részmunkaidőben — в режиме неполной занятости."
      ],
      [
        "Holnap önéletrajzot küldök.",
        "Завтра я отправлю резюме.",
        "önéletrajzot küld — отправлять резюме; küldök — я отправлю."
      ]
    ],
    "lines": [
      [
        "Jelena állást keres egy kisebb üzletben.",
        "Елена ищет работу в небольшом магазине."
      ],
      [
        "Az álláshirdetés szerint eladót keresnek részmunkaidőben.",
        "Согласно объявлению о вакансии, ищут продавца на неполный рабочий день."
      ],
      [
        "Jelenának van munkatapasztalata, mert korábban piacon dolgozott.",
        "У Елены есть опыт работы, потому что раньше она работала на рынке."
      ],
      [
        "A hirdetésben e-mail-címet is talál.",
        "В объявлении она также находит адрес электронной почты."
      ],
      [
        "Még ma önéletrajzot küld, és várja a választ.",
        "Сегодня же она отправляет резюме и ждёт ответа."
      ]
    ],
    "q": "Какой режим работы предлагают в объявлении?",
    "options": [
      "Неполный рабочий день.",
      "Только ночные смены.",
      "Полный рабочий день."
    ],
    "answer": 0,
    "explanation": "Részmunkaidőben — на условиях неполной занятости."
  },
  "family-possessive": {
    "models": [
      [
        "Az unokáim is eljönnek vasárnap.",
        "Мои внуки тоже придут в воскресенье.",
        "unoka → unokáim — мои внуки; a → á перед притяжательным окончанием."
      ],
      [
        "Az unokatestvéreim az esküvőn találkoznak.",
        "Мои двоюродные братья и сёстры встретятся на свадьбе.",
        "unokatestvér → unokatestvéreim — мои двоюродные братья и сёстры; esküvőn — на свадьбе."
      ],
      [
        "Ezek az esküvői fényképeim.",
        "Это мои свадебные фотографии.",
        "fénykép → fényképeim — мои фотографии; esküvő → esküvői — свадебный."
      ]
    ],
    "lines": [
      [
        "Erzsi családjában szombaton esküvő lesz.",
        "В субботу в семье Эржи будет свадьба."
      ],
      [
        "Az unokái már péntek este megérkeznek hozzá.",
        "Её внуки приедут к ней уже в пятницу вечером."
      ],
      [
        "Az egyik unokatestvére messziről utazik, ezért csak szombaton jön.",
        "Один из её двоюродных братьев или сестёр едет издалека, поэтому приедет только в субботу."
      ],
      [
        "Erzsi régi családi fényképeket tesz az asztalra.",
        "Эржи кладёт на стол старые семейные фотографии."
      ],
      [
        "A vendégek együtt nézik meg a képeket, amikor megérkeznek.",
        "Когда гости приезжают, они вместе рассматривают фотографии."
      ]
    ],
    "q": "Что Эржи приготовила, чтобы гости могли вместе посмотреть?",
    "options": [
      "Старые семейные фотографии.",
      "Новые учебники.",
      "Билеты на поезд."
    ],
    "answer": 0,
    "explanation": "A családi fényképek az asztalon vannak; гости могут рассмотреть их вместе."
  },
  "memorable-day": {
    "models": [
      [
        "Útközben váratlanul elromlott a busz.",
        "По дороге неожиданно сломался автобус.",
        "útközben — по дороге; váratlanul — неожиданно."
      ],
      [
        "Időben odaértünk, mert korán indultunk.",
        "Мы добрались вовремя, потому что рано отправились.",
        "időben odaér → időben odaértünk — мы добрались вовремя; mert вводит причину."
      ],
      [
        "Mindenképpen meg akartuk nézni a múzeumot, ezért gyalog mentünk tovább.",
        "Мы непременно хотели посмотреть музей, поэтому пошли дальше пешком.",
        "mindenképpen — непременно; ezért вводит следствие."
      ]
    ],
    "lines": [
      [
        "Bori és Mihály reggel korán indultak egy városi múzeumba.",
        "Бори и Михай отправились в городской музей рано утром."
      ],
      [
        "Útközben váratlanul elromlott a buszuk.",
        "По дороге их автобус неожиданно сломался."
      ],
      [
        "A múzeumot mindenképpen meg akarták nézni, ezért inkább gyalog mentek tovább.",
        "Они непременно хотели посмотреть музей, поэтому решили продолжить путь пешком."
      ],
      [
        "Szerencsére időben odaértek, mert nem volt messze a múzeum.",
        "К счастью, они добрались вовремя, потому что музей был недалеко."
      ],
      [
        "Este elmesélték a barátaiknak, hogy milyen jó volt a kiállítás.",
        "Вечером они рассказали друзьям, какой хорошей была выставка."
      ]
    ],
    "q": "Почему они пошли дальше пешком?",
    "options": [
      "Они хотели купить новый автобус.",
      "Автобус сломался, а музей они всё равно хотели посетить.",
      "Музей был закрыт."
    ],
    "answer": 1,
    "explanation": "Elromlott a buszuk — их автобус сломался. Они всё равно хотели побывать в музее, поэтому пошли пешком."
  }
};
 for(const [id,entry] of Object.entries(additions)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||window.A2IndependentReading[id])throw new Error("A2 vocabulary route conflict: "+id);
  const {models,...reading}=entry;
  unit.lesson.grammarTable.push(...models);
  window.A2IndependentReading[id]=reading;
 }
})();

// PR57 second vocabulary route batch: #29–33, append only.
(()=>{
 const additions={
  "restaurant-order": {
    "models": [
      [
        "Egy gulyáslevest kérek, a halászlevet a barátom kéri.",
        "Мне суп-гуляш, пожалуйста, а мой друг закажет рыбный суп.",
        "gulyásleves → gulyáslevest; halászlé → halászlevet; egy ... kérek / a ... kéri."
      ],
      [
        "A rántott húst rizzsel kérem.",
        "Мне мясо в панировке с рисом, пожалуйста.",
        "rántott hús → rántott húst; a ... kérem — определённое дополнение."
      ],
      [
        "Bankkártyával fizetek, a számlát most kifizetem.",
        "Я плачу банковской картой, сейчас оплачу счёт.",
        "bankkártya → bankkártyával; kifizet valamit → kifizetem a számlát."
      ]
    ],
    "lines": [
      [
        "Léna és Pál ebédelni mennek egy kis étterembe.",
        "Лена и Пал идут обедать в небольшой ресторан."
      ],
      [
        "Léna egy gulyáslevest kér, Pál pedig halászlevet rendel.",
        "Лена просит суп-гуляш, а Пал заказывает рыбный суп."
      ],
      [
        "Pál a rántott húst is megkóstolja rizzsel.",
        "Пал также пробует мясо в панировке с рисом."
      ],
      [
        "A pincér megkérdezi, hogy bankkártyával vagy készpénzzel fizetnek-e.",
        "Официант спрашивает, будут ли они платить банковской картой или наличными."
      ],
      [
        "Léna bankkártyával fizet, Pál pedig készpénzzel fizeti ki a saját számláját.",
        "Лена платит банковской картой, а Пал оплачивает свой счёт наличными."
      ]
    ],
    "q": "Как Пал оплачивает свой счёт?",
    "options": [
      "Банковской картой.",
      "Наличными.",
      "Он не платит."
    ],
    "answer": 1,
    "explanation": "Pál készpénzzel fizeti ki a saját számláját — Пал оплачивает свой счёт наличными."
  },
  "city-village": {
    "models": [
      [
        "Vidéken olcsóbb lakást bérelni, mint a fővárosban.",
        "В провинции снимать квартиру дешевле, чем в столице.",
        "vidék → vidéken; lakást bérel → lakást bérelni; olcsóbb ... mint — дешевле, чем."
      ],
      [
        "Az új lakótársam csendesebb, mint a régi.",
        "Мой новый сосед по квартире тише прежнего.",
        "lakótárs → lakótársam — мой сосед по квартире; csendesebb — тише."
      ],
      [
        "Ebben a házban kevesebb lakó van, mint a régi házban.",
        "В этом доме меньше жильцов, чем в старом.",
        "lakó — жилец; после kevesebb существительное здесь в единственном числе."
      ],
      [
        "A faluban kevesebb a közlekedési lámpa, mint a városban.",
        "В деревне меньше светофоров, чем в городе.",
        "közlekedési lámpa — светофор; kevesebb ... mint — меньше, чем."
      ]
    ],
    "lines": [
      [
        "Klára vidéken keres lakást, mert a városban túl magas a bérleti díj.",
        "Клара ищет квартиру в сельской местности, потому что в городе слишком высокая арендная плата."
      ],
      [
        "Egy kis faluban olcsóbb lakást bérelni, mint a városban.",
        "В маленькой деревне снимать квартиру дешевле, чем в городе."
      ],
      [
        "Az új háznak kevés lakója van, ezért csendesebb a régi háznál.",
        "В новом доме мало жильцов, поэтому он тише прежнего."
      ],
      [
        "Klára lakótárssal költözik be a lakásba.",
        "Клара заселяется в квартиру вместе с соседом по квартире."
      ],
      [
        "A faluban nincs sok közlekedési lámpa, de busz csak óránként jár.",
        "В деревне мало светофоров, но автобус ходит лишь раз в час."
      ]
    ],
    "q": "Почему Клара ищет жильё в деревне?",
    "options": [
      "В городе слишком высокая арендная плата.",
      "В деревне больше светофоров.",
      "Автобус в городе не ходит."
    ],
    "answer": 0,
    "explanation": "A városban túl magas a bérleti díj — в городе слишком высокая арендная плата."
  },
  "clothing-description": {
    "models": [
      [
        "Ezek a pulóverek puhák, de a farmernadrágok túl szűkek.",
        "Эти свитеры мягкие, но джинсы слишком тесные.",
        "pulóver → pulóverek; farmernadrág → farmernadrágok; сказуемое во множественном числе: puhák, szűkek."
      ],
      [
        "Két ruhadarabot próbálok fel: egy pulóvert és egy esőkabátot.",
        "Я примеряю две вещи: свитер и дождевик.",
        "ruhadarab → ruhadarabot; esőkabát → esőkabátot; после két — единственное число."
      ],
      [
        "Ha túl hosszú a nadrág, másik méretet kérek.",
        "Если брюки слишком длинные, попрошу другой размер.",
        "másik méretet kér → másik méretet kérek; másik — другой."
      ]
    ],
    "lines": [
      [
        "Irina két ruhadarabot szeretne venni az őszi kiránduláshoz.",
        "Ирина хочет купить две вещи для осенней прогулки."
      ],
      [
        "Először egy pulóvert próbál fel: meleg és puha.",
        "Сначала она примеряет свитер: он тёплый и мягкий."
      ],
      [
        "A farmernadrág túl szűk, ezért másik méretet kér.",
        "Джинсы слишком тесные, поэтому она просит другой размер."
      ],
      [
        "A nagyobb nadrág is kényelmetlen, ezért inkább egy esőkabátot választ.",
        "Брюки большего размера тоже неудобные, поэтому она выбирает дождевик."
      ],
      [
        "Végül a pulóvert és az esőkabátot veszi meg.",
        "В итоге она покупает свитер и дождевик."
      ]
    ],
    "q": "Какие две вещи Ирина в итоге покупает?",
    "options": [
      "Джинсы и сапоги.",
      "Джинсы и дождевик.",
      "Свитер и дождевик."
    ],
    "answer": 2,
    "explanation": "Végül a pulóvert és az esőkabátot veszi meg — в итоге она покупает свитер и дождевик."
  },
  "hotel-planning": {
    "models": [
      [
        "A szállásfoglalás két éjszakára szól.",
        "Бронь жилья оформлена на две ночи.",
        "szállásfoglalás — бронирование жилья; két éjszakára — на две ночи."
      ],
      [
        "Péntek délután bejelentkezünk a szállodába, vasárnap délelőtt kijelentkezünk a szállodából.",
        "В пятницу после обеда мы заселяемся в гостиницу, в воскресенье до обеда выписываемся из неё.",
        "bejelentkezik a szállodába → bejelentkezünk; kijelentkezik a szállodából → kijelentkezünk."
      ],
      [
        "Az ár reggelit tartalmaz, de a parkolásért külön fizetünk.",
        "В стоимость входит завтрак, но за парковку мы платим отдельно.",
        "reggelit tartalmaz — включает завтрак; -ért — за."
      ],
      [
        "A recepción szobakulcsot kérek.",
        "На стойке регистрации я попрошу ключ от номера.",
        "szobakulcsot kér → szobakulcsot kérek; неопределённое спряжение."
      ]
    ],
    "lines": [
      [
        "Mira szállásfoglalása péntektől vasárnapig érvényes.",
        "Бронь жилья Миры действует с пятницы по воскресенье."
      ],
      [
        "Pénteken délután bejelentkezik a szállodába.",
        "В пятницу после обеда она заселяется в гостиницу."
      ],
      [
        "A recepción szobakulcsot kér, és érdeklődik a reggeli iránt.",
        "На стойке регистрации она просит ключ от номера и спрашивает о завтраке."
      ],
      [
        "Az ár reggelit tartalmaz, így reggel nem kell külön fizetnie.",
        "В стоимость входит завтрак, поэтому утром ей не нужно платить отдельно."
      ],
      [
        "Vasárnap tízkor kijelentkezik a szállodából, és a pályaudvarra megy.",
        "В воскресенье в десять она выписывается из гостиницы и идёт на вокзал."
      ]
    ],
    "q": "За что Мире не нужно платить отдельно?",
    "options": [
      "За завтрак.",
      "За билет на поезд.",
      "За такси до вокзала."
    ],
    "answer": 0,
    "explanation": "Az ár reggelit tartalmaz — в стоимость входит завтрак."
  },
  "unexpected-meeting": {
    "models": [
      [
        "Régen ugyanabban a boltban dolgoztunk.",
        "Раньше мы работали в одном и том же магазине.",
        "régen — раньше, давно; сравните két éve — уже два года / два года назад в зависимости от глагола."
      ],
      [
        "Két évvel ezelőtt találkoztam Annával utoljára.",
        "Я в последний раз встречался/встречалась с Анной два года назад.",
        "találkozik valakivel → találkoztam Annával; két évvel ezelőtt — два года назад."
      ],
      [
        "Időközben elköltözött, de még mindig magyarul tanul.",
        "За это время он(а) переехал(а), но всё ещё учит венгерский.",
        "időközben — за это время; még mindig — всё ещё."
      ],
      [
        "Már nem ott dolgozik; találkozót egyeztetünk a jövő hétre.",
        "Он(а) уже там не работает; мы договариваемся о встрече на следующей неделе.",
        "már nem — уже не; találkozót egyeztet → találkozót egyeztetünk."
      ]
    ],
    "lines": [
      [
        "Zita és Dima régen egy irodában dolgoztak.",
        "Раньше Зита и Дима работали в одном офисе."
      ],
      [
        "Három évvel ezelőtt találkoztak utoljára.",
        "Они виделись в последний раз три года назад."
      ],
      [
        "Időközben Dima elköltözött, ezért már nem dolgozik abban az irodában.",
        "За это время Дима переехал, поэтому больше не работает в том офисе."
      ],
      [
        "Zita még mindig ugyanabban az irodában dolgozik.",
        "Зита всё ещё работает в том же офисе."
      ],
      [
        "Most telefonon beszélnek, és találkozót egyeztetnek a jövő hétre.",
        "Сейчас они разговаривают по телефону и договариваются о встрече на следующей неделе."
      ]
    ],
    "q": "Кто всё ещё работает в прежнем офисе?",
    "options": [
      "Дима.",
      "Зита.",
      "Оба."
    ],
    "answer": 1,
    "explanation": "Zita még mindig ugyanabban az irodában dolgozik — Зита всё ещё работает в том же офисе."
  }
};
 for(const [id,entry] of Object.entries(additions)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||window.A2IndependentReading[id])throw new Error("A2 vocabulary route conflict: "+id);
  const {models,...reading}=entry;
  unit.lesson.grammarTable.push(...models);
  window.A2IndependentReading[id]=reading;
 }
})();

// PR57 third vocabulary route batch: #34–38, append only.
(()=>{
 const additions={
  "life-experience": {
    "models": [
      [
        "Már megtanultam magyarul időpontot kérni.",
        "Я уже научился/научилась записываться на приём по-венгерски.",
        "megtanul valamit → megtanultam; már — уже."
      ],
      [
        "Már elolvastam egy rövid magyar újságcikket.",
        "Я уже прочитал(а) короткую венгерскую газетную статью.",
        "elolvas valamit → elolvastam; завершённое действие."
      ],
      [
        "Még soha nem próbáltam meg magyarul telefonálni.",
        "Я ещё ни разу не пытался/пыталась разговаривать по телефону по-венгерски.",
        "megpróbál valamit csinálni → nem próbáltam meg; при отрицании приставка после глагола."
      ],
      [
        "Még nem sikerült egyedül elintéznem ezt az ügyet.",
        "Мне ещё не удалось решить этот вопрос самостоятельно.",
        "sikerül → sikerült; még nem — ещё не."
      ]
    ],
    "lines": [
      [
        "Liza már fél éve tanul magyarul.",
        "Лиза учит венгерский уже полгода."
      ],
      [
        "Már megtanulta, hogyan kell időpontot kérni.",
        "Она уже научилась записываться на приём."
      ],
      [
        "A múlt héten elolvasott egy rövid magyar újságcikket.",
        "На прошлой неделе она прочитала короткую венгерскую газетную статью."
      ],
      [
        "Tegnap megpróbált magyarul telefonálni, de még nem sikerült egyedül elintéznie az ügyet.",
        "Вчера она попробовала поговорить по телефону по-венгерски, но пока не смогла решить вопрос самостоятельно."
      ],
      [
        "Legközelebb egy barátjával gyakorolja a telefonbeszélgetést.",
        "В следующий раз она отработает телефонный разговор с другом."
      ]
    ],
    "q": "Что Лизе пока не удалось сделать самостоятельно?",
    "options": [
      "Решить вопрос по телефону.",
      "Прочитать короткую статью.",
      "Научиться записываться на приём."
    ],
    "answer": 0,
    "explanation": "Még nem sikerült egyedül elintéznie az ügyet — ей пока не удалось самостоятельно решить вопрос."
  },
  "library": {
    "models": [
      [
        "A regényt hétfőig olvasom, keddre visszaadom.",
        "Я буду читать роман до понедельника, а ко вторнику верну его.",
        "regény → regényt; visszaad valamit → visszaadom; -ig — до, -re — к сроку."
      ],
      [
        "A könyvtári határidőt mindig betartom.",
        "Я всегда соблюдаю установленные библиотекой сроки.",
        "határidőt betart → a határidőt betartom."
      ],
      [
        "Szeretném módosítani a határidőt péntekről hétfőre.",
        "Я хотел(а) бы перенести срок с пятницы на понедельник.",
        "határidőt módosít → módosítani a határidőt; péntekről hétfőre."
      ]
    ],
    "lines": [
      [
        "Ábel egy regényt kölcsönzött ki a könyvtárból.",
        "Абель взял в библиотеке роман."
      ],
      [
        "A könyvet péntekig tarthatja magánál.",
        "Книга может оставаться у него до пятницы."
      ],
      [
        "Ábel vasárnap estig szeretné befejezni az olvasást, ezért megkérdezi, módosíthatja-e a határidőt.",
        "Абель хочет закончить чтение к вечеру воскресенья, поэтому спрашивает, можно ли перенести срок."
      ],
      [
        "A könyvtáros hétfőt javasol.",
        "Библиотекарь предлагает понедельник."
      ],
      [
        "Ábel megígéri, hogy hétfőre visszaadja a könyvet, és betartja az új határidőt.",
        "Абель обещает вернуть книгу к понедельнику и соблюсти новый срок."
      ]
    ],
    "q": "К какому дню Абель обещает вернуть книгу?",
    "options": [
      "К пятнице.",
      "К среде.",
      "К понедельнику."
    ],
    "answer": 2,
    "explanation": "Hétfőre visszaadja a könyvet — он вернёт книгу к понедельнику."
  },
  "weather-change": {
    "models": [
      [
        "Az időjárás-előrejelzés szerint esős lesz a szombat.",
        "Согласно прогнозу погоды, суббота будет дождливой.",
        "időjárás-előrejelzés — прогноз погоды; esős — дождливый."
      ],
      [
        "Hűvös lesz, ezért kabátot viszünk.",
        "Будет прохладно, поэтому возьмём куртки.",
        "hűvös — прохладный; ezért — поэтому."
      ],
      [
        "Vasárnap napos idő várható.",
        "В воскресенье ожидается солнечная погода.",
        "napos idő várható — ожидается солнечная погода."
      ],
      [
        "A rossz idő miatt vasárnapra teszünk át egy programot.",
        "Из-за плохой погоды мы переносим одно мероприятие на воскресенье.",
        "áttesz egy programot → vasárnapra teszünk át egy programot; miatt — из-за."
      ]
    ],
    "lines": [
      [
        "Márta szombatra szabadtéri programot szervezett.",
        "Марта организовала мероприятие на открытом воздухе на субботу."
      ],
      [
        "Az időjárás-előrejelzés szerint szombaton esős és hűvös lesz az idő.",
        "Согласно прогнозу погоды, в субботу будет дождливо и прохладно."
      ],
      [
        "Vasárnap viszont napos idő várható.",
        "А в воскресенье ожидается солнечная погода."
      ],
      [
        "Márta ezért vasárnapra teszi át a programot.",
        "Поэтому Марта переносит мероприятие на воскресенье."
      ],
      [
        "Szombaton a barátaival inkább egy kiállításra mennek.",
        "В субботу они с друзьями вместо этого пойдут на выставку."
      ]
    ],
    "q": "Почему Марта переносит мероприятие на воскресенье?",
    "options": [
      "В воскресенье музей закрыт.",
      "В субботу ожидается дождь, в воскресенье — солнце.",
      "В воскресенье будет холоднее и дождливее."
    ],
    "answer": 1,
    "explanation": "Szombaton esős és hűvös lesz az idő, vasárnap napos idő várható — в субботу дождливо и прохладно, в воскресенье ожидается солнечная погода."
  },
  "moving-home": {
    "models": [
      [
        "A polcot a dolgozószobába tesszük.",
        "Мы поставим полку в кабинет.",
        "polc → polcot; dolgozószoba → dolgozószobába — куда?"
      ],
      [
        "A konyhaasztalt az előszobából visszük a konyhába.",
        "Мы перенесём кухонный стол из прихожей на кухню.",
        "konyhaasztal → konyhaasztalt; előszoba → előszobából — откуда?"
      ],
      [
        "Bútorozott lakásba költözünk be.",
        "Мы заселяемся в меблированную квартиру.",
        "bútorozott — меблированный; beköltözik → költözünk be; lakásba — куда?"
      ]
    ],
    "lines": [
      [
        "Nina és Áron pénteken beköltöznek egy bútorozott lakásba.",
        "Нина и Арон в пятницу заселяются в меблированную квартиру."
      ],
      [
        "A konyhaasztal egyelőre az előszobában van.",
        "Кухонный стол пока находится в прихожей."
      ],
      [
        "Áron az asztalt a konyhába viszi.",
        "Арон переносит стол на кухню."
      ],
      [
        "Nina a polcot a dolgozószobába teszi.",
        "Нина ставит полку в кабинет."
      ],
      [
        "Este már minden a helyén van, és leülnek pihenni.",
        "К вечеру всё уже на своих местах, и они садятся отдохнуть."
      ]
    ],
    "q": "Куда Нина ставит полку?",
    "options": [
      "В прихожую.",
      "На кухню.",
      "В кабинет."
    ],
    "answer": 2,
    "explanation": "Nina a polcot a dolgozószobába teszi — Нина ставит полку в кабинет."
  },
  "course-enrolment": {
    "models": [
      [
        "A nyelviskolában nyelvtant is tanulunk.",
        "В языковой школе мы изучаем и грамматику.",
        "nyelviskola → nyelviskolában; nyelvtan → nyelvtant."
      ],
      [
        "Az órán szavakat ismételünk és mondatokat alkotunk.",
        "На занятии мы повторяем слова и составляем предложения.",
        "szavakat ismétel → ismételünk; mondatot alkot → mondatokat alkotunk."
      ],
      [
        "Ha nem értem a szabályt, felteszek egy kérdést.",
        "Если я не понимаю правило, задаю вопрос.",
        "kérdést feltesz → felteszek egy kérdést; egy — неопределённое дополнение."
      ],
      [
        "Megkérdezem a tanárt, tudna-e lassabban beszélni.",
        "Я спрашиваю преподавателя, не мог бы он говорить медленнее.",
        "lassabban beszél → lassabban beszélni; tudna — вежливая просьба."
      ]
    ],
    "lines": [
      [
        "Igor beiratkozik egy nyelviskolába, mert többet szeretne beszélni magyarul.",
        "Игорь записывается в языковую школу, потому что хочет больше говорить по-венгерски."
      ],
      [
        "Az első órán nyelvtant tanulnak és szavakat ismételnek.",
        "На первом занятии они изучают грамматику и повторяют слова."
      ],
      [
        "A tanulók rövid mondatokat alkotnak az új szavakkal.",
        "Учащиеся составляют короткие предложения с новыми словами."
      ],
      [
        "Igor nem érti az egyik mondatot, ezért feltesz egy kérdést.",
        "Игорь не понимает одно предложение, поэтому задаёт вопрос."
      ],
      [
        "A tanártól azt kéri, hogy lassabban beszéljen.",
        "Он просит преподавателя говорить медленнее."
      ]
    ],
    "q": "Что Игорь просит преподавателя делать?",
    "options": [
      "Говорить медленнее.",
      "Закончить занятие раньше.",
      "Не объяснять грамматику."
    ],
    "answer": 0,
    "explanation": "A tanártól azt kéri, hogy lassabban beszéljen — он просит преподавателя говорить медленнее."
  }
};
 for(const [id,entry] of Object.entries(additions)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||window.A2IndependentReading[id])throw new Error("A2 vocabulary route conflict: "+id);
  const {models,...reading}=entry;
  unit.lesson.grammarTable.push(...models);
  window.A2IndependentReading[id]=reading;
 }
})();

// PR57 fourth vocabulary route batch: #39–46; recap retrieves prior vocabulary.
(()=>{
 const additions={
  "gift": {
    "models": [
      [
        "A virágboltban anyukámnak veszek virágot.",
        "В цветочном магазине покупаю цветы для мамы.",
        "virágbolt → virágboltban; anyukámnak — для моей мамы."
      ],
      [
        "Az ékszerboltban a feleségemnek választok ajándékot.",
        "В ювелирном магазине выбираю подарок для жены.",
        "ékszerbolt → ékszerboltban; feleségemnek — для жены."
      ],
      [
        "Az eladó becsomagolja nekem az ajándékot.",
        "Продавец упакует для меня подарок.",
        "becsomagol valamit → becsomagolja; nekem — для меня."
      ],
      [
        "A testvéremnek elkészítem a tortát.",
        "Я приготовлю торт для брата или сестры.",
        "elkészít valamit → elkészítem; testvéremnek — для брата или сестры."
      ]
    ],
    "lines": [
      [
        "Eszter a születésnapi ünneplésre készül.",
        "Эстер готовится к празднованию дня рождения."
      ],
      [
        "A virágboltban az anyukájának választ virágot.",
        "В цветочном магазине она выбирает цветы для мамы."
      ],
      [
        "A nővérének az ékszerboltban vesz ajándékot.",
        "Для старшей сестры она покупает подарок в ювелирном магазине."
      ],
      [
        "Az eladó szépen becsomagolja neki az ajándékot.",
        "Продавец красиво упаковывает ей подарок."
      ],
      [
        "Eszter otthon az anyukájának elkészíti a tortát.",
        "Дома Эстер готовит торт для мамы."
      ]
    ],
    "q": "Кому Эстер покупает подарок в ювелирном магазине?",
    "options": [
      "Маме.",
      "Старшей сестре.",
      "Продавцу."
    ],
    "answer": 1,
    "explanation": "A nővérének az ékszerboltban vesz ajándékot — она покупает подарок для старшей сестры."
  },
  "sports": {
    "models": [
      [
        "Az edző segít megtanulni úszni.",
        "Тренер помогает научиться плавать.",
        "edző — тренер; segít + инфинитив."
      ],
      [
        "Az úszás jó sport, itt rendszeresen úszhatok.",
        "Плавание — хороший вид спорта, здесь я могу регулярно плавать.",
        "úszás — плавание; rendszeresen úszik → rendszeresen úszhatok."
      ],
      [
        "Bérlettel minden héten járhatok az uszodába.",
        "С абонементом я могу ходить в бассейн каждую неделю.",
        "bérlet → bérlettel; -hat/-het — возможность."
      ]
    ],
    "lines": [
      [
        "Tímea szeretne megtanulni úszni.",
        "Тимеа хочет научиться плавать."
      ],
      [
        "Az uszodában egy edző segít neki az első órán.",
        "В бассейне тренер помогает ей на первом занятии."
      ],
      [
        "Az úszás eleinte nehéz neki, ezért rövid gyakorlatokkal kezdi.",
        "Поначалу плавание даётся ей трудно, поэтому она начинает с коротких упражнений."
      ],
      [
        "Tímea bérletet vesz, hogy gyakrabban mehessen uszodába.",
        "Тимеа покупает абонемент, чтобы чаще ходить в бассейн."
      ],
      [
        "Azóta rendszeresen úszik, és már sokkal magabiztosabb.",
        "С тех пор она регулярно плавает и уже гораздо увереннее."
      ]
    ],
    "q": "Зачем Тимеа покупает абонемент?",
    "options": [
      "Чтобы ездить на автобусе.",
      "Чтобы чаще ходить в бассейн.",
      "Чтобы купить новый велосипед."
    ],
    "answer": 1,
    "explanation": "Bérletet vesz, hogy gyakrabban mehessen uszodába — покупает абонемент, чтобы чаще ходить в бассейн."
  },
  "directions": {
    "models": [
      [
        "A járdán gyalogolok a kereszteződésig.",
        "Я иду пешком по тротуару до перекрёстка.",
        "járda → járdán; gyalogol → gyalogolok; -ig — до."
      ],
      [
        "A gyalogosátkelőhelynél forduljon balra!",
        "У пешеходного перехода поверните налево!",
        "gyalogosátkelőhely → gyalogosátkelőhelynél — у перехода."
      ],
      [
        "A pályaudvarhoz vezető útvonalat tervezek.",
        "Я планирую маршрут до вокзала.",
        "útvonalat tervez → útvonalat tervezek."
      ],
      [
        "A bank mellett megállót keresek.",
        "Рядом с банком я ищу остановку.",
        "megállót keres → megállót keresek; mellett — рядом с."
      ]
    ],
    "lines": [
      [
        "Viktor útvonalat tervez a pályaudvarhoz, de nem ismeri a környéket.",
        "Виктор планирует маршрут до вокзала, но не знает район."
      ],
      [
        "Egy buszmegállót keres, és egy járókelőtől kér segítséget.",
        "Он ищет автобусную остановку и просит прохожего помочь."
      ],
      [
        "A járókelő azt mondja, hogy a járdán egyenesen kell gyalogolnia.",
        "Прохожий говорит, что нужно идти прямо по тротуару."
      ],
      [
        "A gyalogosátkelőhelynél forduljon balra, ott van a bank.",
        "У пешеходного перехода надо повернуть налево, там находится банк."
      ],
      [
        "A megálló közvetlenül a bank mellett van.",
        "Остановка прямо рядом с банком."
      ]
    ],
    "q": "Где находится автобусная остановка?",
    "options": [
      "Рядом с банком.",
      "За вокзалом.",
      "В торговом центре."
    ],
    "answer": 0,
    "explanation": "A megálló közvetlenül a bank mellett van — остановка прямо рядом с банком."
  },
  "phone-message": {
    "models": [
      [
        "Judit azt mondta, hogy délután felhívja az ügyintézőt.",
        "Юдит сказала, что днём позвонит сотруднику учреждения.",
        "felhív valakit → felhívja az ügyintézőt; hogy вводит сообщение."
      ],
      [
        "Azt kérte, hogy hagyjak neki üzenetet.",
        "Он(а) попросил(а), чтобы я оставил(а) сообщение.",
        "üzenetet hagy → hagyjak üzenetet; kérte, hogy вводит просьбу."
      ],
      [
        "Péter azt mondta, hogy este visszahívja Annát.",
        "Петер сказал, что вечером перезвонит Анне.",
        "visszahív valakit → visszahívja Annát."
      ],
      [
        "Anna azt ígérte, hogy válaszol az üzenetre.",
        "Анна обещала, что ответит на сообщение.",
        "üzenetre válaszol → válaszol az üzenetre."
      ]
    ],
    "lines": [
      [
        "Dóra reggel felhívja az irodát, mert Andrással szeretne beszélni.",
        "Дора утром звонит в офис, потому что хочет поговорить с Андрашем."
      ],
      [
        "András még nincs ott, ezért Dóra üzenetet hagy neki.",
        "Андраша ещё нет, поэтому Дора оставляет ему сообщение."
      ],
      [
        "A kolléga azt mondja, hogy András délután visszahívja Dórát.",
        "Коллега говорит, что Андраш перезвонит Доре днём."
      ],
      [
        "Dóra egy rövid e-mailt is küld Andrásnak.",
        "Дора также отправляет Андрашу короткое электронное письмо."
      ],
      [
        "András délben válaszol az üzenetre, és délután telefonál.",
        "Андраш отвечает на сообщение в полдень, а днём звонит."
      ]
    ],
    "q": "Когда Андраш отвечает на сообщение?",
    "options": [
      "Утром.",
      "В полдень.",
      "Вечером."
    ],
    "answer": 1,
    "explanation": "András délben válaszol az üzenetre — Андраш отвечает на сообщение в полдень."
  },
  "rules": {
    "models": [
      [
        "A kedvezményhez diákigazolványt kell bemutatni.",
        "Для скидки нужно предъявить ученический или студенческий билет.",
        "diákigazolvány → diákigazolványt; kell — нужно."
      ],
      [
        "A kabátot nem kell a ruhatárban hagyni.",
        "Пальто не обязательно оставлять в гардеробе.",
        "ruhatár → ruhatárban; nem kell — необязательно."
      ],
      [
        "Itt szabad fényképezni, de a fényképezőgépen tilos bekapcsolni a vakut.",
        "Здесь можно фотографировать, но запрещено включать вспышку на фотоаппарате.",
        "fényképez → fényképezni; fényképezőgép → fényképezőgépen; szabad / tilos."
      ]
    ],
    "lines": [
      [
        "Egy kitalált kiállítás bejáratánál Lili elolvassa a szabályokat.",
        "У входа на воображаемую выставку Лили читает правила."
      ],
      [
        "A szöveg szerint a kedvezményhez diákigazolványt kell bemutatni.",
        "По правилам, для скидки нужно предъявить ученический или студенческий билет."
      ],
      [
        "A kabátot nem kötelező a ruhatárban hagyni.",
        "Пальто необязательно оставлять в гардеробе."
      ],
      [
        "A teremben szabad fényképezni, de a fényképezőgépen a vaku nem lehet bekapcsolva.",
        "В зале можно фотографировать, но вспышку на фотоаппарате нельзя включать."
      ],
      [
        "Lili kikapcsolja a vakut, és megnézi a kiállítást.",
        "Лили выключает вспышку и осматривает выставку."
      ]
    ],
    "q": "Что Лили нельзя делать в зале?",
    "options": [
      "Смотреть экспонаты.",
      "Фотографировать без вспышки.",
      "Использовать вспышку."
    ],
    "answer": 2,
    "explanation": "A vaku nem lehet bekapcsolva — вспышка не должна быть включена."
  },
  "shopping-online": {
    "models": [
      [
        "Már megkaptam az online rendelés visszaigazolását.",
        "Я уже получил(а) подтверждение онлайн-заказа.",
        "online rendelés — онлайн-заказ; már — уже."
      ],
      [
        "A rendelési számot megadom, mert még nem érkezett meg a csomag.",
        "Я сообщу номер заказа, потому что посылка ещё не пришла.",
        "rendelési szám → rendelési számot; még nem érkezett meg."
      ],
      [
        "A szállítási díjat már kifizettem.",
        "Я уже оплатил(а) стоимость доставки.",
        "szállítási díj → szállítási díjat; kifizettem — оплатил(а)."
      ],
      [
        "Már visszaigazolták a rendelést, de még nem tudom nyomon követni a csomagot.",
        "Заказ уже подтвердили, но я ещё не могу отследить посылку.",
        "rendelést visszaigazol → visszaigazolták a rendelést; csomagot nyomon követ → nyomon követni a csomagot."
      ]
    ],
    "lines": [
      [
        "Makszim hétfőn online rendelést ad le egy könyvre.",
        "В понедельник Максим оформляет онлайн-заказ на книгу."
      ],
      [
        "E-mailben kap egy rendelési számot, és visszaigazolják a rendelést.",
        "По электронной почте он получает номер заказа, и заказ подтверждают."
      ],
      [
        "A könyv árát és a szállítási díjat előre kifizeti.",
        "Он заранее оплачивает книгу и стоимость доставки."
      ],
      [
        "Szerdán még nem érkezett meg a csomagja.",
        "В среду его посылка ещё не пришла."
      ],
      [
        "A rendelési szám segítségével nyomon tudja követni a csomagot, és látja, hogy csütörtökön érkezik.",
        "По номеру заказа он может отследить посылку и видит, что она прибудет в четверг."
      ]
    ],
    "q": "Как Максим узнаёт, что посылка прибудет в четверг?",
    "options": [
      "Отслеживает посылку по номеру заказа.",
      "Спрашивает соседа.",
      "Смотрит расписание поездов."
    ],
    "answer": 0,
    "explanation": "A rendelési szám segítségével nyomon tudja követni a csomagot — по номеру заказа он может отследить посылку."
  },
  "help-neighbour": {
    "models": [
      [
        "A szomszédommal szerelőt hívunk, mert elromlott a csap.",
        "Мы с соседом вызываем мастера, потому что сломался кран.",
        "szerelőt hív → szerelőt hívunk; szomszédommal — с моим соседом."
      ],
      [
        "Ha előre szól, segítséget ajánlok neki.",
        "Если он(а) заранее предупредит, я предложу помощь.",
        "előre szól — предупреждает заранее; segítséget ajánl → ajánlok; neki — ему или ей."
      ],
      [
        "Megköszönöm a segítséget a szomszédomnak.",
        "Я благодарю соседа за помощь.",
        "megköszöni a segítséget → megköszönöm a segítséget; szomszédomnak — кому?"
      ]
    ],
    "lines": [
      [
        "A szomszédunk előre szól, hogy másnap szerelni kell a csapot.",
        "Наш сосед заранее предупреждает, что на следующий день нужно ремонтировать кран."
      ],
      [
        "Együtt szerelőt hívunk, hogy gyorsan megoldják a problémát.",
        "Мы вместе вызываем мастера, чтобы быстро решить проблему."
      ],
      [
        "A szomszéd segítséget ajánl a bútorok elmozdításához.",
        "Сосед предлагает помощь с перемещением мебели."
      ],
      [
        "Ketten könnyebben elmozdítjuk az asztalt.",
        "Вдвоём нам легче передвинуть стол."
      ],
      [
        "Este megköszöni a segítséget, és mi is megköszönjük neki.",
        "Вечером он благодарит за помощь, и мы тоже благодарим его."
      ]
    ],
    "q": "В чём сосед предлагает помочь?",
    "options": [
      "В приготовлении еды.",
      "В перемещении мебели.",
      "В покупке билета."
    ],
    "answer": 1,
    "explanation": "Segítséget ajánl a bútorok elmozdításához — предлагает помощь с перемещением мебели."
  },
  "a2-recap": {
    "models": [
      [
        "A múlt héten megtanultam magyarul időpontot kérni, holnap álláshirdetéseket fogok olvasni.",
        "На прошлой неделе я научился/научилась записываться на приём по-венгерски, а завтра буду читать объявления о вакансиях.",
        "Повторение уроков 26 и 34: megtanultam — прошлое; fogok olvasni — будущее; álláshirdetés — объявление о вакансии."
      ],
      [
        "Már visszaigazolták a rendelést, de még nem érkezett meg a csomag.",
        "Заказ уже подтвердили, но посылка ещё не пришла.",
        "Повторение урока 44: már / még nem; приставка после глагола при отрицании."
      ],
      [
        "Tudna segíteni? A csatlakozás miatt korábban kell indulnom.",
        "Не могли бы вы помочь? Из-за стыковки мне нужно отправиться раньше.",
        "Повторение урока 25: вежливая просьба, csatlakozás, kell + личный инфинитив."
      ]
    ],
    "lines": [
      [
        "Pavel múlt héten megtanulta, hogyan kell magyarul időpontot kérni.",
        "На прошлой неделе Павел научился записываться на приём по-венгерски."
      ],
      [
        "Pénteken egy álláshirdetésre jelentkezett, és önéletrajzot küldött.",
        "В пятницу он откликнулся на вакансию и отправил резюме."
      ],
      [
        "Szombatra szállást foglalt két éjszakára, de a vonatjegyet még nem vette meg.",
        "На субботу он забронировал жильё на две ночи, но билет на поезд ещё не купил."
      ],
      [
        "A csatlakozás miatt korábban kell indulnia, ezért ma este megnézi a menetrendet.",
        "Из-за стыковки ему нужно отправиться раньше, поэтому сегодня вечером он посмотрит расписание."
      ],
      [
        "Ha valamit nem ért, udvariasan segítséget kér.",
        "Если он чего-то не понимает, вежливо просит о помощи."
      ]
    ],
    "q": "Что Павел ещё не сделал перед поездкой?",
    "options": [
      "Забронировал жильё.",
      "Отправил резюме.",
      "Купил билет на поезд."
    ],
    "answer": 2,
    "explanation": "A vonatjegyet még nem vette meg — он ещё не купил билет на поезд."
  }
};
 for(const [id,entry] of Object.entries(additions)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||window.A2IndependentReading[id])throw new Error("A2 vocabulary route conflict: "+id);
  const {models,...reading}=entry;
  unit.lesson.grammarTable.push(...models);
  window.A2IndependentReading[id]=reading;
 }
})();

// A2-only early thematic vocabulary: optional grammar production, no checkpoint or audio changes.
(function(){
 const models={
  "parcel": [
    [
      "Megmutatná az átvételi értesítőt és az igazolványát?",
      "Не могли бы вы показать почтовое извещение и удостоверение личности?",
      "átvételi értesítő → értesítőt; оба объекта определённые, поэтому megmutatná."
    ],
    [
      "Itt van a csomagkövetési szám. A címzett én vagyok.",
      "Вот номер отслеживания посылки. Получатель — я.",
      "címzett — тот, кому адресована посылка; én vagyok — это я."
    ],
    [
      "Szeretnék feladni egy ajánlott levelet.",
      "Я хотел(а) бы отправить заказное письмо.",
      "szeretnék + инфинитив; feladni — отправлять почтой."
    ],
    [
      "Mennyibe kerül a csomag feladása normál szállítással?",
      "Сколько стоит отправка посылки обычной доставкой?",
      "-val/-vel: способ, которым отправляют посылку."
    ]
  ],
  "appointment": [
    [
      "Szeretném módosítani az orvosi időpontomat.",
      "Я хотел(а) бы перенести запись к врачу.",
      "szeretném + инфинитив + определённый объект: az időpontomat."
    ],
    [
      "Ha nem érek rá kedden, lemondom az időpontot.",
      "Если во вторник я занят(а), отменю запись.",
      "lemondom — отменю; в условии ha используется настоящее время."
    ],
    [
      "Kérhetek új időpontot szerdára?",
      "Можно записаться на другое время, на среду?",
      "kérhetek — могу ли попросить; szerdára — на среду."
    ],
    [
      "Megfelel az időpont, de mennyi a várakozási idő?",
      "Время подходит, но сколько придётся ждать?",
      "megfelel — подходит; várakozási idő — время ожидания."
    ]
  ],
  "market": [
    [
      "Összehasonlítom a két árus árait.",
      "Я сравню цены у двух продавцов.",
      "összehasonlítom — определённое спряжение; ár → árait."
    ],
    [
      "Ez drágább, nem éri meg megvenni.",
      "Это дороже, покупать не стоит.",
      "nem éri meg + инфинитив — не стоит делать."
    ],
    [
      "Milyen fizetési módot fogadnak el?",
      "Какие способы оплаты вы принимаете?",
      "fizetési mód → módot; elfogad — принимать."
    ],
    [
      "Kérek egy kiló szőlőt és fél kiló málnát.",
      "Мне, пожалуйста, килограмм винограда и полкило малины.",
      "После указания количества существительное остаётся в единственном числе; -t: прямой объект."
    ]
  ],
  "train": [
    [
      "Van közvetlen járat Szegedre?",
      "Есть прямой рейс в Сегед?",
      "közvetlen járat — без пересадки; Szegedre — направление."
    ],
    [
      "Megnézem a menetrendet a kijelzőn.",
      "Я посмотрю расписание на табло.",
      "megnézem a menetrendet — определённое спряжение; kijelzőn — на табло."
    ],
    [
      "Ha lekésem a járatot, új jegyet kell vennem?",
      "Если я опоздаю на рейс, нужно будет купить новый билет?",
      "lekésem a járatot — не успею на рейс; kell + vennem."
    ],
    [
      "Másodosztályú jegyet kérek. Hol kell érvényesíteni?",
      "Мне билет второго класса, пожалуйста. Где его нужно компостировать?",
      "másodosztályú — второго класса; érvényesíteni a jegyet — валидировать билет (если это требуется)."
    ]
  ],
  "repair": [
    [
      "Nem folyik a víz, ezért megnézem a vízóraállást.",
      "Вода не течёт, поэтому я посмотрю показания счётчика воды.",
      "ezért — поэтому; vízóraállás → vízóraállást."
    ],
    [
      "Tegnap áramszünet volt, ma már megfelelően működik a készülék.",
      "Вчера отключали электричество, сегодня прибор уже работает исправно.",
      "volt — было; már — уже; megfelelően működik — работает исправно."
    ],
    [
      "A bojler nem melegíti fel a vizet.",
      "Водонагреватель не нагревает воду.",
      "felmelegíti → nem melegíti fel; при отрицании приставка после глагола."
    ],
    [
      "A készülék meghibásodott. Lehetséges még a garanciális javítás?",
      "Прибор сломался. Ещё возможен гарантийный ремонт?",
      "meghibásodott — вышел из строя (прошедшее время); garanciális javítás — гарантийный ремонт."
    ]
  ],
  "pharmacy": [
    [
      "Szeretném kiváltani ezt a gyógyszert.",
      "Я хотел(а) бы получить это лекарство по рецепту.",
      "kiváltani a gyógyszert — получить лекарство по рецепту; ezt a gyógyszert — определённый объект."
    ],
    [
      "Receptre kapható? Hol olvashatok a gyógyszer adagolásáról?",
      "Оно отпускается по рецепту? Где можно прочитать о дозировке лекарства?",
      "kapható — можно получить; adagolás → adagolásáról: о дозировке."
    ],
    [
      "Hol vannak felsorolva a lehetséges mellékhatások?",
      "Где перечислены возможные побочные эффекты?",
      "mellékhatás → mellékhatások — множественное число."
    ],
    [
      "A tájékoztatón az áll, hogy étkezés után. Mit jelent ez?",
      "В инструкции написано: «после еды». Что это означает?",
      "étkezés után — после еды; это упражнение на язык, не указание по применению лекарства."
    ]
  ],
  "clothes": [
    [
      "Felpróbálhatok egy másik ruhát?",
      "Можно примерить другое платье?",
      "felpróbálhatok — неопределённое спряжение, egy másik ruhát."
    ],
    [
      "Kiárusítás van, de ez a termék hibás.",
      "Идёт распродажа, но этот товар бракованный.",
      "kiárusítás — распродажа; hibás termék — бракованный товар."
    ],
    [
      "Visszavihetem a hibás terméket?",
      "Могу я вернуть бракованный товар в магазин?",
      "visszavihetem — определённое спряжение; a terméket."
    ],
    [
      "Pénzvisszatérítést szeretnék kérni.",
      "Я хотел(а) бы попросить вернуть деньги.",
      "pénzvisszatérítés → pénzvisszatérítést; вежливая просьба, не обещание возврата."
    ]
  ],
  "workhelp": [
    [
      "Új feladatot kaptam. Mikor kell elvégeznem?",
      "Мне дали новое задание. Когда я должен (должна) его выполнить?",
      "feladatot kapni — получить задание; elvégeznem — мне выполнить."
    ],
    [
      "Ma délután részt veszek egy megbeszélésen.",
      "Сегодня днём я участвую в совещании.",
      "részt vesz + -n/-on/-en/-ön (в чём?); megbeszélésen."
    ],
    [
      "Tudnál visszajelzést adni? Kijavítom a hibákat.",
      "Можешь дать обратную связь? Я исправлю ошибки.",
      "visszajelzést adni — дать обратную связь; kijavítom a hibákat."
    ],
    [
      "Holnapra kivehetek egy szabadnapot?",
      "Можно взять выходной на завтра?",
      "holnapra — на завтра; szabadnapot vesz ki — брать выходной."
    ]
  ]
};
 for(const [id,rows] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit)throw new Error("Missing A2 unit: "+id);
  // Early lessons share their original grammarTable/preparation array.
  // Copy before appending so the spoken preparation and its audio keys stay unchanged.
  unit.lesson.grammarTable=[...unit.lesson.grammarTable,...rows];
 }
})();

// A2 recap: retrieval from lessons 7 and 25 in a different fictional journey.
// This is an optional unscored task; the eight existing writing examples stay intact.
(function(){
 const recap=window.A2Units.find(u=>u.id==='a2-recap').lesson;
 recap.composition[1]+=' Дополнительная проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, представьте, что едете в незнакомый город. 1) Спросите по-венгерски, где нужно пересесть и с какого пути отправляется следующий поезд. 2) Уточните, сколько времени у вас на пересадку. 3) Напишите одно короткое предложение о том, почему вам нужно отправиться раньше (например, из-за пересадки). Затем сравните свои фразы с примерами уроков 7 и 25 и с грамматическими моделями этого урока. Допустимы разные правильные ответы.';
})();

// A2 thematic practice, 4 short contextual models per lesson. Never mutate the spoken preparation array.
(function(){
 const pack={
  "invitation": {
    "models": [
      [
        "Ha ráérsz, gyere át hozzánk vacsorára!",
        "Если у тебя есть время, приходи к нам на ужин!",
        "ha ráérsz — если ты свободен(-на); gyere — приходи."
      ],
      [
        "A cukrászdában veszek egy citromtortát.",
        "Я куплю лимонный торт в кондитерской.",
        "cukrászda → cukrászdában (где?); citromtorta → citromtortát (что?)."
      ],
      [
        "Különleges ételt készítek a vendégeknek.",
        "Я приготовлю особенное блюдо для гостей.",
        "különleges étel → ételt; vendégeknek — для гостей."
      ],
      [
        "A desszert legyen meglepetés!",
        "Пусть десерт будет сюрпризом!",
        "legyen — пусть будет; meglepetés — сюрприз."
      ]
    ]
  },
  "lost": {
    "models": [
      [
        "Elfelejtettem, hová tettem az irodakulcsomat.",
        "Я забыл(а), куда положил(а) ключ от офиса.",
        "elfelejtettem — забыл(а); irodakulcsom → irodakulcsomat."
      ],
      [
        "A bőröndöm barna, a fogantyúja fekete.",
        "Мой чемодан коричневый, его ручка чёрная.",
        "bőröndöm — мой чемодан; fogantyúja — его ручка."
      ],
      [
        "Az enyémben van egy napszemüveg.",
        "В моём есть солнцезащитные очки.",
        "az enyémben — в моём; napszemüveg — солнцезащитные очки."
      ],
      [
        "A személyi igazolványomat is keresem.",
        "Я также ищу своё удостоверение личности.",
        "keresem — определённое спряжение; személyi igazolványom → igazolványomat."
      ]
    ]
  },
  "new-colleague": {
    "models": [
      [
        "Tegnap aláírtam a munkaszerződésemet.",
        "Вчера я подписал(а) свой трудовой договор.",
        "munkaszerződésem → munkaszerződésemet; aláírtam — подписал(а)."
      ],
      [
        "Most teljes munkaidőben dolgozom, váltott műszakban.",
        "Сейчас я работаю полный рабочий день по сменному графику.",
        "teljes munkaidőben — с полной занятостью; váltott műszakban — по сменам."
      ],
      [
        "A munkarendem rugalmas: néha később kezdek.",
        "У меня гибкий график работы: иногда я начинаю позже.",
        "munkarendem — мой график; rugalmas — гибкий."
      ],
      [
        "Múlt héten túlóráztam, holnap szabadságot kérek.",
        "На прошлой неделе я работал(а) сверхурочно, завтра попрошу отпуск.",
        "túlóráztam — прошедшее время; holnap + настоящее время выражает будущее."
      ]
    ]
  },
  "weekday": {
    "models": [
      [
        "Reggelente korán felkelek, és rendet rakok.",
        "По утрам я рано встаю и навожу порядок.",
        "felkelek — встаю; reggelente — по утрам."
      ],
      [
        "Munka után házimunkát szoktam végezni.",
        "После работы я обычно занимаюсь домашними делами.",
        "szoktam + инфинитив; házimunkát végez — заниматься домашними делами."
      ],
      [
        "Hétfőn mosogatok, kedden porszívózom.",
        "В понедельник я мою посуду, во вторник пылесошу.",
        "-n обозначает день недели; mosogatok, porszívózom — формы первого лица."
      ],
      [
        "Szombatonként takarítok, és rendszeresen mozgok.",
        "По субботам я убираюсь и регулярно занимаюсь физической активностью.",
        "szombatonként — по субботам; rendszeresen mozgok — регулярно двигаюсь."
      ]
    ]
  },
  "neighbourhood": {
    "models": [
      [
        "A környéken kiadó lakást keresek.",
        "Я ищу квартиру в аренду в этом районе.",
        "kiadó lakás → kiadó lakást; környéken — в районе."
      ],
      [
        "A lakás hatvan négyzetméteres és bútorral berendezett.",
        "Квартира площадью шестьдесят квадратных метров и обставлена мебелью.",
        "négyzetméter → négyzetméteres — площадью; berendezett — обставленный."
      ],
      [
        "Mennyi a bérleti díj és mennyi a rezsi?",
        "Сколько стоит аренда и сколько составляют коммунальные платежи?",
        "bérleti díj — арендная плата; rezsi — коммунальные платежи."
      ],
      [
        "A ház előtt van parkolóhely. A lakásért kauciót kell fizetni.",
        "Перед домом есть парковочное место. За квартиру нужно внести залог.",
        "parkolóhely — парковочное место; kauciót fizetni — внести залог."
      ]
    ]
  },
  "culture-leisure": {
    "models": [
      [
        "Szeretem a vígjátékokat, de a színházi előadást is megnézném.",
        "Я люблю комедии, но и театральное представление посмотрел(а) бы.",
        "vígjáték → vígjátékokat (множественное число, объект); színházi előadás → előadást (единственное число, объект)."
      ],
      [
        "A szabadidőmet gyakran természetfotózással töltöm.",
        "Я часто провожу свободное время за съёмкой природы.",
        "szabadidőmet töltöm — провожу своё свободное время; -val/-vel: занятие."
      ],
      [
        "Egy magyar hagyományról szóló podcastot hallgatok.",
        "Я слушаю подкаст об одной венгерской традиции.",
        "-ról/-ről — о чём; podcast → podcastot."
      ],
      [
        "Az előadás előtt tájékozódom a programról.",
        "Перед представлением я узнаю подробности о программе.",
        "tájékozódom valamiről — узнаю информацию о чём-либо."
      ]
    ],
    "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, пригласите друга на ужин после спектакля. 1) Скажите «если у тебя есть время»; 2) предложите купить десерт в кондитерской; 3) сравните фразы с уроком 9. Это самопроверка без оценки."
  },
  "doctor": {
    "models": [
      [
        "Orrfolyásom és torokfájásom van.",
        "У меня насморк и боль в горле.",
        "orrfolyásom, torokfájásom — мои симптомы; в русском: у меня."
      ],
      [
        "Az orvosi vizsgálat előtt megmérik a vérnyomásomat.",
        "Перед медицинским осмотром мне измерят давление.",
        "orvosi vizsgálat — осмотр; vérnyomásomat — моё давление (объект)."
      ],
      [
        "Leírom a tüneteket, és elmondom, mennyi a testhőmérsékletem.",
        "Я опишу симптомы и скажу, какая у меня температура тела.",
        "leírom — определённое спряжение; testhőmérsékletem — моя температура тела."
      ],
      [
        "Szeretnék orvosi igazolást kérni a betegszabadsághoz.",
        "Я хотел(а) бы попросить справку от врача для больничного.",
        "orvosi igazolás → igazolást; betegszabadsághoz — для больничного."
      ]
    ],
    "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, представьте, что больше не можете прийти на назначенный приём. 1) Попросите перенести запись; 2) отмените старое время и попросите записать на другое; 3) сравните с уроком 5. Это вымышленная языковая ситуация, без оценки."
  },
  "emotions": {
    "models": [
      [
        "Ideges vagyok a vizsga előtt, de szerencsére van időm készülni.",
        "Я нервничаю перед экзаменом, но, к счастью, у меня есть время готовиться.",
        "ideges vagyok — я нервничаю; vizsga előtt — перед экзаменом."
      ],
      [
        "Ne haragudj! Nem akartalak megbántani.",
        "Прости! Я не хотел(а) тебя обидеть.",
        "Ne haragudj! — просьба не сердиться, извинение."
      ],
      [
        "Tegnap rosszkedvű voltam, ma már nyugodt vagyok.",
        "Вчера я был(а) не в духе, сегодня уже спокоен (спокойна).",
        "volt — прошедшее; vagyok — настоящее."
      ],
      [
        "Jókedvű vagyok, ezért sokat mosolygok.",
        "Я в хорошем настроении, поэтому много улыбаюсь.",
        "ezért — поэтому; mosolygok — я улыбаюсь."
      ]
    ]
  },
  "technology": {
    "models": [
      [
        "Töltsd le a fájlt, majd csatold a mellékletet!",
        "Скачай файл, затем прикрепи вложение!",
        "töltsd le, csatold — повелительные формы с определённым объектом."
      ],
      [
        "Ne oszd meg a bejelentkezési adataidat!",
        "Не сообщай никому свои данные для входа!",
        "ne oszd meg — отрицание, приставка после глагола."
      ],
      [
        "Ha megszakad az internetkapcsolat, indítsd újra a videóhívást!",
        "Если прервётся интернет-соединение, начни видеозвонок заново!",
        "megszakad — прерывается; indítsd — начни."
      ],
      [
        "Nem sikerül belépnem, ezért megváltoztatom a jelszavamat.",
        "Мне не удаётся войти, поэтому я изменю свой пароль.",
        "belépnem — мне войти; jelszavamat — мой пароль (объект)."
      ]
    ]
  },
  "wishes": {
    "models": [
      [
        "Ha külföldön élnék, új nyelvet tanulnék.",
        "Если бы я жил(а) за границей, я бы выучил(а) новый язык.",
        "él-né-k, tanul-né-k — условное наклонение первого лица."
      ],
      [
        "Ha lenne több időm, a parton sétálnék.",
        "Если бы у меня было больше времени, я бы гулял(а) по берегу.",
        "lenne — было бы; sétálnék — гулял(а) бы."
      ],
      [
        "A jövőben szeretnék munkahelyet váltani.",
        "В будущем я хотел(а) бы сменить место работы.",
        "szeretnék + инфинитив; munkahelyet váltani — сменить место работы."
      ],
      [
        "Vannak jövőbeli terveim, de még nem döntöttem el, mikor utazom el.",
        "У меня есть планы на будущее, но я ещё не решил(а), когда уеду.",
        "terveim — мои планы; nem döntöttem el — не решил(а)."
      ]
    ]
  },
  "lost-past": {
    "models": [
      [
        "A pénztárnál hagytam a szatyromat.",
        "Я оставил(а) свою хозяйственную сумку у кассы.",
        "pénztárnál — у кассы; szatyromat — мою хозяйственную сумку."
      ],
      [
        "Amikor észrevettem, hogy hiányzik a szatyrom, visszamentem.",
        "Когда я заметил(а), что моей сумки нет, вернулся(-лась) обратно.",
        "hiányzik — отсутствует, не хватает; visszamentem — вернулся(-лась) туда."
      ],
      [
        "A könyvtáros segített, és megtaláltam a szatyromat.",
        "Библиотекарь помог, и я нашёл (нашла) свою сумку.",
        "megtaláltam — нашёл (нашла), определённое спряжение."
      ],
      [
        "Nem volt benne készpénz, csak egy zsebkendő.",
        "В ней не было наличных, только носовой платок.",
        "benne — в ней; csak — только."
      ]
    ],
    "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, представьте, что забыли чемодан в автобусе. 1) Назовите вещь; 2) уточните, что внутри солнцезащитные очки; 3) скажите, что ищете удостоверение личности. Сравните с уроком 10. Это самопроверка без оценки."
  },
  "market-quantity": {
    "models": [
      [
        "Kérek húsz deka sajtot és fél kiló uborkát.",
        "Мне, пожалуйста, двести граммов сыра и полкило огурцов.",
        "egy deka = 10 граммов; после количества существительное в единственном числе."
      ],
      [
        "Kérek három sárgabarackot és két fej fokhagymát.",
        "Мне, пожалуйста, три абрикоса и две головки чеснока.",
        "sárgabarack → sárgabarackot; fej — головка."
      ],
      [
        "Hol van a zöldséges? Szeretnék egy kiló szilvát venni.",
        "Где овощная лавка? Я хотел(а) бы купить килограмм слив.",
        "zöldséges — овощная лавка; szilva → szilvát."
      ],
      [
        "Kártyával fizetek, és szeretnék vásárlást igazoló blokkot kérni.",
        "Я плачу картой и хотел(а) бы попросить чек, подтверждающий покупку.",
        "kártyával — картой; blokkot kérni — попросить чек."
      ]
    ],
    "recall": "Дополнительно, по желанию: прежде чем смотреть на примеры, представьте, что два продавца предлагают разные цены на яблоки. 1) Скажите, что сравниваете цены; 2) объясните, почему покупать более дорогие яблоки не стоит; 3) спросите, какие способы оплаты принимают. Сравните с уроком 6. Это самопроверка без оценки."
  }
};
 for(const [id,p] of Object.entries(pack)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit)throw new Error("Missing A2 unit: "+id);
  unit.lesson.grammarTable=[...unit.lesson.grammarTable,...p.models];
  if(p.recall)unit.lesson.composition[1]+=" "+p.recall;
 }
})();

// Optional later recall from contextual lexical selection, before models.
(function(){
 const prompts={
  "doctor": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, сообщите, что у вас болит зуб, и попросите записать вас к стоматологу. Сравните с дополнительным спринтом урока 11. Ситуация вымышленная.",
  "restaurant-order": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что перец для вас слишком острый, но вкус блюда вам нравится. Сравните с дополнительным спринтом урока 23.",
  "course-enrolment": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, поблагодарите преподавателя за объяснение, скажите, что теперь понятно, и попросите повторить ещё одно предложение. Сравните с дополнительным спринтом урока 13.",
  "sports": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите о вымышленной тренировке: вы поскользнулись и упали на землю, но теперь вам лучше. Сравните с дополнительным спринтом урока 18."
};
 for(const [id,prompt] of Object.entries(prompts)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit)throw new Error("Missing A2 unit: "+id);
  const original=unit.lesson.composition[1];
  // Preserve the existing optional middle-pack prompt as the final suffix.
  const marker=" Дополнительно, по желанию: прежде чем смотреть на примеры,";
  const i=original.indexOf(marker);
  unit.lesson.composition[1]=i<0?original+" "+prompt:original.slice(0,i)+" "+prompt+original.slice(i);
 }
})();

// Optional later recall, prior A2 content unchanged.
(function(){
 const prompts={
  "professions-role": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что завтра будете проходить собеседование, и спросите, есть ли в компании гибкий рабочий график. Сравните с дополнительным спринтом урока 14.",
  "clothing-description": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, попросите тёплый шарф и скажите продавцу, что брюки порваны. Сравните с дополнительным спринтом урока 12.",
  "directions": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните, что магазин находится на первом этаже (на уровне земли), и скажите, что затем идёте пешком в центр города. Сравните с дополнительным спринтом урока 16.",
  "help-neighbour": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, разыграйте два отдельных обращения к соседу: сообщите, что в ванной капает кран, а затем попросите помочь найти электрика для другой неисправности. Сравните с дополнительным спринтом урока 8."
};
 for(const [id,prompt] of Object.entries(prompts)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 recall conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];
  unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Optional later free recall in four new contexts.
(function(){
 const prompts={
  "hotel-planning": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что хотите забронировать номер на две ночи, и спросите, где ваша ручная кладь. Сравните с дополнительным спринтом урока 25.",
  "unexpected-meeting": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите знакомому, что рады встрече, и расскажите, что гордитесь своим ребёнком. Сравните с дополнительным спринтом урока 19.",
  "library": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните библиотекарю, что вчера оставили книгу в читальном зале, а сегодня нигде её не находите. Сравните с дополнительным спринтом урока 22.",
  "shopping-online": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите службу поддержки, как загрузить файл, и скажите, что нужно обновить приложение. Сравните с дополнительным спринтом урока 20."
};
 for(const [id,prompt] of Object.entries(prompts)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 recall conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];
  unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Optional later free recall in four new contexts.
(function(){
 const prompts={
  "moving-home": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите соседу, что вы начали упаковывать вещи, но потом решили прекратить работу и отдохнуть. Сравните с дополнительным спринтом урока 34.",
  "gift": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните, что недавно встретили друга, который давно живёт в Венгрии, и теперь хотите купить ему подарок. Сравните с дополнительным спринтом урока 33.",
  "phone-message": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, оставьте короткое голосовое сообщение: скажите, что идёт снег, и предложите перенести прогулку из-за ветреной погоды. Сравните с дополнительным спринтом урока 36.",
  "rules": "Проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите, можно ли пользоваться словарём в читальном зале, и скажите, что хотите прочитать десять страниц. Сравните с дополнительным спринтом урока 35."
};
 for(const [id,prompt] of Object.entries(prompts)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 recall conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];
  unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Additional optional bilingual production models. Copy grammarTable, never preparation.
(function(){
 const models={
  "weekend-future": [
    [
      "Ha napos az idő, a tó mellett napozunk.",
      "Если будет солнечная погода, мы позагораем у озера.",
      "ha + настоящее; a tó mellett — у озера, послелог после существительного."
    ],
    [
      "Ha erős szél fúj, nem alszunk sátorban.",
      "Если будет дуть сильный ветер, мы не будем спать в палатке.",
      "erős szél — сильный ветер; hol? sátorban."
    ],
    [
      "Vasárnap a Tisza-parton pihenünk.",
      "В воскресенье мы отдохнём на берегу Тисы.",
      "vasárnap — день, Tisza-parton — место на -on."
    ]
  ],
  "travel-personal": [
    [
      "A repülőtéren meg kell mutatnom az útlevelemet és a beszállókártyámat.",
      "В аэропорту мне нужно предъявить заграничный паспорт и посадочный талон.",
      "kell + личный инфинитив mutatnom; два определённых дополнения на -t."
    ],
    [
      "A biztonsági ellenőrzés után fel kell szállnunk a buszra.",
      "После досмотра нам нужно сесть в автобус.",
      "után — после; fel kell szállnunk a buszra — нам нужно сесть в автобус."
    ],
    [
      "A végállomáson le kell szállnunk a buszról.",
      "На конечной остановке нам нужно выйти из автобуса.",
      "Hol? végállomáson; Honnan? buszról; le kell szállnunk — нам выйти."
    ]
  ],
  "professions-role": [
    [
      "A munkaszerződést alá kell írnom, de előbb elolvasom az összes oldalt.",
      "Мне нужно подписать трудовой договор, но сначала я прочитаю все страницы.",
      "alá kell írnom — мне подписать; az összes oldalt — все страницы, существительное в единственном числе."
    ],
    [
      "Programozóként egész nap számítógép előtt dolgozom.",
      "Я работаю программистом и весь день провожу за компьютером.",
      "-ként — профессия; számítógép előtt — за компьютером."
    ],
    [
      "A fizetési napon az ebédszünetben beszélek a főnökömmel.",
      "В день выплаты зарплаты я поговорю с начальником в обеденный перерыв.",
      "fizetési napon, ebédszünetben — время; főnökömmel — с моим начальником."
    ]
  ],
  "family-possessive": [
    [
      "Gyakran látogatjuk a nyugdíjas nagyszüleinket.",
      "Мы часто навещаем наших бабушку и дедушку, которые на пенсии.",
      "látogatjuk — определённое спряжение; nagyszüleinket — наши бабушка и дедушка как объект."
    ],
    [
      "A sógorom, a nővérem férje, óvodába viszi a kisgyerekeit.",
      "Мой зять, муж моей старшей сестры, отвозит своих маленьких детей в детский сад.",
      "sógorom — муж сестры в этой ситуации; óvodába — направление; viszi — везёт."
    ],
    [
      "A babáink nagyon aranyosak, de néha éjjel sírnak.",
      "Наши малыши очень милые, но иногда плачут ночью.",
      "babáink — наши малыши; aranyosak — именная часть сказуемого во множественном числе."
    ]
  ],
  "memorable-day": [
    [
      "Egy baleset miatt megállt a busz, ezért azonnal felhívtam a barátomat.",
      "Из-за аварии автобус остановился, поэтому я сразу позвонил(а) другу.",
      "miatt — причина после существительного; ezért — следствие; megállt — прошедшее время."
    ],
    [
      "Másnap megint elkéstem, mert nem hallottam az ébresztőt.",
      "На следующий день я снова опоздал(а), потому что не услышал(а) будильник.",
      "másnap — на следующий день; elkéstem — опоздал(а); mert — причина."
    ],
    [
      "Végül megkérdeztem egy rendőrt, mert nem találtam a múzeumot.",
      "В конце концов я спросил(а) полицейского, потому что не нашёл/нашла музей.",
      "megkérdez valakit — спросить кого-либо; rendőrt — объект на -t."
    ]
  ],
  "restaurant-order": [
    [
      "A pincérnőtől szalvétát és villát kérek.",
      "Я попрошу у официантки салфетку и вилку.",
      "-tól/-től — у кого; kérek + неопределённые дополнения на -t."
    ],
    [
      "Főtt krumplit rendelek, a sült krumplit a barátom kéri.",
      "Я заказываю варёный картофель, а жареный картофель просит мой друг.",
      "rendelek — неопределённое; a sült krumplit kéri — определённое спряжение."
    ],
    [
      "Szénsavmentes vizet kérek, a barátom szénsavas vizet kér.",
      "Мне негазированную воду, пожалуйста, а мой друг просит газированную.",
      "Прилагательные перед существительным не изменяются; vizet — объект."
    ]
  ],
  "city-village": [
    [
      "A falunkban kisebb a tér, mint a belvárosban, de a templom régebbi.",
      "В нашей деревне площадь меньше, чем в центре города, но церковь старше.",
      "-bb + mint — сравнение; falunkban — в нашей деревне; régebbi — старше."
    ],
    [
      "A belvárosban nehezebb parkolni, ezért a garázsban hagyom az autót.",
      "В центре города парковаться труднее, поэтому я оставляю машину в гараже.",
      "nehezebb + инфинитив; Hol? garázsban; ezért — следствие."
    ],
    [
      "A trolin több turista utazik, mint a buszon.",
      "В троллейбусе едет больше туристов, чем в автобусе.",
      "több + единственное число turista; trolin и buszon — в транспорте."
    ]
  ],
  "clothing-description": [
    [
      "Fekete szandálokat keresek, de a papucsok olcsóbbak.",
      "Я ищу чёрные сандалии, но тапочки дешевле.",
      "fekete перед существительным без множественного окончания; papucsok olcsóbbak — оба во множественном числе."
    ],
    [
      "A vastag sálak melegebbek, mint a vékony sálak.",
      "Толстые шарфы теплее тонких.",
      "vastag/vékony перед существительным без -k; melegebbek — сказуемое во множественном числе."
    ],
    [
      "A férfiak öltönyben vannak, a gyerekek sportos ruhába öltöznek.",
      "Мужчины в костюмах, дети одеваются в спортивную одежду.",
      "öltönyben — состояние, ruhába — во что одеваются; sportos — определение."
    ]
  ],
  "hotel-planning": [
    [
      "A szobában piszkos a törölköző, ezért kérek egy tisztát.",
      "В номере грязное полотенце, поэтому я попрошу чистое.",
      "piszkos — сказуемое; egy tisztát — прилагательное вместо существительного с -t."
    ],
    [
      "A szobában nincs klíma, de van elektromos ventilátor.",
      "В номере нет кондиционера, но есть электрический вентилятор.",
      "nincs — отсутствие; van — наличие, без окончания -t."
    ],
    [
      "A mosdóban van egy nagy tükör.",
      "В ванной комнате есть большое зеркало.",
      "Hol? mosdóban; van + существительное без -t."
    ]
  ],
  "unexpected-meeting": [
    [
      "Körülbelül két éve nem találkoztunk; azóta sok minden megváltozott.",
      "Мы не виделись около двух лет; с тех пор многое изменилось.",
      "körülbelül két éve — около двух лет; azóta — с тех пор."
    ],
    [
      "Mióta élsz itt? Tavaly költöztem ide.",
      "С каких пор ты здесь живёшь? Я переехал(а) сюда в прошлом году.",
      "Mióta? — с каких пор, tavaly — в прошлом году."
    ],
    [
      "Azóta magyarul tanulok, és már megszoktam a városi életet.",
      "С тех пор я учу венгерский и уже привык(ла) к городской жизни.",
      "megszok valamit — привыкать к чему-либо, объект на -t; megszoktam — определённое спряжение."
    ]
  ]
};
 const recalls={
  "life-experience": "Дополнительная проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите собеседника, с каких пор он здесь живёт, и расскажите, что вы начали учиться венгерскому в прошлом году. Сравните с грамматическими моделями урока 33.",
  "weather-change": "Дополнительная проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что вы планировали ночевать в палатке, но отказались от этого из-за сильного ветра. Сравните с грамматическими моделями урока 24.",
  "directions": "Дополнительная проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, объясните дорогу: нужно пройти через площадь, а затем повернуть у церкви. Сравните с грамматическими моделями урока 30."
};
 for(const [id,rows] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 active model conflict: "+id);
  unit.lesson.grammarTable=[...unit.lesson.grammarTable,...rows];
 }
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 recall conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// A2 late model wave: reuse across lessons, no changes to preparation or scoring.
(()=>{
 const models={
  "life-experience": [
    [
      "Még nem sikerült egyedül jegyet vennem, de legközelebb megpróbálom.",
      "Мне ещё не удалось самостоятельно купить билет, но в следующий раз попробую.",
      "még nem — ещё не; sikerült + личный инфинитив vennem; megpróbálom — попробую это."
    ],
    [
      "Már háromszor részt vettem állásinterjún, de még nem küldtem önéletrajzot magyarul.",
      "Я уже трижды проходил(а) собеседование, но ещё не отправлял(а) резюме на венгерском.",
      "háromszor — три раза; részt vettem állásinterjún — прошедшее время; még nem + глагол."
    ]
  ],
  "weather-change": [
    [
      "Ha felhős az ég, inkább a múzeumba megyünk, nem a Tisza-partra.",
      "Если небо облачное, мы лучше пойдём в музей, а не на берег Тисы.",
      "ha + настоящее; inkább — предпочтение; múzeumba / Tisza-partra — куда?"
    ],
    [
      "A szeles idő miatt elhalasztjuk a biciklizést; holnap valószínűleg jobb idő lesz.",
      "Из-за ветреной погоды мы отложим велопрогулку; завтра, вероятно, погода будет лучше.",
      "miatt — причина после существительного; biciklizést — объект на -t."
    ]
  ],
  "moving-home": [
    [
      "A bútorozott lakásban a fotel mellé tesszük az asztalt.",
      "В меблированной квартире мы поставим стол рядом с креслом.",
      "lakásban — где? fotel mellé — куда?; tesszük — определённое спряжение."
    ],
    [
      "A szőnyeg az előszobában van, a függönyt a hálószobába visszük.",
      "Ковёр находится в прихожей, а штору мы отнесём в спальню.",
      "Hol? előszobában; Hová? hálószobába; függönyt — объект."
    ]
  ],
  "course-enrolment": [
    [
      "Mikor kezdődik az esti tanfolyam, és meddig tart?",
      "Когда начинаются вечерние курсы и как долго они продлятся?",
      "Mikor? — начало; meddig? — до какого времени; esti — вечерний."
    ],
    [
      "A következő órán megismételjük ezt a mondatot, aztán összefoglaljuk a szöveget.",
      "На следующем занятии мы повторим это предложение, а затем кратко перескажем текст.",
      "következő órán — на следующем занятии; megismételjük / összefoglaljuk — определённое спряжение."
    ]
  ],
  "gift": [
    [
      "A cukrászdában a barátnőmnek citromtortát rendelek, a virágboltban pedig egy csokor virágot veszek.",
      "В кондитерской я закажу подруге лимонный торт, а в цветочном магазине куплю букет цветов.",
      "barátnőmnek — для подруги; egy csokor virágot — букет цветов; -ban/-ben — место."
    ],
    [
      "A fülbevalót inkább a nővéremnek veszem, mert ő nem hord gyűrűt.",
      "Серьги я лучше куплю старшей сестре, потому что она не носит колец.",
      "nővéremnek — кому? fülbevalót / gyűrűt — объект; inkább — предпочтение."
    ]
  ],
  "sports": [
    [
      "Ha túl zsúfolt a konditerem, inkább a parkban futok.",
      "Если в тренажёрном зале слишком людно, я лучше побегаю в парке.",
      "túl + прилагательное — слишком; inkább — лучше; parkban — где?"
    ],
    [
      "A barátommal gyakran teniszezünk, de ma az uszodába megyünk.",
      "Мы с другом часто играем в теннис, но сегодня пойдём в бассейн.",
      "gyakran — часто; barátommal — с другом; uszodába — куда?"
    ]
  ],
  "directions": [
    [
      "A könyvesbolt a templom mögött van, a tér felől könnyű megtalálni.",
      "Книжный магазин находится за церковью, его легко найти со стороны площади.",
      "mögött — где? felől — со стороны; megtalálni — найти."
    ],
    [
      "A pályaudvarnál szálljon le a buszról, a parkoló mellett forduljon jobbra!",
      "У вокзала выйдите из автобуса, затем поверните направо рядом с парковкой!",
      "-nál — у; leszáll a buszról — выйти из автобуса; forduljon — вежливая инструкция."
    ]
  ],
  "phone-message": [
    [
      "Az állomásnál szállj fel a buszra, és a végállomáson szállj le a buszról!",
      "Сядь в автобус у вокзала и выйди на конечной остановке!",
      "felszáll a buszra / leszáll a buszról; в повелительной форме приставка после глагола."
    ],
    [
      "A kollégám azt kérte, hogy küldjek neki üzenetet, ha késik a vonat.",
      "Коллега попросил(а) меня отправить ему/ей сообщение, если поезд опаздывает.",
      "kérte, hogy küldjek — передача просьбы; ha késik — условие."
    ]
  ],
  "rules": [
    [
      "A diákjegyhez be kell mutatni a diákigazolványt, a többi látogatónak teljes árú jegyet kell vennie.",
      "Для льготного билета нужно предъявить студенческий или ученический билет, остальным посетителям нужно купить билет по полной цене.",
      "-hoz/-hez — для чего; látogatónak kell vennie — личный инфинитив."
    ],
    [
      "Szabad jegyzetelni, de tilos lefényképezni a ritka könyveket.",
      "Можно делать заметки, но запрещено фотографировать редкие книги.",
      "szabad / tilos + инфинитив; lefényképezni a könyveket — сфотографировать книги."
    ]
  ],
  "shopping-online": [
    [
      "A vásárlói vélemények alapján választok, de a szállítási díjat is ellenőrzöm.",
      "Я выбираю на основе отзывов покупателей, но также проверяю стоимость доставки.",
      "alapján — на основе; választok без определённого дополнения; díjat — объект."
    ],
    [
      "Banki átutalással fizetek, de előtte ellenőrzöm a rendelési számot; csak utána indítom az átutalást.",
      "Я плачу банковским переводом, но сначала проверяю номер заказа и лишь затем отправляю перевод.",
      "-val/-vel — способ оплаты; indítom az átutalást — определённое спряжение."
    ]
  ],
  "help-neighbour": [
    [
      "Egyelőre nem tud kijönni a szerelő, mert máshol dolgozik; nálunk még mindig csöpög a csap.",
      "Пока мастер не может приехать, потому что работает в другом месте; у нас всё ещё капает кран.",
      "egyelőre — пока; kijönni — приехать сюда; csöpög a csap — капает кран."
    ],
    [
      "Ha hétfőn elromlik a bojler, előre szólok a szomszédomnak, és szerelőt hívok.",
      "Если в понедельник сломается водонагреватель, я заранее предупрежу соседа и вызову мастера.",
      "ha + настоящее со значением будущего; előre szólok valakinek — предупрежу кого-то."
    ]
  ]
};
 for(const [id,rows] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 late model conflict: "+id);
  unit.lesson.grammarTable=[...unit.lesson.grammarTable,...rows];
 }
 const unit=window.A2Units.find(u=>u.id==="phone-message");
 const prompt="Альтернативная проверка памяти (по желанию, без оценки): вместо предыдущего дополнительного задания, прежде чем смотреть на примеры, оставьте короткое сообщение другу. Скажите, где сесть в автобус и где выйти: он едет от вокзала до конечной остановки. Сравните с грамматическими моделями урока 25. Допустимы разные правильные ответы.";
 if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 phone recall conflict");
 unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
})();

// Focused contrastive grammar: distinct functions and meanings; preserve the previous model tails.
(()=>{
 const models={
  "neighbourhood": {
    "tail": 4,
    "rows": [
      [
        "Az erkély alatt van a parkoló; a ház körül fák állnak.",
        "Под балконом находится парковка; вокруг дома стоят деревья.",
        "alatt — под (место), не во время; körül — вокруг; állnak — стоят во множественном числе."
      ]
    ]
  },
  "restaurant-order": {
    "tail": 3,
    "rows": [
      [
        "Mivel eszi a rántott húst? Késsel és villával. Még egy villát kérek.",
        "Чем вы едите отбивную в панировке? Ножом и вилкой. Мне ещё одну вилку, пожалуйста.",
        "Mivel? — чем? Вопросительное слово, не союз mivel («поскольку»). még egy — ещё один, дополнительный."
      ]
    ]
  },
  "clothing-description": {
    "tail": 3,
    "rows": [
      [
        "Egész télen vastag kabátot hordok, de ez a kabát már túl kicsi.",
        "Всю зиму я ношу толстое пальто, но это пальто уже слишком мало.",
        "egész + существительное — весь; hordok — ношу регулярно; túl kicsi — слишком маленький."
      ]
    ]
  },
  "life-experience": {
    "tail": 2,
    "rows": [
      [
        "Már egész jól beszélek magyarul, de még mindig nehezen értem a gyors beszédet.",
        "Я уже довольно хорошо говорю по-венгерски, но всё ещё с трудом понимаю быструю речь.",
        "egész jól — довольно хорошо, не «весь»; még mindig — всё ещё, продолжающееся состояние."
      ]
    ]
  },
  "moving-home": {
    "tail": 2,
    "rows": [
      [
        "Vidd fel a dobozokat az emeletre, a széket pedig hozd le a földszintre!",
        "Отнеси коробки наверх, на этаж выше, а стул принеси вниз, на первый этаж (на уровне земли).",
        "fel — вверх, le — вниз; vidd / hozd — повелительные формы на «ты», приставка после глагола."
      ],
      [
        "Vidd el a régi széket, az új széket pedig hozd be a szobába!",
        "Унеси старый стул, а новый стул принеси в комнату!",
        "el — прочь, от места; be — внутрь; szobába — куда? Оба глагола в повелительной форме."
      ]
    ]
  },
  "course-enrolment": {
    "tail": 2,
    "rows": [
      [
        "A tanfolyamon az előadás alatt jegyzetelünk, utána pedig kérdéseket teszünk fel.",
        "На курсах во время лекции мы делаем заметки, а после задаём вопросы.",
        "előadás здесь — лекция; alatt здесь — во время, в отличие от пространственного alatt «под»; utána — после этого."
      ]
    ]
  },
  "gift": {
    "tail": 2,
    "rows": [
      [
        "A testvéremnek könyvet veszek, anyukámnak meg virágot.",
        "Брату или сестре я куплю книгу, а маме — цветы.",
        "meg здесь разговорный союз «а», а не глагольная приставка; -nak/-nek — получатель."
      ]
    ]
  },
  "directions": {
    "tail": 2,
    "rows": [
      [
        "A zebrán menj át az úton, aztán erre fordulj!",
        "Перейди дорогу по пешеходному переходу, потом поверни в эту сторону!",
        "át — через, поперёк; erre — в эту сторону; menj át — повелительная форма."
      ]
    ]
  }
};
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 contrast model conflict: "+id);
  const prior=unit.lesson.grammarTable;unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "new-colleague": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, попросите нового коллегу дать обратную связь и скажите, что исправите ошибки. Сверьтесь с уроком 13.",
  "weekday": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, почему вчера утром не работал прибор, а сегодня он работает исправно (вчера отключали электричество). Сверьтесь с уроком 8.",
  "family-possessive": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что бабушка приготовит особенное блюдо, а вы принесёте десерт. Сверьтесь с уроком 9.",
  "memorable-day": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, что вчера опоздали на прямой рейс и купили другой билет. Сверьтесь с уроком 7.",
  "city-village": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите другу, что ищете квартиру в аренду в деревне, и спросите, сколько стоит аренда и сколько составляют коммунальные платежи. Сверьтесь с уроком 16."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 transfer prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Focused useful inflections and administrative/communication models. Preserve all earlier model tails.
(()=>{
 const models={
  "appointment": {
    "tail": 4,
    "rows": [
      [
        "A városházán kérelmet adok be; előtte kitöltök egy nyomtatványt.",
        "В мэрии я подам заявление; перед этим заполню бланк.",
        "kérelmet adok be — подам заявление; kitöltök egy nyomtatványt — неопределённое спряжение."
      ],
      [
        "Az ügyintéző azt kéri, hogy mutassam be a hiányzó dokumentumot, és írjam alá a nyomtatványt.",
        "Сотрудник учреждения просит предъявить недостающий документ и подписать бланк.",
        "kéri, hogy + повелительная форма; mutassam be / írjam alá — определённые формы, приставка после глагола."
      ]
    ]
  },
  "train": {
    "tail": 4,
    "rows": [
      [
        "Biztos késik a busz, mert már tíz perce várunk.",
        "Автобус наверняка опаздывает, ведь мы ждём уже десять минут.",
        "biztos здесь разговорное «наверняка» (также biztosan); mert — причина; tíz perce — уже десять минут."
      ]
    ]
  },
  "technology": {
    "tail": 4,
    "rows": [
      [
        "A nyomtató nem működik. Kikapcsolom, majd újra bekapcsolom, mert szeretnék nyomtatni.",
        "Принтер не работает. Я выключу его, затем снова включу, потому что хочу распечатать кое-что.",
        "nyomtató — принтер; kikapcsolom / bekapcsolom — определённое спряжение; szeretnék + инфинитив."
      ]
    ]
  },
  "clothing-description": {
    "tail": 4,
    "rows": [
      [
        "A két kabát közül egyik sem kényelmes; a két pulóver közül mindkettő megfelel.",
        "Ни одно из двух пальто не сидит удобно, а оба свитера подходят.",
        "egyik sem — ни один; mindkettő — оба; после közül сравниваем варианты; сказуемое в ед. числе."
      ]
    ]
  },
  "moving-home": {
    "tail": 4,
    "rows": [
      [
        "A nappaliban a falhoz teszem a porszívót. A dobozokat a polcra rakom.",
        "В гостиной я поставлю пылесос к стене. Коробки положу на полку.",
        "nappaliban — где? falhoz, polcra — куда? teszem / rakom — определённое спряжение."
      ]
    ]
  },
  "course-enrolment": {
    "tail": 3,
    "rows": [
      [
        "A tanár felírja a táblára a házi feladatot; én otthon lefordítom a mondatokat.",
        "Преподаватель записывает домашнее задание на доске; дома я переведу предложения.",
        "felírja / lefordítom — определённое спряжение, házi feladatot — домашнее задание."
      ]
    ]
  },
  "phone-message": {
    "tail": 2,
    "rows": [
      [
        "Próbálok telefonon időpontot kérni, de nem hallom jól az ügyintézőt. Megkérhetem, hogy lassabban beszéljen?",
        "Пытаюсь записаться на приём по телефону, но плохо слышу сотрудника. Могу попросить его говорить медленнее?",
        "próbálok + инфинитив — пытаюсь, не примеряю (felpróbál); nem hallom jól — плохо слышу; megkérhetem — могу попросить."
      ]
    ]
  },
  "shopping-online": {
    "tail": 2,
    "rows": [
      [
        "Lejár a kártyám, ezért az online rendelést banki átutalással fizetem ki.",
        "Срок действия моей карты истекает, поэтому я оплачу онлайн-заказ банковским переводом.",
        "lejár a kártyám — срок действия карты истекает; banki átutalással — способ оплаты; fizetem ki — определённое спряжение."
      ]
    ]
  }
};
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 inflected model conflict: "+id);
  const prior=unit.lesson.grammarTable;unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "clothes": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, спросите, сколько стоит пальто и какие способы оплаты принимают в магазине. Сверьтесь с уроком 6.",
  "weekend-future": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, предложите другу сходить на театральное представление и скажите, что любите слушать музыку. Сверьтесь с уроком 17."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 transfer prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Thematic A2 communication: health, administrative/bank, work and mobility. No real personal or payment data.
(()=>{
 const models={
  "appointment": {
    "tail": 6,
    "rows": [
      [
        "A háziorvoshoz szeretnék időpontot kérni. A doktornő mikor fogad felnőtt betegeket?",
        "Я хотел(а) бы записаться к семейному врачу. Когда доктор принимает взрослых пациентов?",
        "háziorvoshoz — к врачу, направление; fogad felnőtt betegeket — принимает взрослых пациентов."
      ]
    ]
  },
  "train": {
    "tail": 5,
    "rows": [
      [
        "Beszállok a taxiba, és megkérdezem a sofőrt, mennyibe kerül az út.",
        "Я сажусь в такси и спрашиваю водителя, сколько стоит поездка.",
        "beszállok a taxiba — сажусь в такси; a sofőrt — у водителя, объект на -t."
      ]
    ]
  },
  "pharmacy": {
    "tail": 4,
    "rows": [
      [
        "Már bevettem a gyógyszert, de még hányingerem van. Ezt szeretném elmondani az orvosnak.",
        "Я уже принял(а) лекарство, но меня всё ещё тошнит. Я хочу сказать об этом врачу.",
        "bevettem a gyógyszert — уже принял(а); hányingerem van — у меня тошнота; это описание состояния, не медицинский совет."
      ],
      [
        "Száraz a torkom, és bedugult az orrom. Ezt mondom el a gyógyszerésznek.",
        "У меня сухость в горле и заложен нос. Я рассказываю об этом фармацевту.",
        "száraz a torkom — горло сухое; bedugult az orrom — нос заложен; венгерский притяжательный суффикс."
      ]
    ]
  },
  "workhelp": {
    "tail": 4,
    "rows": [
      [
        "Az irodavezető megkért, hogy továbbítsam az e-mailt az igazgatónak.",
        "Руководитель офиса попросил меня переслать электронное письмо директору.",
        "megkért, hogy + повелительная форма; az igazgatónak — кому?; továbbítsam — перешлю по просьбе."
      ]
    ]
  },
  "new-colleague": {
    "tail": 4,
    "rows": [
      [
        "A férjem közgazdász, én újságíróként keresek pénzt.",
        "Мой муж экономист, а я зарабатываю журналистикой.",
        "-ként — в качестве; pénzt keres — зарабатывает деньги, не ищет деньги; közgazdász — экономист."
      ]
    ]
  },
  "doctor": {
    "tail": 4,
    "rows": [
      [
        "Tegnap óta fáj a hasam és a hátam, ma pedig gyengének érzem magam.",
        "Со вчерашнего дня у меня болят живот и спина, а сегодня я чувствую слабость.",
        "a hasam és a hátam — мой живот и спина; gyengének érzem magam — чувствую себя слабым/слабой."
      ],
      [
        "A beteg arra panaszkodik, hogy éjjel köhögési rohamai vannak, és fájdalmat érez a mellkasában.",
        "Пациент жалуется, что ночью у него приступы кашля и он чувствует боль в груди.",
        "panaszkodik arra, hogy — жалуется на то, что; fájdalmat érez — чувствует боль. Это вымышленное описание симптомов."
      ],
      [
        "Lázam van, 38 fokot mértem, és fázom. A doktornő szerint torokgyulladásom van.",
        "У меня температура, я измерил(а) 38 градусов, и меня знобит. По словам врача, у меня воспаление горла.",
        "lázam van — у меня температура; fokot — градус как объект; szerint — по словам. Это вымышленный диалог, не диагноз."
      ]
    ]
  },
  "travel-personal": {
    "tail": 3,
    "rows": [
      [
        "Az autópályán útlezárás van, ezért kerülőúton megyünk a szállodába.",
        "На автомагистрали перекрыта дорога, поэтому мы едем в гостиницу объездным путём.",
        "autópályán — где?; útlezárás — перекрытие дороги; kerülőúton — по объездной дороге."
      ],
      [
        "A pályaudvarnál kiszállunk a taxiból; a csomagtartóból kivesszük a bőröndöket.",
        "У вокзала мы выходим из такси; из багажника достаём чемоданы.",
        "kiszállunk a taxiból — выходим из такси; -ból/-ből — откуда?"
      ]
    ]
  },
  "professions-role": {
    "tail": 3,
    "rows": [
      [
        "A titkárnő a konferencia előtt egyeztet az irodavezetővel.",
        "Перед конференцией секретарь согласовывает детали с руководителем офиса.",
        "előtt — до; egyeztet valakivel — согласовывает с кем-либо; -val/-vel."
      ]
    ]
  },
  "life-experience": {
    "tail": 3,
    "rows": [
      [
        "Már nyitottam bankszámlát, és tudok készpénzt felvenni.",
        "Я уже открыл(а) банковский счёт и умею снимать наличные.",
        "bankszámlát nyit — открыть банковский счёт; tudok + инфинитив; készpénzt felvenni — снять наличные."
      ],
      [
        "Már fizettem be pénzt a számlámra. Az ügyintéző elkérte az aláírásomat.",
        "Я уже вносил(а) деньги на свой счёт. Сотрудник попросил мою подпись.",
        "fizettem be pénzt — внес(ла) деньги; számlámra — на мой счёт; az aláírásomat — мою подпись."
      ]
    ]
  },
  "sports": {
    "tail": 2,
    "rows": [
      [
        "Futás közben megfájdult a bokám és a térdem, ezért leültem.",
        "Во время бега у меня заболели лодыжка и колено, поэтому я сел(а).",
        "közben — во время; bokám, térdem — мои части тела; ezért — поэтому."
      ],
      [
        "Torna közben a karomat és a lábfejemet mozgatom, de a combom fáj.",
        "Во время гимнастики я двигаю рукой и стопой, но у меня болит бедро.",
        "torna — гимнастика; a karomat / a lábfejemet — объекты; a combom fáj — болит бедро."
      ]
    ]
  },
  "phone-message": {
    "tail": 3,
    "rows": [
      [
        "Azt mondta, hogy mentőt hívott, mert valaki rosszul érezte magát.",
        "Он(а) сказал(а), что вызвал(а) скорую помощь, потому что кто-то плохо себя чувствовал.",
        "hívott — вызвал; mentőt — скорую помощь; valaki — кто-то. Это вымышленная передача сообщения."
      ]
    ]
  },
  "shopping-online": {
    "tail": 3,
    "rows": [
      [
        "Elveszett a kártyám. Hol tudom letiltani a bankkártyámat?",
        "Я потерял(а) карту. Где я могу заблокировать банковскую карту?",
        "elveszett — потерялась; tudom letiltani — могу заблокировать конкретную карту. Учебная ситуация, без реальных данных."
      ],
      [
        "Átutalás előtt megadom a számlaszámot, a közlemény rovatba pedig beírom a rendelési számot.",
        "Перед переводом я укажу номер счёта, а в поле назначения платежа впишу номер заказа.",
        "megadom a számlaszámot — укажу номер счёта; rovatba — в поле, куда?; это вымышленная языковая ситуация."
      ]
    ]
  }
};
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 thematic model conflict: "+id);
  const prior=unit.lesson.grammarTable;unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "lost": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, где вы сели в такси, и попросите водителя помочь найти сумку. Сверьтесь с грамматической моделью урока 7.",
  "workhelp": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, попросите нового коллегу заполнить бланк и подписать его. Сверьтесь с грамматическими моделями урока 5.",
  "wishes": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что хотите работать экономистом или журналистом. Назовите обе профессии. Сверьтесь с грамматической моделью урока 14."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 transfer prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Thematic A2 communication: food, home, clothing and leisure.
(()=>{
 const models={
  "market": {
    "tail": 4,
    "rows": [
      [
        "A kosaramba teszek meggyet, cseresznyét és egy üveg almalevet.",
        "Я кладу в корзину вишню, черешню и бутылку яблочного сока.",
        "meggyet — вишню; cseresznyét — черешню; kosaramba — в мою корзину."
      ],
      [
        "A húsboltban marhahúst, kolbászt és egy kevés szalámit kérek.",
        "В мясном магазине я прошу говядину, колбасу и немного салями.",
        "húsboltban — в мясном магазине; egy kevés + винительный падеж; kérek — прошу."
      ]
    ]
  },
  "invitation": {
    "tail": 4,
    "rows": [
      [
        "Szombaton átjöttök hozzánk? Vagy inkább mi menjünk hozzátok?",
        "В субботу придёте к нам? Или лучше нам прийти к вам?",
        "hozzánk — к нам; hozzátok — к вам (к нескольким людям); mi menjünk — нам пойти."
      ],
      [
        "Éjfélig kártyázunk, vagy gitározunk és zenélünk.",
        "До полуночи мы играем в карты или на гитаре и музицируем.",
        "éjfélig — до полуночи; kártyázunk — играем в карты; zenélünk — музицируем."
      ]
    ]
  },
  "weekday": {
    "tail": 4,
    "rows": [
      [
        "Hétkor felébredek és tusolok. Reggeli után felállok az asztaltól, és megkeresem a fésűmet.",
        "В семь я просыпаюсь и принимаю душ. После завтрака встаю из-за стола и ищу свою расчёску.",
        "felébredek — просыпаюсь; felállok — встаю на ноги; tusolok — принимаю душ; fésűm — моя расчёска."
      ],
      [
        "Este hazamegyek a boltból, kimegyek a kertbe, majd itthon tévézem, aztán hamar elalszom.",
        "Вечером я возвращаюсь домой из магазина, выхожу в сад, затем дома смотрю телевизор и быстро засыпаю.",
        "kimegyek — выхожу наружу; hazamegyek — иду домой; itthon — дома; elalszom — засыпаю."
      ]
    ]
  },
  "culture-leisure": {
    "tail": 4,
    "rows": [
      [
        "A fesztiválon egy énekes és egy zenész lép fel. A műsor végén gitáron játszanak.",
        "На фестивале выступают певец и музыкант. В конце программы они играют на гитаре.",
        "fellép — выступает; műsor végén — в конце программы; gitáron — на гитаре."
      ],
      [
        "A festő ecsettel fest. A kiállításon színes festményeket és szobrokat nézünk meg.",
        "Художник пишет картины кистью. На выставке мы смотрим красочные картины и скульптуры.",
        "ecsettel — кистью; festő — художник; festményeket — картины; szobrokat — скульптуры."
      ],
      [
        "Szabadidőmben krimit olvasok, de a magyar irodalom is érdekel. Egy magyar költő versét szeretném elolvasni.",
        "В свободное время я читаю детективы, но меня интересует и венгерская литература. Хочу прочитать стихотворение венгерского поэта.",
        "krimit — детектив; irodalom — литература; egy költő versét — стихотворение одного поэта."
      ]
    ]
  },
  "market-quantity": {
    "tail": 4,
    "rows": [
      [
        "A süteményhez lisztet, mézet és lekvárt veszek. A hűtőben már van tejföl és túró.",
        "Для пирога я покупаю муку, мёд и варенье. В холодильнике уже есть сметана и творог.",
        "-hoz/-hez/-höz — для; a hűtőben — в холодильнике; lisztet, mézet — винительный падеж."
      ],
      [
        "Kérek egy fél görögdinnyét, két sárgadinnyét és egy cső kukoricát.",
        "Дайте, пожалуйста, половину арбуза, две дыни и один початок кукурузы.",
        "fél — половина; egy cső kukorica — один початок кукурузы; после количества существительное в единственном числе."
      ]
    ]
  },
  "family-possessive": {
    "tail": 3,
    "rows": [
      [
        "A nagymamámnak van egy háziállata, egy papagáj. A testvéremnek két egere van.",
        "У моей бабушки есть домашний питомец — попугай. У моего брата или сестры две мыши.",
        "nagymamámnak van — у моей бабушки есть; háziállata — её питомец; két egere — две мыши."
      ],
      [
        "A bátyám felesége, a sógornőm mesélte, hogy az idős édesapja tavaly nyugdíjba ment. Most több ideje van a családjára.",
        "Жена моего старшего брата рассказала, что её пожилой отец в прошлом году вышел на пенсию. Теперь у него больше времени на семью.",
        "sógornő — жена брата или сестра супруга/супруги; idős — пожилой; nyugdíjba ment — вышел на пенсию."
      ]
    ]
  },
  "restaurant-order": {
    "tail": 4,
    "rows": [
      [
        "A büfében sajtos melegszendvicset és egy üdítőt kérek. A barátom sonkásat kér.",
        "В буфете я заказываю горячий бутерброд с сыром и безалкогольный напиток. Мой друг заказывает бутерброд с ветчиной.",
        "sajtos — с сыром; sonkásat — вариант с ветчиной (подразумевается бутерброд); üdítő — безалкогольный напиток."
      ],
      [
        "A szakács csirkepörköltet készít, a vegetáriánus vendég pedig spenótot választ.",
        "Повар готовит куриное пёркёльт, а гость-вегетарианец выбирает шпинат.",
        "szakács — повар; vegetáriánus vendég — гость-вегетарианец; választ — выбирает."
      ]
    ]
  },
  "clothing-description": {
    "tail": 5,
    "rows": [
      [
        "Mielőtt elindulok, felveszem a kesztyűmet és a kalapomat. Bent leveszem mind a kettőt.",
        "Перед выходом я надеваю перчатки и шляпу. В помещении снимаю и то и другое.",
        "felveszem — надеваю; leveszem — снимаю; bent — внутри; mind a kettőt — оба предмета."
      ],
      [
        "A cipőboltban divatosan öltözött eladót látok. Munka után átöltözik, és kényelmes cipőt vesz fel.",
        "В обувном магазине я вижу модно одетого продавца. После работы он переодевается и надевает удобную обувь.",
        "cipőboltban — в обувном магазине; divatosan — модно; átöltözik — переодевается; cipőt vesz fel — надевает обувь."
      ]
    ]
  },
  "moving-home": {
    "tail": 5,
    "rows": [
      [
        "Az ebédlőben van egy asztal, fölötte egy lámpa. A teraszon áll a seprű.",
        "В столовой стоит стол, над ним лампа. На террасе стоит метла.",
        "ebédlőben — в столовой; fölötte — над ним; teraszon — на террасе."
      ],
      [
        "Becsukom az ablakot, lekapcsolom a villanyt, és bezárom az ajtót. Kint hagyom a szemetet a kukában.",
        "Я закрываю окно, выключаю свет и запираю дверь. Оставляю мусор на улице в контейнере.",
        "becsukom — закрываю; bezárom — запираю; kint — снаружи; villany — электрический свет."
      ]
    ]
  },
  "sports": {
    "tail": 4,
    "rows": [
      [
        "Hetente kétszer jógázom, szombaton pedig kosárlabdázom. A hétvégén focimeccset nézek.",
        "Два раза в неделю занимаюсь йогой, а в субботу играю в баскетбол. На выходных смотрю футбольный матч.",
        "jógázom — занимаюсь йогой; kosárlabdázom — играю в баскетбол; focimeccset — футбольный матч."
      ],
      [
        "A medencében úszom, a gyerekek labdáznak. Ne felejtsd el a fürdőruhádat!",
        "Я плаваю в бассейне, дети играют в мяч. Не забудь свой купальный костюм!",
        "medencében — в бассейне; labdáznak — играют в мяч; fürdőruhádat — твой купальный костюм."
      ]
    ]
  }
};
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 daily life model conflict: "+id);
  const prior=unit.lesson.grammarTable;unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "neighbourhood": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, во сколько вы просыпаетесь и когда принимаете душ. Сверьтесь с грамматическими моделями урока 15.",
  "emotions": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, почему вам понравился фестиваль, и что вы думаете о программе. Сверьтесь с грамматическими моделями урока 17.",
  "hotel-planning": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что на улице вы надеваете перчатки, а в гостинице снимаете их. Сверьтесь с грамматическими моделями урока 31."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 transfer prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Thematic A2 communication: common verbs, directions and communication.
(()=>{
 const models={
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
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 common usage model conflict: "+id);
  const prior=unit.lesson.grammarTable;unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "appointment": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, назовите своё имя и произнесите его по буквам; затем назовите идентификационный номер (вымышленный). Сверьтесь с грамматическими моделями урока 4.",
  "gift": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, куда хотите сходить, когда у вас будет свободное время, и почему сегодня у вас дела. Сверьтесь с грамматическими моделями урока 21.",
  "rules": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, в какой аудитории проходит занятие и когда будет перерыв. Сверьтесь с грамматическими моделями урока 38."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 transfer prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Thematic A2 communication: culture, international everyday situations and everyday vocabulary.
(()=>{
 const models={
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
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 culture model conflict: "+id);
  const prior=unit.lesson.grammarTable;unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "professions-role": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, представьте коллегу из Берлина и адвоката из Дебрецена. Сверьтесь с грамматическими моделями урока 14.",
  "clothing-description": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, опишите одежду актрисы, которую видели в театре, и скажите, что программа была потрясающей. Сверьтесь с грамматическими моделями урока 17.",
  "moving-home": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, сколько в сумме стоили покупки для нового дома и какими купюрами (20 000 и 5 000 форинтов) вы расплатились. Сверьтесь с грамматическими моделями урока 23."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 transfer prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// Thematic A2 communication: remaining everyday terms and contrasted meanings.
(()=>{
 const models={
  "appointment": {
    "tail": 7,
    "rows": [
      [
        "Háromnegyed kilencre kaptam időpontot a fodrászhoz. Még félóra van addig.",
        "Я записался/записалась к парикмахеру на 8:45 (без пятнадцати девять). До этого ещё полчаса.",
        "háromnegyed kilenc — 8:45, не 9:45; félóra — полчаса; fodrászhoz — к парикмахеру."
      ],
      [
        "Az időpontfoglalásnál megkérdezték az életkoromat. Sokat álltam sorban, mert én voltam az utolsó.",
        "При записи спросили мой возраст. Я долго стоял(а) в очереди, потому что был(а) последним(ей).",
        "életkoromat — мой возраст; sorban áll — стоять в очереди; utolsó — последний."
      ]
    ]
  },
  "market": {
    "tail": 6,
    "rows": [
      [
        "A lángosra fokhagymás olajat kérek. Van nálam egy százas és egy tízezres.",
        "На лангош я прошу чесночное масло. У меня есть монета в сто форинтов и купюра в десять тысяч.",
        "olajat — растительное масло; százas — монета 100 форинтов; tízezres — банкнота 10 000."
      ],
      [
        "A listámon van müzli, chips és egy csomag rágó. Ez elég hosszú lista, ugye?",
        "В моём списке мюсли, чипсы и упаковка жвачки. Это довольно длинный список, правда?",
        "elég hosszú — довольно длинный (степень); Elég! — достаточно (другое значение)."
      ]
    ]
  },
  "train": {
    "tail": 6,
    "rows": [
      [
        "A pályaudvarra gyakran buszozom, de ma a taxisofőr visz ki. A taxis ismeri a rövidebb utat.",
        "До вокзала я часто езжу на автобусе, но сегодня меня отвезёт водитель такси. Таксист знает более короткий путь.",
        "buszozom — езжу на автобусе; taxisofőr и taxis — водитель такси; ismeri — знает."
      ]
    ]
  },
  "repair": {
    "tail": 6,
    "rows": [
      [
        "A szerelő szerint modern a kávéautomata, de most borzasztó zajt csap. Nagyon hangos. Meg tudná nézni?",
        "По словам мастера, кофейный автомат современный, но сейчас он издаёт ужасный шум. Он очень громкий. Не могли бы вы посмотреть?",
        "modern — современный; hangos — громкий; borzasztó — ужасный."
      ],
      [
        "A régi magnó nem működik. Lehet, hogy ez a vezeték a hibás?",
        "Старый магнитофон не работает. Может быть, этот провод неисправен?",
        "magnó — магнитофон; Lehet, hogy... — возможно, что..."
      ]
    ]
  },
  "invitation": {
    "tail": 6,
    "rows": [
      [
        "Húsvétkor idejössz hozzánk? Lesz házi sütemény, és a gyerekek is itt lesznek.",
        "На Пасху придёшь к нам? Будет домашняя выпечка, дети тоже будут здесь.",
        "idejössz — придёшь сюда; húsvétkor — на Пасху; házi — домашний."
      ],
      [
        "Nem akarok sehova menni ma este, csak pihenésre van szükségem. Holnap szívesen elmegyek a klubba.",
        "Сегодня вечером никуда не хочу идти, мне просто нужен отдых. Завтра охотно пойду в клуб.",
        "sehova — никуда с глаголом направления; pihenésre van szükségem — мне нужен отдых."
      ]
    ]
  },
  "pharmacy": {
    "tail": 6,
    "rows": [
      [
        "A patikában azt kérdezték, milyen betegségem van. Influenza miatt jöttem, és fáj a gyomrom.",
        "В аптеке спросили, какое у меня заболевание. Я пришёл/пришла из-за гриппа, и у меня болит желудок.",
        "patika = gyógyszertár; betegség — заболевание; gyomrom — мой желудок. Учебная ситуация, не совет."
      ],
      [
        "A szemorvos azt mondta, hogy sápadt vagyok. Elmeséltem neki, hogy a kórházban injekciót kaptam.",
        "Офтальмолог сказал, что я бледный/бледная. Я рассказал(а) ему, что в больнице мне сделали укол.",
        "szemorvos — офтальмолог; sápadt — бледный; injekciót kaptam — мне сделали укол. Не медицинский совет."
      ]
    ]
  },
  "clothes": {
    "tail": 4,
    "rows": [
      [
        "A próbafülkében levetkőzöm, és felpróbálok egy másik ruhát. Egy pár cipőt is szeretnék.",
        "В примерочной я раздеваюсь и примеряю другую одежду. Я хотел(а) бы ещё пару обуви.",
        "levetkőzöm — раздеваюсь; egy pár cipő — пара обуви; próba előtt/után."
      ],
      [
        "Nem kérem ezt a vörös sálat. Van valami más? A rúzs színe sem tetszik.",
        "Я не хочу этот красный шарф. Есть что-нибудь другое? Цвет помады мне тоже не нравится.",
        "más — что-то другое (самостоятельно: valami más), nem... sem — тоже не; vörös — красный."
      ]
    ]
  },
  "workhelp": {
    "tail": 5,
    "rows": [
      [
        "Ön tudna segíteni? A véleménye fontos. A „Maga szerint?” kérdés helyett udvariasabban így kérdezek: „Ön szerint?”",
        "Не могли бы Вы помочь? Ваше мнение важно. Вместо «Maga szerint?» я вежливее спрашиваю: «Ön szerint?»",
        "Ön — вежливое Вы; maga может звучать менее вежливо в некоторых ситуациях; véleménye — Ваше мнение."
      ],
      [
        "Szerintem jobb lenne holnap megbeszélni. A kollégám nem ért egyet velem, inkább másik időpontot választ.",
        "По-моему, лучше обсудить это завтра. Коллега не согласен со мной, он предпочитает выбрать другое время.",
        "szerintem jobb — по-моему, лучше; nem ért egyet valakivel — не согласен с кем-либо; inkább választ — предпочитает выбрать."
      ]
    ]
  },
  "weekday": {
    "tail": 6,
    "rows": [
      [
        "A napi tervemet beírom a naptáramba. Reggel a tusolás után tojásrántottát eszem.",
        "Я записываю ежедневный план в свой календарь. Утром после душа ем яичницу-болтунью.",
        "napi — ежедневный; naptáramba — в мой календарь; tusolás után — после душа."
      ],
      [
        "A munka után ruhát mosok. Megeszem a vacsorámat, majd ledőlök az ágyra, és egy kicsit fekszem.",
        "После работы стираю одежду. Съедаю ужин, затем ложусь на кровать и немного лежу.",
        "mosok ruhát — стираю одежду; megeszem — съедаю полностью; fekszem — лежу."
      ]
    ]
  },
  "neighbourhood": {
    "tail": 5,
    "rows": [
      [
        "Szeretném megnézni a lakást. Az ablak felett lámpa van, a földön pedig egy kis szőnyeg.",
        "Я хотел(а) бы осмотреть квартиру. Над окном лампа, а на полу небольшой ковёр.",
        "megnézni a lakást — осмотреть квартиру; felett — над; a földön — на полу/земле."
      ],
      [
        "A ház előtt egy galamb és egy csiga van. A kertben egy levél hever a földön.",
        "Перед домом голубь и улитка. В саду на земле лежит лист растения.",
        "levél — лист растения, не письмо; galamb — голубь; csiga — улитка."
      ]
    ]
  },
  "emotions": {
    "tail": 6,
    "rows": [
      [
        "Semmi különös. Csak unatkozom. Szóval keresek valamit, ami tényleg érdekel.",
        "Ничего особенного. Просто скучаю. Словом, ищу что-нибудь, что действительно меня интересует.",
        "Semmi különös — ничего особенного; ami — что/которое; tényleg — действительно."
      ],
      [
        "Micsoda? Ez igaz? Komolyan mondod? Ez igazán nagyszerű hír!",
        "Что?! Это правда? Ты серьёзно? Это действительно замечательная новость!",
        "igaz — правда; komolyan — серьёзно (наречие); igazán — действительно."
      ]
    ]
  },
  "lost-past": {
    "tail": 4,
    "rows": [
      [
        "Mindenhol kerestem, de semmilyen iratot nem találtam. A táska sincs itt, a kulcs se.",
        "Я искал(а) везде, но не нашёл/нашла никаких документов. Сумки здесь тоже нет, ключа тоже.",
        "semmilyen ... nem — никакой; sincs — тоже нет; se — тоже не/нет."
      ],
      [
        "A rendőrségen egy másik személy táskáját mutatták meg. Megkérdezték, hogy az enyém-e.",
        "В полиции мне показали сумку другого человека и спросили, моя ли она.",
        "rendőrségen — в полиции; személy — человек (нейтрально-официально)."
      ]
    ]
  },
  "weekend-future": {
    "tail": 3,
    "rows": [
      [
        "A hétvégén lovaglásra megyünk, utána pihenés lesz. Nekem ez sokkal jobb, mint egész nap unatkozni.",
        "На выходных мы поедем на конную прогулку, затем будет отдых. Для меня это гораздо лучше, чем скучать весь день.",
        "lovaglás — верховая езда; pihenés — отдых."
      ],
      [
        "Lehet, hogy esni fog az eső. A pizzériába megyünk, hogy ne maradjunk le a közös vacsoráról.",
        "Возможно, пойдёт дождь. Мы пойдём в пиццерию, чтобы не пропустить общий ужин.",
        "pizzériába — в пиццерию (направление); lemarad valamiről — пропустить что-либо."
      ]
    ]
  },
  "gift": {
    "tail": 3,
    "rows": [
      [
        "Egy repülőgépmodellt szeretnék venni a kisfiamnak, a másik gyerek egy sportautó makettjét kéri. A képeslapra azt írom: sok puszi!",
        "Я хотел(а) бы купить сыну модель самолёта, а другой ребёнок просит модель спортивной машины. На открытке пишу: целую!",
        "repülőgépmodell — модель самолёта; sportautó — спортивная машина; puszi — поцелуй, ласково."
      ]
    ]
  },
  "phone-message": {
    "tail": 4,
    "rows": [
      [
        "Kérem, hívja vissza Kovács urat, amint lehet. Komoly ügyről van szó.",
        "Пожалуйста, перезвоните господину Ковачу, как только сможете. Речь идёт о серьёзном деле.",
        "Kovács urat — господину Ковачу (винительный падеж в венгерском); amint lehet — как только возможно."
      ],
      [
        "Azt mondta, hogy tele van a busz, ezért sokszor kell várnia. Sajnos ma lemaradt a találkozóról.",
        "Он(а) сказал(а), что автобус переполнен, поэтому часто приходится ждать. К сожалению, сегодня он(а) пропустил(а) встречу.",
        "tele van — полон; sokszor — часто, много раз; lemaradt — пропустил(а)."
      ]
    ]
  }
};
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail||rows.some(r=>unit.lesson.grammarTable.some(old=>old[0]===r[0])))throw new Error("A2 remaining term model conflict: "+id);
  const prior=unit.lesson.grammarTable;unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "train": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что вы записаны к парикмахеру на 8:45 (без пятнадцати девять), и скажите попутчику, что осталось полчаса. Сверьтесь с грамматическими моделями урока 5.",
  "travel-personal": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что хотите осмотреть квартиру, и опишите, что находится над окном и на полу. Сверьтесь с грамматическими моделями урока 16.",
  "sports": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, пробовали ли вы верховую езду и какой отдых вам нравится. Сверьтесь с грамматическими моделями урока 24."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 transfer prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();

// A2 January: remaining distinct vocabulary senses, optional contextual production.
(()=>{
 const models={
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
 for(const [id,{tail,rows}] of Object.entries(models)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.grammarTable.length<tail)throw new Error("A2 final vocabulary model conflict: "+id);
  const prior=unit.lesson.grammarTable;
  unit.lesson.grammarTable=[...prior.slice(0,-tail),...rows,...prior.slice(-tail)];
 }
 const recalls={
  "unexpected-meeting": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите знакомому, чем вы любите заниматься в свободное время, и опишите один смешной и один скучный фильм. Сверьтесь с грамматическими моделями урока 17.",
  "shopping-online": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, представьте, что заказываете открытки в интернет-магазине. Назовите Сидней и Эйфелеву башню и объясните продавцу, где находятся эти места. Сверьтесь с грамматическими моделями урока 25.",
  "help-neighbour": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите соседу, что его питомец медленно выздоравливает и что ему ещё нужна помощь. Сверьтесь с грамматическими моделями урока 18."
};
 for(const [id,prompt] of Object.entries(recalls)){
  const unit=window.A2Units.find(u=>u.id===id);
  if(!unit||unit.lesson.composition[1].includes(prompt))throw new Error("A2 final recall prompt conflict: "+id);
  unit.lesson.composition=[...unit.lesson.composition];unit.lesson.composition[1]+=" "+prompt;
 }
})();


// A2: reviewed inflected forms for the existing 1/3/7-day word review.
// Original cards, Hungarian text/audio keys, translations and schedule IDs are untouched.
// Integration adapter is kept separate until the shared course-review.js owner merges it.
window.A2ReviewedSpacedForms = (() => {
 const rows = [
  [0, "beszélget", "беседовать, разговаривать", "Szeretek a barátaimmal beszélgetni.", "Я люблю разговаривать с друзьями.", "beszélgetni"],
  [0, "válaszol", "отвечать / ответить", "Kérlek, válaszolj a kérdésemre!", "Пожалуйста, ответь на мой вопрос!", "válaszolj"],
  [0, "üzenet", "сообщение", "Küldök neked egy üzenetet.", "Я отправлю тебе сообщение.", "üzenetet"],
  [0, "Készen állsz a beszélgetésre?", "Ты готов к разговору?", "Készen állsz a beszélgetésre?", "Ты готов к разговору?", "Készen állsz"],
  [0, "Kezdhetjük.", "Можем начинать.", "Kezdhetjük az órát.", "Можем начинать урок.", "Kezdhetjük"],
  [0, "kérdés", "вопрос", "Van egy kérdésem.", "У меня есть вопрос.", "kérdésem"],
  [1, "albérlet", "съёмная квартира", "Egy kis albérletet keresek a belvárosban.", "Я ищу небольшую съёмную квартиру в центре города.", "albérletet"],
  [1, "szomszéd", "сосед", "Péter a szomszédom, minden reggel köszön.", "Петер — мой сосед, он каждое утро здоровается.", "szomszédom"],
  [1, "emelet", "этаж над уровнем земли (földszint — уровень земли)", "A harmadik emeleten lakunk.", "Мы живём на третьем этаже по венгерскому счёту (над уровнем земли).", "emeleten"],
  [1, "szoba", "комната", "A szobámban tanulok.", "Я занимаюсь в своей комнате.", "szobámban"],
  [1, "Egyidősek vagyunk.", "Мы ровесники.", "Péter és én egyidősek vagyunk.", "Мы с Петером ровесники.", "egyidősek vagyunk"],
  [2, "tanul", "учиться, изучать", "Tegnap tanultam.", "Вчера я учился / училась.", "tanultam"],
  [2, "olvas", "читать", "Tegnap olvastam.", "Вчера я читал / читала.", "olvastam"],
  [2, "dolgozik", "работать", "Tegnap dolgoztam.", "Вчера я работал / работала.", "dolgoztam"],
  [2, "sétál", "гулять / погулять", "Tegnap sétáltam.", "Вчера я гулял / гуляла.", "sétáltam"],
  [2, "érkezik", "прибывать / прибыть, приезжать / приехать", "Tegnap érkeztem.", "Вчера я приехал / приехала.", "érkeztem"],
  [2, "vásárol", "покупать, делать покупки", "Tegnap vásároltam.", "Вчера я делал / делала покупки.", "vásároltam"],
  [3, "igazolvány", "удостоверение", "Itt az igazolványom.", "Вот моё удостоверение.", "igazolványom"],
  [3, "mutat", "показывать", "Mutatom az üzenetet.", "Показываю сообщение.", "Mutatom"],
  [3, "átvesz", "получать, забирать", "Átveszem a csomagot.", "Я заберу посылку.", "Átveszem"],
  [3, "aláír", "подписывать", "Itt írok alá.", "Я распишусь здесь.", "írok"],
  [4, "módosít", "изменять", "Módosítom a foglalást.", "Я изменяю бронирование.", "Módosítom"],
  [4, "ráér", "быть свободным, иметь время", "Mikor érsz rá?", "Когда ты свободен / свободна?", "érsz"],
  [5, "édes", "сладкий", "Ez édesebb.", "Это слаще.", "édesebb"],
  [5, "kiló", "килограмм", "Két kilót kérek.", "Мне два килограмма, пожалуйста.", "kilót"],
  [6, "jegy", "билет", "Van már jegyem.", "У меня уже есть билет.", "jegyem"],
  [6, "átszáll", "делать пересадку", "Itt szállok át.", "Здесь я пересаживаюсь.", "szállok"],
  [6, "elér", "успевать на транспорт", "Elérjük a vonatot.", "Мы успеем на поезд.", "Elérjük"],
  [7, "elromlik", "сломаться", "Elromlott a mosógép.", "Стиральная машина сломалась.", "Elromlott"],
  [8, "vendég", "гость", "Vendégek jönnek.", "Придут гости.", "Vendégek"],
  [8, "sütemény", "пирожное, выпечка", "Süteményt hozok.", "Я принесу выпечку.", "Süteményt"],
  [8, "meghív", "приглашать", "Meghívlak vacsorára.", "Приглашаю тебя на ужин.", "Meghívlak"],
  [8, "segít", "помогать", "Segítek neked.", "Я тебе помогу.", "Segítek"],
  [9, "táska", "сумка", "Ez a táskám.", "Это моя сумка.", "táskám"],
  [9, "kulcs", "ключ", "Hol a kulcsom?", "Где мой ключ?", "kulcsom"],
  [9, "talál", "находить", "Találtam egy kulcsot.", "Я нашёл / нашла ключ.", "Találtam"],
  [9, "elveszít", "терять", "Elveszítettem a táskámat.", "Я потерял(а) сумку.", "Elveszítettem"],
  [9, "zseb", "карман", "A zsebemben van.", "Это у меня в кармане.", "zsebemben"],
  [10, "doboz", "коробка", "A dobozon van az utasítás.", "Инструкция на коробке.", "dobozon"],
  [10, "utasítás", "инструкция", "Elolvasom az utasítást.", "Я прочитаю инструкцию.", "utasítást"],
  [10, "megkérdez", "спрашивать", "Megkérdezem a gyógyszerészt.", "Я спрошу фармацевта.", "Megkérdezem"],
  [11, "méret", "размер", "Ez a méretem.", "Это мой размер.", "méretem"],
  [11, "felpróbál", "примерять", "Felpróbálok egy kabátot.", "Я примерю пальто.", "Felpróbálok"],
  [11, "megvesz", "покупать", "Megveszem ezt a kabátot.", "Я куплю это пальто.", "Megveszem"],
  [12, "kolléga", "коллега", "A kollégám segít.", "Мой коллега помогает.", "kollégám"],
  [12, "perc", "минута", "Van öt perced?", "У тебя есть пять минут?", "perced"],
  [12, "megmutat", "показывать", "Megmutatom a példát.", "Я покажу пример.", "Megmutatom"],
  [12, "elmagyaráz", "объяснять", "Elmagyarázom a szabályt.", "Я объясню правило.", "Elmagyarázom"],
  [12, "befejez", "заканчивать", "Befejezem a munkát.", "Я закончу работу.", "Befejezem"],
  [13, "érkezik", "прибывать", "Hétfőn érkezett.", "Он приехал / она приехала в понедельник.", "érkezett"],
  [13, "pékség", "пекарня", "Pékségben dolgozik.", "Она работает в пекарне.", "Pékségben"],
  [13, "megmutat", "показывать", "Megmutatom a konyhát.", "Я покажу кухню.", "Megmutatom"],
  [13, "ebédidő", "обеденное время", "Ebédidőben találkozunk.", "Увидимся в обеденный перерыв.", "Ebédidőben"],
  [14, "felkel", "вставать", "Hétkor kelek fel.", "Я встаю в семь.", "kelek"],
  [14, "munkahely", "место работы", "Gyalog megyek a munkahelyemre.", "Я иду на работу пешком.", "munkahelyemre"],
  [14, "ebédel", "обедать", "Délben ebédelek.", "Я обедаю в полдень.", "ebédelek"],
  [14, "műhely", "мастерская", "A műhelyben dolgozik.", "Он работает в мастерской.", "műhelyben"],
  [15, "emelet", "этаж", "A második emeleten lakom.", "Я живу на втором этаже по венгерскому счёту (на третьем по российскому).", "emeleten"],
  [15, "földszint", "первый этаж (на уровне земли)", "A bolt a földszinten van.", "Магазин на первом этаже.", "földszinten"],
  [15, "lakóhely", "место жительства", "Szeretem a lakóhelyemet.", "Мне нравится место, где я живу.", "lakóhelyemet"],
  [16, "koncert", "концерт", "Koncertre megyünk.", "Мы идём на концерт.", "Koncertre"],
  [16, "jegy", "билет", "Két jegyet kérek.", "Два билета, пожалуйста.", "jegyet"],
  [16, "zenei est", "музыкальный вечер", "Zenei estre megyek.", "Я иду на музыкальный вечер.", "Zenei estre"],
  [16, "meghívás", "приглашение", "Köszönöm a meghívást.", "Спасибо за приглашение.", "meghívást"],
  [16, "bejárat", "вход", "A bejáratnál találkozunk.", "Встретимся у входа.", "bejáratnál"],
  [17, "időpontot kér", "записываться на приём", "Időpontot kérek.", "Я записываюсь на приём.", "kérek"],
  [17, "panasz", "жалоба", "Mi a panasza?", "На что жалуетесь?", "panasza"],
  [17, "köhög", "кашлять", "Két napja köhögök.", "Я кашляю уже два дня.", "köhögök"],
  [17, "tünet", "симптом", "Mikor kezdődtek a tünetek?", "Когда начались симптомы?", "tünetek"],
  [18, "érzelem", "эмоция", "Sokféle érzelmet élünk át.", "Мы испытываем разные эмоции.", "érzelmet"],
  [18, "hangulat", "настроение", "Jó a hangulatom.", "У меня хорошее настроение.", "hangulatom"],
  [18, "izgatott", "взволнованный", "Izgatottan várja a találkozót.", "Он / она с волнением ждёт встречи.", "Izgatottan"],
  [19, "feltölt", "заряжать", "Feltöltöm a telefont.", "Я заряжу телефон.", "Feltöltöm"],
  [19, "alkalmazás", "приложение", "Nyisd meg az alkalmazást!", "Открой приложение!", "alkalmazást"],
  [20, "kert", "сад", "Szeretnék egy kertet.", "Я хотел(а) бы иметь сад.", "kertet"],
  [20, "erkély", "балкон", "Van egy erkélyünk.", "У нас есть балкон.", "erkélyünk"],
  [20, "álom", "мечта", "Van egy álmom.", "У меня есть мечта.", "álmom"],
  [20, "kívánság", "желание", "Mi a kívánságod?", "Какое у тебя желание?", "kívánságod"],
  [20, "vágyik valamire", "мечтать о чём-либо", "Egy kertre vágyom.", "Я мечтаю о саде.", "vágyom"],
  [20, "ültet", "сажать", "Virágokat ültetnék.", "Я бы посадил(а) цветы.", "ültetnék"],
  [21, "pénztárca", "кошелёк", "Hol a pénztárcám?", "Где мой кошелёк?", "pénztárcám"],
  [21, "elfelejt", "забывать", "Elfelejtettem a nevét.", "Я забыл(а) его имя.", "Elfelejtettem"],
  [21, "elveszít", "терять", "Elveszítettem a táskámat.", "Я потерял(а) сумку.", "Elveszítettem"],
  [21, "észrevesz", "замечать", "Észrevettem a hibát.", "Я заметил(а) ошибку.", "Észrevettem"],
  [21, "otthagy", "оставлять", "Ott hagytam a kulcsot.", "Я оставил(а) там ключ.", "hagytam"],
  [21, "visszamegy", "возвращаться", "Visszamegyek a piacra.", "Я возвращаюсь на рынок.", "Visszamegyek"],
  [22, "darab", "штука", "Két darabot kérek.", "Две штуки, пожалуйста.", "darabot"],
  [22, "kifli", "рогалик", "Hat kiflit kérek.", "Шесть рогаликов, пожалуйста.", "kiflit"],
  [22, "vendéget vár", "ждать гостей", "Vendégeket várok.", "Я жду гостей.", "Vendégeket"],
  [22, "fél kiló", "полкилограмма", "Fél kiló sajtot kérek.", "Полкилограмма сыра, пожалуйста.", "Fél kiló"],
  [22, "egy fej hagyma", "одна луковица", "Egy fej hagymát veszek.", "Я покупаю одну луковицу.", "Egy fej hagymát"],
  [22, "megkóstol", "пробовать на вкус", "Megkóstolom a sajtot.", "Я попробую сыр.", "Megkóstolom"],
  [23, "terv", "план", "Mi a terved?", "Какой у тебя план?", "terved"],
  [23, "tervez", "планировать", "Kirándulást tervezünk.", "Мы планируем поездку на природу.", "tervezünk"],
  [23, "biciklizik", "ездить на велосипеде", "Szombaton biciklizünk.", "В субботу мы катаемся на велосипедах.", "biciklizünk"],
  [23, "kiállítás", "выставка", "Kiállításra megyünk.", "Мы идём на выставку.", "Kiállításra"],
  [24, "vágány", "железнодорожный путь", "Melyik vágányról indul?", "С какого пути отправляется?", "vágányról"],
  [24, "menetrend", "расписание", "Megnézem a menetrendet.", "Я посмотрю расписание.", "menetrendet"],
  [24, "vonatjegy", "билет на поезд", "Két vonatjegyet kérek.", "Два билета на поезд, пожалуйста.", "vonatjegyet"],
  [24, "oda-vissza jegy", "билет туда и обратно", "Oda-vissza jegyet veszek.", "Я покупаю билет туда и обратно.", "Oda-vissza jegyet"],
  [25, "autószerelő", "автомеханик", "Autószerelőként dolgozom.", "Я работаю автомехаником.", "Autószerelőként"],
  [25, "foglalkozás", "профессия", "Mi a foglalkozása?", "Кем вы работаете?", "foglalkozása"],
  [25, "üzem", "предприятие", "Egy üzemben dolgozik.", "Он работает на предприятии.", "üzemben"],
  [25, "alkatrész", "деталь", "Új alkatrészt keresek.", "Я ищу новую деталь.", "alkatrészt"],
  [25, "önéletrajz", "резюме", "Elküldöm az önéletrajzomat.", "Я отправлю своё резюме.", "önéletrajzomat"],
  [26, "rokon", "родственник", "Rokonokkal találkozom.", "Я встречаюсь с родственниками.", "Rokonokkal"],
  [26, "testvér", "брат или сестра", "Két testvérem van.", "У меня двое братьев или сестёр.", "testvérem"],
  [26, "öcs", "младший брат", "Az öcsém tanul.", "Мой младший брат учится.", "öcsém"],
  [26, "házastárs", "супруг, супруга", "A házastársammal utazom.", "Я еду с супругом (супругой).", "házastársammal"],
  [26, "báty", "старший брат", "A bátyám Szegeden él.", "Мой старший брат живёт в Сегеде.", "bátyám"],
  [27, "kilátó", "смотровая вышка", "A kilátónál pihentünk.", "Мы отдыхали у смотровой вышки.", "kilátónál"],
  [28, "étlap", "меню", "Kérem az étlapot.", "Меню, пожалуйста.", "étlapot"],
  [28, "desszert", "десерт", "Kérsz desszertet?", "Хочешь десерт?", "desszertet"],
  [28, "számla", "счёт", "Külön számlát kérünk.", "Нам отдельные счета.", "számlát"],
  [28, "előétel", "закуска", "Előételt kérek.", "Мне закуску, пожалуйста.", "Előételt"],
  [28, "köret", "гарнир", "Rizst kérek köretnek.", "Мне рис на гарнир.", "köretnek"],
  [29, "település", "населённый пункт", "Kis településen lakom.", "Я живу в небольшом населённом пункте.", "településen"],
  [30, "csizma", "сапоги", "Meleg csizmát keresek.", "Я ищу тёплые сапоги.", "csizmát"],
  [31, "éjszaka", "ночь", "Két éjszakára maradunk.", "Мы остаёмся на две ночи.", "éjszakára"],
  [31, "szállás", "жильё на время поездки", "Szállást keresünk.", "Мы ищем жильё.", "Szállást"],
  [31, "kétágyas szoba", "двухместный номер", "Kétágyas szobát kérek.", "Мне двухместный номер.", "Kétágyas szobát"],
  [31, "tartalmaz", "включать", "Az ár tartalmazza a reggelit.", "Цена включает завтрак.", "tartalmazza"],
  [31, "visszaigazolás", "подтверждение", "Megkaptam a visszaigazolást.", "Я получил(а) подтверждение.", "visszaigazolást"],
  [32, "ismerős", "знакомый", "Egy ismerőssel találkoztam.", "Я встретил(а) знакомого человека.", "ismerőssel"],
  [33, "magabiztos", "уверенный", "Magabiztosabb vagyok.", "Я увереннее.", "Magabiztosabb"],
  [33, "siker", "успех", "Örülök a sikernek.", "Я рад(а) успеху.", "sikernek"],
  [34, "könyvtár", "библиотека", "Könyvtárba járok.", "Я хожу в библиотеку.", "Könyvtárba"],
  [34, "kölcsönöz", "брать напрокат", "Könyvet kölcsönzök.", "Я беру книгу в библиотеке.", "kölcsönzök"],
  [34, "olvasójegy", "читательский билет", "Van olvasójegyem.", "У меня есть читательский билет.", "olvasójegyem"],
  [34, "visszahoz", "приносить обратно", "Holnap visszahozom a könyvet.", "Завтра я верну книгу.", "visszahozom"],
  [34, "hosszabbít", "продлевать", "Meghosszabbítom a határidőt.", "Я продлю срок.", "Meghosszabbítom"],
  [35, "esernyő", "зонт", "Viszek esernyőt.", "Я возьму зонт.", "esernyőt"],
  [35, "előrejelzés", "прогноз", "Megnézem az előrejelzést.", "Я посмотрю прогноз.", "előrejelzést"],
  [36, "költözik", "переезжать", "Új lakásba költözünk.", "Мы переезжаем в новую квартиру.", "költözünk"],
  [36, "doboz", "коробка", "A könyvek dobozban vannak.", "Книги в коробке.", "dobozban"],
  [36, "pakol", "укладывать вещи", "Egész délelőtt pakolunk.", "Мы укладываем вещи всё утро.", "pakolunk"],
  [37, "tanfolyam", "курсы", "Magyar tanfolyamra járok.", "Я хожу на курсы венгерского.", "tanfolyamra"],
  [37, "csoport", "группа", "Kis csoportban tanulunk.", "Мы учимся в маленькой группе.", "csoportban"],
  [37, "jelentkezik", "записываться", "Jelentkezem a tanfolyamra.", "Я записываюсь на курсы.", "Jelentkezem"],
  [37, "órarend", "расписание занятий", "Megnézem az órarendet.", "Я посмотрю расписание.", "órarendet"],
  [38, "ajándék", "подарок", "Ajándékot választok.", "Я выбираю подарок.", "Ajándékot"],
  [38, "születésnap", "день рождения", "Holnap van a születésnapja.", "Завтра его день рождения.", "születésnapja"],
  [38, "választ", "выбирать", "Egy könyvet választok.", "Я выбираю книгу.", "választok"],
  [38, "csomagol", "упаковывать", "Becsomagolom az ajándékot.", "Я упакую подарок.", "Becsomagolom"],
  [38, "átad", "вручать", "Este átadom az ajándékot.", "Вечером я вручу подарок.", "átadom"],
  [39, "úszik", "плавать", "Jól úszom.", "Я хорошо плаваю.", "úszom"],
  [39, "fut", "бегать", "Reggel futok.", "Утром я бегаю.", "futok"],
  [39, "edzés", "тренировка", "Ma edzésre megyek.", "Сегодня я иду на тренировку.", "edzésre"],
  [39, "tagság", "членство", "Van tagságom.", "У меня есть членство.", "tagságom"],
  [39, "kezd", "начинать", "Most kezdek sportolni.", "Я сейчас начинаю заниматься спортом.", "kezdek"],
  [40, "sarok", "угол", "A sarkon van egy bolt.", "На углу есть магазин.", "sarkon"],
  [40, "kereszteződés", "перекрёсток", "A kereszteződésnél fordulj!", "Поверни на перекрёстке!", "kereszteződésnél"],
  [40, "átmegy", "переходить", "Átmegyek az úton.", "Я перехожу дорогу.", "Átmegyek"],
  [41, "üzenet", "сообщение", "Üzenetet hagyok.", "Я оставлю сообщение.", "Üzenetet"],
  [41, "visszahív", "перезванивать", "Később visszahívlak.", "Я перезвоню тебе позже.", "visszahívlak"],
  [41, "elér", "дозвониться", "Nem érem el Annát.", "Я не могу дозвониться до Анны.", "érem"],
  [41, "átad", "передавать", "Átadom az üzenetet.", "Я передам сообщение.", "Átadom"],
  [41, "kér", "просить", "Segítséget kérek.", "Я прошу помощи.", "kérek"],
  [42, "csend", "тишина", "Csendet kérünk.", "Просим соблюдать тишину.", "Csendet"],
  [42, "szabály", "правило", "Ismerem a szabályt.", "Я знаю правило.", "szabályt"],
  [42, "megenged", "разрешать", "A szabály ezt megengedi.", "Правило это разрешает.", "megengedi"],
  [43, "rendelés", "заказ", "Megnézem a rendelést.", "Я проверю заказ.", "rendelést"],
  [43, "értesítés", "уведомление", "Értesítést kaptam.", "Я получил(а) уведомление.", "Értesítést"],
  [44, "szomszéd", "сосед", "Ismerem a szomszédomat.", "Я знаю своего соседа.", "szomszédomat"],
  [44, "segítség", "помощь", "Köszönöm a segítséget.", "Спасибо за помощь.", "segítséget"],
  [44, "kölcsönad", "давать на время", "Kölcsönadom a létrát.", "Я дам лестницу на время.", "Kölcsönadom"],
  [44, "egymás", "друг друга", "Segítünk egymásnak.", "Мы помогаем друг другу.", "egymásnak"],
  [44, "visszaad", "возвращать", "Este visszaadom.", "Вечером я верну.", "visszaadom"],
  [45, "szervez", "организовывать", "Programot szervezünk.", "Мы организуем мероприятие.", "szervezünk"],
  [45, "megold", "решать", "Megoldottuk a problémát.", "Мы решили проблему.", "Megoldottuk"],
  [45, "gyakorol", "практиковать", "Mindennap gyakorlok.", "Я практикуюсь каждый день.", "gyakorlok"],
  [45, "cél", "цель", "Van egy célom.", "У меня есть цель.", "célom"]
 ];
 const byId = new Map(rows.map(([lesson,head,ru,example,translation,form])=>[
  'book:A2:'+lesson+':word:'+head,{head,ru,example,translation,form}
 ]));
 // The integrator's #60 corrected the Russian floor numbering for this assessed card.
 // Accept only this exact, teacher-reviewed pair together; old saved tasks still match the original.
 const reviewedTranslationPairs=new Map([
  ['book:A2:1:word:emelet',{
   ru:'этаж (венгерская нумерация: földszint — первый этаж; első emelet — второй этаж по российскому счёту)',
   translation:'Мы живём на четвёртом этаже.'
  }]
 ]);
 const letterOrMark = c=>typeof c==='string'&&/[\p{L}\p{M}]/u.test(c);
 function variant(id,task,step){
  if(step<3||!task?.context)return null;
  const row=byId.get(id);
  if(!row||task.prompt!==row.head||task.context.example!==row.example)return null;
  const corrected=reviewedTranslationPairs.get(id);
  const oldPair=task.answer===row.ru&&task.context.translation===row.translation;
  const newPair=corrected&&task.answer===corrected.ru&&task.context.translation===corrected.translation;
  if(!oldPair&&!newPair)return null;
  const approved=newPair?corrected:row;
  const index=row.example.indexOf(row.form),end=index+row.form.length;
  if(index<0||row.example.indexOf(row.form,end)!==-1||
     letterOrMark(row.example[index-1])||letterOrMark(row.example[end]))return null;
  const blank=row.example.slice(0,index)+'_____'+row.example.slice(end);
  if(!/[\p{L}]/u.test(blank))return null;
  return {...task,prompt:blank,answer:row.form,choices:[],accept:[row.form],
   instruction:'Восстановите пропущенную форму в знакомом предложении. Значение слова: '+approved.ru+'. Это не проверка свободного перевода.',
   translation:approved.translation,hint:row.example+' — '+approved.translation,contextExercise:true};
 }
 return Object.freeze({variant, size:byId.size});
})();

// A2 core lessons: original short reading practice, independent of the recorded dialogues.
// The shared renderer's SHA-pinned A2-only integration recipe enables these three stable keys.
(()=>{
 const coreReadings={
  "core-1":{
   "lines":[
    ["Péter holnap délután szeretne Annával találkozni.","Петер хотел бы встретиться с Анной завтра днём."],
    ["Anna azonban ötig dolgozik.","Но Анна работает до пяти."],
    ["Üzenetet küld Péternek: hatkor ráér.","Она отправляет Петеру сообщение: в шесть она свободна."],
    ["Péter azt javasolja, hogy a park előtt találkozzanak.","Петер предлагает встретиться перед парком."],
    ["Anna válaszol, hogy neki is jó ez a hely.","Анна отвечает, что ей тоже подходит это место."]
   ],
   "q":"Когда и где они договорились встретиться?",
   "options":["В пять перед парком.","В шесть перед парком.","В шесть на работе."],
   "answer":1,
   "explanation":"Анна работает до пяти и свободна в шесть; Петер предложил встретиться перед парком, а Анна согласилась."
  },
  "core-2":{
   "lines":[
    ["Irina új lakásba költözik.","Ирина переезжает в новую квартиру."],
    ["A régi lakásban még sok doboz van.","В старой квартире ещё много коробок."],
    ["Az új lakás a második emeleten van, de a lift ma nem működik.","Новая квартира находится на втором этаже по венгерскому счёту (на третьем по российскому), но сегодня лифт не работает."],
    ["Irina a szomszédjával a lépcsőn viszi fel a dobozokat.","Ирина с соседом поднимает коробки по лестнице."],
    ["Este már az új lakásban alszik.","Вечером она уже будет спать в новой квартире."]
   ],
   "q":"Почему Ирина с соседом несёт коробки по лестнице?",
   "options":["Потому что квартира на первом этаже по российскому счёту.","Потому что все коробки уже в новой квартире.","Потому что лифт сегодня не работает."],
   "answer":2,
   "explanation":"В тексте сказано: a lift ma nem működik. Поэтому коробки поднимают по лестнице."
  },
  "core-3":{
   "lines":[
    ["Andrej tegnap reggel korán érkezett a munkahelyére, és délig dolgozott.","Андрей вчера утром рано пришёл на работу и работал до обеда."],
    ["Délután vásárolt, este pedig otthon olvasott.","Днём он делал покупки, а вечером читал дома."],
    ["Ma nem dolgozik.","Сегодня он не работает."],
    ["Délelőtt magyarul tanul, délután a barátjával sétál.","До обеда он учит венгерский, а днём гуляет с другом."],
    ["Este otthon vacsoráznak.","Вечером они ужинают дома."]
   ],
   "q":"Что Андрей делал вчера, а не сегодня?",
   "options":["Работал и делал покупки.","Учил венгерский и гулял с другом.","Гулял с другом и ужинал дома."],
   "answer":0,
   "explanation":"Tegnap — вчера: dolgozott, vásárolt, olvasott. Ma — сегодня: tanul, sétál; вечером они ужинают."
  }
 };
 for(const [id,reading] of Object.entries(coreReadings)){
  if(window.A2IndependentReading[id])throw new Error("A2 core reading conflict: "+id);
  window.A2IndependentReading[id]=reading;
 }
})();
