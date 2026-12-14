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
  return units;
})();
