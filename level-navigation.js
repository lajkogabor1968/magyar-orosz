/* Shared level-specific navigation. Existing lesson data, scores and permissions are unchanged. */
(() => {
'use strict';
const $=id=>document.getElementById(id);
const levels=['A1','A2','B1','B2'];
const home=$('landingScreen'),hub=$('studyHub'),radio=$('landingLevelMenu');
if(!home||!hub||!radio)return;
const cats=[
 ['lessons','📘','Уроки курса','Tanfolyami leckék'],
 ['vocab','🗂','Словарный запас','Szókincs'],
 ['grammar','✏️','Грамматика','Nyelvtan'],
 ['read','📖','Чтение','Olvasás és szövegértés'],
 ['listen','🎧','Аудирование','Hallásértés'],
 ['youtube','▶','Расшифровки видео YouTube','YouTube videók átirata'],
 ['speak','💬','Говорение и диалоги','Beszéd és párbeszédek'],
 ['write','📝','Письмо','Írás'],
 ['practice','🎯','Практика и игры','Gyakorlás és játékok'],
 ['exams','🏅','Экзамены','Vizsgaközpont'],
 ['progress','📊','Мой прогресс','Haladás és eredmények']
];
const entry=(ru,hu,target,keywords='')=>({ru,hu,target,keywords});
const recent=l=>[
 ...(l==='A1'||l==='A2'?[entry('Тематическое чтение и практика','Új tematikus olvasmányok','a1-a2-tematikus-olvasmanyok.html?level='+l,'ismerkedés család vásárlás munka napirend знакомство семья покупки работа'),entry('Венгерские традиции','Magyar szokások','magyar-szokasok.html?level='+l,'újév húsvét karácsony ünnepek праздники'),entry('Адвент в Венгрии','Advent Magyarországon','advent.html?level='+l,'karácsony рождество')]:[]),
 ...(l==='A1'?[entry('Живой венгерский: новые диалоги A1','Új életszerű párbeszédek A1','elo-magyar-a1-parbeszedek.html','állatorvos kutya bolt vásárlás ajándék csomag ветеринар собака магазин подарки посылка')]:l==='A2'||l==='B1'?[entry('Живой венгерский: диалоги A2–B1','Életszerű párbeszédek A2–B1','elo-magyar-parbeszedek.html','állatorvos kutya vásárlás ajándék csomag ветеринар собака покупки подарки посылка'),entry('Новые жизненные ситуации A2–B1','Új élethelyzetek A2–B1','a2-b1-uj-helyzetek.html')]:[]),
 ...(l==='B2'?[entry('Тексты B2','B2 olvasmányok','b2-olvasmanyok.html'),entry('Курс B2','B2 tanfolyam','b2-tanfolyam.html')]:[])
];
// Topic index generated from current source collections; the lesson content remains in its original file.
const topicIndex={"A1":{"read":[{"ru":"Знакомство","hu":"Bemutatkozás","target":"a1-a2-tematikus-olvasmanyok.html?level=A1&tema=0","keywords":"olvasmány чтение"},{"ru":"Семья","hu":"Család","target":"a1-a2-tematikus-olvasmanyok.html?level=A1&tema=1","keywords":"olvasmány чтение"},{"ru":"Работа","hu":"Munka","target":"a1-a2-tematikus-olvasmanyok.html?level=A1&tema=2","keywords":"olvasmány чтение"},{"ru":"Досуг","hu":"Szabadidő","target":"a1-a2-tematikus-olvasmanyok.html?level=A1&tema=3","keywords":"olvasmány чтение"},{"ru":"Жильё","hu":"Lakás","target":"a1-a2-tematikus-olvasmanyok.html?level=A1&tema=4","keywords":"olvasmány чтение"},{"ru":"Умения","hu":"Képességek","target":"a1-a2-tematikus-olvasmanyok.html?level=A1&tema=5","keywords":"olvasmány чтение"},{"ru":"Раньше и сейчас","hu":"Régen és most","target":"a1-a2-tematikus-olvasmanyok.html?level=A1&tema=6","keywords":"olvasmány чтение"},{"ru":"Новый год: чечевица и добрые пожелания","hu":"Újév: lencse és jókívánság","target":"magyar-szokasok.html?level=A1&tema=ujev","keywords":"magyar szokások венгерские традиции"},{"ru":"Рождество: место за столом","hu":"Karácsony: egy hely az asztalnál","target":"magyar-szokasok.html?level=A1&tema=karacsony","keywords":"magyar szokások венгерские традиции"},{"ru":"Традиционный забой свиньи: чей синий фартук?","hu":"Disznóvágás: kié a kék kötény?","target":"magyar-szokasok.html?level=A1&tema=disznovagas","keywords":"magyar szokások венгерские традиции"},{"ru":"Пасха: хочешь красное яйцо?","hu":"Húsvét: kérsz egy piros tojást?","target":"magyar-szokasok.html?level=A1&tema=husvet","keywords":"magyar szokások венгерские традиции"},{"ru":"1 мая: дерево, которое украсили лентами","hu":"Május 1.: a fa, amelyik szalagot kapott","target":"magyar-szokasok.html?level=A1&tema=majus-1","keywords":"magyar szokások венгерские традиции"},{"ru":"20 августа: ломтик нового хлеба","hu":"Augusztus 20.: egy szelet új kenyér","target":"magyar-szokasok.html?level=A1&tema=augusztus-20","keywords":"magyar szokások венгерские традиции"}],"speak":[{"ru":"У ветеринара","hu":"Állatorvosnál","target":"elo-magyar-a1-parbeszedek.html?tema=a1-0","keywords":"párbeszéd диалог"},{"ru":"Покупки для рождественского ужина","hu":"Karácsonyi menü – a boltban","target":"elo-magyar-a1-parbeszedek.html?tema=a1-1","keywords":"párbeszéd диалог"},{"ru":"Покупка подарков","hu":"Ajándékvásárlás","target":"elo-magyar-a1-parbeszedek.html?tema=a1-2","keywords":"párbeszéd диалог"},{"ru":"В гостях на Рождество","hu":"Vendégség karácsonykor","target":"elo-magyar-a1-parbeszedek.html?tema=a1-3","keywords":"párbeszéd диалог"},{"ru":"Опоздание и транспорт","hu":"Késés és közlekedés","target":"elo-magyar-a1-parbeszedek.html?tema=a1-4","keywords":"párbeszéd диалог"},{"ru":"У ветеринара — прививки и профилактика","hu":"Állatorvosnál – oltás és megelőzés","target":"elo-magyar-a1-parbeszedek.html?tema=a1-5","keywords":"párbeszéd диалог"},{"ru":"Ежедневные прогулки с собакой","hu":"Kutyasétáltatás a mindennapokban","target":"elo-magyar-a1-parbeszedek.html?tema=a1-6","keywords":"párbeszéd диалог"},{"ru":"Подготовка к Рождеству","hu":"Karácsonyi készülődés","target":"elo-magyar-a1-parbeszedek.html?tema=a1-7","keywords":"párbeszéd диалог"},{"ru":"Блоха или клещ?","hu":"Bolha vagy kullancs?","target":"elo-magyar-a1-parbeszedek.html?tema=a1-8","keywords":"párbeszéd диалог"}]},"A2":{"read":[{"ru":"Памятный день","hu":"Egy emlékezetes nap","target":"a1-a2-tematikus-olvasmanyok.html?level=A2&tema=7","keywords":"olvasmány чтение"},{"ru":"На рынке и в ресторане","hu":"A piacon és az étteremben","target":"a1-a2-tematikus-olvasmanyok.html?level=A2&tema=8","keywords":"olvasmány чтение"},{"ru":"Город или деревня?","hu":"Város vagy falu?","target":"a1-a2-tematikus-olvasmanyok.html?level=A2&tema=9","keywords":"olvasmány чтение"},{"ru":"Покупка одежды","hu":"Ruhavásárlás","target":"a1-a2-tematikus-olvasmanyok.html?level=A2&tema=10","keywords":"olvasmány чтение"},{"ru":"Планы путешествия","hu":"Utazási tervek","target":"a1-a2-tematikus-olvasmanyok.html?level=A2&tema=11","keywords":"olvasmány чтение"},{"ru":"Неожиданная встреча","hu":"Egy váratlan találkozás","target":"a1-a2-tematikus-olvasmanyok.html?level=A2&tema=12","keywords":"olvasmány чтение"},{"ru":"Жизненный опыт","hu":"Élettapasztalatok","target":"a1-a2-tematikus-olvasmanyok.html?level=A2&tema=13","keywords":"olvasmány чтение"},{"ru":"Планы изменились","hu":"Megváltozott a terv","target":"a2-b1-uj-helyzetek.html?lecke=15","keywords":"olvasmány чтение A2–B1"},{"ru":"Выходные за городом","hu":"Egy hétvége vidéken","target":"a2-b1-uj-helyzetek.html?lecke=16","keywords":"olvasmány чтение A2–B1"},{"ru":"Куда пойдём?","hu":"Mit nézzünk meg?","target":"a2-b1-uj-helyzetek.html?lecke=17","keywords":"olvasmány чтение A2–B1"},{"ru":"Попробуем что-нибудь новое!","hu":"Próbáljunk ki valami újat!","target":"a2-b1-uj-helyzetek.html?lecke=18","keywords":"olvasmány чтение A2–B1"},{"ru":"Стоит ли покупать?","hu":"Megéri megvenni?","target":"a2-b1-uj-helyzetek.html?lecke=19","keywords":"olvasmány чтение A2–B1"},{"ru":"С машиной что-то не так","hu":"Valami nincs rendben az autóval","target":"a2-b1-uj-helyzetek.html?lecke=20","keywords":"olvasmány чтение A2–B1"},{"ru":"Я хочу именно так","hu":"Pontosan ilyet szeretnék","target":"a2-b1-uj-helyzetek.html?lecke=21","keywords":"olvasmány чтение A2–B1"},{"ru":"Четвероногий член семьи","hu":"A négylábú családtag","target":"a2-b1-uj-helyzetek.html?lecke=22","keywords":"olvasmány чтение A2–B1"},{"ru":"Меньше мусора, больше внимания","hu":"Kevesebb szemét, több odafigyelés","target":"a2-b1-uj-helyzetek.html?lecke=23","keywords":"olvasmány чтение A2–B1"},{"ru":"Куда уходят наши деньги?","hu":"Hová megy el a pénzünk?","target":"a2-b1-uj-helyzetek.html?lecke=24","keywords":"olvasmány чтение A2–B1"},{"ru":"Произошёл ущерб — что сказать?","hu":"Kár történt – mit mondjak?","target":"a2-b1-uj-helyzetek.html?lecke=25","keywords":"olvasmány чтение A2–B1"},{"ru":"Давайте спокойно обсудим!","hu":"Beszéljük meg nyugodtan!","target":"a2-b1-uj-helyzetek.html?lecke=26","keywords":"olvasmány чтение A2–B1"},{"ru":"Новый год: чечевица и добрые пожелания","hu":"Újév: lencse és jókívánság","target":"magyar-szokasok.html?level=A2&tema=ujev","keywords":"magyar szokások венгерские традиции"},{"ru":"Рождество: место за столом","hu":"Karácsony: egy hely az asztalnál","target":"magyar-szokasok.html?level=A2&tema=karacsony","keywords":"magyar szokások венгерские традиции"},{"ru":"Традиционный забой свиньи: чей синий фартук?","hu":"Disznóvágás: kié a kék kötény?","target":"magyar-szokasok.html?level=A2&tema=disznovagas","keywords":"magyar szokások венгерские традиции"},{"ru":"Пасха: хочешь красное яйцо?","hu":"Húsvét: kérsz egy piros tojást?","target":"magyar-szokasok.html?level=A2&tema=husvet","keywords":"magyar szokások венгерские традиции"},{"ru":"1 мая: дерево, которое украсили лентами","hu":"Május 1.: a fa, amelyik szalagot kapott","target":"magyar-szokasok.html?level=A2&tema=majus-1","keywords":"magyar szokások венгерские традиции"},{"ru":"20 августа: ломтик нового хлеба","hu":"Augusztus 20.: egy szelet új kenyér","target":"magyar-szokasok.html?level=A2&tema=augusztus-20","keywords":"magyar szokások венгерские традиции"}],"speak":[{"ru":"У ветеринара","hu":"Állatorvosnál","target":"elo-magyar-parbeszedek.html?topic=0","keywords":"párbeszéd диалог A2–B1"},{"ru":"Покупки для рождественского ужина","hu":"Karácsonyi menü – a boltban","target":"elo-magyar-parbeszedek.html?topic=1","keywords":"párbeszéd диалог A2–B1"},{"ru":"Покупка подарков","hu":"Ajándékvásárlás","target":"elo-magyar-parbeszedek.html?topic=2","keywords":"párbeszéd диалог A2–B1"},{"ru":"В гостях на Рождество","hu":"Vendégség karácsonykor","target":"elo-magyar-parbeszedek.html?topic=3","keywords":"párbeszéd диалог A2–B1"},{"ru":"Опоздание и транспорт","hu":"Késés és közlekedés","target":"elo-magyar-parbeszedek.html?topic=4","keywords":"párbeszéd диалог A2–B1"},{"ru":"У ветеринара — прививки и профилактика","hu":"Állatorvosnál – oltás és megelőzés","target":"elo-magyar-parbeszedek.html?topic=5","keywords":"párbeszéd диалог A2–B1"},{"ru":"Ежедневные прогулки с собакой","hu":"Kutyasétáltatás a mindennapokban","target":"elo-magyar-parbeszedek.html?topic=6","keywords":"párbeszéd диалог A2–B1"}]},"B1":{"read":[{"ru":"Планы изменились","hu":"Megváltozott a terv","target":"a2-b1-uj-helyzetek.html?lecke=15","keywords":"olvasmány чтение A2–B1"},{"ru":"Выходные за городом","hu":"Egy hétvége vidéken","target":"a2-b1-uj-helyzetek.html?lecke=16","keywords":"olvasmány чтение A2–B1"},{"ru":"Куда пойдём?","hu":"Mit nézzünk meg?","target":"a2-b1-uj-helyzetek.html?lecke=17","keywords":"olvasmány чтение A2–B1"},{"ru":"Попробуем что-нибудь новое!","hu":"Próbáljunk ki valami újat!","target":"a2-b1-uj-helyzetek.html?lecke=18","keywords":"olvasmány чтение A2–B1"},{"ru":"Стоит ли покупать?","hu":"Megéri megvenni?","target":"a2-b1-uj-helyzetek.html?lecke=19","keywords":"olvasmány чтение A2–B1"},{"ru":"С машиной что-то не так","hu":"Valami nincs rendben az autóval","target":"a2-b1-uj-helyzetek.html?lecke=20","keywords":"olvasmány чтение A2–B1"},{"ru":"Я хочу именно так","hu":"Pontosan ilyet szeretnék","target":"a2-b1-uj-helyzetek.html?lecke=21","keywords":"olvasmány чтение A2–B1"},{"ru":"Четвероногий член семьи","hu":"A négylábú családtag","target":"a2-b1-uj-helyzetek.html?lecke=22","keywords":"olvasmány чтение A2–B1"},{"ru":"Меньше мусора, больше внимания","hu":"Kevesebb szemét, több odafigyelés","target":"a2-b1-uj-helyzetek.html?lecke=23","keywords":"olvasmány чтение A2–B1"},{"ru":"Куда уходят наши деньги?","hu":"Hová megy el a pénzünk?","target":"a2-b1-uj-helyzetek.html?lecke=24","keywords":"olvasmány чтение A2–B1"},{"ru":"Произошёл ущерб — что сказать?","hu":"Kár történt – mit mondjak?","target":"a2-b1-uj-helyzetek.html?lecke=25","keywords":"olvasmány чтение A2–B1"},{"ru":"Давайте спокойно обсудим!","hu":"Beszéljük meg nyugodtan!","target":"a2-b1-uj-helyzetek.html?lecke=26","keywords":"olvasmány чтение A2–B1"}],"speak":[{"ru":"У ветеринара","hu":"Állatorvosnál","target":"elo-magyar-parbeszedek.html?topic=0","keywords":"párbeszéd диалог A2–B1"},{"ru":"Покупки для рождественского ужина","hu":"Karácsonyi menü – a boltban","target":"elo-magyar-parbeszedek.html?topic=1","keywords":"párbeszéd диалог A2–B1"},{"ru":"Покупка подарков","hu":"Ajándékvásárlás","target":"elo-magyar-parbeszedek.html?topic=2","keywords":"párbeszéd диалог A2–B1"},{"ru":"В гостях на Рождество","hu":"Vendégség karácsonykor","target":"elo-magyar-parbeszedek.html?topic=3","keywords":"párbeszéd диалог A2–B1"},{"ru":"Опоздание и транспорт","hu":"Késés és közlekedés","target":"elo-magyar-parbeszedek.html?topic=4","keywords":"párbeszéd диалог A2–B1"},{"ru":"У ветеринара — прививки и профилактика","hu":"Állatorvosnál – oltás és megelőzés","target":"elo-magyar-parbeszedek.html?topic=5","keywords":"párbeszéd диалог A2–B1"},{"ru":"Ежедневные прогулки с собакой","hu":"Kutyasétáltatás a mindennapokban","target":"elo-magyar-parbeszedek.html?topic=6","keywords":"párbeszéd диалог A2–B1"}]},"B2":{"read":[],"speak":[]}};
const guidedHungarian={"A1":["Első tíz ismerős szó","Köszönés és bemutatkozás","Családom","Otthonom","Ételek és italok","Napirend: ma és holnap","Kérdések és rövid válaszok","Hol? Helyhatározó -ban/-ben","Név, foglalkozás és lakcím","Országok és nyelvek","Számok 1–10","Számok 11–20, bemutatkozás","Rokonok","Foglalkozások és munkahely","Emberek leírása","Van és nincs","A lakás helyiségei","Hová? -ba/-be","Az asztalon: -on/-en/-ön","Helyzetek a tanteremben","Jelen idő: tanulok, tanulsz","Szeretek és nem szeretek","Napok és időpontok","Boltban: kérek és -t","Udvarias kérés: szeretnék","Mennyiség: hány, mennyi","Étterem: étlap, rendelés, számla","Piac: árak, mennyiség","Város: mi hol található","Útbaigazítás","Tömegközlekedés","Menetrend, indulás","Szabadidő","Sport és képességek","Időjárás és évszakok","Hétvégi tervek","Testrészek","Tünetek","Orvosnál","Gyógyszertárban","Szókincsismétlés","Nyelvtani maraton","Hallásértés és ismétlés","Egy nap Magyarországon","Magyar a mindennapokban","Önálló beszéd és írás"],"A2":["Kommunikáció és tervek","Lakás és költözés","Tegnap és ma: múlt idő"]};
guidedHungarian.A2.push(...window.A2Units.map(u=>u.hu));
const guidedKeywords={A1:{
 0:'первые слова szavak első szavak',
 1:'привет здравствуйте приветствие поздороваться добрый день добрый вечер доброе утро köszönés üdvözlés szia jó napot'
}};
function guidedTopics(l){return (window.TanuloWorkbook?.overview(l)?.lessons||[]).map((x,i)=>entry((i+1)+'. '+x.title,(i+1)+'. '+(guidedHungarian[l]?.[i]||x.title),'@lesson:'+i,'урок lecke tanfolyam '+(guidedKeywords[l]?.[i]||'')))}
const categoryKeywords={vocab:'слова лексика словарь szavak szótár',grammar:'грамматика правила nyelvtan szabályok'};
const a2Themes=[["Планы, досуг и встречи","Tervek, szabadidő, találkozások",[["Урок: общение и планы","Vezetett lecke: kommunikáció és tervek","@lesson:0"],["Диалог: поездка на выходных","Hétvégi kirándulás","a2.html?lesson=0"],["Чтение: планы путешествия","Utazási tervek","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=11"],["Практика: планы изменились (A2–B1)","Megváltozott a terv","a2-b1-uj-helyzetek.html?level=A2&lecke=15"],["Письмо: приглашение на ужин","Meghívás egy közös vacsorára","a2-iras.html?task=kozos-vacsora"]]],["Жильё и соседи","Lakás, költözés, szomszédok",[["Урок: жильё и переезд","Vezetett lecke: lakás és költözés","@lesson:1"],["Диалог: аренда квартиры","Lakásbérlés telefonon","a2.html?lesson=1"],["Чтение: город или деревня?","Város vagy falu?","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=9"],["Практика: сообщение владельцу","Üzenet a tulajdonosnak","a2-communication-lab.html?scene=rental"],["Письмо: сообщение соседу","Üzenet a szomszédnak","a2-iras.html?task=szomszednak-uzenet"]]],["Прошедшее время и события","Múlt idő és élmények",[["Урок: вчера и сегодня","Vezetett lecke: tegnap és ma","@lesson:2"],["Чтение: памятный день","Egy emlékezetes nap","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=7"],["Чтение: неожиданная встреча","Egy váratlan találkozás","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=12"],["Чтение: жизненный опыт","Élettapasztalatok","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=13"]]],["Покупки, еда и услуги","Vásárlás, étkezés, szolgáltatások",[["Диалог: на рынке","Vásárlás a piacon","a2.html?lesson=2"],["Чтение: рынок и ресторан","A piacon és az étteremben","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=8"],["Чтение: покупка одежды","Ruhavásárlás","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=10"],["Грамматика: два спряжения","Kérek vagy kérem?","tanfolyami.html?level=A2&lesson=5"],["Практика: не тот заказ","Másik rendelést kaptam","a2-communication-lab.html?scene=order"],["Диалог: отправка посылки","Csomagfeladás a postán","a2.html?lesson=4"],["Диалог: сломался телефон","Elromlott a telefon","a2.html?lesson=6"]]],["Транспорт и поездки","Közlekedés és utazás",[["Диалог: покупка билета","Vonatjegy vásárlása","a2.html?lesson=3"],["Урок: на вокзале","A vasútállomáson","tanfolyami.html?level=A2&lesson=3"],["Практика: пересадка","Átszállás a pályaudvaron","a2-communication-lab.html?scene=transfer"],["Чтение: новая автобусная остановка","Mária új buszmegállója","a2-olvasas.html?lesson=maria-busza"]]],["Здоровье и запись на приём","Egészség, orvos, időpontfoglalás",[["Диалог: у врача","Időpont az orvosnál","a2.html?lesson=5"],["Урок: запись на приём","Időpontot szeretnék kérni","tanfolyami.html?level=A2&lesson=4"],["Практика: перенести запись","Új időpont","a2-communication-lab.html?scene=appointment"],["Практика: в аптеке","A gyógyszertárban","a2-communication-lab.html?scene=pharmacy"],["Диалог A2–B1: у ветеринара","Állatorvosnál","elo-magyar-parbeszedek.html?level=A2&topic=0"]]],["Работа, распорядок и учёба","Munka, napirend és tanulás",[["Диалог: на работе","A munkahelyen","a2.html?lesson=7"],["Чтение: утро Виктора","Viktor szerdai reggele","a2-olvasas.html?lesson=viktor-reggele"],["Письмо: изменение времени на работе","Időpontváltozás a munkahelyen","a2-iras.html?task=munkahelyi-uzenet"],["Диалог: языковые курсы","Nyelvtanfolyam és tanulás","a2.html?lesson=9"],["Письмо: мои занятия венгерским","Tapasztalataim a magyarórán","a2-iras.html?task=magyar-tanfolyam"],["Практика: продлить книгу","Könyvet hosszabbítok","a2-communication-lab.html?scene=library"]]],["Праздники, погода и традиции","Ünnepek, időjárás és hagyományok",[["Чтение: венгерские традиции","Magyar szokások","magyar-szokasok.html?level=A2"],["Адвент в Венгрии","Advent Magyarországon","advent.html?level=A2"],["Диалог: погода на выходных","Hétvégi időjárás","a2.html?lesson=8"],["Диалог A2–B1: рождественский ужин","Karácsonyi menü – a boltban","elo-magyar-parbeszedek.html?level=A2&topic=1"]]]];
window.A2Units.forEach(({hu,lesson},i)=>a2Themes.push([lesson.title,hu,[[lesson.title,hu,'@lesson:'+(i+3)]]]));
const catalog=l=>{
 const f=l.toLowerCase(),begin=l==='A1'||l==='A2',a=l==='A1',mid=l==='A2'||l==='B1';
 return {
 lessons:[entry(begin?'Все уроки по порядку':'Диалоги по темам',begin?'Összes vezetett lecke':'Tematikus párbeszédek',begin?'@catalog':f+'.html'),entry('Материалы курса','Tanfolyami gyakorlók','tanfolyami.html?level='+l),...(begin?[entry('Продолжить обучение','Tanulás folytatása','@lessonsPrimary')]:[])],
 vocab:[entry('Полный словарь уровня','A szint teljes szótára','@navFullWords'),entry('Карточки','Szókártyák','@view:cards'),entry('Тест по словам','Szókincsteszt','@view:quiz'),...(a?[entry('Словарный тренажёр','Szókincstréner','a1-szokincs-trener.html'),entry('Полный маршрут: по 5 слов','Teljes szókincstanulási út','a1-szokincs-trener.html?mode=route')]:[])],
 grammar:[...(begin?[entry('Учебник грамматики','Nyelvtani tankönyv','nyelvtan.html?level='+l)]:[]),entry('Сопоставительная грамматика','Összehasonlító nyelvtan (A1–B2)','kontrasztiv-nyelvtan.html'),...(a?[entry('Повторение правил','Nyelvtani ismétlés','a1-nyelvtani-ismetles.html'),entry('Работа над ошибками','Nyelvtani hibajavítás','a1-grammar-review.html')]:[])],
 read:[...recent(l).filter(r=>/^(a1-a2-tematikus|magyar-szokasok|advent|a2-b1-uj|b2-olvasmanyok)/.test(r.target)),...(a?[entry('Чтение и понимание','Olvasott szövegértés','a1-szovegertes.html'),entry('Тематическое чтение A1+','Tematikus olvasmányok A1+','a1plus.html')]:l==='A2'?[entry('Чтение A2','Olvasásgyakorló A2','a2-olvasas.html')]:[]),entry('Тексты и диалоги '+l,'Szövegek és párbeszédek '+l,f+'.html')],
 youtube:a?[entry('Семья · с нуля (A0–A1)','Család · teljesen kezdőknek','a1-youtube-atiratok.html','YouTube видео расшифровка семья продукты знакомство van nincs család ételek átirat')]:[],
 listen:[...(a?[entry('Тренировка аудирования A1','Hallásértés A1','a1-hallasertes.html')]:[]),entry('Диалоги: режим «На слух»','Párbeszédek hallás után',f+'.html'),entry('Прослушивание предложений','Mondatok meghallgatása és értése','@view:sentences')],
 speak:[...recent(l).filter(r=>r.target.startsWith('elo-magyar')), ...(l==='A2'?[entry('Разговорная практика в реальных ситуациях','A2 kommunikációs műhely','a2-communication-lab.html')]:[]),...(a?[entry('Устная практика A1','Beszédgyakorlás A1','a1-beszedgyakorlas.html'),entry('Заказ в пекарне','Pékségi szituáció','pekseg.html')]:[]),entry('Диалоги '+l,'Párbeszédek '+l,f+'.html'),...(mid?[entry('Жизненные ситуации','Életszerű helyzetek','ecl.html')]:[]),...(l==='B1'||l==='B2'?[entry('Дела в Венгрии (B1)','Ügyintézés (B1)','ecl.html?lesson=18'),entry('Госуслуги, переезд, врач','Kormányablak, költözés, orvos','ecl.html?lesson=21'),entry('Работа и банковский счёт','Munka és bankszámla','ecl.html?lesson=24')]:[])],
 write:[...(a?[entry('Тренировка письма A1','Írásgyakorlás A1','a1-irasgyakorlas.html')]:l==='A2'?[entry('Тренировка письма A2','Írásgyakorlás A2','a2-iras.html')]:[]),entry('Письменные ответы в диалогах','Írásbeli válaszok a párbeszédekben',f+'.html')],
 practice:[...(!a?[entry('Задание дня','Napi küldetés','napi-magyar.html?level='+l)]:[]),...(a?[entry('Игровая тренировка','Oktatójátékok','a1-oktatokjatekok.html'),entry('Короткая практика на сегодня','Mai rövid gyakorlás','@quickReviewPrimary'),entry('Задание дня','Napi küldetés','a1-mission.html'),entry('Маршрут A1 · 46 уроков','46 leckés gyakorlóút','a1-lesson-practice.html')]:[]),...(begin?[entry('Игровой маршрут A1–A2','Játékos tanulási út A1–A2','kaland.html'),entry('Шаг за шагом A1–A2','Lépésről lépésre A1–A2','lepesenkent.html')]:[]),...(mid?[entry('Подготовка ECL: жизненные темы','ECL: hétköznapi témák','ecl.html')]:[])],
 exams:[...(a?[entry('Комплексный пробный экзамен','Komplex A1 próbavizsga','a1-komplex-vizsga.html'),entry('47–48. Пробный и итоговый экзамены','47–48. Próba- és záróvizsga','a1-exams-full.html')]:[]),entry('Тест уровня: слова и предложения','Szintteszt: szavak és mondatok','@examOpen'),entry('Определение уровня A1–C1','Szintfelmérő teszt','szintfelmero.html')],
 progress:[...(a?[entry('Мои достижения A1','A1 fejlődésem','a1-fejlodes.html')]:[]),entry('Мои результаты и повторение','Eredményeim és ismétlés','@view:review')]
 };
};
const active=()=>document.querySelector('.welcome .level.active')?.dataset.level||'A1';
const selected=()=>radio.querySelector('input:checked')?.value||'A1';
function remember(l){try{sessionStorage.setItem('tanmuhely-nav-level',l);localStorage.setItem('tanmuhely-last-level',l)}catch{}}
const sharedLevelPages=new Set(['elo-magyar-parbeszedek.html','a2-b1-uj-helyzetek.html','kaland.html','lepesenkent.html','kontrasztiv-nyelvtan.html','kommunikacio.html','ecl.html']);
function linkForLevel(target,l){const [base,hash]=target.split('#');const [path,query]=base.split('?');if(!sharedLevelPages.has(path))return target;const params=new URLSearchParams(query||'');if(!params.has('level'))params.set('level',l);return path+'?'+params.toString()+(hash?'#'+hash:'');}

function activate(l){remember(l);if(active()!==l)document.querySelector('.welcome .level[data-level="'+l+'"]')?.click();const input=radio.querySelector('input[value="'+l+'"]');if(input)input.checked=true;}
function action(l,target,guided=false){
 activate(l);
 if(target.startsWith('@lesson:')){const i=Number(target.slice(8));if(!Number.isInteger(i)||i<0)return;home.hidden=true;document.documentElement.classList.remove('landing-mode');if(guided)window.TanuloWorkbook?.openGuided(i);else window.TanuloWorkbook?.openLesson(i);return;}
 if(target==='@catalog'){
  home.hidden=false;document.documentElement.classList.add('landing-mode');$('landingChooseLesson')?.click();return;
 }
 home.hidden=true;document.documentElement.classList.remove('landing-mode');$('studyBack')?.click();
 const control=target.startsWith('@view:')?hub.querySelector('[data-hub-view="'+target.slice(6)+'"]'):$(target.slice(1));
 if(control)control.click();
}
// Fold Hungarian accents and Russian ё/е without conflating the distinct letters й and и.
const normalize=s=>String(s).toLowerCase().normalize('NFC').replace(/ё/g,'е').replace(/\p{Script=Latin}/gu,ch=>ch.normalize('NFD').replace(/\p{M}/gu,''));
const searchWords=s=>normalize(s).match(/[\p{L}\p{N}]+/gu)||[];
function elem(t,txt){const n=document.createElement(t);if(txt!==undefined)n.textContent=txt;return n}
const queryParams=new URLSearchParams(location.search);
const lessonLink=(level,n)=>'?level='+level+'&lesson='+n;
const sharedQuery=()=>String(queryParams.get('q')||'').trim().slice(0,100);
const vocabA1=window.MAGYAR_OROSZ_DATA?.A1||[];
const dictionaryLinks={
 'viszlát':2,'ház':4,'lakás':4,'ajtó':4,'ablak':4,'szoba':17,'konyha':17,'ágy':17,'asztal':17,'szék':17,
 'alma':5,'víz':5,'kenyér':5,'tej':5,'ebéd':5,'reggel':6,'este':6,'tanul':21,'dolgozik':14
};
const dictionary=[
 {term:'szia',ru:'привет; пока (неформально)',example:'Szia! Hogy vagy?',exampleRu:'Привет! Как дела?',n:2},
 {term:'jó napot kívánok',ru:'добрый день; здравствуйте (вежливо)',example:'Jó napot kívánok! Anna vagyok.',exampleRu:'Здравствуйте! Я Анна.',n:2},
 {term:'köszönöm',ru:'спасибо; благодарю',example:'Köszönöm a segítséget!',exampleRu:'Спасибо за помощь!',n:2},
 ...Object.entries(dictionaryLinks).flatMap(([term,n])=>{
  const row=vocabA1.find(a=>a[0]===term);
  return row?[{term,ru:row[1],example:row[2],exampleRu:row[3],n}]:[];
 })
];
const hasWords=(parts,words)=>{const actual=searchWords(parts.join(' '));return words.every(w=>actual.some(t=>t.includes(w)))};
function dictionaryMatches(words){
 return dictionary.filter(d=>hasWords([d.term,d.ru],words)).sort((a,b)=>{
  const raw=words.join(' '),rank=d=>searchWords(d.term).join(' ')===raw||searchWords(d.ru).join(' ')===raw?1:0;
  return rank(b)-rank(a);
 }).slice(0,6);
}
function pronounce(text,notice){
 if(!window.TanuloTTS||!window.SpeechSynthesisUtterance){notice.textContent='На этом устройстве озвучивание недоступно.';return;}
 const utterance=new SpeechSynthesisUtterance(text);
 utterance.lang='hu-HU';utterance.rate=0.92;
 // Prefer local approved recordings; when no exact clip exists use an installed Hungarian voice.
 utterance.allowLegacyVoice=true;
 utterance.onend=()=>{notice.textContent='';};
 utterance.onerror=()=>{notice.textContent='Не удалось воспроизвести. Проверьте венгерский голос на устройстве.';};
 notice.textContent=window.TanuloTTS.speak(utterance)?'':'Нет записи или венгерского голоса на этом устройстве.';
}
function dictionaryCard(d){
 const card=elem('article');card.className='level-word-card';
 const term=elem('h4',d.term);term.lang='hu';
 const sample=elem('p',d.example);sample.lang='hu';
 const disclosure=elem('details');const summary=elem('summary','Перевод примера');const tr=elem('p',d.exampleRu);disclosure.append(summary,tr);
 const link=elem('a','Открыть урок A1 · '+d.n);link.href=lessonLink('A1',d.n);
 const row=elem('div');row.className='level-word-tools';
 const notice=elem('p');notice.setAttribute('role','status');
 for(const [text,caption] of [[d.term,'🔊 Слово'],[d.example,'🔊 Пример']]){
  const button=elem('button',caption);button.type='button';button.onclick=()=>pronounce(text,notice);row.append(button);
 }
 card.append(term,elem('p',d.ru),sample,disclosure,row,link,notice);return card;
}
function lessonRows(l){
 const data=catalog(l);
 return cats.flatMap(([id,icon,ru,hu])=>{
  const extras=l==='A2'&&id==='lessons'?a2Themes.flatMap(([r,h,links])=>links.filter(x=>!x[2].startsWith('@')).map(([rr,hh,t])=>entry(rr,hh,t,r+' '+h))):[];
  return [...data[id],...(topicIndex[l]?.[id]||[]),...(id==='lessons'?guidedTopics(l):[]),...extras].map(r=>({...r,l,section:ru,words:[ru,hu,r.ru,r.hu,r.keywords,categoryKeywords[id]||'']}));
 });
}
function courseMatches(words,preferred){
 const ordered=[preferred,...levels.filter(l=>l!==preferred)],seen=new Set();
 return ordered.flatMap(lessonRows).filter(r=>hasWords(r.words,words)).map((r,i)=>{
  const match=hasWords([r.ru,r.hu],words), keyword=hasWords([r.keywords],words);
  const score=(r.l===preferred?2:0)+(match?12:keyword?9:0)+(r.target.startsWith('@lesson:')?1:0);
  return {...r,score,i};
 }).sort((a,b)=>b.score-a.score||a.i-b.i).filter(r=>{
  const t=r.target.startsWith('@')?r.l+r.target:linkForLevel(r.target,r.l);
  if(seen.has(t))return false;
  seen.add(t);return true;
 });
}
function courseControl(r,l){
 let control;
 if(r.target.startsWith('@lesson:')){
  control=elem('a');control.href=lessonLink(l,Number(r.target.slice(8))+1);
 }else if(r.target.startsWith('@')){
  control=elem('button');control.type='button';control.onclick=()=>action(l,r.target);
 }else{
  control=elem('a');control.href=linkForLevel(r.target,l);control.addEventListener('click',()=>remember(l));
 }
 const hu=elem('small',r.hu);hu.lang='hu';
 control.append(elem('strong',r.ru),hu);return control;
}
function build(place,getLevel){
 const section=elem('section');section.className='level-directory';section.setAttribute('aria-label','Материалы уровня / Szint tananyagai');
 const title=elem('h2'),desc=elem('p','Выберите один раздел или найдите материал по названию. / Válassz témakört, vagy keress magyarul, oroszul.');desc.className='level-directory-desc';
 const label=elem('label','Поиск материалов / Tananyagkereső');const search=elem('input');search.type='search';search.maxLength=100;search.placeholder='Например: привет, грамматика, дом, ház';label.append(search);
 const list=elem('div');list.className='level-directory-grid';const status=elem('p');status.setAttribute('role','status');status.className='level-directory-status';
 const latest=elem('details');latest.className='level-directory-recent';const latestTitle=elem('summary','★ Новые материалы / Új tananyagok');const latestLinks=elem('div');latestLinks.className='level-directory-links';latest.append(latestTitle,latestLinks);
 section.append(title,latest,desc,label,status,list);place(section);
 let lastLevel=null;search.value=sharedQuery();section.querySelector('input').dataset.sharedCourseSearch='';
 function render(){const l=getLevel();if(lastLevel!==l){latest.open=false;lastLevel=l}title.textContent=l+' · Материалы / Tananyagok';const words=searchWords(search.value),q=words.length>0,data=catalog(l);list.replaceChildren();latestLinks.replaceChildren();const fresh=recent(l);latest.hidden=!!q||!fresh.length;for(const r of fresh){const link=elem('a');link.href=linkForLevel(r.target,l);link.append(elem('strong',r.ru),elem('small',r.hu));link.addEventListener('click',()=>remember(l));latestLinks.append(link)}
 if(q){
  const wordsFound=dictionaryMatches(words), materials=courseMatches(words,l);
  if(wordsFound.length){
   const part=elem('section');part.className='level-search-block';
   part.append(elem('h3','Мини-словарь'),...wordsFound.map(dictionaryCard));list.append(part);
  }
  if(materials.length){
   const part=elem('section');part.className='level-search-block';const links=elem('div');links.className='level-directory-links';
   const more=elem('button','Показать ещё');more.type='button';
   let shown=0;const add=()=>{
    const start=shown;
    for(const r of materials.slice(shown,shown+8)) {
     const control=courseControl(r,r.l);const level=elem('small',r.l+' · '+r.section);control.prepend(level);links.append(control);shown++;
    }
    more.hidden=shown===materials.length;
    if(start)links.children[start]?.focus();
   };
   more.onclick=add;add();part.append(elem('h3','Материалы курса'),links,more);list.append(part);
  }
  status.textContent=wordsFound.length||materials.length?'Слова: '+wordsFound.length+' · Материалы: '+materials.length:'Ничего не найдено. Попробуйте другое слово.';
  return;
 }
 status.textContent='';
 for(const [id,icon,ru,hu] of cats){
 const rows=data[id];if(!rows.length)continue;
 const d=elem('details');const summary=elem('summary');
 summary.append(elem('span',icon),elem('strong',ru),elem('small',hu));d.append(summary);
 const links=elem('div');links.className='level-directory-links';
 for(const r of rows)links.append(courseControl(r,l));
 d.append(links);if(l==='A2'&&id==='lessons'&&!q){
 const themed=elem('div');themed.className='a2-theme-routes';
 themed.append(elem('h3','Темы курса / Tanfolyam témakörök szerint'));
 themed.append(elem('p','Выберите тему. Внутри — уроки, чтение, диалоги и практика. Дополнительные материалы A2–B1 отмечены отдельно. / Válassz témát.'));
 for(const [i,[ruTitle,huTitle,materials]] of a2Themes.entries()){
  const group=elem('details');group.className='a2-theme-route';
  const heading=elem('summary');heading.append(elem('strong',(i+1)+'. '+ruTitle),elem('small',huTitle));group.append(heading);
  const items=elem('div');items.className='level-directory-links';
  for(const [ruLabel,huLabel,target] of materials){
   let c;if(target.startsWith('@')){c=elem('button');c.type='button';c.onclick=()=>action(l,target)}else{c=elem('a');c.href=linkForLevel(target,l);c.addEventListener('click',()=>remember(l))}
   c.append(elem('strong',ruLabel),elem('small',huLabel));items.append(c);
  }
  group.append(items);themed.append(group);
 }
 d.append(themed);
}d.addEventListener('toggle',()=>{if(d.open&&!search.value.trim())for(const other of list.children)if(other!==d&&other.tagName==='DETAILS')other.open=false});list.append(d)}
 }
 search.addEventListener('input',()=>{
  for(const other of document.querySelectorAll('[data-shared-course-search]')) {
   if(other!==search)other.value=search.value;
  }
  window.dispatchEvent(new Event('tanulo-course-search'));
 });window.addEventListener('tanulo-course-search',render);render();return render;
}
const deck=home.querySelector('.course-deck');if(!deck)return;
const old=elem('details');old.className='level-directory-legacy';old.append(elem('summary','Дополнительные настройки и прежние инструменты / Korábbi eszközök és beállítások'));
const heading=hub.querySelector('.study-hub-heading');for(const n of [...hub.children])if(n!==heading)old.append(n);hub.append(old);
const renderHome=build(n=>$('homeDirectory').append(n),selected),renderHub=build(n=>hub.insertBefore(n,old),active);
function sync(){if(home.hidden){remember(active());const input=radio.querySelector('input[value="'+active()+'"]');if(input)input.checked=true;}renderHome();renderHub();old.open=false;old.dataset.level=active();const back=$('studyBack');if(back)back.textContent='← Назад · '+active();if(heading){const h=heading.querySelector('h2'),p=heading.querySelector('p:last-child');if(h)h.textContent=active()+' · Выбор занятий / Tananyagválasztás';if(p)p.textContent='Выберите нужный раздел. / Válaszd ki a keresett témakört.'}}
radio.addEventListener('change',()=>{remember(selected());renderHome();compact()});document.querySelectorAll('.welcome .level').forEach(b=>b.addEventListener('click',sync));
document.querySelector('.landing-back')?.addEventListener('click',sync);$('studyBack')?.addEventListener('click',sync);
function compact(){const beginner=['A1','A2'].includes(selected());home.classList.toggle('beginner-menu',beginner);}
const css=elem('style');css.textContent='.beginner-menu .course-header a[href^="elo-magyar"],.beginner-menu .course-header a[href="a2-b1-uj-helyzetek.html"],.beginner-menu #traditionsReading,.beginner-menu #a1a2ThemeReading,.beginner-menu .a1-quick-practice{display:none!important}.level-directory-recent{margin:.65rem 0 1rem;padding:.65rem;border:1px solid #86aa99;border-radius:.9rem;background:#eef7ef;color:#164b40}.level-directory-recent summary{cursor:pointer;font-weight:750;padding:.4rem}.level-directory-recent[hidden]{display:none!important}.level-directory-recent .level-directory-links{margin-top:.5rem}.level-directory-recent .level-directory-links a{min-height:44px}.level-directory-links a:focus-visible,.level-directory-links button:focus-visible{outline:3px solid #176e61;outline-offset:3px}';css.textContent+='.a2-theme-routes{padding:.75rem .45rem}.a2-theme-routes h3{margin:.5rem 0;font-size:1.05rem}.a2-theme-routes p{font-size:.9rem;margin:.5rem 0}.a2-theme-route{margin:.5rem 0;border:1px solid #b1cfc2;border-radius:.65rem;background:#fff}.a2-theme-route>summary{display:flex!important;flex-direction:column;align-items:flex-start!important;min-height:44px;padding:.65rem;cursor:pointer}.a2-theme-route .level-directory-links{padding:.35rem .6rem .65rem}';document.head.append(css);
const params=new URLSearchParams(location.search);let requested=params.get('level');if(!requested&&!location.hash&&!params.has('open')&&!params.has('review')&&!params.has('scene')&&!params.has('listen')&&!params.has('recall')){try{requested=sessionStorage.getItem('tanmuhely-nav-level')||localStorage.getItem('tanmuhely-last-level')}catch{}}
if(levels.includes(requested)&&!home.hidden){activate(requested);radio.dispatchEvent(new Event('change'))}sync();compact();
const directory=$('homeDirectory');
$('openCourseSearch')?.addEventListener('click',()=>{
 directory.open=true;directory.querySelector('input')?.focus();
});
if(sharedQuery()&&directory){
 const more=$('landingExtras');if(more)more.open=true;
 directory.open=true;
 if(!home.hidden)requestAnimationFrame(()=>directory.querySelector('input')?.focus({preventScroll:true}));
}
const lessonRaw=queryParams.get('lesson')||'',lessonNumber=/^[1-9]\d{0,2}$/.test(lessonRaw)?Number(lessonRaw):0;
if(lessonNumber&&levels.includes(requested)&&!home.hidden&&guidedTopics(requested).length>=lessonNumber)action(requested,'@lesson:'+(lessonNumber-1),requested==='A2'&&queryParams.get('guided')==='1');
window.addEventListener('pageshow',compact);document.querySelector('.landing-back')?.addEventListener('click',compact);
})();
