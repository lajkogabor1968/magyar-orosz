/* B2: support a position, qualify evidence, offer a workable compromise. */
(() => {
 'use strict';
 const scenarios=[
  ['hybrid','Договориться о гибридной работе','Различите уступку и возражение, а затем предложите команде пробный компромисс.',[
   ['Как признать плюс, но сохранить оговорку: «Хотя дома тише, лично проще согласовать спорные вопросы»?',null,['Bár otthon csendesebb, a vitás kérdéseket személyesen könnyebb egyeztetni.','Mivel otthon csendesebb, a vitás kérdéseket személyesen könnyebb egyeztetni.','Otthon csak akkor csendesebb, ha a vitás kérdéseket személyesen egyeztetjük.'],0,'Bár вводит уступку («хотя»): первое не отменяет второго. Mivel — «поскольку», а csak akkor, ha — «только если».'],
   ['Что команда предлагает на пробный месяц?','Azt javasoljuk, hogy két napot együtt töltsünk az irodában, a többi napon pedig mindenki maga dönthessen.', ['Два дня вместе в офисе, остальные дни каждый выбирает сам.','Два дня дома обязательно, остальные дни в офисе.','Два сотрудника смогут работать дома, а остальные в офисе.'],0,'Két napot együtt … az irodában — два дня вместе в офисе. A többi napon — в оставшиеся дни; maga dönthessen — чтобы можно было решать самому.'],
   ['Как согласиться при условии, что через месяц решение пересмотрят?',null,['Elfogadom, feltéve, hogy egy hónap múlva felülvizsgáljuk.','Elfogadom, annak ellenére, hogy egy hónap múlva felülvizsgáljuk.','Elfogadom, ezért nem kell felülvizsgálnunk.'],0,'Feltéve, hogy — «при условии, что». Annak ellenére, hogy — «несмотря на то, что»; поэтому условие исчезает.'],
   ['Послушайте коллегу. Как он распределяет рабочие дни?',null,['Дважды в неделю ездит в город, в остальные дни работает дома.','Дважды в неделю работает дома, в остальные дни ездит в город.','Ездит в город дважды в месяц.'],0,'Hetente kétszer — два раза в неделю. A többi napon — в остальные дни; otthonról dolgozom — работаю из дома.'],
   ['Напишите один компромисс: «Предлагаю попробовать это в течение месяца».',null,['Azt javaslom, hogy egy hónapig próbáljuk ki.',''],0,'Azt javaslom, hogy … — «предлагаю, чтобы …». Egy hónapig — длительность. Egy hónap múlva — через месяц, не «в течение месяца».']
  ]],
  ['source-check','Проверить новость перед пересылкой','Отделите утверждение от подтверждения и объясните, когда новости можно доверять.',[
   ['Как осторожно сказать: «Пока не подтверждено, что мероприятие отменили»?',null,['Egyelőre nem erősítették meg, hogy elmarad a program.','Már megerősítették, hogy elmarad a program.','Biztosan nem marad el a program.'],0,'Egyelőre nem erősítették meg — «пока не подтвердили». Отсутствие подтверждения не доказывает, что мероприятие состоится.'],
   ['Какой вывод следует из сообщения?','A bejegyzést sokan megosztották, ettől azonban még nem lett hitelesebb.', ['Много пересылок не делает сообщение достовернее.','Достоверность доказана количеством пересылок.','Никто больше не делился сообщением.'],0,'Ettől azonban még nem … — «но от этого ещё не …». Популярность не равна подтверждению.'],
   ['В каком варианте отложено решение: «Перешлю новость, только если организаторы подтвердят её»?',null,['Csak akkor továbbítom a hírt, ha a szervezők megerősítik.','Akkor is továbbítom a hírt, ha a szervezők nem erősítik meg.','Azért továbbítom a hírt, mert a szervezők még nem erősítették meg.'],0,'Csak akkor …, ha … — «только если». Akkor is …, ha … — «даже если», а azért …, mert … указывает на причину.'],
   ['Послушайте вопрос коллеги. Какой ответ лучше всего ему подходит?',null,['Найти актуальное сообщение самого организатора.','Посмотреть, какой пост набрал больше лайков.','Сверить два перепоста без ссылки на организатора.'],0,'Вопрос о том, какой источник надёжнее для проверки отмены. Актуальное сообщение организатора — первичный источник для этого решения.'],
   ['Напишите: «Сначала я проверю источник, затем перешлю новость».',null,['Előbb ellenőrzöm a forrást, aztán továbbítom a hírt.',''],0,'Előbb …, aztán … задаёт порядок действий. Ellenőrzöm és továbbítom — формы с определёнными дополнениями: a forrást, a hírt.']
  ]],
  ['travel-compromise','Выбрать транспорт для поездки','Сравните удобство и ограничения, затем предложите вариант для разных условий.',[
   ['Как назвать поезд более удобным, не умалчивая о пересадке?',null,['A vonat kényelmesebb, viszont át kell szállnunk.','A vonat azért kényelmesebb, mert át kell szállnunk.','A vonat kényelmesebb, tehát nem kell átszállnunk.'],0,'Viszont сопоставляет преимущество и недостаток. Mert делает пересадку причиной удобства, а tehát — выводом, которого в исходной фразе нет.'],
   ['Какой компромисс предлагает человек?','Ha jó az idő, inkább vonattal menjünk; rossz idő esetén viszont szóba jöhet az autó.', ['В хорошую погоду выбрать поезд, а в плохую рассмотреть машину.','Всегда ехать на машине, даже если погода хорошая.','В плохую погоду выбрать поезд, а в хорошую — машину.'],0,'Rossz idő esetén — «в случае плохой погоды». Szóba jöhet — вариант можно рассмотреть, а не нужно выбрать обязательно.'],
   ['Как сказать «Даже если билет дороже, всё равно поедем поездом»?',null,['Akkor is vonattal megyünk, ha drágább a jegy.','Csak akkor megyünk vonattal, ha drágább a jegy.','Mivel drágább a jegy, ezért nem megyünk vonattal.'],0,'Akkor is …, ha … означает, что решение не меняется даже при условии. Csak akkor …, ha …, наоборот, делает условие обязательным.'],
   ['Послушайте. Какие два довода приводят в пользу поезда?',null,['Он удобнее и не нужно искать парковку.','Он дешевле и отправляется раньше.','Можно взять велосипед и не нужно пересаживаться.'],0,'Упомянуты kényelmesebb — «удобнее» и nem kell parkolóhelyet keresnünk — «не нужно искать парковку». О цене, велосипеде и пересадках речи нет.'],
   ['Напишите: «Если поезд опоздает, поедем на автобусе».',null,['Ha késik a vonat, busszal megyünk.',''],0,'Ha вводит возможное условие. Busszal — «на автобусе» как способ передвижения; buszra означает направление «на автобус».']
  ]]
 ];
 const prep={
  hybrid:[['Bár otthon csendesebb, személyesen könnyebb egyeztetni.','Хотя дома тише, лично проще договориться.'],['Elfogadom, feltéve, hogy felülvizsgáljuk.','Я согласен / согласна при условии, что мы это пересмотрим.'],['Egy hónapig próbáljuk ki.','Попробуем в течение месяца.']],
  'source-check':[['Egyelőre nem erősítették meg a hírt.','Пока новость не подтвердили.'],['Előbb ellenőrizzük a forrást.','Сначала проверим источник.'],['Ettől még nem lesz hitelesebb.','От этого достовернее не станет.']],
  'travel-compromise':[['A vonat kényelmesebb, viszont át kell szállnunk.','Поезд удобнее, но нужна пересадка.'],['Rossz idő esetén szóba jöhet az autó.','В плохую погоду можно рассмотреть машину.'],['Akkor is vonattal megyünk, ha drágább a jegy.','Даже если билет дороже, мы поедем поездом.']]
 };
 const rich={
  'hybrid:4':{type:'listen',source:'Hetente kétszer beutazom a városba, a többi napon otthonról dolgozom.',file:'audio/elevenlabs/51eebbe658dadbcce3b322167c47646a.mp3'},
  'hybrid:5':{type:'write',accept:['Azt javaslom, hogy egy hónapig próbáljuk ki.','Javaslom, hogy egy hónapig próbáljuk ki.','Azt javaslom, hogy próbáljuk ki egy hónapig.','Javaslom, hogy próbáljuk ki egy hónapig.','Szerintem próbáljuk ki egy hónapig.','Azt javaslom, hogy egy hónapra próbáljuk ki.','Próbáljuk ki egy hónapig.']},
  'source-check:4':{type:'listen',source:'Melyik forrás hitelesebb egy elmaradó iskolai program ellenőrzésére?',file:'audio/elevenlabs/bbf6bf39f91686d933060f49a7a2330d.mp3'},
  'source-check:5':{type:'write',accept:['Előbb ellenőrzöm a forrást, aztán továbbítom a hírt.','Először ellenőrzöm a forrást, aztán továbbítom a hírt.','Először ellenőrzöm a forrást, majd továbbítom a hírt.','Előbb ellenőrzöm a forrást, utána továbbítom a hírt.','Előbb ellenőrzöm a forrást, aztán továbbküldöm a hírt.','Először ellenőrzöm a forrást, majd továbbküldöm a hírt.']},
  'travel-compromise:4':{type:'listen',source:'Vonattal szeretnénk utazni, mert így kényelmesebb, és nem kell parkolóhelyet keresnünk.',file:'audio/elevenlabs/a5748f2e407a4973b41305b92bb5b32b.mp3'},
  'travel-compromise:5':{type:'write',accept:['Ha késik a vonat, busszal megyünk.','Ha a vonat késik, busszal megyünk.','Ha késik a vonat, akkor busszal megyünk.','Ha a vonat késik, akkor busszal megyünk.','Ha késik a vonat, busszal utazunk.','Busszal megyünk, ha késik a vonat.','Busszal megyünk, ha a vonat késik.']}
 };
 const translations={
  'Azt javasoljuk, hogy két napot együtt töltsünk az irodában, a többi napon pedig mindenki maga dönthessen.':'Мы предлагаем два дня проводить вместе в офисе, а в остальные дни дать каждому возможность решать самому.',
  'Hetente kétszer beutazom a városba, a többi napon otthonról dolgozom.':'Дважды в неделю я езжу в город, а в остальные дни работаю из дома.',
  'A bejegyzést sokan megosztották, ettől azonban még nem lett hitelesebb.':'Многие поделились публикацией, но от этого она не стала достовернее.',
  'Melyik forrás hitelesebb egy elmaradó iskolai program ellenőrzésére?':'Какой источник надёжнее, чтобы проверить информацию об отмене школьного мероприятия?',
  'Ha jó az idő, inkább vonattal menjünk; rossz idő esetén viszont szóba jöhet az autó.':'Если погода хорошая, лучше поехать поездом, а в плохую можно рассмотреть машину.',
  'Vonattal szeretnénk utazni, mert így kényelmesebb, és nem kell parkolóhelyet keresnünk.':'Мы хотели бы поехать поездом, потому что так удобнее и не нужно искать место для парковки.'
 };
 const why={
  'hybrid:1':{1:'Mivel делает тихую обстановку причиной. В исходной мысли её признают, но добавляют контраргумент, поэтому нужно bár.',2:'Csak akkor, ha значит «только если». Здесь тишина дома не зависит от того, где обсуждают спор.'},
  'hybrid:3':{1:'Annak ellenére, hogy значит «несмотря на то что». Для обязательного условия нужен оборот feltéve, hogy.',2:'Ezért значит «поэтому». Здесь пересмотр — условие принятия, а не вывод, что пересмотр не нужен.'},
  'source-check:1':{1:'Már megerősítették сообщает о подтверждении. Здесь нужно egyelőre nem — «пока не».',2:'Отсутствие подтверждения отмены не позволяет уверенно заявить, что мероприятие состоится.'},
  'source-check:4:v2':{1:'Лайки показывают популярность, а не источник сведений. Ищем актуальное подтверждение у организатора.',2:'Два перепоста иногда идут от одного источника. Нужна актуальная информация самого организатора.'},
  'travel-compromise:1':{1:'Mert приписывает удобство пересадке. Чтобы признать отдельный недостаток, используйте viszont.',2:'Tehát вводит вывод. Тот факт, что поезд удобнее, не означает отсутствия пересадки.'},
  'travel-compromise:3':{1:'Csak akkor делает дорогой билет условием. Тогда как akkor is, ha значит «даже если».'}
 };
 window.TanmuhelyB2Five={scenarios,prep,rich,translations,why,demoId:'hybrid',demoTitle:'Пробный урок: гибридная работа'};
})();
