/* A2 five-minute missions: stable IDs, Russian contrastive explanations, existing Hungarian recordings. */
(() => {
 'use strict';
 const scenarios=[
  ['parcel','В пункте выдачи','Уточните, зачем вы пришли, от кого уведомление и где забрать посылку.',[
   ['Вы пришли за посылкой. Как сказать «Я пришёл / пришла за посылкой»?',null,['A csomagért jöttem.','A csomagból jöttem.','A csomagnak jöttem.'],0,'-ért отвечает на вопрос «за чем? с какой целью?»: a csomagért — «за посылкой». -ból обозначает движение изнутри.'],
   ['Что означает реплика?','Az értesítőt a feladótól kaptam.',['Я получил(а) уведомление от отправителя.','Я отправил(а) уведомление отправителю.','Я получил(а) уведомление в пункте выдачи.'],0,'Feladó — отправитель. Окончание -tól/-től показывает источник: a feladótól — «от отправителя».'],
   ['Вы уже в пункте выдачи. Как сообщить: «Я в пункте выдачи»?',null,['A csomagponton vagyok.','A csomagpontra megyek.','A csomagpontról jövök.'],0,'Csomagponton отвечает на «где?». Csomagpontra — «куда?», csomagpontról — «откуда?». Венгерские окончания здесь различают три направления.'],
   ['Что покупатель говорит сотруднику?',null,['Я хотел(а) бы забрать посылку.','Я хотел(а) бы отправить посылку.','Я ищу пункт выдачи.'],0,'Átvenni — «получить, забрать». Feladni — «отправить». Csomagot — форма слова csomag с окончанием прямого дополнения.'],
   ['Напишите: «Я пришёл / пришла за посылкой».',null,['A csomagért jöttem.',''],0,'A csomagért jöttem. Сравните: a csomagért — «за посылкой», a csomaggal — «с посылкой».']
  ]],
  ['move-visit','Перенос записи','Сообщите, почему не можете прийти, и предложите другой день.',[
   ['Как сказать «Во вторник я не могу прийти»?',null,['Kedden nem tudok elmenni.','Keddkor nem tudok elmenni.','Kedden nem tudsz elmenni.'],0,'Kedden — «во вторник»: для дней недели употребляются формы с -n/-on/-en/-ön. -kor обозначает час: tízkor — «в десять». Tudok — «я могу».'],
   ['Что предлагает собеседник?','Áttehetnénk az időpontot szerdára?',['Перенести запись на среду.','Прийти в среду к врачу без записи.','Отменить запись без переноса.'],0,'Szerdára — «на среду»: это новый день, на который переносится запись. Szerdán — «в среду», когда что-то происходит.'],
   ['Как сказать «В среду в десять мне подходит»?',null,['Szerdán tízkor nekem jó.','Szerdára tízen nekem jó.','Szerdakor tízben nekem jó.'],0,'Szerdán — день, tízkor — точное время. В русском оба часто передаются предлогом «в», а в венгерском окончания различаются.'],
   ['Почему человек не может прийти во вторник?',null,['Потому что работает.','Потому что приём перенесли.','Потому что не знает адреса.'],0,'Mert dolgozom — «потому что я работаю». Окончание -om уже указывает на «я».'],
   ['Напишите: «В среду в десять мне подходит».',null,['Szerdán tízkor nekem jó.',''],0,'Szerdán отвечает на «в какой день?», tízkor — «во сколько?». Nekem jó — «мне подходит».']
  ]],
  ['new-home','Переезд','Скажите, куда переезжаете, где живёте и откуда забираете вещи.',[
   ['Как сказать «Мы переезжаем в новую квартиру»?',null,['Új lakásba költözünk.','Új lakásban lakunk.','Új lakásból költözünk el.'],0,'Lakásba — «в квартиру», направление. Lakásban — «в квартире», место. Lakásból — «из квартиры», исходная точка.'],
   ['Откуда забирают вещи?','A dobozokat a régi lakásból hozzuk el.',['Из старой квартиры.','В старую квартиру.','С улицы в старую квартиру.'],0,'Lakásból — «из квартиры». Глагол elhozzuk здесь значит «забираем, привозим оттуда».'],
   ['Как сказать «Мы уже живём в новой квартире»?',null,['Már az új lakásban lakunk.','Már az új lakásba költözünk.','Már az új lakásból jövünk.'],0,'Lakunk описывает место проживания, поэтому lakásban. Для направления используют lakásba, для исходной точки — lakásból.'],
   ['Куда и когда переезжает семья?',null,['В новую квартиру в следующем месяце.','Из новой квартиры в следующем месяце.','В новую квартиру в этом месяце.'],0,'Jövő hónapban — «в следующем месяце». Új lakásba — «в новую квартиру»: -ba обозначает направление.'],
   ['Напишите: «Мы уже живём в новой квартире».',null,['Már az új lakásban lakunk.',''],0,'Már означает «уже», lakunk — «мы живём». Здесь нужно окончание места: lakásban, а не lakásba.']
  ]]
 ];
 const prep={
  parcel:[['A csomagért jöttem.','Я пришёл / пришла за посылкой.'],['A feladótól kaptam az értesítőt.','Я получил(а) уведомление от отправителя.'],['A csomagponton vagyok.','Я в пункте выдачи.']],
  'move-visit':[['Kedden nem tudok elmenni.','Во вторник я не могу прийти.'],['Áttehetnénk szerdára?','Можем перенести на среду?'],['Szerdán tízkor nekem jó.','В среду в десять мне подходит.']],
  'new-home':[['Új lakásba költözünk.','Мы переезжаем в новую квартиру.'],['A régi lakásból hozzuk el a dobozokat.','Мы забираем коробки из старой квартиры.'],['Már az új lakásban lakunk.','Мы уже живём в новой квартире.']]
 };
 const rich={
  'parcel:4':{type:'listen',source:'Szeretnék átvenni egy csomagot.',file:'audio/elevenlabs/b950ffa631037e45af32a56e45540ba5.mp3'},
  'parcel:5':{type:'write',accept:['A csomagért jöttem.','A csomagomért jöttem.','Azért jöttem, hogy átvegyem a csomagot.','Azért jöttem, hogy átvegyek egy csomagot.','Egy csomagért jöttem.','A csomagot szeretném átvenni.','Szeretném átvenni a csomagot.']},
  'move-visit:4':{type:'listen',source:'Kedden nem tudok elmenni, mert dolgozom.',file:'audio/elevenlabs/8ab1a1fead33ca49e03ed1d6c3333b82.mp3'},
  'move-visit:5':{type:'write',accept:['Szerdán tízkor nekem jó.','Nekem jó szerdán tízkor.','Szerdán tízkor jó nekem.','Szerdán tíz órakor jó nekem.','Szerdán tíz órakor nekem jó.','Szerdán 10-kor jó nekem.','Szerdán tízkor megfelel.','Megfelel szerdán tízkor.']},
  'new-home:4':{type:'listen',source:'A család jövő hónapban új lakásba költözik.',file:'audio/elevenlabs/9813835cb78b205b9e4c722cdba5a67e.mp3'},
  'new-home:5':{type:'write',accept:['Már az új lakásban lakunk.','Az új lakásban lakunk már.','Az új lakásban élünk már.','Már az új lakásban élünk.','Mi már az új lakásban lakunk.']}
 };
 const translations={
  'Az értesítőt a feladótól kaptam.':'Я получил(а) уведомление от отправителя.',
  'Szeretnék átvenni egy csomagot.':'Я хотел(а) бы забрать посылку.',
  'Áttehetnénk az időpontot szerdára?':'Можем перенести запись на среду?',
  'Kedden nem tudok elmenni, mert dolgozom.':'Во вторник я не могу прийти, потому что работаю.',
  'A dobozokat a régi lakásból hozzuk el.':'Мы забираем коробки из старой квартиры.',
  'A család jövő hónapban új lakásba költözik.':'В следующем месяце семья переезжает в новую квартиру.'
 };
 const why={
  'parcel:1':{1:'A csomagból буквально значит «из посылки». Цель визита выражается окончанием -ért.',2:'A csomagnak — «посылке, для посылки». Здесь нужен ответ «за чем?» — a csomagért.'},
  'parcel:3':{1:'Csomagpontra megyek — «я иду в пункт выдачи». Вы уже там: csomagponton vagyok.',2:'Csomagpontról jövök — «я иду из пункта выдачи». Для «где я?» нужно csomagponton.'},
  'move-visit:1':{1:'-kor используют для часов, например tízkor. Для вторника нужно kedden.',2:'Tudsz — «ты можешь». Говорите о себе: tudok.'},
  'move-visit:2':{1:'Áttehetnénk — «могли бы мы перенести». Это изменение записи, а не визит без записи.',2:'Szerdára указывает новый день. Если бы запись только отменяли, новой даты не было бы.'},
  'new-home:1':{1:'Lakásban lakunk означает, что мы уже живём в квартире. Переезд туда — lakásba költözünk.',2:'Lakásból обозначает выезд из квартиры. Новая квартира здесь цель переезда: lakásba.'},
  'new-home:4:v2':{1:'Вы услышали lakásba: это направление «в квартиру», не lakásból — «из квартиры».',2:'Jövő hónapban — «в следующем месяце». В этом месяце — ebben a hónapban.'}
 };
 window.TanmuhelyA2Five={scenarios,prep,rich,translations,why,demoId:'parcel',demoTitle:'Пробный урок: в пункте выдачи'};
})();
