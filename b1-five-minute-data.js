/* B1: make a request, justify it and agree on a solution. Stable IDs and matched recordings. */
(() => {
 'use strict';
 const scenarios=[
  ['tap-repair','Ремонт в съёмной квартире','Сообщите владельцу о протечке и договоритесь о мастере.',[
   ['Как вежливо спросить владельца: «Не могли бы вы вызвать мастера?»',null,['Tudna szerelőt hívni?','Tudok szerelőt hívni.','Hívott már szerelőt?'],0,'Tudna …? — вежливое «не могли бы вы …?». Tudok — «я могу»; hívott már? спрашивает, было ли действие раньше.'],
   ['Что сообщает жилец?','Már elzártam a vizet, de a csap még mindig csöpög.',['Я уже перекрыл(а) воду, но кран всё ещё капает.','Я ещё не перекрыл(а) воду, но кран перестал капать.','Я уже вызвал(а) мастера, и кран больше не капает.'],0,'Már означает «уже», még mindig — «всё ещё». De показывает, что действие пока не решило проблему.'],
   ['Вы дома только после шести. Как предложить мастеру прийти после шести?',null,['Megoldható lenne, hogy hat után jöjjön?','Megoldható lenne, hogy hat előtt jöjjön?','Megoldható lenne, hogy hatra ideérjen?'],0,'Hat után — после шести. Hat előtt — до шести, hatra — к шести. Lenne смягчает предложение.'],
   ['Послушайте ответ жильца. Почему он попросил прислать мастера?',null,['Потому что капает кран.','Потому что нет горячей воды.','Потому что не работает отопление.'],0,'Azért, mert … — «потому что …». Csöpög a csap — «капает кран».'],
   ['Напишите владельцу вежливый вопрос: «Не могли бы вы вызвать мастера?»',null,['Tudna szerelőt hívni?',''],0,'Tudna szerelőt hívni? — короткая нейтральная просьба. Legyen szíves szerelőt hívni — тоже вежливый вариант.']
  ]],
  ['shop-return','Возврат покупки','Объясните, почему хотите вернуть вещь, и уточните условия.',[
   ['Как начать разговор вежливо: «Я хотел(а) бы вернуть эту куртку»?',null,['Szeretném visszavinni ezt a kabátot.','Szeretném felpróbálni ezt a kabátot.','Szeretnék venni egy kabátot.'],0,'Visszavinni — отнести обратно; felpróbálni — примерить; venni — купить. С определённым ezt a kabátot употребляем szeretném.'],
   ['Почему покупатель просит обмен?','A cipzár már az első próbánál elromlott, ezért inkább cserét szeretnék.',['Молния сломалась уже при первой примерке.','Куртка оказалась слишком большой.','Покупатель потерял чек.'],0,'Cipzár — молния; elromlott — сломалась; ezért — «поэтому». Здесь выражена причина обмена, а не размер или потеря чека.'],
   ['Если деньги не вернут, как предложить обмен в качестве альтернативы?',null,['Ha nem tudják visszaadni a pénzt, cserét szeretnék kérni.','Mivel nem szeretnék cserét, felpróbálhatom?','Akkor is cserét kérek, ha visszaadják a pénzt.'],0,'Ha … — «если …»: обмен предлагается при одном условии. Akkor is …, ha … — «даже если», это другой смысл.'],
   ['Что, по словам продавца, нужно для возврата куртки в этой ситуации?',null,['Принести в течение 30 дней, иметь чек и не носить куртку.','Принести спустя 30 дней только с этикеткой.','Достаточно принести чек в любое время.'],0,'Belül — «в течение», ha вводит условия. Немаловажно и отрицание nem hordtam: «я её не носил(а)». Это слова продавца в диалоге, не общее правило возврата.'],
   ['Вежливо спросите: «Могу ли я вернуть эту куртку?»',null,['Visszavihetem ezt a kabátot?',''],0,'Visszavihetem …? — «могу ли я вернуть …?». Lehet … visszavinni? — другой естественный способ спросить о возможности.']
  ]],
  ['shift-swap','Обмен сменами','Объясните коллеге причину и уточните, кто согласует обмен.',[
   ['Как вежливо спросить коллегу: «Мы могли бы поменяться сменами?»',null,['Tudnánk műszakot cserélni?','Tegnap műszakot cseréltünk.','Mikor kezdődik a műszak?'],0,'Tudnánk — «мы могли бы». Cseréltünk сообщает о прошлом, а mikor kezdődik спрашивает время начала.'],
   ['Почему сотруднику нужно уйти раньше?','Korábban kell elmennem, mert a gyerekemért megyek az óvodába.',['Он должен забрать ребёнка из детского сада.','Ему нужно раньше открыть детский сад.','Ребёнок сам придёт к нему на работу.'],0,'A gyerekemért означает цель: «за своим ребёнком». Óvodába — направление «в детский сад». Mert вводит причину.'],
   ['Коллега согласен. Как сказать «Попросим руководителя смены одобрить обмен»?',null,['Megkérjük a műszakvezetőt, hogy hagyja jóvá a cserét.','A műszakvezető már jóváhagyta a cserét.','Megkérjük a kollégát, hogy kezdjen korábban.'],0,'Megkérjük …, hogy hagyja jóvá … — «попросим … одобрить …». Már jóváhagyta означало бы, что обмен уже одобрен.'],
   ['Что сделают, если Река успеет к шести?',null,['Попросят руководителя смены одобрить обмен.','Начнут смену раньше без согласования.','Отменят обмен, даже если Река придёт.'],0,'Ha … — «если». Hatra — «к шести», не «ровно в шесть». Дальше говорится о просьбе руководителю, а не о готовом решении.'],
   ['Вежливо спросите одного коллегу: «Ты мог(ла) бы поменяться со мной сменами?»',null,['Tudnál velem műszakot cserélni?',''],0,'Tudnál — «ты мог(ла) бы», velem — «со мной». Порядок velem и műszakot может меняться без потери основного смысла.']
  ]]
 ];
 const prep={
  'tap-repair':[['Tudna szerelőt hívni?','Не могли бы вы вызвать мастера?'],['Még mindig csöpög a csap.','Кран всё ещё капает.'],['Hat után otthon vagyok.','После шести я дома.']],
  'shop-return':[['Szeretném visszavinni ezt a kabátot.','Я хотел(а) бы вернуть эту куртку.'],['Megvan a blokk.','Чек у меня.'],['Cserét szeretnék.','Я хотел(а) бы обменять покупку.']],
  'shift-swap':[['Tudnánk műszakot cserélni?','Мы могли бы поменяться сменами?'],['Korábban kell elmennem.','Мне нужно уйти раньше.'],['Jóvá kell hagyni a cserét.','Обмен нужно одобрить.']]
 };
 const rich={
  'tap-repair:4':{type:'listen',source:'Azért, mert csöpög a csap.',file:'audio/elevenlabs/21d1f7bcb0ba61f4bb16531e793e7640.mp3'},
  'tap-repair:5':{type:'write',accept:['Tudna szerelőt hívni?','Tudna hívni egy szerelőt?','Tudna egy szerelőt hívni?','Nem tudna szerelőt hívni?','Nem tudna hívni egy szerelőt?','Nem tudna egy szerelőt hívni?','Legyen szíves szerelőt hívni.','Legyen szíves hívjon szerelőt.','Kérem, hívjon szerelőt.','Megkérhetném, hogy hívjon szerelőt?','Lenne szíves szerelőt hívni?']},
  'shop-return:4':{type:'listen',source:'Az eladó szerint harminc napon belül visszavihetem, ha megvan a blokk és a kabátot nem hordtam.',file:'audio/elevenlabs/0260a8693e873b2bf12503fb22298773.mp3'},
  'shop-return:5':{type:'write',accept:['Visszavihetem ezt a kabátot?','Ezt a kabátot visszavihetem?','Vissza tudom vinni ezt a kabátot?','Visszahozhatom ezt a kabátot?','Visszaadhatom ezt a kabátot?','Lehet ezt a kabátot visszavinni?','Lehet visszavinni ezt a kabátot?','Lehet ezt a kabátot visszahozni?','Szeretném megkérdezni, hogy visszavihetem-e ezt a kabátot.']},
  'shift-swap:4':{type:'listen',source:'Ha Réka hatra odaér, megkérjük a műszakvezetőt, hogy hagyja jóvá a cserét.',file:'audio/elevenlabs/1e129c583b7cc5289a7e3d3bfd20a41f.mp3'},
  'shift-swap:5':{type:'write',accept:['Tudnál velem műszakot cserélni?','Tudnál műszakot cserélni velem?','Tudnál cserélni velem műszakot?','Tudnál velem cserélni műszakot?','Cserélnél velem műszakot?','Cserélnél műszakot velem?','Nem tudnál velem műszakot cserélni?','Nem cserélnél velem műszakot?','El tudnánk cserélni a műszakunkat?','Nem tudnánk műszakot cserélni?']}
 };
 const translations={
  'Már elzártam a vizet, de a csap még mindig csöpög.':'Я уже перекрыл(а) воду, но кран всё ещё капает.',
  'Azért, mert csöpög a csap.':'Потому что капает кран.',
  'A cipzár már az első próbánál elromlott, ezért inkább cserét szeretnék.':'Молния сломалась ещё при первой примерке, поэтому я предпочёл(ла) бы обмен.',
  'Az eladó szerint harminc napon belül visszavihetem, ha megvan a blokk és a kabátot nem hordtam.':'По словам продавца, я могу вернуть куртку в течение тридцати дней, если у меня есть чек и я её не носил(а).',
  'Korábban kell elmennem, mert a gyerekemért megyek az óvodába.':'Мне нужно уйти раньше, потому что я иду в детский сад за ребёнком.',
  'Ha Réka hatra odaér, megkérjük a műszakvezetőt, hogy hagyja jóvá a cserét.':'Если Река успеет к шести, мы попросим руководителя смены одобрить обмен.'
 };
 const why={
  'tap-repair:1':{1:'Tudok … — утверждение «я могу …». Чтобы вежливо попросить собеседника, начните с Tudna …?',2:'Hívott már …? спрашивает «вы уже вызвали?». Для новой просьбы подходит Tudna … hívni?'},
  'tap-repair:3':{1:'Hat előtt — до шести. Нужен предлог után после числа: hat után.',2:'Hatra — к шести, то есть к заданному сроку. Здесь вы предлагаете время после шести.'},
  'shop-return:1':{1:'Felpróbálni значит «примерить». Для возврата используйте visszavinni или visszahozni.',2:'Venni — купить. Здесь предмет уже у покупателя: ezt a kabátot szeretném visszavinni.'},
  'shop-return:4:v2':{1:'Harminc napon belül — в течение 30 дней. Продавец просит чек (blokk), а не только этикетку.',2:'В реплике три условия: срок в 30 дней, чек и куртка не была в носке.'},
  'shift-swap:1':{1:'Cseréltünk — прошедшее время. Чтобы предложить обмен сейчас, используйте tudnánk … cserélni?',2:'Mikor начинается вопрос «когда?». Здесь надо предложить обмен: tudnánk műszakot cserélni?'},
  'shift-swap:4:v2':{1:'Megkérjük a műszakvezetőt — «попросим руководителя смены». Обмен пока не согласован.',2:'В реплике ha вводит условие, при котором попросят одобрить обмен, а не отменить его.'}
 };
 window.TanmuhelyB1Five={scenarios,prep,rich,translations,why,demoId:'tap-repair',demoTitle:'Пробный урок: ремонт в квартире'};
})();
