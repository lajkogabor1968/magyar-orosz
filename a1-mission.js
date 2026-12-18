/* A1–B2 daily situational missions. Local first answers and recovery are separate evidence. */
(()=>{
'use strict';
const params=new URLSearchParams(location.search);
const requestedLevel=params.get('level');
const level=['A2','B1','B2'].includes(requestedLevel)?requestedLevel:'A1';
const config={A2:window.TanmuhelyA2Five,B1:window.TanmuhelyB1Five,B2:window.TanmuhelyB2Five}[level]||null;
const KEY='magyarorosz.'+level.toLowerCase()+'-daily-mission.v1', DAY=86400000;
const spacing=window.MissionSpacing;
const demoId=config?.demoId||'payment', demoTitle=config?.demoTitle||'Пробный урок: оплата в магазине';
const demo=params.get('demo')===demoId&&params.get('review')!=='1';
const missionUrl=(name,value)=>'a1-mission.html?'+(level!=='A1'?'level='+level+'&':'')+name+'='+value;
const scenarios=config?.scenarios||[["bureau","Бюро находок","Вы уточняете, что находится на стойке.",[["Вам показывают ключ. Спросите: «Что это?»",null,["Mi ez?","Ki ő?","Hogy van?"],0,"Mi ez? — «Что это?» О человеке спросили бы Ki ő?"],["Что означает реплика сотрудника?","Ez egy kulcs.",["Это ключ.","Это телефон.","Где ключ?"],0,"Kulcs — ключ. Ez egy … — «Это …»."],["Вы узнаёте свой телефон. Скажите: «Это мой телефон».",null,["Ez a telefonom.","Ez egy kulcs.","Ez a telefonod."],0,"Telefonom — «мой телефон», telefonod — «твой телефон»."],["Что ответить, если телефон не ваш?","Ez a telefonod?",["Nem, nem az enyém.","Igen, az enyém.","Jó reggelt!"],0,"Az enyém — «мой». Nem, nem az enyém. — «Нет, не мой»."],["Сотрудник вернул ваш телефон. Поблагодарите.",null,["Köszönöm szépen!","Elnézést!","Nem értem."],0,"Köszönöm szépen! — «Большое спасибо!»"]]],["neighbor","Встреча с соседом","Вы знакомитесь с соседом в подъезде.",[["Вечером вы встречаете незнакомого соседа. Поздоровайтесь вежливо.",null,["Jó estét kívánok!","Jó reggelt kívánok!","Viszontlátásra!"],0,"Jó estét kívánok! — «Добрый вечер!»"],["Что вас спрашивают?","Hogy hívják?",["Как вас зовут?","Как вы себя чувствуете?","Где вы живёте?"],0,"Hogy hívják? — вежливый вопрос об имени."],["Назовите своё имя: «Меня зовут Анна».",null,["Annának hívnak.","Annával megyek.","Anna itt lakik."],0,"Annának hívnak. — «Меня зовут Анна»."],["Сосед представился. Скажите: «Очень приятно!»",null,["Örülök, hogy megismerhetem.","Most hazamegyek.","Jó étvágyat!"],0,"Örülök, hogy megismerhetem. — вежливое «Рад(а) познакомиться»."],["Вы прощаетесь с соседом на «вы».",null,["Viszontlátásra!","Jó étvágyat!","Hogy hívják?"],0,"Viszontlátásra! — «До свидания!»"]]],["bakery","В пекарне","Вы покупаете одну булочку и уточняете цену.",[["Попросите одну булочку.",null,["Egy zsemlét kérek.","Egy kiflit kérek.","Két zsemlét kérek."],0,"Zsemle — круглая булочка; kérek — «я прошу». Здесь zsemle → zsemlét."],["Что спрашивает продавец?","Mást is kér?",["Хотите что-нибудь ещё?","Как вас зовут?","Сколько это стоит?"],0,"Mást is kér? — «Ещё что-нибудь?»"],["Больше ничего не нужно. Ответьте: «Нет, спасибо».",null,["Nem, köszönöm.","Igen, kérem.","Két zsemlét kérek."],0,"Nem, köszönöm. — «Нет, спасибо»."],["Уточните цену.",null,["Mennyibe kerül?","Mikor nyitnak?","Hol van a pékség?"],0,"Mennyibe kerül? — «Сколько это стоит?»"],["Что отвечает продавец?","Háromszáz forint.",["Триста форинтов.","Тридцать форинтов.","Три тысячи форинтов."],0,"Háromszáz — 300, harminc — 30, háromezer — 3000."]]],["bus","Поездка на автобусе","Вы ищете остановку и узнаёте, когда отправляется автобус.",[["Спросите, где автобусная остановка.",null,["Hol van a buszmegálló?","Hol van a mosdó?","Mikor indul a busz?"],0,"Buszmegálló — автобусная остановка. Hol van …? — «Где находится …?»"],["Что вас просят сделать?","Menjen egyenesen!",["Идите прямо!","Поверните направо!","Подождите здесь!"],0,"Egyenesen — «прямо». Menjen — вежливое «идите»."],["Спросите: «Когда отправляется автобус?»",null,["Mikor indul a busz?","Hol áll meg a busz?","Mennyibe kerül a jegy?"],0,"Mikor? — «когда?». Indul — «отправляется»."],["Что вам ответили?","A busz nyolckor indul.",["Автобус отправляется в восемь.","Автобус отправляется в девять.","Автобус уже ушёл."],0,"Nyolc — восемь, nyolckor — в восемь часов."],["Попросите один билет.",null,["Egy jegyet kérek.","Egy kávét kérek.","Két jegyet kérek."],0,"Jegy — билет. Egy jegyet kérek. — «Один билет, пожалуйста»."]]],["cafe","В кафе","Вы заказываете кофе и просите счёт.",[["Закажите один кофе.",null,["Egy kávét kérek.","Egy teát kérek.","Két kávét kérek."],0,"Kávé — кофе; egy — один. В этой фразе kávé → kávét."],["Что вас спрашивают?","Tejjel vagy tej nélkül?",["С молоком или без молока?","С сахаром или без сахара?","Здесь или с собой?"],0,"Tej — молоко. Tejjel — с молоком; tej nélkül — без молока."],["Отметьте, что хотите кофе без молока.",null,["Tej nélkül kérem.","Tejjel kérem.","Két kávét kérek."],0,"Nélkül — «без». Tej nélkül kérem. — «Без молока, пожалуйста»."],["Попросите счёт.",null,["A számlát kérem.","Egy pohár vizet kérek.","Hol van a bejárat?"],0,"Számla — счёт. A számlát kérem. — «Счёт, пожалуйста»."],["Спросите, можно ли оплатить картой.",null,["Lehet kártyával fizetni?","Mikor nyitnak?","Hol van az állomás?"],0,"Kártyával — «картой», fizetni — «платить»."]]],["market","На рынке","Вы покупаете яблоки и проверяете количество.",[["Что вы услышали?","Egy kiló almát kérek.",["Килограмм яблок, пожалуйста.","Килограмм груш, пожалуйста.","Два килограмма яблок, пожалуйста."],0,"Alma — яблоко; egy kiló — один килограмм."],["Попросите два килограмма яблок.",null,["Két kiló almát kérek.","Egy kiló almát kérek.","Két kiló körtét kérek."],0,"Перед существительным «два» — két; körte — груша."],["Что говорит продавец?","Van zöld alma.",["Есть зелёные яблоки.","Есть красные яблоки.","Зелёных яблок нет."],0,"Van — «есть», zöld — «зелёный»."],["Спросите о цене яблок за килограмм.",null,["Mennyibe kerül egy kiló alma?","Hol van egy kiló alma?","Mikor jön a busz?"],0,"Mennyibe kerül …? — «Сколько стоит …?»"],["Яблок достаточно. Скажите: «Больше ничего не нужно, спасибо».",null,["Mást nem kérek, köszönöm.","Még egy kilót kérek.","Köszönöm, de nem értem."],0,"Mást nem kérek. — «Больше ничего не нужно»."]]],["appointment","Запись на приём","Вы согласовываете день и время приёма.",[["Попросите назначить приём.",null,["Időpontot szeretnék kérni.","Egy jegyet szeretnék kérni.","Egy kávét szeretnék kérni."],0,"Időpont — назначенные дата и время; szeretnék — «я хотел(а) бы»."],["Что вам предлагают?","Hétfőn tízkor jó?",["В понедельник в десять подходит?","Во вторник в десять подходит?","В понедельник в два подходит?"],0,"Hétfőn — в понедельник; tízkor — в десять часов."],["Подтвердите, что время подходит.",null,["Igen, jó.","Nem, nem jó.","Hol van a rendelő?"],0,"Igen, jó. — «Да, подходит»."],["Уточните, где находится кабинет врача.",null,["Hol van a rendelő?","Mikor indul a busz?","Mennyibe kerül a kenyér?"],0,"Rendelő — кабинет или амбулатория."],["Что вам ответили?","A rendelő a földszinten van.",["Кабинет на первом этаже, на уровне входа.","Кабинет этажом выше.","Кабинет на улице."],0,"Földszint — этаж на уровне земли. Первый этаж над ним называется első emelet."]]],["work","Первый день на работе","Вы знакомитесь с коллегой и узнаёте расписание.",[["Скажите коллеге: «Я здесь работаю».",null,["Itt dolgozom.","Itt lakom.","Most hazamegyek."],0,"Itt — здесь; dolgozom — я работаю."],["Что о себе говорит коллега?","Reggel nyolckor kezdek.",["Я начинаю утром в восемь.","Я начинаю утром в семь.","Я заканчиваю в восемь."],0,"Kezdek — я начинаю; nyolckor — в восемь."],["Спросите, когда будет перерыв.",null,["Mikor van a szünet?","Hol van a szünet?","Mikor indul a busz?"],0,"Szünet — перерыв; mikor — когда."],["Скажите: «Я не понимаю».",null,["Nem értem.","Nem kérem.","Nem dolgozom."],0,"Értem — «понимаю». Nem értem. — «Не понимаю»."],["Вежливо попросите повторить фразу.",null,["Megismételné, kérem?","Hogy hívják?","Jó étvágyat kívánok!"],0,"Megismételné, kérem? — «Не могли бы вы повторить, пожалуйста?»"]]],["payment","Оплата в магазине","В конце вы сможете спросить цену, узнать, можно ли заплатить картой, и понять, что вам дают чек.",[["Вы на кассе и не видите цену. Как спросить «Сколько это стоит?»",null,["Mennyibe kerül?","Hol van a pénztár?","Hány darab?"],0,"Mennyibe kerül? — «Сколько это стоит?». Hány? спрашивает о количестве, а не о цене."],["Спросите, можно ли расплатиться картой.",null,["Fizethetek kártyával?","Kártyával fizet?","Készpénzzel fizetek."],0,"Fizethetek? — «Могу ли я заплатить?». Суффикс -het здесь помогает спросить разрешение, а -ek указывает на «я»."],["Кассир протягивает вам бумагу. Что он говорит?","Tessék, itt a blokk.",["Вот ваш чек.","Вот ваша карта.","Дайте мне чек."],0,"Itt — «здесь», blokk на кассе — «чек». Tessék при передаче предмета означает «вот, пожалуйста»."],["Послушайте, как покупатель хочет расплатиться.",null,["Я хотел(а) бы расплатиться картой.","Я хотел(а) бы расплатиться наличными.","Сколько это стоит?"],0,"Kártyával — «картой», készpénzzel — «наличными». Szeretnék делает пожелание вежливым."],["Напишите по-венгерски: «Можно расплатиться картой?»",null,["Fizethetek kártyával?",""],0,"Fizethetek? — «Могу ли я заплатить?», kártyával — «картой». Возможен и вопрос Lehet kártyával fizetni?"]]]];
const items=new Map(scenarios.flatMap(([id,title,goal,questions])=>questions.map(([cue,source,options,correct,note],i)=>{const key=id+':'+(i+1);return [key,{key,title,cue,source,options,correct,note}]})));
const prep=config?.prep||{"bureau":[["Mi ez?","Что это? Спросите так о предмете."],["Ez egy kulcs.","Это ключ. После Ez egy назовите один предмет."],["A telefonom","Мой телефон. Окончание -om здесь показывает, чей это телефон."]],"neighbor":[["Jó estét kívánok!","Добрый вечер! Вежливое приветствие."],["Anna vagyok.","Я Анна. Поставьте своё имя перед vagyok."],["Viszontlátásra!","До свидания! Вежливое прощание."]],"bakery":[["Kérek egy zsemlét.","Одну булочку, пожалуйста. После kérek: zsemle → zsemlét."],["Mennyibe kerül?","Сколько это стоит?"],["Nem, köszönöm.","Нет, спасибо. Так можно отказаться от добавки."]],"bus":[["Hol van a buszmegálló?","Где автобусная остановка? Hol van…? — «Где находится…?»"],["Nyolckor indul.","Отправляется в восемь. Окончание -kor указывает время."],["Egy jegyet kérek.","Один билет, пожалуйста. После kérek: jegy → jegyet."]],"cafe":[["Kérek egy kávét.","Один кофе, пожалуйста. После kérek: kávé → kávét."],["Tej nélkül","Без молока. Nélkül — «без»."],["A számlát kérem.","Счёт, пожалуйста. Számla → számlát."]],"market":[["Egy kilót kérek.","Один килограмм, пожалуйста."],["Két kiló alma","Два килограмма яблок. Если просите товар, после kérek употребите almát."],["Mennyibe kerül az alma?","Сколько стоят яблоки? Так можно уточнить цену."]],"appointment":[["Időpontot szeretnék kérni.","Я хотел(а) бы записаться. Időpont — назначенные дата и время."],["Holnap kilenckor","Завтра в девять. Holnap — «завтра»; kilenckor — «в девять»."],["Hol van a rendelő?","Где кабинет врача? Hol van…? — «Где находится…?»"]],"work":[["Itt dolgozom.","Я здесь работаю. Itt — «здесь»."],["Reggel nyolckor","Утром в восемь. Nyolc — «восемь», nyolckor — «в восемь часов»."],["Nem értem.","Я не понимаю. Nem — отрицание перед глаголом."]],"payment":[["Mennyibe kerül?","Сколько это стоит?"],["Fizethetek kártyával?","Можно расплатиться картой?"],["Tessék, itt a blokk.","Вот ваш чек."]]};
const rich=config?.rich||{"bureau:5":{"type":"listen","cue":"Что сказал посетитель, когда ему вернули телефон?","source":"Köszönöm szépen!","options":["Большое спасибо!","Где мой телефон?","Извините!"],"correct":0,"note":"Köszönöm szépen! — «Большое спасибо!»","file":"audio/elevenlabs/ceb16f983c913812cc83a7324e4e669b.mp3"},"neighbor:5":{"type":"listen","cue":"Как сосед попрощался?","source":"Viszontlátásra!","options":["До свидания!","Доброе утро!","Приятного аппетита!"],"correct":0,"note":"Viszontlátásra! — вежливое «До свидания!».","file":"audio/elevenlabs/f68f6d65f5763a12973a8f258bdfb791.mp3"},"bakery:4":{"type":"listen","cue":"Что спрашивает покупатель у кассы?","source":"Mennyibe kerül?","options":["Сколько это стоит?","Когда вы открываетесь?","Где пекарня?"],"correct":0,"note":"Mennyibe kerül? — «Сколько это стоит?»","file":"audio/elevenlabs/790eeef32c257127694bd74b05270634.mp3"},"bus:4":{"type":"listen","cue":"Во сколько отправляется автобус № 7?","source":"A hetes busz nyolckor indul.","options":["В восемь.","В девять.","В семь."],"correct":0,"note":"Hetes — автобус № 7. Nyolckor — в восемь часов.","file":"audio/a1-piper/36ec718c0806470fb7b90974.mp3"},"cafe:1":{"type":"listen","cue":"Что заказал человек за соседним столиком?","source":"Egy kávét kérek.","options":["Один кофе.","Один чай.","Два кофе."],"correct":0,"note":"Kávé — кофе; egy — один. В этой фразе kávé → kávét.","file":"audio/a1-piper/5164bdf45ab710.mp3"},"market:1":{"type":"listen","cue":"Сколько товара покупатель просит взвесить?","source":"Egy kilót kérek.","options":["Один килограмм.","Два килограмма.","Полкилограмма."],"correct":0,"note":"Egy kiló — один килограмм. Egy kilót kérek. — «Один килограмм, пожалуйста».","file":"audio/elevenlabs/da7d0fd59edbc3a56fb015e0f6dd53ee.mp3"},"appointment:2":{"type":"listen","cue":"На какое время есть свободная запись?","source":"Holnap reggel kilenckor is van szabad időpont.","options":["Завтра утром в девять.","Сегодня утром в девять.","Завтра утром в десять."],"correct":0,"note":"Holnap reggel — завтра утром; kilenckor — в девять. Is — здесь «тоже».","file":"audio/a1-piper/e625ca1421084a66b4b80e29.mp3"},"work:2":{"type":"listen","cue":"Во сколько начинается работа?","source":"Reggel nyolckor kezdődik a munka.","options":["Утром в восемь.","Утром в семь.","Вечером в восемь."],"correct":0,"note":"Reggel — утром; nyolckor — в восемь часов; kezdődik — начинается.","file":"audio/a1-piper/24034f4e4d1fbf.mp3"},"bureau:3":{"type":"write","cue":"Вы узнаёте свой телефон. Напишите: «Это мой телефон».","source":null,"options":["Ez a telefonom",null],"correct":0,"accept":["Ez a telefonom","Ez az én telefonom","Ez itt a telefonom","Ez itt az én telefonom"],"note":"Telefonom — мой телефон. Местоимение én можно добавить, если хотите подчеркнуть «мой»."},"neighbor:3":{"type":"write","cue":"Представьтесь по-венгерски: «Меня зовут Анна».","source":null,"options":["Annának hívnak",null],"correct":0,"accept":["Annának hívnak","A nevem Anna","Anna a nevem","Anna vagyok","Engem Annának hívnak","Annának hívnak engem"],"note":"Нужна фраза с именем Anna. Подойдут, например, Annának hívnak и A nevem Anna."},"bakery:1":{"type":"write","cue":"Напишите по-венгерски: «Одну булочку, пожалуйста». Подсказка: zsemle — круглая булочка.","source":null,"options":["Egy zsemlét kérek",null],"correct":0,"accept":["Egy zsemlét kérek","Kérek egy zsemlét","Egy zsemlét szeretnék","Szeretnék egy zsemlét","Egy zsemlét kérek szépen","Szépen kérek egy zsemlét","Egy zsemlét kérnék","Kérnék egy zsemlét"],"note":"После kérek и szeretnék: zsemle → zsemlét. Допустимо начать с просьбы или с названия товара."},"bus:5":{"type":"write","cue":"Напишите по-венгерски: «Один билет, пожалуйста». Подсказка: jegy — билет.","source":null,"options":["Egy jegyet kérek",null],"correct":0,"accept":["Egy jegyet kérek","Kérek egy jegyet","Egy jegyet szeretnék","Szeretnék egy jegyet","Egy jegyet kérnék","Kérnék egy jegyet","Egy jegyet kérek szépen","Szépen kérek egy jegyet"],"note":"После kérek и szeretnék: jegy → jegyet."},"cafe:4":{"type":"write","cue":"Попросите счёт по-венгерски. Подсказка: számla — счёт.","source":null,"options":["A számlát kérem",null],"correct":0,"accept":["A számlát kérem","Kérem a számlát","A számlát kérném","Kérném a számlát","A számlát szeretném kérni","Szeretném kérni a számlát","A számlát kérem szépen","Szépen kérem a számlát"],"note":"В просьбе нужен винительный падеж: számla → számlát. Оба порядка возможны: A számlát kérem и Kérem a számlát."},"market:2":{"type":"write","cue":"Напишите: «Два килограмма яблок, пожалуйста». Подсказка: alma — яблоко.","source":null,"options":["Két kiló almát kérek",null],"correct":0,"accept":["Két kiló almát kérek","Kérek két kiló almát","Két kiló almát szeretnék","Szeretnék két kiló almát","Két kiló almát kérnék","Kérnék két kiló almát","Két kiló almát kérek szépen"],"note":"Két kiló — два килограмма; после kiló не нужно множественное число: almát, не almákat."},"appointment:4":{"type":"write","cue":"Напишите: «Где находится кабинет врача?» Подсказка: rendelő — кабинет.","source":null,"options":["Hol van a rendelő",null],"correct":0,"accept":["Hol van a rendelő","Merre van a rendelő","Hol találom a rendelőt","Hol található a rendelő","Hol van az orvosi rendelő","Merre van az orvosi rendelő","Hol találom az orvosi rendelőt","Hol található az orvosi rendelő"],"note":"Hol van a rendelő? — «Где кабинет?». В варианте Hol találom …? нужно rendelőt."},"work:4":{"type":"write","cue":"Напишите по-венгерски: «Я не понимаю».","source":null,"options":["Nem értem",null],"correct":0,"accept":["Nem értem","Én nem értem","Nem értem ezt","Ezt nem értem","Én ezt nem értem","Én nem értem ezt"],"note":"Nem ставится перед глаголом értem. Местоимение én обычно опускают, но его можно добавить для акцента."},"payment:4":{"type":"listen","cue":"Послушайте, как покупатель хочет расплатиться.","source":"Kártyával szeretnék fizetni.","options":["Я хотел(а) бы расплатиться картой.","Я хотел(а) бы расплатиться наличными.","Сколько это стоит?"],"correct":0,"note":"Kártyával — «картой», készpénzzel — «наличными». Szeretnék делает пожелание вежливым.","file":"audio/elevenlabs/37bdc60317100a1eae5d6b955c14a5c9.mp3"},"payment:5":{"type":"write","cue":"Напишите по-венгерски: «Можно расплатиться картой?»","options":["Fizethetek kártyával?",""],"correct":0,"note":"Fizethetek? — «Могу ли я заплатить?», kártyával — «картой». Возможен и вопрос Lehet kártyával fizetni?","accept":["Fizethetek kártyával?","Kártyával fizethetek?","Lehet kártyával fizetni?","Kártyával lehet fizetni?","Tudok kártyával fizetni?","Lehet fizetni kártyával?","Fizethetek bankkártyával?","Lehet bankkártyával fizetni?"]}};
for(const [id,q] of Object.entries(rich))items.set(id+':v2',{...items.get(id),...q,key:id+':v2',title:items.get(id).title});
function selectedQuestion(index,cursor,variant){const id=scenarios[index][0]+':'+(cursor+1);return items.get(variant===2&&rich[id]?id+':v2':id);}
function validAnswer(q,value){return Number.isInteger(value)&&value>=0&&value<(q.type==='listen'?q.options.length*2:q.options.length);}
function textAnswer(value){return String(value??'').normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/[.!?…]+$/u,'').replace(/[,;]\s*/gu,' ').replace(/\s+/gu,' ').trim();}
function typedAnswer(q,value){const check=textAnswer(value);if(!check)return null;return q.accept.some(a=>textAnswer(a)===check)?0:1;}
function textAlternative(q,ch){return q.type==='listen'&&ch>=q.options.length;}
function days(){const d=new Date();return Math.trunc(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY);}
const plain=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const fresh=()=>({version:1,next:0,mission:null,mistakes:{},doneDays:0});
function repair(input){
 if(!plain(input)||input.version!==1)return fresh();
 const {next,mission,mistakes,doneDays}=input;
 const validState=fresh();
 validState.next=Number.isSafeInteger(next)&&next>=0?next%scenarios.length:0;
 validState.doneDays=Number.isSafeInteger(doneDays)&&doneDays>=0?doneDays:0;
 if(plain(mission)&&Number.isSafeInteger(mission.day)&&Number.isInteger(mission.index)&&scenarios[mission.index]){
  const answers=[],variant=mission.variant===2?2:1;
  if(Array.isArray(mission.answers))for(const a of mission.answers.slice(0,5)){if(!validAnswer(selectedQuestion(mission.index,answers.length,variant),a))break;answers.push(a);}
  const cursor=Number.isInteger(mission.cursor)?Math.max(0,Math.min(mission.cursor,answers.length,5)):0;
  validState.mission={day:mission.day,index:mission.index,cursor,answers,variant};
 }
 if(plain(mistakes))for(const [id,m] of Object.entries(mistakes)){
  if(!items.has(id)||!plain(m)||!Number.isSafeInteger(m.due))continue;
  validState.mistakes[id]=spacing.hydrate(m);
 }
 return validState;
}
function ensure(data,day){
 if(data.mission?.day===day || (data.mission && data.mission.day>day))return false;
 if(data.mission&&data.mission.cursor<5){data.mission={day,index:data.mission.index,variant:data.mission.variant,cursor:data.mission.cursor,answers:data.mission.answers.slice()};return true;}
 data.mission={day,index:data.next,cursor:0,answers:[],variant:2};return true;
}
function recordError(data,id,day){
 data.mistakes[id]=spacing.miss(data.mistakes[id],day);
}
function reviewQueue(data,day){return Object.entries(data.mistakes).filter(([,m])=>m.due<=day).sort(spacing.compare).map(([k])=>k);}
function reviewResult(data,id,chosen,day){
 const m=data.mistakes[id],q=items.get(id);if(!q||!m||m.due>day||!Number.isInteger(chosen)||chosen<0||chosen>=q.options.length)return false;
 if(chosen!==q.correct){recordError(data,id,day);return true;}
 data.mistakes[id]=spacing.recall(m,day);
 return true;
}
function question(m){return m.cursor<scenarios[m.index][3].length?selectedQuestion(m.index,m.cursor,m.variant):null;}
function answer(data,id,chosen,day){
 const m=data.mission,q=m&&question(m);
 if(!q||q.key!==id||m.answers.length!==m.cursor||!validAnswer(q,chosen))return false;
 m.answers.push(chosen);if(chosen!==q.correct&&!textAlternative(q,chosen))recordError(data,id,day);return true;
}
function advance(data,id){
 const m=data.mission,q=m&&question(m);
 if(!q||q.key!==id||m.answers.length!==m.cursor+1)return false;
 m.cursor++;if(m.cursor===5){data.doneDays++;data.next=(m.index+1)%scenarios.length;}
 return true;
}
function ordered(q,secret){const seed=[...q.key].reduce((r,c)=>(r*31+c.charCodeAt(0))>>>0,(secret+1)>>>0);const a=q.options.map((_,i)=>i);
 if(seed%2===0)a.reverse();const shift=seed%a.length;return [...a.slice(shift),...a.slice(0,shift)];
}
const root=document.getElementById('screen'),status=document.getElementById('status');if(!root||!status)return;
if(level!=='A1'&&!config){status.textContent='Не удалось загрузить задания '+level+'. Обновите страницу.';return;}
const back=document.getElementById('missionCourseBack');if(back){back.href='./?level='+level;back.textContent='← К курсу '+level;}
document.title='Пять минут венгерского · '+level;
function credit(q,i){
 // A text fallback is practice, not evidence of listening.
 if(!demo&&!textAlternative(q,i))window.StudyHabit?.answer('mission:'+level+':'+q.key,i===q.correct);
}
let local=fresh(),storage=!demo,started=demo||params.get('start')==='1',review=null,reviewRun=0,timing=false;
if(demo)local.next=scenarios.findIndex(s=>s[0]===demoId);
function warn(){status.textContent='Не получается сохранить результаты на этом устройстве. Пока эта страница открыта, задание можно закончить.';}
function load(){if(!storage)return local;try{const raw=localStorage.getItem(KEY);return repair(raw&&JSON.parse(raw));}catch(_){storage=false;warn();return local;}}
function save(data){local=data;if(!storage)return;try{localStorage.setItem(KEY,JSON.stringify(data));}catch(_){storage=false;warn();}}
function current(){local=load();if(ensure(local,days()))save(local);return local;}
function el(tag,txt,cls){const n=document.createElement(tag);if(txt!==null&&txt!==undefined)n.textContent=txt;if(cls)n.className=cls;return n;}
const sentenceRussian=config?.translations||{"Ez egy kulcs.":"Это ключ.","Ez a telefonod?":"Это твой телефон?","Hogy hívják?":"Как вас зовут?","Mást is kér?":"Ещё что-нибудь?","Háromszáz forint.":"Триста форинтов.","Menjen egyenesen!":"Идите прямо!","A busz nyolckor indul.":"Автобус отправляется в восемь.","Tejjel vagy tej nélkül?":"С молоком или без?","Egy kiló almát kérek.":"Килограмм яблок, пожалуйста.","Van zöld alma.":"Есть зелёные яблоки.","Hétfőn tízkor jó?":"В понедельник в десять подойдёт?","A rendelő a földszinten van.":"Кабинет врача находится на этаже на уровне земли.","Reggel nyolckor kezdek.":"Я начинаю в восемь утра.","Köszönöm szépen!":"Большое спасибо!","Viszontlátásra!":"До свидания!","Mennyibe kerül?":"Сколько это стоит?","A hetes busz nyolckor indul.":"Автобус номер семь отправляется в восемь.","Egy kávét kérek.":"Один кофе, пожалуйста.","Egy kilót kérek.":"Один килограмм, пожалуйста.","Holnap reggel kilenckor is van szabad időpont.":"Завтра утром в девять тоже есть свободное время для записи.","Reggel nyolckor kezdődik a munka.":"Работа начинается в восемь утра.","Tessék, itt a blokk.":"Вот ваш чек.","Kártyával szeretnék fizetni.":"Я хотел(а) бы расплатиться картой."};
function bilingualSentence(hu,ru){
 const row=el('div',null,'sentence-pair'),p=el('p',hu);p.lang='hu';row.append(p);
 if(ru){
  const details=el('details',null,'sentence-disclosure'),label=el('summary','Показать перевод'),target=el('p',ru);
  target.lang='ru';details.ontoggle=()=>label.textContent=details.open?'Скрыть перевод':'Показать перевод';
  details.append(label,target);row.append(details);
 }
 return row;
}
function btn(txt,f,cls){const b=el('button',txt,cls);b.type='button';b.onclick=f;return b;}
function link(txt,href){const a=el('a',txt);a.href=href;return a;}
function h(text){const n=el('h2',text);n.tabIndex=-1;root.append(n);return n;}
function focus(n){n.focus({preventScroll:true});root.scrollIntoView({block:'nearest'});}
function actionBox(...children){const p=el('div',null,'actions');p.append(...children);return p;}
let stopPlayback=()=>{};
function audioControls(q,area,status,onPlayed,onText){
 let live=null,generation=0,timer=null,ready=false,usingDevice=false;
 const buttons=[];
 function state(busy){for(const b of buttons)b.disabled=busy;stop.disabled=!busy;}
 function halt(){generation++;clearTimeout(timer);if(live){live.onended=null;live.onerror=null;live.onplaying=null;live.onwaiting=null;live.pause();live=null;}if(usingDevice){try{window.speechSynthesis?.cancel();}catch{}usingDevice=false;}state(false);}
 stopPlayback=halt;
 function play(rate){
  halt();const current=generation;state(true);status.textContent='Готовим запись…';
  let ended=false,triedDevice=false;
  function match(){return current===generation&&area.isConnected&&!ended;}
  function success(){if(!match())return;ended=true;clearTimeout(timer);state(false);ready=true;status.textContent='Запись прослушана. Выберите ответ.';onPlayed();}
  function fail(){if(!match())return;halt();status.textContent='Венгерский звук недоступен. Попробуйте ещё раз или выберите вариант с текстом.';}
  function device(){
   if(!match()||triedDevice)return;triedDevice=true;clearTimeout(timer);
   if(live){live.onerror=null;live.onended=null;live.onplaying=null;live.onwaiting=null;live.pause();live=null;}
   try{
    const voice=window.speechSynthesis?.getVoices().find(v=>/^hu(?:[-_]|$)/i.test(v.lang)&&v.localService);
    if(!voice||!window.SpeechSynthesisUtterance){fail();return;}
    const u=new window.SpeechSynthesisUtterance(q.source);u.lang='hu-HU';u.voice=voice;u.rate=rate;
    u.onstart=()=>{if(match())status.textContent='Звучит венгерский голос устройства…';};u.onend=()=>{if(match()){usingDevice=false;success();}};u.onerror=fail;
    timer=setTimeout(fail,18000);usingDevice=true;window.speechSynthesis.speak(u);
   }catch{fail();}
  }
  try{
   live=new window.Audio(q.file);live.preload='auto';live.playbackRate=rate;live.preservesPitch=true;
   const buffering=()=>{if(!match()||triedDevice)return;clearTimeout(timer);timer=setTimeout(device,12000);};
   live.onplaying=()=>{if(match()&&!triedDevice){clearTimeout(timer);status.textContent='Идёт запись…';}};
   live.onwaiting=buffering;live.onended=success;live.onerror=device;
   buffering();Promise.resolve(live.play()).catch(device);
  }catch{device();}
 }
 const normal=btn('🔊 Слушать',()=>play(1)),slow=btn('Слушать медленнее',()=>play(.8));buttons.push(normal,slow);
 const stop=btn('Остановить',()=>{halt();status.textContent=ready?'Запись остановлена. Вы уже можете выбрать ответ.':'Запись остановлена. Прослушайте её до конца или выберите текст.';focus(normal);});stop.disabled=true;
 const text=btn('Без звука: прочитать',()=>{halt();onText();});
 area.append(actionBox(normal,slow,stop,text),status);
 return ()=>ready;
}
const optionLang=value=>/\p{Script=Cyrillic}/u.test(String(value??''))?'ru':'hu';
const why=config?.why||{
 'payment:1':{1:'Hol van a pénztár? — «Где касса?». Вопрос Hol? спрашивает о месте.',2:'Hány darab? — «Сколько штук?». Здесь спрашивают цену, а не число предметов.'},
 'payment:2':{1:'Kártyával fizet? — «Вы платите картой?». Здесь надо спросить о себе: fizethetek?',2:'Készpénzzel fizetek. — «Я плачу наличными». Это утверждение, а нужно спросить разрешение.'},
 'payment:3':{1:'Blokk — кассовый чек, а не карта. Карта — kártya.',2:'Tessék здесь говорит тот, кто протягивает предмет, а не просит его.'},
 'payment:4:v2':{1:'Kártyával — картой. В записи не звучит készpénzzel — наличными.',2:'Szeretnék fizetni — «я хотел(а) бы заплатить». Вопрос о цене начинается с Mennyibe?'}
};
function anna(anchor,phase,title,ru,hu){
 window.AnnaLessonGuide?.mount(anchor,()=>({phase,where:'Сейчас: '+title+'.',ru,hu}));
}
function feedback(q,chosen){
 const fallback=textAlternative(q,chosen),actual=fallback?chosen-q.options.length:chosen,right=actual===q.correct;
 const group=el('div',null,'feedback '+(right?'correct':'bad'));group.setAttribute('role','status');group.tabIndex=-1;
 const hint=el('p',null);
 hint.append(el('strong',right?'Верно!':q.type==='write'?'Подходит, например: ':'Правильный ответ: '),el('span',right?'':q.options[q.correct]));
 hint.lastChild.lang=optionLang(q.options[q.correct]);
 group.append(hint);if(q.source)group.append(bilingualSentence(q.source,sentenceRussian[q.source]));
 if(fallback)group.append(el('p','Это было чтение. Аудирование не оценивалось.'));
 const reason=el('p',null,'why');
 reason.append(el('strong','Почему: '),document.createTextNode((!right&&why[q.key]?.[actual])||q.note));
 group.append(reason);return group;
}
function drawQuestion(q,chosen,respond,go,nextText,day){
 const locked=Number.isInteger(chosen),listen=q.type==='listen';
 root.append(el('p',q.cue));
 if(q.source&&!listen){const phrase=el('p',q.source,'prompt');phrase.lang='hu';root.append(phrase);}
 if(q.type==='write'){
  if(!locked){
   const form=el('form'),label=el('label','Ответ по-венгерски'),input=el('input');input.type='text';input.lang='hu';input.autocomplete='off';input.spellcheck=false;input.maxLength=180;
   const note=el('p',null,'meta');note.setAttribute('role','status');label.append(input);
   const accent=el('div',null,'accent');accent.setAttribute('role','group');accent.setAttribute('aria-label','Буквы с венгерскими знаками');
   for(const a of 'áéíóöőúüű')accent.append(btn(a,()=>{const from=input.selectionStart,to=input.selectionEnd;input.setRangeText(a,from,to,'end');input.focus();}));
   const check=btn('Проверить ответ',()=>{},'primary');check.type='submit';form.append(label,accent,check,note);
   form.onsubmit=e=>{e.preventDefault();const answer=typedAnswer(q,input.value);if(answer===null){note.textContent='Сначала напишите фразу.';input.focus();return;}respond(answer);};
   root.append(form);
  }
 }else{
  const fallback=textAlternative(q,chosen);
  let reading=fallback;
  const options=el('div',null,'options');options.setAttribute('role','group');options.setAttribute('aria-label','Варианты ответа');
  const actual=fallback?chosen-q.options.length:chosen;
  function reveal(){for(const b of options.children)b.disabled=false;}
  if(listen&&!locked){
   const area=el('div'),audioStatus=el('p', 'Сначала прослушайте запись.','meta');audioStatus.setAttribute('role','status');
   audioControls(q,area,audioStatus,reveal,()=>{
    reading=true;area.replaceChildren();const phrase=el('p',q.source,'prompt');phrase.lang='hu';
    area.append(el('p','Вариант с текстом. Аудирование не будет оцениваться.','meta'),phrase);reveal();focus(options.children[0]);
   });root.append(area);
  }
  for(const i of ordered(q,day)){
   const b=btn(q.options[i],()=>respond(reading?i+q.options.length:i));b.lang=optionLang(q.options[i]);b.disabled=locked||listen;
   if(locked&&i===q.correct)b.className='correct';else if(locked&&i===actual)b.className='bad';
   options.append(b);
  }
  root.append(options);
 }
 if(locked){
  const report=feedback(q,chosen);root.append(report);
  const next=btn(nextText,go,'primary');
  if(chosen!==q.correct&&!textAlternative(q,chosen)){
  const retry=btn('Попробовать ещё раз (без изменения первого результата)',()=>{
    const area=el('div',null,'sample');area.append(el('p','Вспомните объяснение и ответьте ещё раз. Первый результат сохранён.'));
    retry.replaceWith(area);
    const result=el('p');result.setAttribute('role','status');
    function verify(value){
     if(value===q.correct){result.textContent='✓ Верно! '+q.options[q.correct];for(const b of area.querySelectorAll('button,input'))b.disabled=true;focus(next);}
     else result.textContent='Пока неверно. Прочитайте объяснение и попробуйте ещё раз.';
    }
    if(q.type==='write'){
     const form=el('form'),input=el('input');input.lang='hu';input.setAttribute('aria-label','Ответ по-венгерски');
     const submit=btn('Проверить',()=>{});submit.type='submit';form.append(input,submit);form.onsubmit=e=>{e.preventDefault();const n=typedAnswer(q,input.value);if(n!==null)verify(n)};area.append(form);
    }else{
     if(q.type==='listen'&&q.source)area.append(el('p',q.source));
     for(const i of ordered(q,day+1)){const b=btn(q.options[i],()=>verify(i));b.lang=optionLang(q.options[i]);area.append(b);}
    }
    area.append(result);
    focus(area.querySelector('input,button'));
   });root.append(retry);
  }
  root.append(next);return report;
 }
 return null;
}
function nextReviewNote(data,ids,day){
 const upcoming=ids.map(id=>data.mistakes[id]?.due).filter(d=>Number.isSafeInteger(d)&&d>day);
 if(!upcoming.length)return null;
 const due=Math.min(...upcoming),dated=new Date(due*DAY);
 if(!Number.isFinite(dated.getTime()))return null;
 const date=new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',timeZone:'UTC'}).format(dated);
 const line=el('p','Ближайшее повторение: '+(due===day+1?'завтра, ':'')+date+'.','muted');
 line.dataset.nextReview=String(due);
 return line;
}
function beginReview(only=null){
 const d=current(),keys=reviewQueue(d,days()).filter(id=>!only||only.includes(id)).slice(0,5);
 if(!keys.length){review=null;render(true);return;}
 review={keys,pos:0,answers:[],only,run:++reviewRun};render(true);window.StudyHabit?.interact?.();
}
function showReview(jump){
 const {keys,pos,answers,only}=review, day=days();const quit=()=>{review=null;render(true);};
 if(pos===keys.length){
  const n=h('Повторение закончено');const recovered=answers.filter((value,i)=>value===items.get(keys[i]).correct).length;
  const textCount=answers.filter((value,i)=>textAlternative(items.get(keys[i]),value)).length;
  const checked=keys.length-textCount;
  root.append(el('p',checked?'Верно: '+recovered+' из '+checked+'. '+(recovered===keys.length?'Удачные ответы появятся позже, когда придёт время повторить.':'Неверные и непроверенные ответы остались в списке.'):'Нет оценённых ответов: вместо записи использован текст.'));
  if(textCount)root.append(el('p','По тексту: '+textCount+'. Аудирование не оценивалось.'));
  const data=current(),date=nextReviewNote(data,keys.filter((id,i)=>answers[i]===items.get(id).correct),day);
  if(date)root.append(date);
  const again=reviewQueue(data,day).some(id=>!only||only.includes(id));
  root.append(actionBox(...(again?[btn('Ещё раз повторить ошибки',()=>beginReview(only),'primary')]:[]),btn('К заданию дня',quit)));
  if(jump)focus(n);return;
 }
 const q=items.get(keys[pos]),chosen=answers[pos];const n=h('Повторение: '+(pos+1)+' из '+keys.length);
 root.append(el('p',q.title,'meta'));
 const next=drawQuestion(q,chosen,i=>{
  if(review?.keys[review.pos]!==q.key||Number.isInteger(review.answers[review.pos]))return;
  const d=current();if(!textAlternative(q,i)&&!reviewResult(d,q.key,i,day)){review=null;render(true);return;}
  credit(q,i);review.answers[review.pos]=i;save(d);render(true,'feedback');
 },()=>{review.pos++;render(true);},pos===keys.length-1?'Посмотреть результат →':'Дальше →',day+17*review.run);
 root.append(actionBox(btn('К заданию дня',quit)));
 if(jump)focus(jump==='feedback'&&next?next:n);
}
function render(jump=false,part=''){
 stopPlayback();stopPlayback=()=>{};
 const d=current(),m=d.mission,day=days(),[,title,goal,questions]=scenarios[m.index],due=reviewQueue(d,day);
 const active=!demo&&(review?review.pos<review.keys.length:started&&m.cursor<5);
 if(active!==timing){window.StudyHabit?.track(()=>active);timing=active;}
 root.replaceChildren();
 if(review){showReview(part||jump);return;}
 if(m.cursor===5){
  const n=h(demo?'Пробный урок пройден':'На сегодня готово!');
  anna(n,2,title,'Посмотрите пояснение к ошибке или продолжите курс.','Nézd meg a hiba magyarázatát, vagy folytasd a tanfolyamot.');
  const performed=m.answers.map((value,i)=>({value,q:selectedQuestion(m.index,i,m.variant)}));
  const textCount=performed.filter(({value,q})=>textAlternative(q,value)).length;
  const first=performed.filter(({value,q})=>value===q.correct).length;
  root.append(el('p',title,'meta'),el('p','С первого раза: '+first+' из '+(questions.length-textCount)+'.'));
  if(textCount)root.append(el('p','Одно задание выполнено по тексту. Аудирование не оценивалось.'));
  const missed=performed.flatMap(({value,q})=>value===q.correct||textAlternative(q,value)?[]:[q.key]);
  const need=due.filter(k=>missed.includes(k));
  if(need.length)root.append(btn('Разобрать ошибки ('+need.length+')',()=>beginReview(need),'primary'));
  else root.append(el('p',missed.length?'Ошибки сегодняшнего задания разобраны.':textCount?'Все оценённые ответы верны!':'Все ответы верны!'));
  if(due.some(k=>!missed.includes(k)))root.append(actionBox(btn('Другие задания к повторению',()=>beginReview())));
  if(demo) root.append(el('p','Это пробный урок: он не изменил ваш дневник или XP.'),actionBox(link('Начать задание дня',missionUrl('start','1'))));
  else root.append(el('p','Следующее задание откроется завтра.'));
  root.append(actionBox(link('Продолжить курс '+level,'./?level='+level)));
  if(!demo&&storage){
   const writing={
    A1:{bureau:'my-phone',neighbor:'intro',bakery:'buy-roll',bus:'poss',cafe:'coffee',market:'buy-apples',appointment:'book-visit',work:'work-here',payment:'ask-price'},
    A2:{'parcel':'parcel','move-visit':'move-appointment','new-home':'move-into-flat'},
    B1:{'tap-repair':'tap-still-drips','shop-return':'return-item','shift-swap':'swap-a-shift'},
    B2:{'hybrid':'hybrid-trial','source-check':'verify-before-sharing','travel-compromise':'rainy-day-transport'}
   };
   const task=writing[level]?.[scenarios[m.index][0]];
   if(task){
    const extra=el('details',null,'sample');
    extra.append(el('summary','Дополнительно: написать одну фразу'),
     el('p','По этой же ситуации. Объяснение на русском, без баллов и без влияния на результат урока.'),
     actionBox(link('Открыть упражнение по письму','mondatiras.html?level='+level+'&task='+task+'&origin=daily')));
    root.append(extra);
   }
  }
  if(jump)focus(n);return;
 }
 if(!started){
  const n=h(title);anna(n,0,title,'Начните тренировку. Если хотите, сначала откройте три фразы.','Kezdd el a gyakorlást. Ha szeretnéd, előbb nyisd meg a három mintamondatot.');root.append(el('p',goal),el('p','5 заданий · около 5 минут · без таймера. После ответа появится объяснение.','muted'));
  const chips=el('div',null,'counts');if(d.doneDays)chips.append(el('span','Миссий завершено: '+d.doneDays));
  if(due.length)chips.append(el('span','К повторению: '+due.length));root.append(chips);
  if(!m.answers.length){
   const example=el('details',null,'sample');example.append(el('summary','Перед стартом: 3 полезные фразы (по желанию)'));
   const list=el('div');
   for(const [hu,ru] of prep[scenarios[m.index][0]])list.append(bilingualSentence(hu,ru));
   example.append(list);root.append(example);
  }
  const a=actionBox(btn(m.answers.length?'Продолжить задание →':'Начать задание →',()=>{started=true;render(true);window.StudyHabit?.interact?.();},'primary'));
  if(due.length)a.append(btn('Повторить сложное',()=>beginReview()));
  root.append(a);
  const more=el('details');more.append(el('summary','Как считается результат?'),el('p','Считается первый ответ. Ошибку можно исправить сразу, а затем повторить задание в другой день. Чем увереннее вы вспоминаете ответ, тем больше промежуток. Если задание снова не получилось, оно возвращается раньше. Прогресс сохраняется в этом браузере.'));
  root.append(more);if(!demo)root.append(actionBox(link(demoTitle,missionUrl('demo',demoId))));if(jump)focus(n);return;
 }
 const q=question(m),chosen=m.answers[m.cursor],n=h(title);
 const answered=Number.isInteger(chosen);
 anna(n,answered?2:1,title,answered?'Прочитайте «Почему» и переходите к следующему заданию.':q.type==='listen'?'Прослушайте реплику до конца. Если звука нет, можно выбрать чтение.':q.type==='write'?'Напишите одну фразу по-венгерски.':'Дайте один ответ по текущей ситуации.',answered?'Olvasd el a Miért? magyarázatot, majd lépj tovább.':'Most csak az éppen látható feladattal foglalkozz.');
 if(demo)root.append(el('p','Пробный урок · около 5 минут · без XP','muted'));
 if(m.cursor===0)root.append(el('p',goal,'meta'));
 const p=el('progress');p.max=5;p.value=m.answers.length;p.setAttribute('aria-label','Ход задания');
 root.append(el('p','Шаг '+(m.cursor+1)+' из 5','meta'),p);
 const next=drawQuestion(q,chosen,i=>{
  const latest=current();if(answer(latest,q.key,i,day)){save(latest);credit(q,i);}render(true,'feedback');
 },()=>{
  const latest=current();if(advance(latest,q.key)){
    save(latest);
    if(!demo&&latest.mission.cursor===5)window.StudyHabit?.answer('mission:'+level+':complete',true,5);
  }render(true);
 },m.cursor===4?'Посмотреть результат →':'Дальше →',m.day);
 root.append(actionBox(btn('Отложить задание',()=>{started=false;render(true);})));
 if(jump)focus(part==='feedback'&&next?next:n);
}
if(params.get('review')==='1'){
 if(reviewQueue(current(),days()).length)beginReview();
 else {
  render();
  const data=current(),date=nextReviewNote(data,Object.keys(data.mistakes),days());
  const message=el('p','На сегодня нет заданий к повторению.','status');
  root.prepend(...(date?[message,date]:[message]));
 }
}else render();
window.addEventListener('pagehide',()=>stopPlayback());
window.addEventListener('pageshow',e=>{if(e.persisted&&!review)render();});
})();