/* Guided Hungarian workbook. Existing source data and assessment records are not modified. */
(() => {
'use strict';
const $=id=>document.getElementById(id),root=document.documentElement;
const view=$('integratedLessonView'),hub=$('studyHub'),back=$('studyBack');
if(!view||!hub||!back)return;
const KEY='magyarorosz.lesson-route.v1',WRITING='magyarorosz.mini-compositions.v1';
const alphabet=[['a','короткое [ɒ]'],['á','долгое [aː]'],['b','б'],['c','ц'],['cs','ч'],['d','д'],['dz','дз'],['dzs','дж'],['e','открытое [ɛ]'],['é','долгое [eː]'],['f','ф'],['g','г'],['gy','мягкое [ɟ]'],['h','[h], лёгкий выдох, как в ház'],['i','и'],['í','долгое и'],['j','й'],['k','к'],['l','л'],['ly','й'],['m','м'],['n','н'],['ny','мягкое [ɲ]'],['o','короткое о'],['ó','долгое о'],['ö','[ø]'],['ő','долгое [øː]'],['p','п'],['q','в заимствованиях'],['r','р'],['s','ш'],['sz','с'],['t','т'],['ty','мягкое [c]'],['u','у'],['ú','долгое у'],['ü','[y]'],['ű','долгое [yː]'],['v','в'],['w','в заимствованиях'],['x','кс'],['y','в заимствованиях'],['z','з'],['zs','ж']];
const courses={"A1":[{"title":"Первые десять знакомых слов","words":["telefon","metró","taxi","rádió","internet","bank","pizza","banán","film","park"],"grammar":["Знакомые слова, артикли и первые предложения — Ismerős szavak, névelők és első mondatok","Ez — «это», egy — «один / неопределённый артикль». Mi ez? — «Что это?» És ez? — «А это?» Ez egy telefon. — «Это телефон». Ударение обычно на первом слоге. Ez a metró. — «Это метро». Van internet. — «Есть интернет». Для задания с egy выбирайте предмет, который можно сосчитать. Обратите внимание на ó в metró и rádió, á в banán.","Ez egy telefon. — Это телефон."],"dialogue":["Mi ez?","Ez egy telefon.","És ez?","Ez egy rádió."],"composition":["Мои первые венгерские предложения","Составьте не менее 2 коротких предложений по изученному образцу Ez egy … . Используйте слова из этой страницы.","Ez egy telefon. / Ez egy taxi. / Ez egy park."],"min":2,"reading":{"lines":[["Ez egy telefon.","Это телефон."],["Ez egy taxi.","Это такси."],["Ez a metró.","Это метро."]],"q":"Что такое «Ez egy taxi»?","options":["Это такси.","Это радио.","Это телефон."],"answer":0},"preparation":[["Mi ez?","Что это?","Mi? — что?; ez — это. Вопрос о предмете."],["Ez egy telefon.","Это телефон.","Ez — это; egy — неопределённый артикль перед исчисляемым существительным."],["És ez?","А это?","És — и, а. Краткий вопрос о другом предмете."],["Ez egy rádió.","Это радио.","По той же модели: ez egy + существительное. В слове rádió долгие á и ó."]],"grammarTable":[["Ez egy telefon.","Это телефон.","ez + egy + существительное"],["Mi ez?","Что это?","вопрос о предмете"],["Ez a metró.","Это метро.","a — определённый артикль"]]},{"title":"Приветствия и знакомство","words":["én","te","ő","igen","nem","magyar","beszél","vagy","hogy","ki","mi"],"senses":{"vagy":["ты есть (форма lenni)","Te otthon vagy.","Ты дома."],"hogy":["как?","Hogy vagy?","Как дела?"],"ki":["кто?","Ki ő?","Кто это? (о человеке)"],"mi":["что?","Mi ez?","Что это?"]},"extra":[["Szia!","Привет!","Szia! Hogy vagy?","Привет! Как дела?"],["Jó napot!","Добрый день!","Jó napot kívánok!","Добрый день!"],["Köszönöm.","Спасибо.","Köszönöm szépen.","Большое спасибо."],["Jól vagyok.","У меня всё хорошо.","Jól vagyok, köszönöm.","У меня всё хорошо, спасибо."]],"grammar":["Личные местоимения и глагол lenni (быть) — Személyes névmások és a lenni ige","Én — я, te — ты, ő — он/она. В настоящем времени: én vagyok — форма «быть» для 1-го лица, te vagy — для 2-го. В русском языке в таких предложениях глагол обычно опускается: Magyar vagyok. — Я венгр / венгерка. Jól vagyok. — У меня всё хорошо. Hogy vagy? — Как дела? В 3-м лице при именном сказуемом van не употребляется: Ő tanár. — Он/она учитель. При указании места van необходимо: Ő otthon van. — Он/она дома. Личные местоимения én и te часто опускаются, если лицо понятно по глагольному окончанию. Выражение A nevem Anna. («Меня зовут Анна») запомните целиком: név — имя, nevem — моё имя. Здесь основа меняется. Is означает «тоже»: Én is jól vagyok.","Én jól vagyok. — У меня всё хорошо. / Te hogy vagy? — А как ты? / A nevem Péter. — Меня зовут Петер."],"dialogue":["Szia!","Szia! Hogy vagy?","Jól vagyok, köszönöm. És te?","Én is jól vagyok."],"composition":["О себе","Напишите не менее 3 коротких предложений по образцам: кто вы, как вас зовут, как себя чувствуете.","A nevem Anna. / Magyar vagyok. / Jól vagyok."],"min":3,"reading":{"lines":[["Szia!","Привет!"],["A nevem Anna.","Меня зовут Анна."],["Jól vagyok, köszönöm.","У меня всё хорошо, спасибо."]],"q":"Как зовут человека в тексте?","options":["Анна","Петер","Не сказано"],"answer":0},"preparation":[["Szia!","Привет!","Неформальное приветствие. Можно сказать знакомому человеку."],["Szia! Hogy vagy?","Привет! Как дела?","Hogy vagy? — вопрос о самочувствии. В вопросе важна естественная интонация."],["Jól vagyok, köszönöm. És te?","У меня всё хорошо, спасибо. А у тебя?","Jól vagyok — у меня всё хорошо; és — и, а; te — ты."],["Én is jól vagyok.","У меня тоже всё хорошо.","is после én означает «тоже»; не путайте его с вопросительным словом."],["A nevem ...","Меня зовут ...","Например: A nevem Anna. / A nevem Péter."]],"grammarTable":[["Én jól vagyok.","У меня всё хорошо.","én → vagyok"],["Te jól vagy.","У тебя всё хорошо.","te → vagy"],["Ő tanár.","Он / она учитель.","в 3-м лице связка отсутствует"]]},{"title":"Моя семья","words":["anya","apa","család","gyerek","fiú","lány","nő","férfi","barát","testvér"],"grammar":["Члены семьи и выражение принадлежности — Családtagok és birtokos személyjelezés","Ki ez? — «Кто это?». Ő — «он» или «она». Anyuka — «мама», anyukám — «моя мама»; apuka — «папа», apukám — «мой папа». Перед притяжательным показателем -m конечная a удлиняется: a → á. Család — «семья», családom — «моя семья»: здесь добавляется -om. Формы окончания у существительных различаются. В выражении Ő az anyukám. артикль az стоит перед гласной a; в Ez a családom. артикль a стоит перед согласной cs. Эти модели не требуют глагола van.","Ki ez? — Ő az anyukám. / És ő? — Ő az apukám. / Ez a családom."],"dialogue":["Ki ez?","Ő az anyukám.","És ő?","Ő az apukám."],"composition":["Моя семья","Расскажите о своей или вымышленной семье в 3–5 коротких предложениях. Не нужно сообщать личные сведения.","Ez a családom. / Ő az anyukám. / Ő az apukám."],"min":3,"reading":{"lines":[["Ez a családom.","Это моя семья."],["Ő az anyukám.","Это моя мама."],["Ő az apukám.","Это мой папа."]],"q":"Кого говорящий называет в тексте?","options":["Маму и папу.","Брата и сестру.","Бабушку и дедушку."],"answer":0},"preparation":[["Ki ez?","Кто это?","Ki — кто; ez — это. Вопрос о человеке."],["Ő az anyukám.","Это моя мама.","Ő — он или она. Anyuka — мама (ласкательно); anyukám — моя мама. Последняя a перед -m становится á."],["És ő?","А он/она?","És — и, а; ő — он или она. В венгерском языке это местоимение не различает род."],["Ő az apukám.","Это мой папа.","Apuka — папа (ласкательно); apukám — мой папа. Перед -m последняя a меняется на á."],["Ez a családom.","Это моя семья.","Család — семья; családom — моя семья. В этой форме используется -om."]],"grammarTable":[["Ő az anyukám.","Это моя мама.","anyuka → anyukám"],["Ő az apukám.","Это мой папа.","apuka → apukám"],["Ez a családom.","Это моя семья.","család → családom"]]},{"title":"Мой дом","words":["ház","lakás","szoba","asztal","szék","ajtó","ablak","ágy","kert","kulcs"],"examples":{"szék":["Ez egy szék.","Это стул."],"szoba":["Ez a szobám.","Это моя комната."]},"extra":[["kert","сад","A kert szép.","Сад красивый."]],"grammar":["Местонахождение: hol? и -on — Helyhatározó: hol? és -on","Hol van a kulcs? — Где ключ? Az asztalon van. — Он на столе. Суффиксы -on/-en/-ön обозначают нахождение на поверхности: asztalon — на столе, széken — на стуле. A házban — в доме; a fiókban — в ящике. Для начала запомните эти формы. Van egy könyv az asztalon. — На столе есть книга. Vannak könyvek az asztalon. — На столе есть книги. Nincs könyv a polcon. — На полке нет книги. Nincsenek könyvek a polcon. — На полке нет книг. В единственном числе — van/nincs, во множественном — vannak/nincsenek. Множественное число часто образуется с -k и соединительной гласной: könyv → könyvek, szék → székek, pohár → poharak. Не добавляйте одну и ту же гласную механически ко всем словам. Перед чтением: szoba — комната, szobám — моя комната (a → á перед -m, как в anyukám). Для рассказа запомните две готовые фразы: Egy házban lakom. — Я живу в доме. Az ajtó nyitva van. — Дверь открыта. Форму lakom подробно изучим в следующем разделе о месте жительства.","Hol van a kulcs? — Az asztalon van. / A kulcs a szobában van. — Ключ в комнате."],"dialogue":["Hol van a kulcs?","Az asztalon van.","Köszönöm!","Szívesen!"],"composition":["Мой дом","Напишите четыре разных предложения о своём или вымышленном доме или квартире.","Egy házban lakom. / Ez a szobám. / Az ajtó nyitva van. / A kulcs az asztalon van."],"min":4,"reading":{"lines":[["Ez a szobám.","Это моя комната."],["Ez egy szék.","Это стул."],["A kulcs az asztalon van.","Ключ на столе."]],"q":"Где находится ключ?","options":["На столе.","В саду.","В школе."],"answer":0},"preparation":[["Hol van a kulcs?","Где ключ?","Hol? — где?; van — находится; a kulcs — ключ. Место спрашиваем словом hol."],["Az asztalon van.","Он на столе.","Asztal — стол, asztalon — на столе. Суффикс -on обозначает положение на поверхности."],["Köszönöm!","Спасибо!","Вежливый ответ после получения помощи."],["Szívesen!","Пожалуйста! (в ответ на благодарность)","Szívesen — распространённый ответ на köszönöm."]],"grammarTable":[["Hol van a kulcs?","Где ключ?","hol? — где?"],["A kulcs az asztalon van.","Ключ на столе.","asztal → asztalon"],["A kulcs a szobában van.","Ключ в комнате.","szoba → szobában"],["Van egy könyv az asztalon.","На столе есть книга.","единственное число → van"],["Vannak könyvek az asztalon.","На столе есть книги.","множественное число → vannak; könyv → könyvek"],["Nincs könyv a polcon.","На полке нет книги.","единственное число → nincs"],["Nincsenek könyvek a polcon.","На полке нет книг.","множественное число → nincsenek"]]},{"title":"Еда и напитки","words":["alma","kenyér","víz","tea","kávé","tej","sajt","tojás","eszik","iszik"],"grammar":["Заказ еды и напитков: винительный падеж — Tárgyeset (-t)","Kérek egy teát. — Чашку чая, пожалуйста. Tea → teát, víz → vizet, alma → almát. Винительный падеж обозначает прямое дополнение: Mit kérsz? — Что ты заказываешь? Суффикс содержит -t, но может меняться основа (víz → vizet) или удлиняться конечная гласная (tea → teát, alma → almát). Kérek — я прошу / мне, пожалуйста; kérsz — ты просишь. Cukorral? — С сахаром? Здесь -val/-vel уподобляется последнему согласному: cukor + -val → cukorral. Перед чтением и письмом запомните готовые формы: iszom — я пью, eszem — я ем. Kenyér → kenyeret (хлеб), tej → tejet (молоко). Szeretem a teát. — Я люблю чай. С определённым объектом a teát здесь употребляется форма szeretem; подробно сравним типы спряжения позже.","Mit kérsz? — Egy teát kérek. / Vizet kérek. — Мне воды, пожалуйста."],"dialogue":["Mit kérsz?","Egy teát kérek.","Cukorral?","Nem, köszönöm."],"composition":["Моя любимая еда","Напишите четыре разных предложения о том, что вы едите и пьёте.","Szeretem a teát. / Reggel kenyeret eszem. / Vizet iszom. / Este tejet iszom."],"min":4,"reading":{"lines":[["Kérek egy teát.","Мне чай, пожалуйста."],["Vizet iszom.","Я пью воду."],["Reggel kenyeret eszem.","Утром я ем хлеб."]],"q":"Что человек пьёт в предложении «Vizet iszom.»?","options":["Воду.","Чай.","Молоко."],"answer":0},"preparation":[["Mit kérsz?","Что ты будешь? / Что тебе принести?","Mit? — что? (объект действия); kérsz — ты просишь, заказываешь."],["Egy teát kérek.","Один чай, пожалуйста.","Tea → teát: конечная гласная a удлиняется до á перед суффиксом -t."],["Cukorral?","С сахаром?","Cukor — сахар; cukorral — с сахаром. Суффикс -val/-vel уподобляется последнему согласному."],["Nem, köszönöm.","Нет, спасибо.","Nem — нет; köszönöm — спасибо. Вежливый отказ."]],"grammarTable":[["Kérek egy teát.","Мне чай, пожалуйста.","tea → teát"],["Vizet kérek.","Мне воды, пожалуйста.","víz → vizet"],["Cukorral?","С сахаром?","cukor → cukorral"]]},{"title":"Мой день: сегодня и завтра","words":["ma","holnap","reggel","este","iskola","tanul","olvas","dolgozik","sétál","mindennap"],"examples":{"ma":["Ma tanulok.","Сегодня я учусь."],"holnap":["Holnap dolgozom.","Завтра я работаю."],"reggel":["Reggel tanulok.","Утром я учусь."],"este":["Este olvasok.","Вечером я читаю."],"iskola":["Ez egy iskola.","Это школа."],"tanul":["Magyarul tanulok.","Я учу венгерский язык."],"olvas":["Este olvasok.","Вечером я читаю."],"dolgozik":["Apa dolgozik.","Папа работает."],"sétál":["A parkban sétálok.","Я гуляю в парке."],"mindennap":["Mindennap tanulok.","Я учусь каждый день."]},"grammar":["Сегодня и завтра: настоящее время — Ma és holnap: jelen idő","Ma — сегодня, holnap — завтра, reggel — утром, este — вечером. Én tanulok — я учусь; te tanulsz — ты учишься. Én olvasok — я читаю; te olvasol — ты читаешь. Глагол dolgozik (работать): én dolgozom — я работаю, te dolgozol — ты работаешь. В венгерском языке настоящее время может описывать запланированное действие в будущем: Holnap dolgozom. — «Завтра я работаю». Сравните: ma tanulok — сегодня я учусь, holnap tanulok — завтра я буду учиться. Слово holnap указывает на будущее; отдельная форма будущего времени в этом примере не обязательна.","Ma tanulok. / Este olvasok. / Holnap dolgozom."],"dialogue":["Mit csinálsz ma?","Ma tanulok.","És holnap?","Holnap dolgozom."],"composition":["Мой день","Напишите 4 разных коротких предложения о том, что вы делаете сегодня, утром, вечером и завтра. Используйте образцы.","Ma tanulok. / Reggel tanulok. / Este olvasok. / Holnap dolgozom."],"min":4,"reading":{"lines":[["Ma tanulok.","Сегодня я учусь."],["Este olvasok.","Вечером я читаю."],["Holnap dolgozom.","Завтра я работаю."]],"q":"Что человек делает вечером?","options":["Читает.","Работает.","Гуляет."],"answer":0},"preparation":[["Mit csinálsz ma?","Что ты делаешь сегодня?","Mit? — что?; csinálsz — делаешь (ты); ma — сегодня."],["Ma tanulok.","Сегодня я учусь.","Tanul — учиться; tanulok — я учусь. Подлежащее én обычно можно опустить."],["És holnap?","А завтра?","És — и, а; holnap — завтра."],["Holnap dolgozom.","Завтра я работаю.","Dolgozik — работать; dolgozom — я работаю. Отличается от формы tanulok."]],"grammarTable":[["Ma tanulok.","Сегодня я учусь.","tanul → tanulok"],["Este olvasok.","Вечером я читаю.","olvas → olvasok"],["Holnap dolgozom.","Завтра я работаю.","dolgozik → dolgozom"]]},{"title":"Вопросы и короткие ответы","words":["ma","holnap","anya","apa","iskola","bolt","park","lakik","tanul","olvas"],"extra":[["Ki?","кто?","Ki ez?","Кто это?"],["Mi?","что?","Mi ez?","Что это?"],["Hol?","где?","Hol van az iskola?","Где находится школа?"],["Mikor?","когда?","Mikor tanulsz?","Когда ты учишься?"],["Mit csinálsz?","что ты делаешь?","Mit csinálsz ma?","Что ты делаешь сегодня?"]],"grammar":["Вопросительные слова: ki, mi, hol, mikor — Kérdőszók","Ki? — кто? Mi? — что? Hol? — где? Mikor? — когда? Mit? — что? (винительный падеж). В вопросе Mit csinálsz? слово mit — прямое дополнение. Mikor tanulsz? — Когда ты учишься? Reggel tanulok. — Утром я учусь. Tanulok — я учусь, tanulsz — ты учишься. В нейтральном вопросе с личной формой глагола вопросительное слово обычно стоит непосредственно перед этой формой: Hol laksz? Mikor tanulsz? Mit olvasol? Перед вопросительным словом может стоять тема: Te hol laksz? — А ты где живёшь? В вопросах без глагола-связки, например Ki ez? и Mi ez?, это правило о позиции перед глаголом неприменимо.","Mikor tanulsz? — Reggel tanulok. / Mit csinálsz este? — Este olvasok."],"dialogue":["Mikor tanulsz?","Reggel tanulok.","Mit csinálsz este?","Este olvasok."],"composition":["Я умею задавать вопросы","Напишите не менее 4 разных коротких предложений по изученным образцам: два вопроса и два ответа.","Mikor tanulsz? / Reggel tanulok. / Mit csinálsz este? / Este olvasok."],"min":4,"reading":{"lines":[["Mikor tanulsz?","Когда ты учишься?"],["Reggel tanulok.","Я учусь утром."],["Mit csinálsz este?","Что ты делаешь вечером?"],["Este olvasok.","Вечером я читаю."]],"q":"Когда человек учится?","options":["Утром.","Вечером.","Завтра."],"answer":0},"preparation":[["Mikor tanulsz?","Когда ты учишься?","Mikor? — когда?; tanulsz — ты учишься."],["Reggel tanulok.","Утром я учусь.","Reggel — утром; tanulok — я учусь."],["Mit csinálsz este?","Что ты делаешь вечером?","Mit? — что?; este — вечером; csinálsz — делаешь (ты)."],["Este olvasok.","Вечером я читаю.","Olvasok — я читаю. Сравните: olvasol — ты читаешь."]],"grammarTable":[["Ki ez?","Кто это?","ki? — кто?"],["Hol van az iskola?","Где школа?","hol? — где?"],["Mikor tanulsz?","Когда ты учишься?","mikor? — когда?"]]},{"title":"Где? Местонахождение и -ban/-ben","words":["ház","lakás","szoba","iskola","bolt","park","kert","tanul","dolgozik","van"],"senses":{"van":["находится (о месте)","Anna a házban van.","Анна в доме."]},"extra":[["kert","сад","A kert szép.","Сад красивый."],["Hol?","где?","Hol van Anna?","Где Анна?"],["házban","в доме","Anna a házban van.","Анна в доме."],["iskolában","в школе","A fiú az iskolában van.","Мальчик в школе."],["boltban","в магазине","Apa a boltban van.","Папа в магазине."],["kertben","в саду","Anya a kertben van.","Мама в саду."]],"grammar":["Где? Суффиксы -ban/-ben — Hol? A -ban/-ben helyhatározórag","Hol? — где? Ház → házban, bolt → boltban, kert → kertben. Суффикс -ban/-ben обозначает нахождение внутри. С гласными заднего ряда обычно употребляется -ban, с гласными переднего ряда — -ben: házban, kertben. В словах со смешанными гласными, а также в некоторых словах только с e, é, i или í выбор суффикса нельзя надёжно определить по этому простому правилу; запоминайте форму вместе со словом. Iskola → iskolában: конечная a удлиняется перед суффиксом. Házban — в доме (где?), házba — в дом (куда?). A könyv a szobában van. — Книга в комнате. A könyvek a szobában vannak. — Книги в комнате. При множественном числе подлежащего в этих примерах van меняется на vannak, суффикс места остаётся прежним.","Apa a boltban van. / Anya a kertben van. / A gyerek az iskolában van."],"dialogue":["Hol van apa?","Apa a boltban van.","És anya?","Anya a kertben van."],"composition":["Где находится моя семья?","Напишите четыре разные простые фразы о том, где находятся люди или что расположено в доме. Пользуйтесь образцами.","Apa a boltban van. / Anya a kertben van. / Anna a házban van. / A fiú az iskolában van."],"min":4,"reading":{"lines":[["Hol van apa?","Где папа?"],["Apa a boltban van.","Папа в магазине."],["Anya a kertben van.","Мама в саду."]],"q":"Где мама?","options":["В саду.","В магазине.","В школе."],"answer":0},"preparation":[["Hol van apa?","Где папа?","Hol? — где?; apa — папа; van — находится."],["Apa a boltban van.","Папа в магазине.","Bolt — магазин, boltban — в магазине; -ban обозначает нахождение внутри."],["És anya?","А мама?","És — и, а; anya — мама. Краткий вопрос с опущенным сказуемым."],["Anya a kertben van.","Мама в саду.","Kert — сад, kertben — в саду; после гласного переднего ряда используется -ben."]],"grammarTable":[["Apa a boltban van.","Папа в магазине.","bolt → boltban"],["Anya a kertben van.","Мама в саду.","kert → kertben"],["A gyerek az iskolában van.","Ребёнок в школе.","iskola → iskolában"],["A könyvek a szobában vannak.","Книги находятся в комнате.","книга → книги: könyv → könyvek; van → vannak"]]}],"A2":[{"title":"Общение и планы","words":["beszélget","válaszol","telefonál","üzenet","kérdés","magyaráz","érdekel"],"extra":[["kérdés","вопрос","Van egy kérdésem.","У меня есть вопрос."],["magyaráz","объяснять","A tanár magyaráz.","Учитель объясняет."],["érdekel","интересовать","Érdekel a magyar nyelv.","Меня интересует венгерский язык."]],"grammar":["Разговор о планах и форма -ról/-ről — Beszélgetés tervekről","Beszélgetek — я беседую; beszélgetsz — ты беседуешь; beszélget — он/она беседует. Miről? — «О чём?», a holnapi programról — «о завтрашней программе / планах». Суффиксы -ról/-ről подчиняются гармонии гласных: programról, tervről. Szeretnél beszélgetni? — «Ты хотел(а) бы поговорить?» Здесь szeretnél — форма условного наклонения при обращении на ты; она выражает желание мягче, чем akarsz, а beszélgetni — инфинитив. Пример реального планирования: Szeretnék elmenni a Balatonhoz. — «Я хотел(а) бы поехать к Балатону». Mikor indulunk? — «Когда мы отправляемся?» Hogyan megyünk? — «Как поедем?» Эти вопросы расширяют знакомые по A1 mikor? и holnap. Для конкретной договорённости: Mikor találkozzunk? — когда нам встретиться? Találkozzunk tízkor! — давай встретимся в десять.","Van egy perced? / Miről szeretnél beszélgetni? — A holnapi programról."],"composition":["Планы на завтра","Напишите пять реплик короткого разговора с другом: спросите, есть ли минутка, назовите тему, предложите занятие, спросите время и предложите место встречи. По желанию, устно: 1) начните разговор; 2) предложите план; 3) уточните время и место.","Van egy perced? / A holnapi programról szeretnék beszélgetni. / Szeretnék sétálni a parkban. / Mikor találkozzunk? / Találkozzunk tízkor a park előtt!"],"min":5,"dialogue":["Szia! Van egy perced?","Igen. Miről szeretnél beszélgetni?","A holnapi programról.","Rendben, hallgatlak."],"reading":{"lines":[["Szia! Van egy perced?","Привет! У тебя есть минутка?"],["Miről szeretnél beszélgetni?","О чём ты хотел(а) бы поговорить?"],["A holnapi programról.","О завтрашних планах."]],"q":"О чём хотят поговорить?","options":["О планах на завтра.","О прошлом годе.","О еде."],"answer":0},"preparation":[["Szia! Van egy perced?","Привет! У тебя есть минутка?","Szia! — привет!; Van egy perced? — у тебя есть минутка? Perced — твоя минута (в выражении о наличии времени)."],["Igen. Miről szeretnél beszélgetni?","Да. О чём ты хотел(а) бы поговорить?","Igen — да; miről — о чём; szeretnél — ты хотел(а) бы; beszélgetni — разговаривать."],["A holnapi programról.","О завтрашней программе / планах.","Programról — о программе: -ról; holnapi — завтрашний."],["Rendben, hallgatlak.","Хорошо, я тебя слушаю.","Rendben — хорошо; hallgatlak — слушаю тебя."]],"grammarTable":[["Miről beszélgettek?","О чём вы разговариваете?","miről? — о чём?"],["A programról beszélgetünk.","Мы разговариваем о программе.","program → programról"],["A tervről beszélgetünk.","Мы разговариваем о плане.","terv → tervről"],["Szeretnék elmenni a Balatonhoz.","Я хотел(а) бы поехать к Балатону.","szeretnék + infinitivus; вежливое пожелание"],["Mikor indulunk?","Когда мы отправляемся?","mikor? — когда; indulunk — мы отправляемся"],["Hogyan megyünk?","Как мы поедем?","hogyan? — как; megyünk — мы идём / едем"]],"bridge":"Вспомните A1: Mikor? — «Когда?», Hol? — «Где?», holnap — «завтра». Цель: договориться с другом о плане, времени и месте."},{"title":"Жильё и переезд","words":["albérlet","költözik","szomszéd","emelet","lakás","lépcső","lift","szoba"],"extra":[["lépcső","лестница","A lépcső mellett állok.","Я стою рядом с лестницей."],["lift","лифт","A lift az első emeleten van.","Лифт находится на первом этаже."]],"grammar":["Направление и местонахождение: -ba/-be, -ban/-ben, -ból/-ből — Irány és hely","Сравните три вопроса: Hová? — куда? Hol? — где? Honnan? — откуда? Házba — в дом (движение внутрь), házban — в доме (местонахождение), házból — из дома (движение наружу). С гласными переднего ряда: kertbe, kertben, kertből. Lakásba — «в квартиру»: к lakás прибавляется -ba; á в основе уже долгая. В слове szoba конечное a удлиняется перед этим суффиксом: szobába — «в комнату». Hányadik emeleten van? — «На каком этаже?»; a másodikon — «на втором» по венгерскому счёту: földszint — уровень земли (в России обычно первый этаж), első emelet — следующий этаж, második emelet — ещё этажом выше.","Hová költözöl? — Egy új lakásba. / Hol vagy? — A lakásban. / Honnan jössz? — A házból."],"composition":["Переезд в новую квартиру","Представьте вымышленный переезд. Напишите пять предложений: куда переезжаете, где сейчас, откуда переносите вещи, на каком этаже квартира и есть ли лифт. По желанию, устно: 1) ответьте на Hová?; 2) на Hol?; 3) на Honnan? Обратите внимание на венгерский счёт этажей.","Egy új lakásba költözöm. / Most a régi lakásban vagyok. / A régi lakásból hozom a dobozokat. / Az új lakás a második emeleten van. / A házban van lift."],"min":5,"dialogue":["Hová költözöl?","Egy új lakásba.","Hányadik emeleten van?","A másodikon."],"reading":{"lines":[["Hová költözöl?","Куда ты переезжаешь?"],["Egy új lakásba.","В новую квартиру."],["Hányadik emeleten van?","На каком этаже она находится?"],["A másodikon.","На втором этаже по венгерскому счёту (на третьем по российскому)."]],"q":"На каком этаже квартира по венгерскому счёту?","options":["На втором.","На первом.","На третьем."],"answer":0},"preparation":[["Hová költözöl?","Куда ты переезжаешь?","Hová? — куда?; költözöl — ты переезжаешь."],["Egy új lakásba.","В новую квартиру.","-ba/-be: движение внутрь, «в квартиру»."],["Hányadik emeleten van?","На каком этаже находится?","Hányadik? — который по счёту?; emeleten — на этаже."],["A másodikon.","На втором.","Második — второй; -on — местонахождение."]],"grammarTable":[["A házba megyek.","Я иду в дом.","házba — куда?"],["A házban vagyok.","Я нахожусь в доме.","házban — где?"],["A házból jövök.","Я иду из дома.","házból — откуда?"]],"bridge":"Вспомните A1: Hol van? — «Где находится?», a szobában — «в комнате». Цель: описать переезд, местонахождение и исходную точку движения. При знакомстве с новым соседом можно сказать: Egyidősek vagyunk. — Мы ровесники."},{"title":"Вчера и сегодня: прошедшее время","words":["tegnap","ma","reggel","este","tanul","olvas","dolgozik","sétál","érkezik","vásárol"],"examples":{"tegnap":["Tegnap tanultam.","Вчера я учился / училась."],"ma":["Ma tanulok.","Сегодня я учусь."],"reggel":["Reggel olvastam.","Утром я читал / читала."],"este":["Este tanultam.","Вечером я учился / училась."],"tanul":["Tegnap tanultam.","Вчера я учился / училась."],"olvas":["Tegnap olvastam.","Вчера я читал / читала."],"dolgozik":["Tegnap dolgoztam.","Вчера я работал / работала."],"sétál":["Tegnap sétáltam.","Вчера я гулял / гуляла."],"érkezik":["Tegnap érkeztem.","Вчера я приехал / приехала."],"vásárol":["Tegnap vásároltam.","Вчера я делал / делала покупки."]},"grammar":["Прошедшее время: основные формы — Múlt idő: alapformák","Сравните настоящее и прошедшее время: tanulok → tanultam (я учусь → я учился/училась), olvasok → olvastam (я читаю → я читал/читала), dolgozom → dolgoztam (я работаю → я работал/работала). Для 2-го лица: tanulsz → tanultál (ты учишься → ты учился/училась), csinálsz → csináltál (ты делаешь → ты делал/делала). В венгерском глагол в прошедшем времени не выражает род. Не все глаголы образуют прошедшее время одинаково: изучайте формы вместе с примерами. Mit csináltál? — вопрос к собеседнику о прошлом; Tegnap tanultam. — ответ от первого лица. Mit csinálsz ma? — вопрос о настоящем.","Mit csináltál tegnap? — Tegnap tanultam. / Ma dolgozom."],"composition":["Вчера и сегодня","Напишите пять реплик: спросите собеседника, что он делал вчера, назовите два вчерашних занятия, задайте вопрос о сегодняшнем дне и ответьте на него. По желанию, устно: 1) задайте вопрос с tegnap; 2) ответьте в прошедшем времени; 3) сравните с ma.","Mit csináltál tegnap? / Tegnap reggel tanultam. / Este olvastam. / És mit csinálsz ma? / Ma dolgozom."],"min":5,"dialogue":["Mit csináltál tegnap?","Tegnap tanultam.","És ma?","Ma dolgozom."],"reading":{"lines":[["Mit csináltál tegnap?","Что ты делал(а) вчера?"],["Tegnap tanultam.","Вчера я учился / училась."],["És ma?","А сегодня?"],["Ma dolgozom.","Сегодня я работаю."]],"q":"Что человек делал вчера?","options":["Учился / училась.","Работал / работала.","Переезжал / переезжала."],"answer":0},"preparation":[["Mit csináltál tegnap?","Что ты делал(а) вчера?","Mit? — что?; csináltál — ты делал(а), прошедшее время."],["Tegnap tanultam.","Вчера я учился / училась.","Tegnap — вчера; tanultam — я учился/училась."],["És ma?","А сегодня?","És — и, а; ma — сегодня."],["Ma dolgozom.","Сегодня я работаю.","Настоящее время, первое лицо единственного числа."]],"grammarTable":[["Ma tanulok.","Сегодня я учусь.","настоящее время"],["Tegnap tanultam.","Вчера я учился / училась.","прошедшее: én"],["Mit csináltál tegnap?","Что ты делал(а) вчера?","прошедшее: te"]],"bridge":"Вспомните A1: Ma tanulok — «Сегодня я учусь», Este olvasok — «Вечером я читаю». Цель: спросить собеседника о вчерашнем дне и рассказать о своём."}]};
const dialogueTranslations={"Первые десять знакомых слов":["Что это?","Это телефон.","А это?","Это радио."],"Приветствия и знакомство":["Привет!","Привет! Как дела?","Хорошо, спасибо. А ты?","У меня тоже всё хорошо."],"Моя семья":["Кто это?","Это моя мама.","А это кто?","Это мой папа."],"Мой дом":["Где ключ?","Он на столе.","Спасибо!","Не за что!"],"Еда и напитки":["Что будешь заказывать?","Чашку чая, пожалуйста.","С сахаром?","Нет, спасибо."],"Мой день: сегодня и завтра":["Что ты делаешь сегодня?","Сегодня я учусь.","А завтра?","Завтра я работаю."],"Общение и планы":["Привет! У тебя есть минутка?","Да. О чём ты хочешь поговорить?","О завтрашних планах.","Хорошо, я слушаю."],"Жильё и переезд":["Куда ты переезжаешь?","В новую квартиру.","На каком этаже она находится?","На втором этаже по венгерскому счёту (на третьем по российскому)."],"Вчера и сегодня: прошедшее время":["Что ты делал(а) вчера?","Вчера я учился / училась.","А сегодня?","Сегодня я работаю."],"Вопросы и короткие ответы":["Когда ты учишься?","Утром я учусь.","Что ты делаешь вечером?","Вечером я читаю."],"Где? Местонахождение и -ban/-ben":["Где папа?","Папа в магазине.","А мама?","Мама в саду."]};
// Editorial A1 starter correction: Russian learners need an explicit bridge
// for articles (absent in Russian) and vowel quality, not length alone.
// The lesson stays at A1:0; no saved checkpoint, quiz key or word order moves.
function improveA1Foundations(){
 const beginner=courses.A1[0];
 beginner.grammar[1]=[
  'В русском языке нет артиклей, поэтому венгерские артикли изучаем особо. Ez — «это»; Mi ez? — «Что это?»; És ez? — «А это?».',
  'Egy означает «один», а перед существительным часто служит неопределённым артиклем: Ez egy telefon. — «Это телефон» (мы называем предмет).',
  'A/az — определённый артикль: речь идёт об уже известном или конкретном предмете. A ставится перед согласным звуком, az — перед гласным: a metró — «метро» (конкретное), az internet — «интернет» (конкретный). Поэтому Ez a metró. — «Это метро» (мы указываем на определённый объект). Van internet. — «Есть интернет»: здесь артикль не нужен.',
  'В венгерском языке ударение обычно падает на первый слог. Важно различать гласные a–á ([ɒ]–[aː]) и e–é ([ɛ]–[eː]): они отличаются не только долготой, но и качеством звука. Слушайте их произношение отдельно. В слове metró долгий ó, в rádió — долгие á и ó, в banán — долгий á.'
 ].join('\n\n');
 beginner.grammarTable.push(['egy telefon / a telefon','телефон (какой-то) / телефон (известный)','egy — неопределённый артикль; a — определённый'],['a metró / az internet','метро / интернет (определённые предметы или понятия)','a — перед согласным звуком, az — перед гласным'],['a–á; e–é','различные венгерские гласные','различаются и произношением, и долготой']);
 beginner.preparation[1][2]='Ez — это; egy — неопределённый артикль перед исчисляемым существительным. В русском языке артиклей нет: не переводите egy автоматически как «один».';
}
improveA1Foundations();
// Extend existing course word lists only after the entire textbook is defined.
window.TanmuhelyLinkQuizletLessons?.(courses);
window.TanmuhelyEnrichA1A2?.(courses);
// A1 first-six editorial review: reuse the lesson's own sentence patterns.
// Keep headwords, translation labels, card indices and required activities unchanged.
function alignA1StarterExamples(){
 const edits=[[1,{"én":["Én jól vagyok.","У меня всё хорошо."],"te":["Te jól vagy.","У тебя всё хорошо."],"ő":["Ő tanár.","Он учитель / она учительница."],"igen":["Igen, jól vagyok.","Да, у меня всё хорошо."],"nem":["Nem, köszönöm.","Нет, спасибо."],"magyar":["Magyar vagyok.","Я венгр / венгерка."]}],[2,{"lány":["A lány olvas.","Девочка читает."],"testvér":["Ő a testvérem.","Это мой брат / моя сестра."]}],[3,{"ház":["Ez egy ház.","Это дом."],"lakás":["Ez egy lakás.","Это квартира."],"asztal":["A kulcs az asztalon van.","Ключ на столе."],"ablak":["Ez egy ablak.","Это окно."],"ágy":["Ez egy ágy.","Это кровать."],"kanapé":["Ez egy kanapé.","Это диван."]}],[4,{"víz":["Vizet kérek.","Мне воды, пожалуйста."],"tea":["Egy teát kérek.","Чашку чая, пожалуйста."],"tej":["Tejet iszom.","Я пью молоко."],"sajt":["Sajtot kérek.","Мне сыра, пожалуйста."],"tojás":["Egy tojást kérek.","Мне одно яйцо, пожалуйста."]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 const intro=courses.A1[1];
 intro.preparation.push(['Anna magyarul beszél.','Анна говорит по-венгерски.','Magyar vagyok. — Я венгр / венгерка. Magyarul — по-венгерски.']);
 intro.preparation[1][2]+=' Vagy — форма lenni для te (ты); в русском переводе глагол обычно опускается.';
 const family=courses.A1[2];
 family.grammarTable.push(['Ő a testvérem.','Это мой брат / моя сестра.','testvér → testvérem; пол уточняется по контексту']);
 const home=courses.A1[3];
 home.grammar[1]+='\n\nСначала научитесь отвечать на Hol van a kulcs? двумя способами: Az asztalon van. / A szobában van. Множественное число и отрицание можно повторить после основных примеров.';
 const food=courses.A1[4];
 food.grammarTable.push(['Sajtot kérek.','Мне сыра, пожалуйста.','sajt → sajtot'],['Egy tojást kérek.','Мне одно яйцо, пожалуйста.','tojás → tojást'],['Tejet iszom.','Я пью молоко.','tej → tejet']);
}
alignA1StarterExamples();

let writingMisses=0;
let spokenTargetSentence='';
let guided=false;
let level='A1',lessonIndex=0,step=0,cardIndex=0,writeIndex=0,correctWriting=new Set(),testIndex=0,testCorrect=0,hasAnswered=false,testCompleted=false,compositionChecked=false,flashcardsOpened=false,grammarReviewed=false,dialoguePractised=false,dialogueUnderstood=false,spokenTargetIndex=0,flippedWords=new Set(),checkedBatches=new Set(),checkBatch=-1,checkStep=0,checkRendered='',checkTargets=[],checkChoices=[],checkWrong=new Set(),checkAnswered=false,testOrder=[],quizMisses=[];
const steps=['lessonWords','lessonGrammar','lessonDialogue','lessonWriting','lessonComposition','lessonExercise'];
const stepsRu=['Слова','Грамматика','Разговор','Письмо','Мини-сочинение','Проверка'];
const checkpointKey='magyarorosz.lesson-checkpoint.v1',quizKey='magyarorosz.lesson-quiz.v1',compositionDraftKey='magyarorosz.lesson-writing.v1';
const spellingErrorsKey='magyarorosz.lesson-spelling-errors.v1';
const reviewedErrorsKey='magyarorosz.lesson-reviewed-errors.v1';
let reviewItems=[],reviewPosition=0;
let compositionVerifiedDraft=null;
// One pending-write mechanism for checkpoint, quiz and route. For maps
// track each lesson separately; route writes guard the whole route because
// a single record contains bookmarks, frontier and completed scores.
const pendingLessonWrites=new Map([[checkpointKey,new Map()],[quizKey,new Map()],[compositionDraftKey,new Map()],[KEY,new Map()]]);
// The baseline is the snapshot this tab actually displayed, not the latest
// value at click time. Otherwise a stale open tab can overwrite a newer draft.
const displayedLessonBases=new Map([[checkpointKey,new Map()],[quizKey,new Map()],[compositionDraftKey,new Map()]]);
function captureDisplayedBase(key,id){
 if(!['A1','A2'].includes(level)||isPending(key,id))return;
 let base;
 try{base=JSON.stringify(readStoredLessonMap(key)[id]??null)}catch(_){}
 displayedLessonBases.get(key)?.set(id,base);
}
function acknowledgeDisplayedBase(key,id,value){if(id!==null)displayedLessonBases.get(key)?.set(id,JSON.stringify(value));}
function hasCurrentPending(){return isPending(checkpointKey,lessonKey())||isPending(compositionDraftKey,lessonKey())||isPending(quizKey,lessonKey())||isPending(KEY,null);}

const pendingFor=key=>pendingLessonWrites.get(key);
const isPending=(key,id)=>pendingFor(key)?.has(id)===true;
const pendingCount=()=>[...pendingLessonWrites.values()].reduce((n,m)=>n+m.size,0);
const copyValue=v=>JSON.parse(JSON.stringify(v));
function readStoredLessonMap(key){
 const raw=localStorage.getItem(key),data=raw===null?{}:JSON.parse(raw);
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('lesson storage');
 return data;
}
function checkpoint(){return read(checkpointKey)[lessonKey()]||{}}
function checkpointLeave(e){e.preventDefault();e.returnValue='';}
function checkpointWarning(conflicts=0){
 let warning=$('lessonCheckpointWarning');
 if(!warning){
  warning=el('div');warning.id='lessonCheckpointWarning';warning.setAttribute('role','alert');
  warning.style.cssText='padding:.7rem;margin:.5rem 0;border:2px solid #aa5a16;border-radius:10px;background:#fff3dc;color:#5e3109;overflow-wrap:anywhere';
  const notice=el('p');notice.id='lessonCheckpointNotice';const retry=el('button','Повторить сохранение');
  retry.type='button';retry.id='lessonCheckpointRetry';retry.onclick=()=>flushLessonWrites();
  const download=el('button','Скачать аварийную копию');download.type='button';download.id='lessonPendingDownload';
  download.onclick=()=>downloadPendingLessons();
  warning.append(notice,retry,download);view.prepend(warning);
 }
 warning.hidden=pendingCount()===0;
 if(pendingCount()){
  $('lessonCheckpointNotice').textContent=conflicts?'Данные изменились в другой вкладке. Не перезаписываем их. Несохранённые ответы пока только в этой вкладке; не закрывайте её.':'Не удалось сохранить ход урока на устройстве. Не закрывайте страницу; освободите место или разрешите сохранение и повторите.';
  window.addEventListener('beforeunload',checkpointLeave);
 }else window.removeEventListener('beforeunload',checkpointLeave);
}
// Local-only, existing backup format. Gives the learner a recovery file even
// when the browser refuses all writes, without adding another storage system.
function downloadPendingLessons(){
 if(!pendingCount())return;
 const data={};
 for(const key of [KEY,checkpointKey,quizKey,...(pendingFor(compositionDraftKey).size?[compositionDraftKey]:[])])data[key]=JSON.stringify(read(key));
 const now=new Date().toISOString();
 const blob=new Blob([JSON.stringify({format:'tanmuhely-progress-backup',version:3,exportedAt:now,data})],{type:'application/json'});
 if(blob.size>2*1024*1024){$('lessonCheckpointNotice').textContent='Копия слишком большая. Не закрывайте страницу; повторите сохранение или скопируйте незавершённый ответ.';return;}
 const url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download='tanmuhely-emergency-'+now.slice(0,10)+'.json';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000);
 $('lessonCheckpointNotice').textContent='Аварийная копия скачана. Храните её в надёжном месте. Данные в браузере ещё не сохранены; повторите сохранение по возможности.';
}
function syncQuizSaveControls(){
 const next=$('integratedNextQuestion'),finish=$('integratedStepNext');
 if(next)next.disabled=isPending(quizKey,lessonKey());
 if(step===4&&finish&&!view.classList.contains('lesson-finished'))finish.disabled=!compositionChecked||hasCurrentPending();
 if(step===5&&testCompleted&&finish&&!view.classList.contains('lesson-finished'))
  finish.disabled=isPending(quizKey,lessonKey())||isPending(KEY,null)||(guided&&!CourseLinear.pass(testCorrect,Math.min(10,rows().length)));
}
function flushLessonWrites(){
 let conflicts=0;
 for(const [key,pending] of pendingLessonWrites){
  if(!pending.size)continue;
  try{
   let records=readStoredLessonMap(key);const written=[],already=[];
   for(const [id,p] of pending){
    const current=JSON.stringify(id===null?records:records[id]??null),desired=JSON.stringify(p.value);
    if(current===desired){already.push(id);continue;}
    if(current!==p.base&&!(p.base===undefined&&current===(id===null?'{}':'null'))){conflicts++;continue;}
    if(id===null)records=p.value;else if(p.value===null)delete records[id];else records[id]=p.value;
    written.push(id);
   }
   already.forEach(id=>{acknowledgeDisplayedBase(key,id,pending.get(id).value);pending.delete(id);});
   if(written.length){localStorage.setItem(key,JSON.stringify(records));written.forEach(id=>{acknowledgeDisplayedBase(key,id,pending.get(id).value);pending.delete(id);});}
  }catch(_){}
 }
 if(pendingCount()||$('lessonCheckpointWarning'))checkpointWarning(conflicts);
 syncQuizSaveControls();
 return pendingCount()===0;
}
function writeLesson(key,id,value){
 const pending=pendingFor(key);let previous=pending.get(id);
 if(!previous){
  let base;const displayed=displayedLessonBases.get(key);
  if(['A1','A2'].includes(level)&&displayed?.has(id))base=displayed.get(id);
  else try{const records=readStoredLessonMap(key);base=JSON.stringify(id===null?records:records[id]??null)}catch(_){}
  previous={base};
 }
 pending.set(id,{...previous,value:copyValue(value)});
 flushLessonWrites();return !pending.has(id);
}
function saveCheckpoint(){
 const id=lessonKey(),word=rows()[writeIndex];
 const currentCard=rows()[cardIndex],shown=currentCard&&$('integratedCardHungarian').textContent===currentCard.hu&&$('integratedCardRussian').textContent===currentCard.ru;
 const cardResume=shown?{hu:currentCard.hu,ru:currentCard.ru,revealed:!$('integratedCardRussian').hidden}:null;
 const cardCheck=level==='A1'&&checkBatch>=0&&!checkedBatches.has(checkBatch)&&checkChoices.length?{
  version:1,batch:checkBatch,step:checkStep,targets:checkTargets.map(i=>cardPair(rows()[i])),
  choices:checkChoices.map(cardPair),wrong:[...checkWrong],answered:checkAnswered
 }:null;
 const value={...(cardResume?{cardResume}:{}),...(cardCheck?{cardCheck}:{}),flipped:[...flippedWords],written:[...correctWriting],grammar:grammarReviewed,dialogue:dialoguePractised,dialogueUnderstood:dialogueUnderstood,sentence:$('lessonSentenceInput').value,...(level==='A1'?{a1CheckedBatches:[...checkedBatches]}:{}),...(id==='A2:1'?{a2HousingRowsVersion:2}:{}),...(compositionVerifiedDraft!==null?{compositionVerification:{version:1,draft:compositionVerifiedDraft}}:{}),...(word?{spellingDraft:{hu:word.hu,ru:word.ru,value:$('integratedWritingInput').value,misses:writingMisses}}:{})};
 return writeLesson(checkpointKey,id,value);
}
function restoreCheckpoint(){
 captureDisplayedBase(checkpointKey,lessonKey());
 const c=checkpoint();
 compositionVerifiedDraft=c.compositionVerification?.version===1&&typeof c.compositionVerification.draft==='string'?c.compositionVerification.draft:null;
 // Older A2 housing lessons listed lépcső and lift twice at the end.
 const restoreIndices=indices=>(indices||[]).map(i=>lessonKey()==='A2:1'&&c.a2HousingRowsVersion!==2&&[8,9].includes(i)?i-3:i);
 flippedWords=new Set(restoreIndices(c.flipped).filter(i=>Number.isInteger(i)&&i>=0&&i<rows().length));
 correctWriting=new Set(restoreIndices(c.written).filter(i=>Number.isInteger(i)&&i>=0&&i<rows().length));
 checkedBatches=new Set((c.a1CheckedBatches||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<cardChunks().length));
 // Old A1 checkpoints already contain reviewed cards. Do not erase or force
 // those learners to repeat work completed before the two-part revision.
 if(level==='A1'&&!Array.isArray(c.a1CheckedBatches)){
  const chunks=cardChunks();
  for(const [i,[first,last]] of chunks.entries()){
   if(i<chunks.length-1&&[...flippedWords].some(n=>n>=last&&n<requiredCardCount()))checkedBatches.add(i);
   if([...Array(last-first).keys()].every(offset=>flippedWords.has(first+offset))&&i===chunks.length-1)checkedBatches.add(i);
  }
 }
 resetCardCheck();restoreCardCheck(c.cardCheck);
 grammarReviewed=!!c.grammar;dialoguePractised=!!c.dialogue;
 // A fully completed lesson from before this new check must remain completed.
 // Keep the new objective check for active, incomplete A1 lessons.
 const legacyFinished=level==='A1'&&read(KEY).completed?.[lessonKey()]!==undefined;
 dialogueUnderstood=!!c.dialogueUnderstood||(legacyFinished&&!!c.dialogue);
}
function randomOrder(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}

const checks={
 'A1:0':{q:'Как перевести «Ez egy telefon.»?',a:['Это телефон.','Это метро.','Где телефон?'],ok:0,why:'Ez — «это», egy — неопределённый артикль, telefon — «телефон». В первом образце мы уже видели это предложение.'},
 'A1:1':{q:'Как по-венгерски спросить «Как дела?»',a:['Hogy vagy?','Mi ez?','Hol van?'],ok:0,why:'Hogy vagy? — «Как дела?» Это выражение уже было в уроке.'},
 'A1:2':{q:'Как спросить «Кто это?»',a:['Ki ez?','Hol van?','Hogy vagy?'],ok:0,why:'Ki — «кто», ez — «это». Ki ez? — «Кто это?»'},
 'A1:3':{q:'Как спросить «Где?»',a:['Ki?','Hol?','Hogy?'],ok:1,why:'Hol? — «Где?». Пример: Hol van a kulcs?'},
 'A1:4':{q:'Как попросить чай?',a:['Kérek egy teát.','Hol van a tea?','Ki ez?'],ok:0,why:'Kérek egy teát. — «Мне чай, пожалуйста».'},
 'A1:5':{q:'Как по-венгерски сказать «Сегодня я учусь»?',a:['Ma tanulok.','Ma olvasok.','Este olvasok.'],ok:0,why:'Ma — «сегодня», tanulok — «я учусь». Ma olvasok означает «сегодня я читаю», а Este olvasok — «вечером я читаю».'},
 'A1:6':{q:'Как по-венгерски спросить «Когда ты учишься?»',a:['Mikor tanulsz?','Hol tanulsz?','Ki ez?'],ok:0,why:'Mikor? — «Когда?». Tanulsz — «ты учишься». Пример «Mikor tanulsz?» был в объяснении.'},
 'A1:7':{q:'Как сказать «в саду»?',a:['kertban','kertben','kertból'],ok:1,why:'В слове kert гласная переднего ряда e; на вопрос Hol? («Где?») выбираем -ben: kertben.'},
 'A2:0':{q:'Какая форма означает «я разговариваю»?',a:['beszélgetek','beszélgetsz','beszélget'],ok:0,why:'Для én («я») используется beszélgetek.'},
 'A2:1':{q:'Какая форма означает «в дом»?',a:['házban','házba','házból'],ok:1,why:'házba — «в дом» (куда?); házban — «в доме»; házból — «из дома».'},
 'A2:2':{q:'Какая форма означает «Вчера я учился / училась»?',a:['Ma tanulok.','Tegnap tanultam.','Holnap tanulok.'],ok:1,why:'Tegnap — «вчера», tanultam — прошедшее время 1-го лица единственного числа. В венгерском нет различия по роду.'}
};
const a2DialogueTranslations=courses.A2.map(lesson=>dialogueTranslations[lesson.title]);
for(const {lesson,translations,check} of window.A2Units||[]){
 checks['A2:'+courses.A2.length]=check;
 a2DialogueTranslations.push(translations);
 courses.A2.push(lesson);
}
function currentDialogueTranslations(){
 return (level==='A2'?a2DialogueTranslations[lessonIndex]:dialogueTranslations[lesson().title])||[];
}
// The continuation is appended, never inserted among existing lessons: saved A1:0–7
// checkpoint, writing and quiz identifiers retain their original meaning.
const continuation=window.TanmuhelyA1Continuation;
if(continuation){
 courses.A1.push(...continuation.lessons);
 Object.assign(dialogueTranslations,continuation.dialogueTranslations);
 Object.assign(checks,continuation.checks);
}
const familyAndWorkUnits=window.TanmuhelyA1Units13to16;
if(familyAndWorkUnits){
 courses.A1.push(...familyAndWorkUnits.lessons);
 Object.assign(dialogueTranslations,familyAndWorkUnits.dialogueTranslations);
 Object.assign(checks,familyAndWorkUnits.checks);
}
const locationUnits=window.TanmuhelyA1Units17to20;
if(locationUnits){
 courses.A1.push(...locationUnits.lessons);
 Object.assign(dialogueTranslations,locationUnits.dialogueTranslations);
 Object.assign(checks,locationUnits.checks);
}
const actionUnits=window.TanmuhelyA1Units21to24;
if(actionUnits){
 courses.A1.push(...actionUnits.lessons);
 Object.assign(dialogueTranslations,actionUnits.dialogueTranslations);
 Object.assign(checks,actionUnits.checks);
}
const shoppingUnits=window.TanmuhelyA1Units25to28;
if(shoppingUnits){
 courses.A1.push(...shoppingUnits.lessons);
 Object.assign(dialogueTranslations,shoppingUnits.dialogueTranslations);
 Object.assign(checks,shoppingUnits.checks);
}
const transportUnits=window.TanmuhelyA1Units29to32;
if(transportUnits){
 courses.A1.push(...transportUnits.lessons);
 Object.assign(dialogueTranslations,transportUnits.dialogueTranslations);
 Object.assign(checks,transportUnits.checks);
}
const leisureUnits=window.TanmuhelyA1Units33to36;
if(leisureUnits){
 courses.A1.push(...leisureUnits.lessons);
 Object.assign(dialogueTranslations,leisureUnits.dialogueTranslations);
 Object.assign(checks,leisureUnits.checks);
}
const healthUnits=window.TanmuhelyA1Units37to40;
if(healthUnits){
 courses.A1.push(...healthUnits.lessons);
 Object.assign(dialogueTranslations,healthUnits.dialogueTranslations);
 Object.assign(checks,healthUnits.checks);
}
const reviewUnits=window.TanmuhelyA1Units41to44;
if(reviewUnits){
 courses.A1.push(...reviewUnits.lessons);
 Object.assign(dialogueTranslations,reviewUnits.dialogueTranslations);
 Object.assign(checks,reviewUnits.checks);
}
const expressionUnits=window.TanmuhelyA1Units45to46;
if(expressionUnits){
 courses.A1.push(...expressionUnits.lessons);
 Object.assign(dialogueTranslations,expressionUnits.dialogueTranslations);
 Object.assign(checks,expressionUnits.checks);
}
// Append optional thematic cards without changing existing card indices or quiz scores.
for(const [index,cards] of Object.entries(window.TanmuhelyA1TopicSupplements||{})){
 const unit=courses.A1[Number(index)];
 if(unit&&Array.isArray(cards))unit.supplemental=[...(unit.supplemental||[]),...cards];
}

// A1 lessons 7–12: practise the lesson's communicative goal with existing cards.
function alignA1QuestionNumberExamples(){
 const edits=[[6,{"ma":["Mit csinálsz ma?","Что ты делаешь сегодня?"],"anya":["Hol van anya?","Где мама?"],"apa":["Hol van apa?","Где папа?"],"iskola":["Hol van az iskola?","Где школа?"],"bolt":["Hol van a bolt?","Где магазин?"],"park":["Hol van a park?","Где парк?"],"lakik":["Hol laksz?","Где ты живёшь?"],"tanul":["Mikor tanulsz?","Когда ты учишься?"],"olvas":["Este olvasok.","Вечером я читаю."]}],[7,{"ház":["Anna a házban van.","Анна в доме."],"lakás":["Péter a lakásban van.","Петер в квартире."],"szoba":["A kulcs a szobában van.","Ключ в комнате."],"iskola":["A fiú az iskolában van.","Мальчик в школе."],"bolt":["Apa a boltban van.","Папа в магазине."],"park":["A gyerek a parkban van.","Ребёнок в парке."],"kert":["Anya a kertben van.","Мама в саду."],"tanul":["Az iskolában tanulok.","Я учусь в школе."],"dolgozik":["Apa a boltban dolgozik.","Папа работает в магазине."]}],[8,{"utca":["Ez egy utca.","Это улица."],"város":["Ez egy város.","Это город."],"diák":["Anna diák.","Анна — ученица / студентка."],"tanár":["Tanár vagyok.","Я учитель / учительница."],"én":["Én diák vagyok.","Я ученик / ученица, студент / студентка."],"te":["Te hol laksz?","А ты где живёшь?"]}],[9,{"magyar":["Magyarul beszélek.","Я говорю по-венгерски."],"angol":["Angolul beszélek.","Я говорю по-английски."],"francia":["Franciául beszélek.","Я говорю по-французски."],"német":["Péter németül beszél.","Петер говорит по-немецки."]}],[11,{"húsz":["Húsz diák van itt.","Здесь двадцать учеников."]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  if(!lesson)continue;
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 const questions=courses.A1[6];
 questions?.grammarTable?.push(['Mi ez? / Mit kérsz?','Что это? / Что ты заказываешь?','mi — вопрос о предмете; mit — винительный падеж (что заказываешь?)'],['Hol tanulsz? / Mikor tanulsz?','Где ты учишься? / Когда ты учишься?','hol — место; mikor — время']);
 const location=courses.A1[7];
 location?.grammarTable?.push(['A parkban / a kertben','В парке / в саду','park → parkban; kert → kertben'],['A szobában / az iskolában','В комнате / в школе','конечная a удлиняется: a → á перед -ban']);
 const identity=courses.A1[8];
 identity?.grammarTable?.push(['Diák vagyok. / Anna diák.','Я ученик / ученица. / Анна — ученица / студентка.','в первом лице нужен vagyok, в третьем лице здесь нет van']);
 const languages=courses.A1[9];
 languages?.grammarTable?.push(['Angol vagyok. / Angolul beszélek.','Я англичанин / англичанка. / Я говорю по-английски.','национальность противопоставлена языку'],['Francia vagyok. / Franciául beszélek.','Я француз / француженка. / Я говорю по-французски.','francia → franciául']);
 const counts=courses.A1[10];
 counts?.grammarTable?.push(['Hány alma van itt? — Kettő. / Két alma van itt.','Сколько здесь яблок? — Два. / Здесь два яблока.','kettő — отдельно; két — перед существительным']);
 const ages=courses.A1[11];
 if(ages)ages.grammar[1]+='\n\nЧисла от 11 до 19 начинаются с tizen-: tizenegy (11), tizenhárom (13), tizennégy (14), tizennyolc (18). Запомните húsz (20) отдельно. В записи 18 éves vagyok число 18 произносится tizennyolc; 20 éves vagyok — húsz.';
 ages?.grammarTable?.push(['18 éves vagyok. / Anna 18 éves.','Мне 18 лет. / Анне 18 лет.','18 читается tizennyolc; в третьем лице связки нет']);
}
alignA1QuestionNumberExamples();


// A1 13–18: examples tied to family, work, possession and location/direction.
function alignA1FamilyLocationExamples(){
 const edits=[[12,{"öcs":["Péter az öcsém.","Петер — мой младший брат."],"húg":["Éva a húgom.","Ева — моя младшая сестра."],"nővér":["Kata a nővérem.","Ката — моя старшая сестра."],"szülő":["A szüleim itt laknak.","Мои родители живут здесь."],"testvér":["Ő a testvérem.","Это мой брат / моя сестра."]}],[13,{"tanár":["Tanár vagyok.","Я учитель / учительница."],"tanárnő":["A tanárnő az iskolában dolgozik.","Учительница работает в школе."],"magyartanár":["Anna magyartanár.","Анна — учительница венгерского языка."],"orvos":["Az orvos a kórházban dolgozik.","Врач работает в больнице."],"eladó":["Az eladó a boltban dolgozik.","Продавец работает в магазине."],"pincér":["A pincér az étteremben dolgozik.","Официант работает в ресторане."],"dolgozik":["Hol dolgozol?","Где ты работаешь?"],"iskola":["Az iskolában dolgozom.","Я работаю в школе."],"kórház":["A kórházban dolgozom.","Я работаю в больнице."]}],[14,{"kedves":["A tanár kedves.","Учитель приветливый."],"fiatal":["Éva fiatal.","Ева молодая."],"magas":["Péter magas.","Петер высокий."],"alacsony":["Anna alacsony.","Анна невысокая."]}],[15,{"könyv":["Van egy könyvem.","У меня есть книга."],"táska":["Van egy táskám.","У меня есть сумка."],"autó":["Nincs autóm.","У меня нет машины."],"testvér":["Van egy testvérem.","У меня есть брат или сестра."],"barát":["Van egy barátom.","У меня есть друг."],"telefon":["Van telefonom.","У меня есть телефон."],"kulcs":["Van kulcsod?","У тебя есть ключ?"],"család":["Van családom.","У меня есть семья."],"nem":["Nem, nincs autóm.","Нет, у меня нет машины."]}],[16,{"konyha":["A konyhában van egy asztal.","На кухне есть стол."],"nappali":["A lámpa a nappaliban van.","Лампа в гостиной."],"hálószoba":["Az ágy a hálószobában van.","Кровать в спальне."],"lakás":["Anna a lakásban van.","Анна в квартире."],"szoba":["A szobában van egy szekrény.","В комнате есть шкаф."],"asztal":["Az asztal a konyhában van.","Стол на кухне."],"szekrény":["A szekrény a szobában van.","Шкаф в комнате."],"lámpa":["A nappaliban van egy lámpa.","В гостиной есть лампа."],"ágy":["Hol van az ágy?","Где кровать?"]}],[17,{"iskola":["Éva az iskolába megy.","Ева идёт в школу."],"bolt":["A boltba megyek.","Я иду в магазин."],"ház":["Péter a házba megy.","Петер входит в дом."],"szoba":["A szobába megyek.","Я иду в комнату."],"lakás":["Anna a lakásba megy.","Анна входит в квартиру."],"konyha":["Anna a konyhába megy.","Анна идёт на кухню."],"park":["A parkba megyek.","Я иду в парк."],"utca":["Az utcára megyek.","Я выхожу на улицу."],"könyvtár":["A könyvtárba megyek.","Я иду в библиотеку."]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  if(!lesson)continue;
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 courses.A1[12]?.grammarTable?.push(['szülő → szülőm → szüleim','родитель → мой родитель → мои родители','szüleim — форма для нескольких родственников'],['nagyszülő → nagyszülőm → nagyszüleim','бабушка или дедушка → моя бабушка или мой дедушка → мои бабушка и дедушка','запомните особую форму множественного числа']);
 courses.A1[13]?.grammarTable?.push(['Hol dolgozol? — A boltban dolgozom.','Где ты работаешь? — Я работаю в магазине.','te: dolgozol; én: dolgozom; bolt → boltban']);
 courses.A1[14]?.grammarTable?.push(['kedves tanár / kedves tanárok','приветливый учитель / приветливые учителя','перед существительным прилагательное не получает -k'],['A tanár kedves. / A tanárok kedvesek.','Учитель приветливый. / Учителя приветливые.','прилагательное-сказуемое согласуется по числу']);
 courses.A1[15]?.grammarTable?.push(['Van telefonom. / Van telefonod?','У меня есть телефон. / У тебя есть телефон?','telefon → telefonom / telefonod'],['Van autóm. / Nincs autóm.','У меня есть машина. / У меня нет машины.','меняется van / nincs, форма autóm остаётся']);
 courses.A1[16]?.grammarTable?.push(['A szobában van egy szekrény. / A szekrény a szobában van.','В комнате есть шкаф. / Шкаф в комнате.','сначала сообщаем о наличии нового предмета; затем указываем место известного предмета']);
 const direction=courses.A1[17];
 if(direction){
  direction.grammar[1]+='\n\nУ слова utca другая пара: utcán — на улице (где?), utcára — на улицу (куда?). Эти формы пока запомните как готовый пример; не все названия мест образуют направление с -ba/-be.';
  direction.grammarTable?.push(['utcán — utcára','на улице — на улицу','Hol? — Hová?; отдельная модель, не -ban/-ba']);
  direction.composition[1]='Напишите пять разных коротких предложений: один вопрос Hová?, два предложения о движении и ещё две фразы с одним и тем же местом: первая отвечает на Hol?, вторая — на Hová?.';
  direction.composition[2]='Hová mész? / A boltba megyek. / Éva az iskolába megy. / Péter a konyhában van. / Anna a konyhába megy.';
 }
}
alignA1FamilyLocationExamples();


// A1 19–24: align vocabulary examples to the grammar and communicative goal.
function alignA1EverydayActionExamples(){
 const edits=[[18,{"asztal":["A ceruza az asztalon van.","Карандаш на столе."],"szék":["A telefon a széken van.","Телефон на стуле."],"tábla":["A tábla a falon van.","Доска на стене."],"könyv":["A könyv az asztalon van.","Книга на столе."],"táska":["A táska a széken van.","Сумка на стуле."],"ceruza":["A ceruza a széken van.","Карандаш на стуле."],"telefon":["A telefon az asztalon van.","Телефон на столе."],"kulcs":["A kulcs a földön van.","Ключ на полу."],"fal":["A kép a falon van.","Картина на стене."]}],[19,{"iskola":["Az iskola a park mellett van.","Школа рядом с парком."],"tanár":["A tanár a tábla előtt van.","Учитель перед доской."],"diák":["A diák az asztal mellett van.","Ученик рядом со столом."],"tábla":["A tábla az ajtó mellett van.","Доска рядом с дверью."],"asztal":["Az asztal az ablak előtt van.","Стол перед окном."],"szék":["A szék az asztal mögött van.","Стул за столом."],"ajtó":["A tanár az ajtó előtt van.","Учитель перед дверью."],"ablak":["A szék az ablak mellett van.","Стул рядом с окном."],"könyv":["A könyv a táska mellett van.","Книга рядом с сумкой."],"táska":["A táska az asztal alatt van.","Сумка под столом."]}],[20,{"tanul":["Te tanulsz.","Ты учишься."],"beszél":["Magyarul beszélek.","Я говорю по-венгерски."],"olvas":["Te olvasol.","Ты читаешь."],"ír":["Levelet írok.","Я пишу письмо."],"dolgozik":["Dolgozol?","Ты работаешь?"],"tanár":["A tanár beszél.","Учитель говорит."],"iskola":["Az iskolában tanulok.","Я учусь в школе."],"könyv":["Könyvet olvasok.","Я читаю книгу."]}],[21,{"szeret":["Szeretek olvasni.","Я люблю читать."],"olvas":["Szeretsz olvasni?","Ты любишь читать?"],"tanul":["Anna szeret tanulni.","Анна любит учиться."],"főz":["Anna szeret főzni.","Анна любит готовить."],"sétál":["Szeretek sétálni.","Я люблю гулять."],"film":["Szeretek filmet nézni.","Я люблю смотреть фильмы."],"zene":["Szeretek zenét hallgatni.","Я люблю слушать музыку."],"reggel":["Reggel szeretek sétálni.","Утром я люблю гулять."],"este":["Este szeretek olvasni.","Вечером я люблю читать."],"nem":["Nem szeretek főzni.","Я не люблю готовить."]}],[22,{"reggel":["Reggel nyolckor tanulok.","Утром в восемь я учусь."],"délután":["Délután olvasok.","После обеда я читаю."],"este":["Este hatkor tanulok.","Вечером в шесть я учусь."],"hétfő":["Hétfőn tanulok.","В понедельник я учусь."],"kedd":["Kedden dolgozom.","Во вторник я работаю."],"szerda":["Szerdán olvasok.","В среду я читаю."],"csütörtök":["Csütörtökön tanulok.","В четверг я учусь."],"péntek":["Pénteken dolgozom.","В пятницу я работаю."],"nap":["Ma jó napom van.","Сегодня у меня хороший день."]}],[23,{"bolt":["A boltban vagyok.","Я в магазине."],"alma":["Kérek egy almát.","Мне одно яблоко, пожалуйста."],"banán":["Kérek egy banánt.","Мне один банан, пожалуйста."],"tej":["Kérek tejet.","Мне молока, пожалуйста."],"víz":["Kérek vizet.","Мне воды, пожалуйста."],"kávé":["Kérek egy kávét.","Мне кофе, пожалуйста."],"tea":["Teát kérek.","Мне чай, пожалуйста."]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  if(!lesson)continue;
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 courses.A1[18]?.grammarTable?.push(['tábla → táblán','доска → на доске','конечная a удлиняется до á, добавляется -n'],['A kulcs a földön van.','Ключ на полу.','-ön после основы föld; в помещении a földön = на полу']);
 courses.A1[19]?.grammarTable?.push(['az asztalon / az asztal alatt','на столе / под столом','суффикс -on пишется слитно; послелог alatt — отдельно'],['az asztal alatt / az asztal alá','под столом / под стол','Hol? — положение; Hová? — направление']);
 courses.A1[20]?.grammarTable?.push(['Olvasok. / Olvasol? / Anna olvas.','Я читаю. / Ты читаешь? / Анна читает.','сравните окончания одного глагола: én — te — ő'],['Könyvet olvasok.','Я читаю книгу.','könyv → könyvet; неопределённое дополнение']);
 const likes=courses.A1[21];
 if(likes){
  likes.grammarTable?.push(['Anna szeret olvasni. / Anna szeret főzni.','Анна любит читать. / Анна любит готовить.','меняем только инфинитив, личная форма szeret та же'],['Szeretek filmet nézni. / Szeretek zenét hallgatni.','Я люблю смотреть фильмы. / Я люблю слушать музыку.','filmet, zenét — прямое дополнение к nézni, hallgatni']);
  likes.grammar[1]+='\n\nДля двух полезных выражений запомните готовые сочетания: filmet nézni — смотреть фильм (фильмы), zenét hallgatni — слушать музыку. Film → filmet, zene → zenét. Сам инфинитив остаётся неизменным.';
 }
 courses.A1[22]?.grammarTable?.push(['Nyolc óra van. / Nyolckor tanulok.','Сейчас восемь часов. / В восемь я учусь.','время на часах и время действия — разные формы'],['csütörtök → csütörtökön; péntek → pénteken','четверг → в четверг; пятница → в пятницу','запоминаем формы дней недели']);
 courses.A1[23]?.grammarTable?.push(['Ez egy alma. / Kérek egy almát.','Это яблоко. / Мне одно яблоко, пожалуйста.','название предмета и прямое дополнение'],['Kérek vizet. / Kérek tejet.','Мне воды, пожалуйста. / Мне молока, пожалуйста.','без указания количества; egy не обязательно']);
}
alignA1EverydayActionExamples();


// A1 25–30: situational phrases for cafés, shops, restaurants and directions.
function alignA1ShoppingDirectionExamples(){
 const edits=[[24,{"étterem":["Az étteremben szeretnék enni.","Я хотел(а) бы поесть в ресторане."],"kávé":["Szeretnék egy kávét.","Я хотел(а) бы кофе."],"tea":["Szeretnék teát.","Я хотел(а) бы чаю."],"víz":["Szeretnék egy pohár vizet.","Я хотел(а) бы стакан воды."],"ásványvíz":["Szeretnék egy ásványvizet.","Я хотел(а) бы минеральной воды."],"sütemény":["Szeretnék egy süteményt.","Я хотел(а) бы пирожное."],"cukor":["Cukor nélkül kérem.","Без сахара, пожалуйста."]}],[25,{"alma":["Két almát kérek.","Мне два яблока, пожалуйста."],"tej":["Két liter tejet kérek.","Мне два литра молока, пожалуйста."],"víz":["Két üveg vizet kérek.","Мне две бутылки воды, пожалуйста."]}],[26,{"menü":["Kérek egy menüt.","Мне комплексный обед, пожалуйста."],"főétel":["Milyen a főétel?","Какое основное блюдо?"],"desszert":["Kérek egy desszertet.","Мне десерт, пожалуйста."],"étterem":["Az étteremben ebédelek.","Я обедаю в ресторане."],"saláta":["Szeretnék egy salátát.","Я хотел(а) бы салат."],"rizs":["Rizst kérek.","Мне риса, пожалуйста."],"hús":["Kérek húst.","Мне мяса, пожалуйста."]}],[27,{"bolt":["Mennyibe kerül a kenyér a boltban?","Сколько стоит хлеб в магазине?"],"paradicsom":["A paradicsom olcsó.","Помидоры дешёвые."],"narancs":["Mennyibe kerül a narancs?","Сколько стоят апельсины?"],"alma":["Egy kiló almát kérek.","Мне килограмм яблок, пожалуйста."],"olcsó":["Ez az alma olcsó.","Это яблоко дешёвое."]}],[28,{"utca":["Az utcán vagyok.","Я на улице."],"posta":["Hol van a posta?","Где почта?"],"park":["A park a kórház mellett van.","Парк рядом с больницей."],"buszmegálló":["A buszmegálló a bank mellett van.","Автобусная остановка рядом с банком."]}],[29,{"sarok":["A posta a sarkon van.","Почта на углу."],"méter":["Menjen egyenesen száz métert!","Пройдите сто метров прямо!"],"előre":["Menjen előre!","Идите вперёд!"]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  if(!lesson)continue;
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 const polite=courses.A1[24];
 if(polite){
  polite.composition[0]='Вежливый заказ в кафе';
  polite.grammar[1]+='\n\nВ тексте Cukor nélkül kéri. («Она просит без сахара») форма kéri относится к уже упомянутому чаю; пока запомните её как готовую фразу. Подробнее об определённом спряжении — в уроке о ресторане.';
  polite.grammarTable?.push(['Szeretnék fizetni. / Szeretnék egy kávét.','Я хотел(а) бы расплатиться. / Я хотел(а) бы кофе.','после szeretnék возможен инфинитив или существительное с -t']);
 }
 courses.A1[25]?.grammarTable?.push(['Hány liter tejet kér? / Mennyi tejet kér?','Сколько литров молока Вы хотите? / Сколько молока Вам нужно?','hány — число единиц; mennyi — общее количество'],['Két liter tejet kérek. / Két litert kérek.','Мне два литра молока. / Мне два литра, пожалуйста.','если продукт не назван, -t присоединяется к единице: litert']);
 courses.A1[26]?.grammarTable?.push(['Kérek egy menüt. / Kérem az étlapot.','Мне комплексный обед, пожалуйста. / Меню, пожалуйста.','menü здесь набор блюд; étlap — список блюд для выбора'],['rizs → rizst; hús → húst','рис → рис; мясо → мясо (что?)','прямое дополнение с -t, без egy для неуказанного количества']);
 courses.A1[27]?.grammarTable?.push(['Mennyibe kerül a narancs? / Két narancsot kérek.','Сколько стоят апельсины? / Мне два апельсина, пожалуйста.','в вопросе о цене — narancs; объект просьбы — narancsot']);
 const city=courses.A1[28];
 if(city){
  city.grammarTable?.push(['utca → utcán','улица → на улице','a → á + -n'],['tér → téren','площадь → на площади','-en'],['park → parkban','парк → в парке','-ban; запоминайте формы места со словом'],['a bank mellett','рядом с банком','mellett — отдельный послелог после существительного']);
 }
 const directions=courses.A1[29];
 if(directions){
  directions.grammar[1]+='\n\nСравните вежливое Menjen egyenesen! и неформальное Menj egyenesen! («Иди прямо!»). С незнакомым взрослым обычно выбираем menjen. Sarok → sarkon: гласная o в основе выпадает; kereszteződés → kereszteződésnél («у перекрёстка»). Расстояние: száz méter — сто метров, Menjen egyenesen száz métert! — пройдите прямо сто метров; в этой фразе méter получает -t.';
  directions.grammarTable?.push(['Menj előre! / Menjen előre!','Иди вперёд! / Идите вперёд!','неформальное te / вежливое Ön'],['sarok → sarkon','угол → на углу','в основе выпадает o; -on'],['kereszteződés → kereszteződésnél','перекрёсток → у перекрёстка','-nél обозначает положение у ориентира'],['száz méter / száz métert','сто метров / сто метров (расстояние движения)','в указании Menjen egyenesen száz métert! используется -t']);
 }
}
alignA1ShoppingDirectionExamples();


// A1 31–36: transport, leisure, weather and plans; preserve the well-aligned examples.
function alignA1TransportLeisureExamples(){
 const edits=[[30,{"kocsi":["Kocsival megyek.","Я еду на машине."],"repülő":["Repülővel utazom.","Я лечу на самолёте."]}],[31,{"perc":["A vonat öt percet késik.","Поезд опаздывает на пять минут."],"negyed":["A vonat negyed óra múlva indul.","Поезд отправляется через четверть часа."]}],[32,{"néz":["Szeretek tévét nézni.","Я люблю смотреть телевизор."]}],[33,{"kirándulni":["Szeretek kirándulni.","Я люблю ходить в походы."],"foci":["A foci a kedvenc sportom.","Футбол — мой любимый вид спорта."],"focizik":["Tudsz focizni?","Ты умеешь играть в футбол?"]}],[34,{"augusztus":["Augusztusban meleg van.","В августе тепло."],"december":["Decemberben hideg van.","В декабре холодно."],"fúj a szél":["Holnap fújni fog a szél.","Завтра будет дуть ветер."],"süt a nap":["Holnap sütni fog a nap.","Завтра будет светить солнце."]}],[35,{"hétvége":["Hétvégén pihenni fogok.","На выходных я буду отдыхать."],"program":["Van programod szombaton?","У тебя есть планы на субботу?"],"karácsony":["Karácsonykor együtt leszünk.","На Рождество мы будем вместе."],"szombat":["Szombaton moziba megyünk.","В субботу мы идём в кино."]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  if(!lesson)continue;
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 const transport=courses.A1[30];
 if(transport){
  transport.grammarTable?.push(['busz → busszal; villamos → villamossal','автобус → на автобусе; трамвай → на трамвае','v уподобляется последнему согласному; sz удваивается на письме как ssz'],['vonat → vonattal; metró → metróval','поезд → на поезде; метро → на метро','после согласного v уподобляется; после гласного сохраняется'],['kocsi → kocsival; repülő → repülővel','машина → на машине; самолёт → на самолёте','-val/-vel по гармонии гласных'],['Mivel mész? / Hová mész?','На чём едешь? / Куда едешь?','средство передвижения и направление — разные вопросы']);
 }
 const schedule=courses.A1[31];
 if(schedule){
  schedule.grammar[1]+='\n\nРазличайте момент и продолжительность: tízkor — в десять часов; tíz percet késik — опаздывает на десять минут; tíz perc múlva indul — отправляется через десять минут. Negyed óra — четверть часа (15 минут); negyed óra múlva — через четверть часа. Здесь мы говорим о длительности, а не о показаниях часов.';
  schedule.grammarTable?.push(['tízkor / tíz percet / tíz perc múlva','в десять / на десять минут / через десять минут','время, задержка и ожидание'],['vágány → vágányról','путь → с пути','-ról/-ről: откуда отправляется'],['Van átszállás? / Ez közvetlen vonat.','Есть пересадка? / Это прямой поезд.','вопрос о пересадке и прямом сообщении']);
 }
 courses.A1[32]?.grammarTable?.push(['Szeretek filmet nézni. / Este filmet nézek.','Я люблю смотреть фильмы. / Вечером я смотрю фильм.','инфинитив nézni после szeret; личная форма nézek описывает действие'],['Szeretek úszni. / Tudok úszni.','Я люблю плавать. / Я умею плавать.','предпочтение и умение не одно и то же']);
 const sport=courses.A1[33];
 if(sport){
  sport.grammar[1]+='\n\nВ разговорной речи foci — футбол, focizik — играет в футбол, focizni — играть в футбол. A foci a kedvenc sportom. — Футбол — мой любимый вид спорта: kedvenc — любимый, sportom — мой вид спорта.';
  sport.grammarTable?.push(['Tudok úszni. / Szeretek úszni. / Szeretnék úszni.','Я умею плавать. / Я люблю плавать. / Я хотел(а) бы поплавать.','одно действие — три разных смысла'],['Tudsz lovagolni? — Igen, tudok.','Ты умеешь ездить верхом? — Да, умею.','в коротком ответе инфинитив можно опустить'],['foci → focizik → focizni','футбол → играет в футбол → играть в футбол','разговорные формы']);
 }
 const weather=courses.A1[34];
 if(weather){
  weather.grammar[1]+='\n\nС названиями месяцев употребляются формы с -ban/-ben: augusztusban — в августе, decemberben — в декабре. О погоде сейчас: Süt a nap. — Светит солнце. О будущем: Holnap sütni fog a nap. — Завтра будет светить солнце. Эти примеры — учебные, а не прогноз погоды.';
  weather.grammarTable?.push(['augusztus → augusztusban; december → decemberben','август → в августе; декабрь → в декабре','месяцы: -ban/-ben'],['Esik az eső. / Holnap esni fog az eső.','Идёт дождь. / Завтра будет дождь.','настоящее время / инфинитив + fog'],['Fúj a szél. / Holnap fújni fog a szél.','Дует ветер. / Завтра будет дуть ветер.','fúj → fújni + fog']);
 }
 const plans=courses.A1[35];
 if(plans){
  plans.grammar[1]+='\n\nБудущее глагола lenni учим отдельно: lesz — будет; leszünk — будем. Vasárnap kirándulás lesz. — В воскресенье будет экскурсия. Karácsonykor együtt leszünk. — На Рождество мы будем вместе. Здесь не требуется дополнительный fog.';
  const oldExample='Jó volt a kirándulás.';
  const revised=['Vasárnap kirándulás lesz.','В воскресенье будет экскурсия.','kirándulás — экскурсия; lesz — будет'];
  for(const rows of [plans.preparation,plans.grammarTable]){
   const at=rows?.findIndex(row=>row[0]===oldExample);
   if(at>=0)rows[at]=[...revised];
  }
  plans.grammarTable?.push(['Holnap pihenek. / Holnap pihenni fogok.','Завтра я отдыхаю. / Завтра я буду отдыхать.','слово holnap позволяет обе конструкции'],['Vasárnap kirándulás lesz. / Karácsonykor együtt leszünk.','В воскресенье будет экскурсия. / На Рождество мы будем вместе.','lenni в будущем: lesz / leszünk'],['Van kedved moziba menni? — Igen, szívesen.','Хочешь пойти в кино? — Да, с удовольствием.','приглашение и согласие']);
 }
}
alignA1TransportLeisureExamples();

// A1 37–42: health communication and review of familiar grammar.
function alignA1HealthReviewExamples(){
 const edits=[[36,{"fáj a fejem":["Ma fáj a fejem.","Сегодня у меня болит голова."]}],[38,{"panasz":["Mi a panasza?","Что вас беспокоит?"],"időpontot kér":["Időpontot kérek a vizsgálatra.","Я записываюсь на обследование."]}],[39,{"tabletta":["Ez tabletta vagy kenőcs?","Это таблетка или мазь?"],"kenőcs":["Van ilyen kenőcs?","Есть такая мазь?"],"fogkefe":["Egy fogkefét kérek.","Зубную щётку, пожалуйста."],"fésű":["Van fésű?","Есть расчёска?"]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  if(!lesson)continue;
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 const body=courses.A1[36];
 if(body){
  body.grammar[1]+='\n\nСравните моё и твоё: fej → fejem / fejed; kéz → kezem / kezed; fül → fülem / füled. Száj → szám (мой рот), szád (твой рот); hát → hátam / hátad. A fejem fáj. — У меня болит голова. A fejed fáj? — У тебя болит голова?';
  const at=body.preparation?.findIndex(r=>r[0]==='Nyisd ki a szádat!');
  if(at>=0)body.preparation[at]=['Fáj a szám.','У меня болит рот.','száj → szám — мой рот'];
  body.grammarTable?.push(['fej → fejem / fejed','голова → моя / твоя голова','-em / -ed'],['kéz → kezem / kezed; fül → fülem / füled','рука → моя / твоя; ухо → моё / твоё','изменение основы kéz; гармония гласных'],['száj → szám / szád; hát → hátam / hátad','рот → мой / твой; спина → моя / твоя','особая основа száj → szá-'],['Fáj a fejem. / Fáj a fejed?','У меня болит голова. / У тебя болит голова?','утверждение и вопрос']);
 }
 const symptoms=courses.A1[37];
 if(symptoms){
  symptoms.grammar[1]+='\n\nНе требуется дословно переводить название симптома. Например, szédülés — головокружение (существительное), а Szédülök. — У меня кружится голова (глагол). Nátha — простуда, náthás — простуженный; torokfájás — боль в горле, Fáj a torkom. — У меня болит горло. В отрицании: Nincs lázam. / Nem köhögök. / Nem vagyok fáradt.';
  symptoms.grammarTable?.push(['nátha → Náthás vagyok.','простуда → Я простужен(а).','название → прилагательное + vagyok'],['szédülés → Szédülök.','головокружение → У меня кружится голова.','название → глагол'],['torokfájás → Fáj a torkom.','боль в горле → У меня болит горло.','torok → torkom — моё горло'],['Lázam van. / Nincs lázam.','У меня температура. / У меня нет повышенной температуры.','van / nincs'],['Tegnap óta köhögök. / Két napja köhögök.','Я кашляю со вчерашнего дня. / Я кашляю уже два дня.','начальная точка / длительность']);
 }
 const doctor=courses.A1[38];
 if(doctor){
  doctor.grammar[1]+='\n\nСравните места и направления: a rendelőben — в кабинете (Hol?), a rendelőbe — в кабинет (Hová?), az orvoshoz — к врачу (Hová? к человеку). При обращении к врачу используйте вежливые формы. Mi a panasza? — Что вас беспокоит?';
  const at=doctor.preparation?.findIndex(r=>r[0]==='Mi a panasza?');
  if(at>=0)doctor.preparation[at]=['Mi a panasza?','Что вас беспокоит?','panasz → panasza — ваша жалоба (вежливо)'];
  doctor.grammarTable?.push(['a rendelőben / a rendelőbe / az orvoshoz','в кабинете / в кабинет / к врачу','место / направление к месту / к человеку'],['Időpontot szeretnék kérni. / Mikor tud jönni?','Я хотел(а) бы записаться на приём. / Когда можете прийти?','вежливая просьба и вопрос'],['leülni → Üljön le, kérem!','садиться → Садитесь, пожалуйста!','вежливая команда; приставка после глагола']);
 }
 const pharmacy=courses.A1[39];
 if(pharmacy){
  pharmacy.grammar[1]+='\n\nДля обычной покупки употребляйте kérek или szeretnék с прямым дополнением: lázmérő → lázmérőt, sebtapasz → sebtapaszt, fogkefe → fogkefét. Для вопроса о наличии используйте van: Van ilyen kenőcs? — Есть такая мазь?';
  for(const row of pharmacy.preparation||[]){
   if(row[0]==='Ez egy tabletta.')row.splice(0,3,'Ez tabletta vagy kenőcs?','Это таблетка или мазь?','tabletta — таблетка; vagy — или');
   if(row[0]==='Ez egy kenőcs.')row.splice(0,3,'Van ilyen kenőcs?','Есть такая мазь?','ilyen — такой; kenőcs — мазь');
   if(row[0]==='Hol van a betegtájékoztató?')row.splice(1,2,'Где инструкция по применению?','betegtájékoztató — листок-вкладыш, инструкция по применению');
  }
  pharmacy.grammarTable?.push(['lázmérő → lázmérőt; fogkefe → fogkefét','термометр; зубная щётка (прямое дополнение)','-t; удлинение конечной e → é'],['Van ilyen kenőcs? / Sebtapaszt szeretnék.','Есть такая мазь? / Я хотел(а) бы лейкопластырь.','наличие / просьба'],['elolvasni → El kell olvasni.','прочитать → Нужно прочитать.','приставка перед kell']);
 }
 const vocab=courses.A1[40];
 if(vocab){
  vocab.grammar[1]+='\n\nВспоминайте не только слово, но и его форму: Hol vagy? — A boltban vagyok. Hová mész? — A boltba megyek. Honnan jössz? — A boltból jövök. Mivel utazol? — Vonattal utazom.';
  vocab.grammarTable?.push(['kenyér → kenyeret; víz → vizet; jegy → jegyet','хлеб, вода, билет (прямое дополнение)','Mit kérsz?'],['boltban / boltba / boltból','в магазине / в магазин / из магазина','Hol? / Hová? / Honnan?'],['vonat → vonattal; busz → busszal','на поезде; на автобусе','Mivel?'],['család → családom','семья → моя семья','принадлежность']);
 }
 const review=courses.A1[41];
 if(review){
  review.grammar[1]+='\n\nПроверяйте контекст: Mit olvasol? — Egy könyvet olvasok. (Какая именно книга, не уточняется.) Olvasod a könyvet? — Igen, olvasom. (Речь об известной собеседникам книге.) В русском переводе оба варианта могут звучать одинаково. Выбирайте венгерскую форму по определённости дополнения, а не по русскому переводу.';
  review.grammarTable?.push(['Mit olvasol? — Egy könyvet olvasok.','Что ты читаешь? — Книгу.','неопределённое дополнение'],['Olvasod a könyvet? — Igen, olvasom.','Ты читаешь книгу, о которой мы говорили? — Да, читаю.','известная книга; определённое дополнение'],['kertben / kertbe / kertből','в саду / в сад / из сада','Hol? / Hová? / Honnan?'],['Van autóm. / Nincs autóm.','У меня есть машина. / У меня нет машины.','autó → autóm; наличие / отсутствие'],['Szeretnék úszni. / Úszni fogok.','Я хотел(а) бы поплавать. / Я буду плавать.','желание / будущее']);
 }
}
alignA1HealthReviewExamples();

// A1 43–46: listening rehearsal, daily routine, polite repair and self-introduction.
function alignA1FinalReviewExamples(){
 const edits=[[43,{"reggelizik":["Reggel hétkor reggelizem.","Утром я завтракаю в семь."],"dolgozik":["Egy irodában dolgozom.","Я работаю в офисе."],"beszélget":["A kávézóban beszélgetek a barátommal.","Я разговариваю с другом в кафе."]}],[44,{"segítene":["Segítene, kérem?","Не могли бы вы мне помочь?"],"megismételné":["Megismételné, kérem?","Не могли бы вы повторить?"],"szívesen":["Köszönöm! – Szívesen!","Спасибо! — Не за что!"]}],[45,{"pihenek":["Vasárnap otthon pihenek.","В воскресенье я буду отдыхать дома."]}]];
 for(const [index,examples] of edits){
  const lesson=courses.A1[index];
  if(!lesson)continue;
  for(const [word,pair] of Object.entries(examples)){
   (lesson.examples??={})[word]=pair;
   if(lesson.senses?.[word])lesson.senses[word]=[lesson.senses[word][0],...pair];
   for(const cards of [lesson.extra,lesson.supplemental]){
    const card=cards?.find(r=>r[0]===word);
    if(card){card[2]=pair[0];card[3]=pair[1];}
   }
  }
 }
 const listening=courses.A1[42];
 if(listening){
  listening.grammar[1]+='\n\nТренируйтесь по коротким репликам: сначала слушайте, не читая перевод; затем повторите и проверьте себя по венгерскому тексту. Сравните nyolckor и nyolc óra, tízkor и tíz óra. Слово szívesen имеет два значения в зависимости от ситуации: Igen, szívesen. — Да, с удовольствием. Köszönöm! — Szívesen! — Спасибо! — Не за что! Само повторение за записью не подтверждает правильность произношения; для этого нужна обратная связь.';
  listening.grammarTable?.push(['kor / kór','возраст / болезнь','o / ó'],['öt / őt','пять / его или её (прямое дополнение)','ö / ő'],['megy / meggy','идёт / вишня','gy / ggy'],['nyolc óra / nyolckor','восемь часов / в восемь часов','число и время события'],['Igen, szívesen. / Köszönöm! — Szívesen!','Да, с удовольствием. / Спасибо! — Не за что!','согласие / ответ на благодарность']);
 }
 const routine=courses.A1[43];
 if(routine){
  routine.grammar[1]+='\n\nСравните словарную форму (он/она) с формой «я»: reggelizik → reggelizem; dolgozik → dolgozom; beszélget → beszélgetek; lefekszik → lefekszem. Hazamegyek — иду домой (куда?), otthon vagyok — нахожусь дома (где?). Munka után — после работы, utána — после этого.';
  const changes=[
   ['Anna reggelizik.','Reggel hétkor reggelizem.','Утром я завтракаю в семь.','reggelizik → reggelizem — я завтракаю'],
   ['Anna irodában dolgozik.','Egy irodában dolgozom.','Я работаю в офисе.','dolgozik → dolgozom — я работаю'],
   ['A kávézóban beszélgetünk.','A kávézóban beszélgetek a barátommal.','Я разговариваю с другом в кафе.','beszélget → beszélgetek — я разговариваю']
  ];
  for(const rows of [routine.preparation,routine.grammarTable])for(const row of rows||[]){
   const updated=changes.find(c=>c[0]===row[0]);
   if(updated)row.splice(0,3,...updated.slice(1));
  }
  routine.grammarTable?.push(['reggelizik → reggelizem; dolgozik → dolgozom','завтракает → я завтракаю; работает → я работаю','форма первого лица'],['beszélget → beszélgetek; lefekszik → lefekszem','разговаривает → я разговариваю; ложится спать → я ложусь спать','форма первого лица'],['Hazamegyek. / Otthon vagyok.','Я иду домой. / Я дома.','Hová? / Hol?'],['Munka után bevásárolok. Utána hazamegyek.','После работы я делаю покупки. После этого иду домой.','после чего? / после этого']);
 }
 const help=courses.A1[44];
 if(help){
  help.grammar[1]+='\n\nВыбирайте форму по ситуации: Segítesz? — Поможешь? (с близким человеком); Segítene, kérem? — Не могли бы вы мне помочь? (вежливо). Megismétled? — Повторишь?; Megismételné, kérem? — Не могли бы вы повторить? Nem értem — не понимаю; Nem tudom — не знаю. Если незнакомо слово, спросите: Mit jelent ez a szó? — Что означает это слово? Пока достаточно запомнить эти выражения целиком.';
  for(const rows of [help.preparation,help.grammarTable])for(const row of rows||[]){
   if(row[0]==='Segítene, kérem?')row[1]='Не могли бы вы мне помочь?';
   if(row[0]==='Megismételné, kérem?')row[1]='Не могли бы вы повторить?';
   if(row[0]==='Köszönöm! – Szívesen!')row[1]='Спасибо! — Не за что!';
  }
  help.grammarTable?.push(['Segítesz? / Segítene, kérem?','Поможешь? / Не могли бы вы мне помочь?','на ты / вежливо'],['Megismétled? / Megismételné, kérem?','Повторишь? / Не могли бы вы повторить?','на ты / вежливо'],['Nem értem a kérdést. / Nem tudom a választ.','Я не понимаю вопрос. / Я не знаю ответа.','понимание / знание'],['Mit jelent ez a szó? / Beszéljen lassabban, kérem!','Что означает это слово? / Говорите медленнее, пожалуйста!','уточнить слово / попросить говорить медленнее']);
 }
 const finalLesson=courses.A1[45];
 if(finalLesson){
  finalLesson.grammar[1]+='\n\nДля места жительства: Szegeden lakom. — Я живу в Сегеде; egy faluban lakom — я живу в деревне. Для семьи: Van egy gyerekem. — У меня один ребёнок; Két gyerekem van. — У меня двое детей. После числительного существительное в венгерском обычно остаётся в единственном числе. Для языка и увлечений: Magyar nyelvet tanulok. — Я изучаю венгерский язык; Magyarul beszélek. — Я говорю по-венгерски; Szeretek olvasni. — Я люблю читать. Для планов: Szombaton moziba megyek. — В субботу я пойду в кино. С указателем будущего времени возможна форма настоящего.';
  const at=finalLesson.preparation?.findIndex(r=>r[0]==='Vasárnap pihenek.');
  if(at>=0)finalLesson.preparation[at]=['Vasárnap otthon pihenek.','В воскресенье я буду отдыхать дома.','pihenek — я отдыхаю; vasárnap — в воскресенье'];
  finalLesson.grammarTable?.push(['Szegeden lakom. / Egy faluban lakom.','Я живу в Сегеде. / Я живу в деревне.','Hol?'],['Van egy gyerekem. / Két gyerekem van.','У меня один ребёнок. / У меня двое детей.','после числительного единственное число'],['Oroszul beszélek. / Magyar nyelvet tanulok.','Я говорю по-русски. / Я изучаю венгерский язык.','язык общения / объект изучения'],['Szeretek olvasni. / Szombaton moziba megyek.','Я люблю читать. / В субботу я пойду в кино.','увлечение / план']);
  finalLesson.composition[1]='Напишите 6–8 разных предложений о себе или вымышленном человеке от первого лица: имя, город, работа или учёба, семья, язык, увлечение и по желанию план на выходные. Не требуется сообщать реальные личные данные. Автоматическая проверка проверяет оформление и минимум 5 предложений, а не грамматику, смысл или уровень владения языком. Цель самостоятельной работы — 6–8 предложений. Образец — только подсказка; возможны другие правильные ответы.';
  finalLesson.composition[2]='Anna vagyok. Szegeden lakom. Egy boltban dolgozom. Két gyerekem van. Oroszul beszélek. Szeretek olvasni. Szombaton moziba megyek.';
 }
}
alignA1FinalReviewExamples();

function lessonKey(){return level+':'+lessonIndex}
function rememberPractice(kind, ok, prompt, answer, choices, hint, suffix='', context){
 const id=['book',level,lessonIndex,kind,suffix].join(':');
 window.StudyHabit?.answer(id,ok);
 // A1's dedicated grammar journal and vocabulary trainer own these schedules.
 if(level==='A1'&&kind==='grammar'&&window.TanmuhelyA1GrammarJournal)return;
 if(level==='A1'&&kind==='word'&&window.TanmuhelyAdaptive&&window.MAGYAR_OROSZ_DATA?.A1?.some(row=>row[0]===prompt))return;
 // A2 final vocabulary checks enroll correct words as well as errors.
 window.StudyHabit?.practice?.(id,ok,{prompt,answer,choices,hint,...(context?{context}:{})},level==='A2'&&kind==='word');
}
function highlightAnswerButtons(box,selected,correctText){
 for(const button of box.querySelectorAll('button')){
  const right=button.textContent===correctText;
  button.classList.toggle('right',right);
  button.classList.toggle('wrong',button===selected&&!right);
  button.setAttribute('aria-pressed',String(button===selected));
 }
}
const a2ChoiceTranslations=[
 ['я разговариваю','ты разговариваешь','он / она разговаривает'],
 ['в доме','в дом','из дома'],
 ['Сегодня я учусь.','Вчера я учился / училась.','Завтра я буду учиться.'],
 ['я хотел(а) бы (неопределённый объект)','я хотел(а) бы (определённый объект)','ты хотел(а) бы'],
 ['до четырёх','с четырёх','в четыре'],
 ['чем зелёное (в этом сравнении)','из зелёного','до зелёного'],
 ['пересесть','я пересаживаюсь','мы пересаживаемся'],
 ['потому что','поэтому','а / же'],
 ['если','потому что','поэтому'],
 ['мой / моя','ваш / ваша (вежливо)','твой / твоя'],
 ['прочитайте (вежливо)','ты читаешь','я читал(а)'],
 ['я куплю (определённый объект)','я куплю (неопределённый объект)','ты купишь'],
 ['ты мог(ла) бы','вы могли бы (вежливо)','я мог(ла) бы']
];
const a2WritingTranslations=[
 ["У тебя есть минутка?","Я хотел(а) бы поговорить о завтрашних планах.","Я хотел(а) бы погулять в парке.","Когда встретимся?","Давай встретимся в десять перед парком!"],
 ["Я переезжаю в новую квартиру.","Сейчас я в старой квартире.","Я несу коробки из старой квартиры.","Новая квартира на втором этаже по венгерскому счёту (на третьем по российскому).","В доме есть лифт."],
 ["Что ты делал(а) вчера?","Вчера утром я учился(-лась).","Вечером я читал(а).","А что ты делаешь сегодня?","Сегодня я работаю."],
 ['Я хотел(а) бы …','Вот …','Затем …'],
 ['Во вторник …','В среду …','Подходит …?'],
 ['Один / одна …','Другой / другая …','Я покупаю это, потому что …'],
 ['Утром …','Нужно пересесть …','Поезд …'],
 ['Я пишу, потому что …','Вечером …','Спасибо за …'],
 ['Спасибо за …','Когда …?','Если …, …'],
 ['Вчера …','Моя сумка …','Два / две …'],
 ['Где мне найти …?','Пожалуйста, …','Спасибо за …'],
 ['Я хотел(а) бы …','Есть …?','Это …'],
 ['Ты мог(ла) бы …?','Я не понимаю …','Спасибо за …']
];
function a2Disclosure(ru,help){
 const details=el('details',undefined,'course-inline-translation a2-support');
 details.append(el('summary','Показать перевод'));
 if(ru){const translation=el('p',ru);translation.lang='ru';details.append(translation);}
 if(help){const hint=el('p',help);hint.lang='ru';details.append(hint);}
 return details;
}
function a2Pair(hu,ru,help){
 const section=el('div',undefined,'a2-learning-pair');
 const sentence=el('p',hu);sentence.lang='hu';section.append(sentence);
 if(ru||help)section.append(a2Disclosure(ru,help));
 return section;
}
// Use a checked teacher-authored rule for the actual selected error.
function showGrammarRepair(check,wrongIndex){
 const panel=$('integratedGrammarRepair'),body=$('integratedGrammarRepairBody');
 if(!panel||!body)return;
 const bank=window.TanmuhelyA1GrammarBank;
 const topic=level==='A1'?bank?.topics?.[bank?.map?.[lessonKey()]?.[wrongIndex]]:null;
 body.replaceChildren(el('strong',topic?.title||'Разбор ответа'),el('p',check.why));
 if(topic?.rule&&topic.rule!==check.why)body.append(el('p',topic.rule));
 const repair=level==='A2'?check.a2Repair?.[wrongIndex]:null;
 if(repair&&Array.isArray(repair.answers)&&repair.answers.length){
  const practice=el('section');practice.id='a2ContrastRepair';
  const label=el('label','Введите слово или целую фразу по-венгерски');
  const input=el('input');input.type='text';input.lang='hu';input.autocomplete='off';input.spellcheck=false;label.append(input);
  const submit=el('button','Проверить');submit.type='button';
  const status=el('p');status.setAttribute('role','status');
  const verify=()=>{
   if(submit.disabled)return;
   const got=norm(input.value);
   if(!got){status.textContent='Введите ответ.';return;}
   if(repair.answers.some(a=>norm(a)===got)){
    input.readOnly=true;submit.disabled=true;status.textContent='✓ Верно! '+repair.why+' Теперь вернитесь к основному вопросу.';
    return;
   }
   // Match a taught wrong form in the same explicitly accepted sentence patterns.
   const target=norm(repair.answers[0]);
   const common=Object.entries(repair.common||{}).find(([form])=>{
    const wrong=norm(form);
    return repair.answers.some(answer=>norm(answer).split(' ').map(word=>word===target?wrong:word).join(' ')===got);
   });
   const accent=hungarianAccentFeedback(got,norm(repair.answers[0]));
   status.textContent=common?common[1]+' '+repair.why:accent||'Форма не совпала с проверенными образцами. Возможны другие верные фразы. Сравните с образцом: '+repair.answers[0]+'. '+repair.why;
  };
  submit.onclick=verify;input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();verify();}});
  practice.append(el('h4','Почему этот вариант не подходит'),el('p',repair.reason),el('h4','Попробуйте похожее задание'),el('p',repair.q),el('p','По желанию. Это тренировка без баллов.'),label,submit,status);
  body.append(practice);
 }
 if(level==='A1'){
  const contrast=el('p','Вы выбрали: '+check.a[wrongIndex]+' · Подходит к вопросу: '+check.a[check.ok]);
  body.append(contrast);
  const related=(window.TanmuhelyGrammarReviewBank||[]).filter(x=>x.id?.startsWith(lessonKey()+':v')&&x.q!==check.q);
  // Final lesson: city names, not generic surface nouns, are the relevant contrast.
  const topicTasks=lessonIndex!==45?(topic?.items||[]):[];
  const choiceItems=related.filter(x=>Array.isArray(x.a)&&Number.isInteger(x.ok)&&x.a[x.ok]);
  const typedItems=related.filter(x=>x.type==='input'&&x.answers?.length);
  let first,second;
  if(topicTasks.length){
   const [q,answer,...wrong]=topicTasks[0];
   first={q,answer,options:[answer,...wrong],why:topic.rule};
   if(topicTasks.length>1){const [q2,a2]=topicTasks[1];second={q:q2,answers:[a2],why:topic.rule}}
  }else if(choiceItems.length){
   const item=choiceItems[0];first={q:item.q,answer:item.a[item.ok],options:item.a,why:item.why};
   if(typedItems.length){const item2=typedItems[typedItems.length-1];second={q:item2.q,answers:item2.answers,why:item2.why}}
  }
  if(first?.answer&&first.options.length>1){
   body.append(el('h4','Попробуйте похожее задание'),el('p',first.q),el('p','Дополнительная тренировка без баллов.'));
   const choices=el('div',undefined,'lesson-answer-options'),report=el('p');
   const next=el('button','Ещё одно задание без вариантов');next.type='button';next.hidden=true;next.id='annaRepairTransfer';
   report.setAttribute('role','status');
   for(const answer of randomOrder([...new Set(first.options)])){
    const button=el('button',answer,'integrated-answer');button.type='button';
    button.onclick=()=>{
     if(answer===first.answer){
      button.classList.add('right');for(const b of choices.children)b.disabled=true;
      report.textContent='✓ Верно! '+first.why;next.hidden=!second;
     }else{
      button.classList.add('wrong');button.disabled=true;
      report.textContent='Ещё одна попытка. '+first.why;
     }
    };choices.append(button);
   }
   body.append(choices,report,next);
   next.onclick=()=>{
    next.disabled=true;const transfer=el('section');transfer.id='annaRepairIndependent';
    const prompt=el('p',second.q),label=el('label','Введите ответ по-венгерски');
    const input=el('input');input.type='text';input.lang='hu';input.autocomplete='off';input.spellcheck=false;label.append(input);
    const submit=el('button','Проверить');submit.type='button';
    const status=el('p');status.setAttribute('role','status');
    let misses=0;
    const verify=()=>{
     if(submit.disabled)return;
     const got=norm(input.value);if(!got){status.textContent='Введите ответ.';return}
     if(second.answers.some(a=>norm(a)===got)){
      input.readOnly=true;submit.disabled=true;
      status.textContent='✓ Верно! '+second.why+' '+(misses?'Теперь вернитесь к основному вопросу.':'Вы решили новое задание самостоятельно. Вернитесь к основному вопросу.');
     }else{
      misses++;
      status.textContent=misses===1?(hungarianAccentFeedback(got,norm(second.answers[0]))||'Пока неверно. ')+second.why:'Образец: '+second.answers.join(' / ')+'. '+second.why+' Попробуйте ещё раз.';
     }
    };
    submit.onclick=verify;input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();verify()}});
    transfer.append(el('h4','Теперь без вариантов'),prompt,label,submit,status);body.append(transfer);input.focus();
   };
  }
 }
 panel.hidden=false;panel.open=true;
}
function grammarQuestion(){
 const c=checks[lessonKey()],box=$('integratedGrammarOptions');
 box.replaceChildren();$('integratedGrammarQuestion').textContent=c.q;
 const repair=$('integratedGrammarRepair');if(repair){repair.hidden=true;repair.open=false;$('integratedGrammarRepairBody').replaceChildren();}
 const feedback=$('integratedGrammarFeedback');
 let meanings=$('a2GrammarMeanings');
 if(!meanings){meanings=el('div');meanings.id='a2GrammarMeanings';feedback.after(meanings);}
 meanings.replaceChildren();
 meanings.hidden=level!=='A2'||!grammarReviewed;
 if(level==='A2'){
  for(const [i,answer] of c.a.entries())meanings.append(a2Pair(answer,(window.A2Units?.[lessonIndex-3]?.choiceTranslations||a2ChoiceTranslations[lessonIndex])?.[i]));
 }
 feedback.textContent=grammarReviewed?'✓ Этот вопрос уже решён правильно.':'Выберите ответ. После ошибки перечитайте правило и попробуйте ещё раз.';
 let wrongAttempts=0;
 randomOrder(c.a.map((answer,i)=>({answer,i}))).forEach(({answer,i})=>{
  const btn=el('button',answer,'integrated-answer');btn.type='button';
  btn.disabled=grammarReviewed;
  btn.onclick=()=>{
   if(grammarReviewed)return;
   const good=i===c.ok,answerText=c.a[c.ok],ending=/[.!?…]$/.test(answerText)?'':'.';
   rememberPractice('grammar',good,c.q,c.a[c.ok],c.a,c.why);
   if(good){
    if(level==='A1'&&wrongAttempts===0)window.TanmuhelySkillReview?.record('lessonGrammar',lessonKey(),true);
    grammarReviewed=true;if(level==='A2')meanings.hidden=false;saveCheckpoint();if(step===1)stepButton.disabled=!canAdvance();
    highlightAnswerButtons(box,btn,answerText);
    feedback.textContent='✓ Верно. '+c.why;
    box.querySelectorAll('button').forEach(button=>button.disabled=true);
    note('✓ Правильный ответ подтверждён. Продолжайте обучение.');
   }else{
    if(level==='A1'&&wrongAttempts===0)window.TanmuhelySkillReview?.record('lessonGrammar',lessonKey(),false);
    wrongAttempts++;
    if(level==='A1'&&window.TanmuhelyA1GrammarJournal&&!window.TanmuhelyA1GrammarJournal.capture(lessonKey(),i,c))note('Не удалось сохранить ошибку в журнале грамматики.');
    btn.disabled=true;
    btn.classList.add('wrong');
    btn.setAttribute('aria-pressed','true');
    showGrammarRepair(c,i);
    feedback.textContent=wrongAttempts===1
     ?'✗ Пока неверно. Ещё раз прочитайте правило и выберите другой ответ.'
     :'✗ Правильный ответ: '+answerText+ending+' '+c.why+' Для закрепления перечитайте правило и нажмите правильный вариант.';
   }
  };box.append(btn);
 })
}

function note(message){let node=$('integratedStepStatus');if(!node){node=el('p','','lesson-step-status');node.id='integratedStepStatus';node.setAttribute('role','status');node.setAttribute('aria-live','polite');$('integratedStepNext').after(node)}node.textContent=message}
function requiredCardCount(){return Math.min(10,rows().length)}
function cardChunks(){const count=requiredCardCount();return count>5?[[0,5],[5,count]]:[[0,count]]}
function requiredCardsSeen(){return Array.from({length:requiredCardCount()},(_,i)=>i).every(i=>flippedWords.has(i))&&(level!=='A1'||cardChunks().every((_,i)=>checkedBatches.has(i)))}
function initialTestOrder(){
 const indices=rows().map((_,i)=>i);
 const taughtCount=requiredCardCount();
 // Only the first, deliberately sequenced A1/A2 cards are assessed. The rest
 // remain accessible for optional learning; old in-progress quizzes resume.
 return [...randomOrder(indices.slice(0,taughtCount)),...randomOrder(indices.slice(taughtCount))];
}
function canAssessDialogueSequence(){
 const lines=lesson().dialogue,translations=currentDialogueTranslations();
 return Array.isArray(lines)&&lines.length>=4&&
  Array.isArray(translations)&&translations.length===lines.length&&
  typeof translations[1]==='string'&&translations[1].trim()&&
  new Set(translations.filter(v=>typeof v==='string'&&v.trim())).size>=3;
}
function canAdvance(){
if(step===0)return requiredCardsSeen();
if(step===1)return grammarReviewed;
if(step===2)return dialoguePractised&&(level!=='A1'||!canAssessDialogueSequence()||dialogueUnderstood);
if(step===3)return correctWriting.size>=Math.min(3,rows().length) && (level!=='A1'||lessonIndex!==0||[...correctWriting].filter(i=>/[áéíóöőúüű]/.test(rows()[i]?.hu||'')).length>=2);
if(step===4)return compositionChecked;
if(step===5)return testCompleted;
return true
}
function moveNext(){if(view.classList.contains('lesson-finished'))return;if(hasCurrentPending()){flushLessonWrites();if(hasCurrentPending()){note('Сначала сохраните ответы. Повторите сохранение или скачайте аварийную копию.');return;}}if(!canAdvance()){note(['Сначала откройте переводы первых '+requiredCardCount()+' обязательных карточек.','Прочитайте правило и выберите правильный ответ.',level==='A1'?'Отметьте повторение вслух и правильно выберите русский перевод венгерской реплики.':'Прослушайте диалог и повторите хотя бы одну реплику вслух.','Сначала правильно напишите не менее трёх слов.','Сначала напишите мини-сочинение и проверьте его структуру.','Сначала ответьте на все вопросы итоговой проверки.'][step]);return}window.TanuloTTS?.cancel?.();if(step<5){step++;save();stageView()}else{
if(!persistQuiz()){note('Сначала сохраните ответы. Повторите сохранение.');return;}
const old=read(KEY);const finished=old.completed||{};const previous=finished[lessonKey()];
const max=Math.min(10,rows().length);
if(guided&&!CourseLinear.pass(testCorrect,max)){
 showQuizResult();note('Следующий урок пока закрыт. Повторите слова и пройдите проверку ещё раз.');return;
}
const already=previous?.completionAttemptId===quizAttemptId&&!!quizAttemptId;
if(guided&&!already)CourseLinear.advance(old,level,lessonIndex,courses[level].length,testCorrect,max);
const current=already?{...previous}:{score:testCorrect,max,errors:quizMisses.map(v=>v.hu),date:new Date().toISOString(),completionAttemptId:quizAttemptId};
if(!already&&(level==='A1'||level==='A2')){
 // Keep the highest verified vocabulary score even when a practice retake
 // scores lower. Preserve the latest attempt and all historical fields.
 const previousBest=previous&&Number.isFinite(previous.bestScore)&&Number.isFinite(previous.bestMax)&&previous.bestMax>0
  ?{score:previous.bestScore,max:previous.bestMax}
  :previous&&Number.isFinite(previous.score)&&Number.isFinite(previous.max)&&previous.max>0
   ?{score:previous.score,max:previous.max}:null;
 const currentRatio=max>0?testCorrect/max:0;
 const best=previousBest&&previousBest.score/previousBest.max>currentRatio?previousBest:{score:testCorrect,max};
 current.bestScore=best.score;
 current.bestMax=best.max;
 current.attempts=(Number.isInteger(previous?.attempts)&&previous.attempts>0?previous.attempts:previous?1:0)+1;
}
finished[lessonKey()]=current;old.completed=finished;
if(!writeLesson(KEY,null,old)){note('Не удалось сохранить результат. Повторите сохранение перед выходом.');return}
persistQuiz(true);
if(!already&&level==='A1'&&max>0&&testCorrect/max>=.9)window.TanmuhelyRewards?.record('lesson',lessonKey());
if(guided&&!already)window.StudyHabit?.completeLesson?.(lessonKey());
const result={...current,title:lesson().title,unit:lessonIndex+1,level,misses:quizMisses.map(v=>({hu:v.hu,ru:v.ru})),nextTitle:null};
if(level==='A1'&&lessonIndex+1===courses[level].length&&(guidedOverview('A1')?.complete||overview('A1')?.lessons.every(l=>l.completed)))result.nextLevel='A2';
if(lessonIndex+1<courses[level].length){
 const nextIndex=lessonIndex+1;
 // Keep the existing saved bookmark/frontier behavior. The result screen
 // deliberately covers the already-prepared next lesson until Continue.
 confirmLessonChange(nextIndex);
 if(lessonIndex===nextIndex)result.nextTitle=(nextIndex+1)+'. '+lesson().title;
}else{step=0;save();render()}
showLessonCompletion(result);
}}
function resetLessonCompletion(){
 view.classList.remove('lesson-finished');
 view.setAttribute('aria-labelledby','integratedLessonHeading');
 if($('lessonCompletion'))$('lessonCompletion').hidden=true;
}
function showLessonCompletion(result){
 const panel=$('lessonCompletion');if(!panel)return;
 const percent=Math.round(result.score/Math.max(1,result.max)*100),passed=CourseLinear.pass(result.score,result.max);
 $('lessonCompletionTitle').textContent=passed?'Отлично! Урок завершён.':'Урок завершён. Продолжим тренировку!';
 $('lessonCompletionUnit').textContent=result.level+' · Урок '+result.unit+' · '+result.title;
 $('lessonCompletionPercent').textContent=percent+'%';
 $('lessonCompletionCount').textContent=result.score+' из '+result.max+' правильных ответов';
 $('lessonCompletionMeter').max=Math.max(1,result.max);$('lessonCompletionMeter').value=result.score;
 panel.dataset.result=passed?'pass':'review';
 const best=$('lessonCompletionBest'),bestPercent=result.bestMax>0?Math.round(result.bestScore/result.bestMax*100):percent;
 best.hidden=!(bestPercent>percent);best.textContent='Ваш лучший результат: '+bestPercent+'%.';
 $('lessonCompletionAdvice').textContent=passed?(result.misses.length?'Хорошая работа! Повторите пропущенные слова по желанию.':'Все слова проверены верно.'):'Пока менее 90%. Это свободная практика: рекомендуем повторить слова перед продолжением.';
 const errors=$('lessonCompletionErrors'),list=$('lessonCompletionWordList');errors.hidden=!result.misses.length;errors.open=false;list.replaceChildren();
 for(const missed of result.misses){const item=el('li'),word=el('strong',missed.hu);word.lang='hu';item.append(word,document.createTextNode(' — '+missed.ru));list.append(item)}
 const a2=result.nextLevel==='A2'&&(guidedOverview('A2')||overview('A2'));
 const continuation=$('lessonCompletionContinue');
 delete continuation.dataset.nextLevelHref;
 const nextLabel=$('lessonCompletionNext').querySelector('p');
 if(a2){
  continuation.dataset.nextLevelHref='index.html?level=A2&lesson='+(a2.index+1)+'&guided=1';
  $('lessonCompletionNext').hidden=false;
  nextLabel.textContent='Рекомендуемый следующий шаг (по желанию)';
  $('lessonCompletionNextTitle').textContent='A2 · Урок '+(a2.index+1)+': '+a2.lessons[a2.index].title;
  continuation.textContent=a2.complete?'Повторить A2 →':a2.started?'Продолжить A2 →':'Начать A2 →';
  $('lessonCompletionLater').hidden=false;
 }else{
  nextLabel.textContent='Следующий урок';
  $('lessonCompletionNext').hidden=!result.nextTitle;$('lessonCompletionNextTitle').textContent=result.nextTitle||'';
  continuation.textContent=result.nextTitle?'Следующий урок →':'На главную';
  $('lessonCompletionLater').hidden=!result.nextTitle;
 }
 panel.hidden=false;view.classList.add('lesson-finished');view.setAttribute('aria-labelledby','lessonCompletionTitle');
 $('lessonCompletionTitle').focus({preventScroll:true});view.scrollIntoView({block:'start',behavior:'instant'});
}
$('lessonCompletionContinue')?.addEventListener('click',()=>{
 const transition=$('lessonCompletionContinue').dataset.nextLevelHref;
 if(transition){location.assign(transition);return;}
 if($('lessonCompletionNext').hidden){document.querySelector('.landing-back')?.click();return}
 resetLessonCompletion();$('integratedLessonHeading').focus({preventScroll:true});view.scrollIntoView({block:'start',behavior:'instant'});
});
$('lessonCompletionLater')?.addEventListener('click',()=>document.querySelector('.landing-back')?.click());


function read(key){
 let records={};try{records=readStoredLessonMap(key)}catch(_){}
 const pending=pendingFor(key);
 if(pending)for(const [id,p] of pending){
  if(id===null)records=copyValue(p.value);else if(p.value===null)delete records[id];else records[id]=copyValue(p.value);
 }
 return records;
}
const stageKeys={A1:'a1LessonStages',A2:'a2LessonStages'};
function save(){
 const state=read(KEY);
 state[level]={lessonIndex,step};
 if(level==='A1')state.migratedFirstUnit20261121=true;
 const key=stageKeys[level];
 const stages=state[key];
 if(!stages||typeof stages!=='object'||Array.isArray(stages))state[key]={};
 state[key][lessonIndex]=step;
 return writeLesson(KEY,null,state);
}
function say(text,callbacks={}){try{if(level==='A2'&&!callbacks.a2IndependentListening)a2ListeningStopIfActive?.();if(window.tanmuhelyActiveTeacherReading){window.tanmuhelyActiveTeacherReading.pause();window.tanmuhelyActiveTeacherReading=null}const u=window.SpeechSynthesisUtterance?new SpeechSynthesisUtterance(text):{text};u.lang='hu-HU';u.rate=1;u.onstart=callbacks.onstart;u.onend=callbacks.onend;u.onerror=callbacks.onerror;if(window.TanuloTTS?.speak)return window.TanuloTTS.speak(u);speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch(_){return false}}
function el(tag,txt,cl){const node=document.createElement(tag);if(txt!==undefined)node.textContent=txt;if(cl)node.className=cl;return node}
function lesson(){return courses[level][lessonIndex]}
function rows(){return rowsFor(lessonIndex,level)}
function rowsFor(lessonIndex,level){const l=courses[level][lessonIndex],base=window.MAGYAR_OROSZ_DATA?.[level]||[],result=[];for(const word of l.words){const row=base.find(r=>r[0].toLocaleLowerCase('hu-HU')===word.toLocaleLowerCase('hu-HU')) || (level==='A2'?window.MAGYAR_OROSZ_DATA?.A1?.find(r=>r[0].toLocaleLowerCase('hu-HU')===word.toLocaleLowerCase('hu-HU')):null);if(row){const beginnerExamples={
 'telefon':['Ez egy telefon.','Это телефон.'],
 'metró':['Ez a metró.','Это метро.'],
 'taxi':['Ez egy taxi.','Это такси.'],
 'rádió':['Ez egy rádió.','Это радио.'],
 'internet':['Van internet.','Есть интернет.'],
 'bank':['Ez egy bank.','Это банк.'],
 'pizza':['Ez egy pizza.','Это пицца.'],
 'banán':['Ez egy banán.','Это банан.'],
 'film':['Ez egy film.','Это фильм.'],
 'park':['Ez egy park.','Это парк.']
};const simple=(level==='A1'&&lessonIndex===0?beginnerExamples[word]:null)||l.examples?.[word]||null;result.push({hu:row[0],ru:l.senses?.[word]?.[0]||row[1],example:l.senses?.[word]?.[1]||simple?.[0]||row[2],translation:l.senses?.[word]?.[2]||simple?.[1]||row[3]})}}for(const [hu,ru,example,translation] of l.extra||[]){
 const entry={hu,ru,example,translation},at=result.findIndex(r=>r.hu===hu);
 if(at<0)result.push(entry);else result[at]=entry;
}
// New A1 units introduce counting words not yet present in the general wordbank.
// Show their cards in the teacher-defined sequence; old units keep their exact
// historical card indices so saved checkpoints remain meaningful.
if(level==='A1'&&lessonIndex>=8){
 const wordPosition=new Map(l.words.map((word,i)=>[word.toLocaleLowerCase('hu-HU'),i]));
 result.sort((a,b)=>(wordPosition.get(a.hu.toLocaleLowerCase('hu-HU'))??Infinity)-(wordPosition.get(b.hu.toLocaleLowerCase('hu-HU'))??Infinity));
 // Historical A1 checkpoint entries store card indices, not word IDs.
 // Add previously unrepresented textbook words only AFTER existing cards.
 // These optional cards do not change the taught first-ten test or saved positions.
}
if(level==='A1'){
 for(const card of l.supplemental||[]){
  if(!Array.isArray(card)||card.length!==4)continue;
  const [hu,ru,example,translation]=card;
  if(!result.some(item=>item.hu.toLocaleLowerCase('hu-HU')===hu.toLocaleLowerCase('hu-HU')))
   result.push({hu,ru,example,translation});
 }
}
return result}
const priorCoreCache=new Map();
function priorA1Cards(index){if(!priorCoreCache.has(index))priorCoreCache.set(index,Array.from({length:index},(_,i)=>rowsFor(i,'A1').slice(0,10)).flat());return priorCoreCache.get(index)}
// Teacher-authored transfer questions: a known word in the next lesson's
// new communicative setting. Stable unit IDs; no changes to the exam or route.
const a2TransferBridges={
 'core-2':['core-1','telefonál','A tulajdonosnak _____, mert lakást keresek.','Я звоню владельцу, потому что ищу квартиру.',['telefonálok','írok','integetek'],'telefonálok','telefonál → telefonálok: я звоню.'],
 'core-3':['core-2','költözik','Tegnap új lakásba _____.','Вчера я переехал(а) в новую квартиру.',['költöztem','mentem','néztem'],'költöztem','költözik → költöztem: прошедшее время.'],
 'parcel':['core-3','érkezik','Tegnap _____ a csomag.','Вчера пришла посылка.',['érkezett','eltűnt','késett'],'érkezett','érkezik → érkezett: прибыл, пришёл.'],
 'appointment':['parcel','kód','A találkozón megmutatom a _____.','На встрече я покажу код.',['kódot','telefont','csomagot'],'kódot','kód → kódot: показать что?'],
 'market':['appointment','délután','_____ megyek a piacra.','После обеда я пойду на рынок.',['Délután','Délelőtt','Reggel'],'Délután','délután — после обеда, во второй половине дня.'],
 'train':['market','olcsó','Ez a vonatjegy _____.','Этот билет на поезд дешёвый.',['olcsó','drága','új'],'olcsó','olcsó — дешёвый; теперь говорим о билете, а не о продуктах.'],
 'repair':['train','késik','A szerelő _____.','Мастер опаздывает.',['késik','vár','telefonál'],'késik','késik — опаздывает; не только поезд, но и человек.'],
 'invitation':['repair','csap','A konyhában elromlott a _____.','На кухне сломался кран.',['csap','telefon','rádió'],'csap','csap — кран; объясняем гостю бытовую проблему.'],
 'lost':['invitation','vendég','A _____ itt hagyta a táskáját.','Гость оставил здесь свою сумку.',['vendég','barát','szomszéd'],'vendég','vendég — гость; теперь ищем потерянную вещь.'],
 'pharmacy':['lost','kulcs','A táskában van a _____.','Ключ находится в сумке.',['kulcs','telefon','pénz'],'kulcs','kulcs — ключ; проверяем, где находится знакомая вещь.'],
 'clothes':['pharmacy','gyógyszer','A _____ a táskámban van.','Лекарство у меня в сумке.',['gyógyszer','kulcs','telefon'],'gyógyszer','gyógyszer — лекарство; переносим слово в другую бытовую ситуацию.'],
 'workhelp':['clothes','szűk','A munkaruhám túl _____.','Моя рабочая одежда слишком тесная.',['szűk','drága','nagy'],'szűk','szűk — тесный; munkaruha — рабочая одежда.'],
 'new-colleague':['workhelp','kolléga','A _____ segít nekem.','Коллега помогает мне.',['kolléga','vendég','szerelő'],'kolléga','kolléga — коллега; используем слово при знакомстве на работе.'],
 "weekday":["new-colleague","ebédidő","Délben kezdődik az _____.","В полдень начинается обеденное время.",["ebédidő","edzés","előadás"],"ebédidő","ebédidő — обеденное время."],
 "neighbourhood":["weekday","munkahely","A _____ közel van az otthonomhoz.","Место работы находится рядом с моим домом.",["munkahely","piac","mozi"],"munkahely","munkahely — место работы; közel van — находится близко."],
 "culture-leisure":["neighbourhood","csendes","Ez egy _____ mozi.","Это тихий кинотеатр.",["csendes","nagy","drága"],"csendes","csendes — тихий; описываем новое место."],
 "doctor":["culture-leisure","bejárat","Hol van a rendelő _____?","Где вход в кабинет врача?",["bejárata","ablaka","címe"],"bejárata","bejárat → bejárata: вход в конкретное помещение."],
 "emotions":["doctor","lázas","Szomorú vagyok, mert a gyerekem _____.","Мне грустно, потому что у моего ребёнка температура.",["lázas","vidám","éhes"],"lázas","lázas — с повышенной температурой; mert — потому что."],
 "technology":["emotions","ideges","_____ vagyok, mert nem működik a telefonom.","Я нервничаю, потому что мой телефон не работает.",["Ideges","Vidám","Nyugodt"],"Ideges","ideges vagyok — я нервничаю."],
 "wishes":["technology","alkalmazás","Szeretnék egy magyar nyelvtanuló _____ használni.","Я хотел(а) бы пользоваться приложением для изучения венгерского.",["alkalmazást","könyvet","szótárt"],"alkalmazást","alkalmazás → alkalmazást: прямое дополнение."],
 "lost-past":["wishes","kert","A _____ találtam meg a kulcsot.","Я нашёл / нашла ключ в саду.",["kertben","boltban","szobában"],"kertben","kert + -ben: в саду."],
 "market-quantity":["lost-past","pénztárca","A piacon előveszem a _____.","На рынке я достаю кошелёк.",["pénztárcámat","telefonomat","kulcsomat"],"pénztárcámat","pénztárca → pénztárcám → pénztárcámat: мой кошелёк в винительном падеже."],
 "weekend-future":["market-quantity","fél kiló","Szombaton _____ almát fogok venni.","В субботу я куплю полкилограмма яблок.",["fél kiló","egy kiló","két kiló"],"fél kiló","fél kiló — полкилограмма."],
 "travel-personal":["weekend-future","múzeum","A _____ kell eljutnunk.","Нам нужно добраться до музея.",["múzeumba","piacra","megállóba"],"múzeumba","múzeum + -ba: в музей."],
 "professions-role":["travel-personal","menetrend","A sofőr a _____ szerint dolgozik.","Водитель работает по расписанию.",["menetrend","terv","szabály"],"menetrend","menetrend szerint — по расписанию."],
 "family-possessive":["professions-role","autószerelő","A bátyám _____.","Мой старший брат — автомеханик.",["autószerelő","tanár","orvos"],"autószerelő","autószerelő — автомеханик."],
 "memorable-day":["family-possessive","testvér","Tegnap a _____ kirándultam.","Вчера я ходил(а) на прогулку с братом или сестрой.",["testvéremmel","barátommal","kollégámmal"],"testvéremmel","testvér → testvéremmel: с моим братом или сестрой."],
 "restaurant-order":["memorable-day","végül","_____ desszertet rendeltünk.","В конце мы заказали десерт.",["Végül","Először","Tegnap"],"Végül","végül — в конце; обозначает последний шаг."],
 "city-village":["restaurant-order","étlap","A falusi étteremben rövid az _____.","В деревенском ресторане короткое меню.",["étlap","út","utca"],"étlap","étlap — меню."],
 "clothing-description":["city-village","előny","Ennek a kabátnak az az _____, hogy könnyű.","Преимущество этого пальто в том, что оно лёгкое.",["előnye","hátránya","ára"],"előnye","előny → előnye: его преимущество."],
 "hotel-planning":["clothing-description","csizma","A szállodában a _____ az ajtó mellé tettem.","В гостинице я поставил(а) свои сапоги рядом с дверью.",["csizmáimat","táskámat","bőröndömet"],"csizmáimat","csizma → csizmáim → csizmáimat: мои сапоги в винительном падеже."],
 "unexpected-meeting":["hotel-planning","szállás","A _____ előtt találkoztam egy régi ismerőssel.","Перед местом проживания я встретил(а) старого знакомого.",["szállás","bolt","mozi"],"szállás","szállás előtt — перед местом проживания."],
 "life-experience":["unexpected-meeting","azóta","_____ sokkal jobban beszélek magyarul.","С тех пор я гораздо лучше говорю по-венгерски.",["Azóta","Tegnap","Holnap"],"Azóta","azóta — с тех пор."],
 "library":["life-experience","önállóan","Most már _____ választok könyvet.","Теперь я уже самостоятельно выбираю книгу.",["önállóan","együtt","ritkán"],"önállóan","önállóan — самостоятельно."],
 "weather-change":["library","visszahoz","Ha esik, holnap _____ a könyvet.","Если пойдёт дождь, завтра я принесу книгу обратно.",["visszahozom","elolvasom","megveszem"],"visszahozom","visszahozom a könyvet — принесу книгу обратно."],
 "moving-home":["weather-change","esernyő","Az _____ az egyik dobozban van.","Зонт находится в одной из коробок.",["esernyő","ablak","óra"],"esernyő","esernyő — зонт."],
 "course-enrolment":["moving-home","költözik","Új városba _____, ezért nyelvtanfolyamot keresek.","Я переезжаю в новый город, поэтому ищу языковые курсы.",["költözöm","utazom","sétálok"],"költözöm","költözik → költözöm: я переезжаю."],
 "gift":["course-enrolment","csoport","A _____ közös ajándékot vesz a tanárnak.","Группа покупает общий подарок преподавателю.",["csoport","család","szomszéd"],"csoport","csoport — группа."],
 "sports":["gift","ajándék","Egy úszóbérletet kaptam _____.","Я получил(а) абонемент в бассейн в подарок.",["ajándékba","kölcsön","ingyen"],"ajándékba","ajándékba kap — получить в подарок."],
 "directions":["sports","pálya","A _____ a park mellett van.","Площадка находится рядом с парком.",["pálya","bolt","iskola"],"pálya","pálya — площадка; a park mellett — рядом с парком."],
 "phone-message":["directions","sarok","A _____ várlak, hívj fel!","Я жду тебя на углу, позвони мне!",["sarkon","téren","állomáson"],"sarkon","sarok → sarkon: на углу."],
 "rules":["phone-message","visszahív","Most nem telefonálhatok, később _____.","Сейчас я не могу говорить по телефону, перезвоню позже.",["visszahívlak","várlak","megkérdezlek"],"visszahívlak","visszahívlak — я тебе перезвоню."],
 "shopping-online":["rules","szabad","_____ online fizetni?","Разрешено платить онлайн?",["Szabad","Tilos","Kell"],"Szabad","szabad + инфинитив: разрешено что-то делать."],
 "help-neighbour":["shopping-online","átvétel","Segítesz a csomag _____?","Поможешь с получением посылки?",["átvételében","feladásában","keresésében"],"átvételében","átvételében — в её получении; segít valamiben."],
 "a2-recap":["help-neighbour","segítség","Ezen a héten sok _____ kaptam.","На этой неделе я получил(а) много помощи.",["segítséget","levelet","ajándékot"],"segítséget","segítség → segítséget: помощь в винительном падеже."]
};
const a1TransferBridges={
 "1":["telefon","Ez egy _____.","Это телефон.",["telefon","taxi","rádió"],"telefon"],
 "2":["magyar","Én _____ vagyok.","Я венгр / венгерка.",["magyar","angol","német"],"magyar"],
 "3":["anya","Ez az _____.","Это мама.",["anya","apa","autó"],"anya"],
 "4":["asztal","Ez egy _____.","Это стол.",["asztal","szék","ágy"],"asztal"],
 "5":["tea","Kérek egy _____.","Чашку чая, пожалуйста.",["teát","kávét","vizet"],"teát"],
 "6":["ma","_____ tanulok.","Сегодня я учусь.",["Ma","Holnap","Reggel"],"Ma"],
 "7":["iskola","Hol van az _____?","Где школа?",["iskola","ágy","autó"],"iskola"],
 "8":["lakás","Ez egy _____.","Это квартира.",["lakás","ház","szoba"],"lakás"],
 "9":["tanár","_____ vagyok.","Я учитель / учительница.",["Tanár","Diák","Orvos"],"Tanár"],
 "10":["angol","Ez egy _____ szó.","Это английское слово.",["angol","magyar","német"],"angol"],
 "11":["három","_____ alma.","Три яблока.",["Három","Két","Öt"],"Három"],
 "12":["tizennyolc","_____ éves vagyok.","Мне восемнадцать лет.",["Tizennyolc","Tizenhat","Húsz"],"Tizennyolc"],
 "13":["nagymama","Ő a _____.","Это моя бабушка.",["nagymamám","nagyapám","húgom"],"nagymamám"],
 "14":["tanár","Péter _____.","Петер — учитель.",["tanár","orvos","pincér"],"tanár"],
 "15":["nagy","Ez egy _____ táska.","Это большая сумка.",["nagy","kicsi","régi"],"nagy"],
 "16":["könyv","Van egy _____.","У меня есть книга.",["könyvem","táskám","autóm"],"könyvem"],
 "17":["konyha","Anna a _____ van.","Анна на кухне.",["konyhában","szobában","kertben"],"konyhában"],
 "18":["iskola","Hol van az _____?","Где школа?",["iskola","ágy","ablak"],"iskola"],
 "19":["asztal","A könyv az _____.","Книга на столе.",["asztalon","ágyon","ablakon"],"asztalon"],
 "20":["diák","Anna _____.","Анна — ученица / студентка.",["diák","tanár","orvos"],"diák"],
 "21":["olvas","Én _____.","Я читаю.",["olvasok","tanulok","írok"],"olvasok"],
 "22":["reggel","_____ olvasok.","Утром я читаю.",["Reggel","Este","Ma"],"Reggel"],
 "23":["hétfő","_____ megyek a boltba.","В понедельник я иду в магазин.",["Hétfőn","Kedden","Pénteken"],"Hétfőn"],
 "24":["alma","Kérek egy _____.","Одно яблоко, пожалуйста.",["almát","banánt","teát"],"almát"],
 "25":["tea","Szeretnék egy _____.","Я хотел(а) бы чай.",["teát","kávét","süteményt"],"teát"],
 "26":["víz","Kérek egy pohár _____.","Стакан воды, пожалуйста.",["vizet","tejet","teát"],"vizet"],
 "27":["leves","Kérek egy _____.","Суп, пожалуйста.",["levest","salátát","desszertet"],"levest"],
 "28":["piac","Hol van a _____?","Где рынок?",["piac","posta","bank"],"piac"],
 "29":["posta","Hol van a _____?","Где почта?",["posta","bank","park"],"posta"],
 "30":["jobbra","Menjen _____!","Идите направо!",["jobbra","balra","egyenesen"],"jobbra"],
 "31":["vonat","Hol van a _____?","Где поезд?",["vonat","busz","villamos"],"vonat"],
 "32":["indul","Mikor _____ a vonat?","Когда отправляется поезд?",["indul","érkezik","késik"],"indul"],
 "33":["úszni","Szeretek _____.","Я люблю плавать.",["úszni","főzni","olvasni"],"úszni"],
 "34":["futni","Szeretek _____.","Я люблю бегать.",["futni","lovagolni","teniszezni"],"futni"],
 "35":["tavasz","_____ van.","Сейчас весна.",["Tavasz","Nyár","Tél"],"Tavasz"],
 "36":["hétvége","Itt a _____!","Вот и выходные!",["hétvége","program","találkozó"],"hétvége"],
 "37":["fej","Fáj a _____.","У меня болит голова.",["fejem","hátam","lábam"],"fejem"],
 "38":["láz","Van _____.","У меня температура.",["lázam","könyvem","autóm"],"lázam"],
 "39":["recept","Itt a _____.","Вот рецепт.",["recept","jegy","könyv"],"recept"],
 "40":["gyógyszertár","Hol van a _____?","Где аптека?",["gyógyszertár","posta","iskola"],"gyógyszertár"],
 "41":["vonat","A _____ késik.","Поезд опаздывает.",["vonat","busz","villamos"],"vonat"],
 "42":["nyolckor","_____ indul a vonat.","Поезд отправляется в восемь.",["Nyolckor","Hétkor","Tízkor"],"Nyolckor"],
 "43":["jó reggelt","_____ kívánok!","Доброе утро!",["Jó reggelt","Jó estét","Jó napot"],"Jó reggelt"],
 "44":["reggelizik","Anna reggel _____.","Анна утром завтракает.",["reggelizik","ebédel","vacsorázik"],"reggelizik"],
 "45":["magyarul","Egy kicsit beszélek _____.","Я немного говорю по-венгерски.",["magyarul","angolul","németül"],"magyarul"]
};
const a1TransferKey='magyarorosz.a1-transfer-bridges.v1';
const a2TransferKey='magyarorosz.a2-transfer-bridges.v1';
function renderTransferBridge(){
 $('a2TransferBridge')?.remove();$('a1TransferBridge')?.remove();
 if(!['A1','A2'].includes(level)||lessonIndex<1)return;
 const unitAt=i=>i<3?{id:'core-'+(i+1),lesson:courses.A2[i]}:window.A2Units?.[i-3];
 const current=level==='A1'?{id:String(lessonIndex),lesson:courses.A1[lessonIndex]}:unitAt(lessonIndex);
 const previous=level==='A1'?{id:String(lessonIndex-1),lesson:courses.A1[lessonIndex-1]}:unitAt(lessonIndex-1);
 const a1Item=level==='A1'?a1TransferBridges[current.id]:null;
 const item=level==='A1'?(a1Item?[previous.id,...a1Item,a1Item[0]+' → '+a1Item[4]]:null):a2TransferBridges[current?.id];
 if(!item||item[0]!==previous?.id||!previous.lesson.words.includes(item[1]))return;
 const transferKey=level==='A1'?a1TransferKey:a2TransferKey;
 if(!read(KEY).completed?.[level+':'+(lessonIndex-1)])return;
 const [source,word,prompt,translation,choices,answer,explanation]=item;
 const done=!!read(transferKey)[current.id];
 const panel=el('details',undefined,'lesson-reference');panel.id=level==='A1'?'a1TransferBridge':'a2TransferBridge';
 panel.open=step===0&&!done;
 const heading=el('summary',done?'✓ Связь с прошлым уроком · повторить':'Вспомните прошлый урок · 1 вопрос');
 const question=el('p',prompt);question.lang='hu';
 const options=el('div',undefined,'lesson-answer-options');
 const report=el('p');report.setAttribute('role','status');report.setAttribute('aria-live','polite');
 panel.append(heading,el('p','Вы уже знаете это слово. Используйте его в новой ситуации. Можно пропустить.'),question,el('p',translation),options,report);
 for(const choice of randomOrder(choices)){
  const button=el('button',choice,'integrated-answer');button.type='button';button.lang='hu';
  button.onclick=()=>{
   if(choice!==answer){
    button.classList.add('wrong');button.disabled=true;
    report.textContent='Попробуйте ещё раз. Прочитайте русский перевод.';return;
   }
   highlightAnswerButtons(options,button,answer);
   options.querySelectorAll('button').forEach(b=>b.disabled=true);
   report.textContent='✓ Верно! '+prompt.replace('_____',answer)+' '+explanation;
   heading.textContent='✓ Связь с прошлым уроком';
   const state=read(transferKey);state[current.id]=true;
   try{localStorage.setItem(transferKey,JSON.stringify(state))}catch(_){}
  };options.append(button);
 }
 $('integratedFlashcard').before(panel);
}
function reviewPreviousErrors(){
 const pane=$('lessonPreviousErrors');
 pane.hidden=true;reviewItems=[];reviewPosition=0;
 if(lessonIndex<=0)return;
 const previous=level+':'+(lessonIndex-1);
 const scores=read(KEY).completed?.[previous];
 const failedQuiz=Array.isArray(scores?.errors)?scores.errors:[];
 const failedSpelling=read(spellingErrorsKey)[previous]||[];
 const lastLevelRows=window.MAGYAR_OROSZ_DATA?.[level]||[];
 const previousLesson=courses[level][lessonIndex-1];
 const previousExtras=new Map((previousLesson.extra||[]).map(x=>[x[0],x]));
 const previousSense=previousLesson.senses||{};
 const allPrevious=window.MAGYAR_OROSZ_DATA?.A1||[];
 const reviewed=read(reviewedErrorsKey)[previous]||[];
 const words=[...new Set([...failedQuiz,...failedSpelling].filter(x=>typeof x==='string'))];
 reviewItems=words.map(hu=>{
   const row=lastLevelRows.find(r=>r[0]===hu)||allPrevious.find(r=>r[0]===hu);
   const custom=previousExtras.get(hu);
   return {hu,ru:custom?.[1]||previousSense[hu]?.[0]||row?.[1]||'',translation:custom?.[3]||previousSense[hu]?.[2]||row?.[3]||''}
 }).filter(x=>x.hu&&x.ru).map(item=>({...item,corrected:reviewed.includes(item.hu)}));
 if(!reviewItems.length)return;
 pane.hidden=false;
 $('lessonReviewIntro').textContent='В предыдущем уроке были трудности с '+reviewItems.length+' словами. Рекомендуем повторить их перед новыми карточками. Вы можете продолжить обучение и без этого повторения.';
 const first=reviewItems.findIndex(x=>!x.corrected);reviewPosition=first<0?0:first;
 showReview();
}
function showReview(){
 const item=reviewItems[reviewPosition];if(!item)return;
 $('lessonReviewPrompt').replaceChildren();
 $('lessonReviewPrompt').append(el('strong',item.ru),el('p','Сначала вспомните венгерское написание, затем проверьте себя.'));
 $('lessonReviewInput').value='';
 $('lessonReviewFeedback').textContent='';
 $('lessonReviewStatus').textContent='Слово '+(reviewPosition+1)+' из '+reviewItems.length+' · повторено верно: '+reviewItems.filter(x=>x.corrected).length+' / '+reviewItems.length;
}
function saveReviewedError(hu){
 const previous=level+':'+(lessonIndex-1),store=read(reviewedErrorsKey);
 store[previous]=[...new Set([...(store[previous]||[]),hu])];
 try{localStorage.setItem(reviewedErrorsKey,JSON.stringify(store))}catch(_){ $('lessonReviewFeedback').textContent+=' Не удалось сохранить результат повторения.' }
}
function renderAlphabet(){
 document.getElementById('alphabetLesson')?.remove();
 if(level!=='A1'||lessonIndex!==0)return;
 const section=el('section',undefined,'lesson-alphabet');section.id='alphabetLesson';
 section.append(el('h3','Первые венгерские звуки'),el('p','Сравните пары букв: в венгерском языке a и á, e и é произносятся по-разному. Послушайте каждую.'));
 const starter=el('div',undefined,'alphabet-starter');
 for(const letter of ['a','á','e','é']){
  const button=el('button',letter,'alphabet-starter-letter');button.type='button';button.lang='hu';
  button.setAttribute('aria-label','Прослушать венгерскую букву '+letter);
  button.onclick=()=>say(letter);starter.append(button);
 }
 section.append(starter);
 const details=el('details',undefined,'alphabet-full');
 details.append(el('summary','Весь алфавит — 44 буквы · открыть для прослушивания'),el('p','Русские подсказки приблизительны: точный венгерский звук лучше слушать.'));
 const grid=el('div',undefined,'alphabet-grid');
 for(const [letter,hint]of alphabet){
  const button=el('button',undefined,'alphabet-letter');button.type='button';button.lang='hu';
  button.append(el('strong',letter),el('small',hint));button.onclick=()=>say(letter);grid.append(button);
 }
 details.append(grid,el('p','Особенно важно: o–ó, ö–ő, u–ú, ü–ű. Долгота гласных меняет произношение.'));
 section.append(details);
 document.querySelector('#lessonWords .lesson-reference').before(section);
}
const chapterVisuals={
 A1:[
 {icon:'📱',title:'Знакомые слова — новый язык',subtitle:'Уже знакомые понятия звучат по-венгерски',cards:[['📱','telefon','телефон'],['🚇','metró','метро'],['📻','rádió','радио']]},
 {icon:'👋',title:'Начнём разговор',subtitle:'Приветствие и знакомство',cards:[['👋','Szia!','Привет!'],['🙂','Hogy vagy?','Как дела?'],['💬','Jól vagyok.','У меня всё хорошо.']]},
 {icon:'🏡',title:'Люди рядом',subtitle:'Кто это? Моя семья',cards:[['👩','anya','мама'],['👨','apa','папа'],['👨‍👩‍👧','család','семья']]},
 {icon:'🛋️',title:'Моё пространство',subtitle:'Предметы и место',cards:[['🏠','ház','дом'],['🪑','szék','стул'],['🗝️','kulcs','ключ']]},
 {icon:'☕',title:'В кафе',subtitle:'Простая вежливая просьба',cards:[['☕','tea','чай'],['💧','víz','вода'],['🍞','kenyér','хлеб']]},
 {icon:'🌅',title:'Мой день',subtitle:'Сегодня и завтра',cards:[['☀️','reggel','утром'],['📖','Este olvasok.','Вечером я читаю.'],['🌤️','holnap','завтра']]},
 {icon:'❓',title:'Я могу спросить',subtitle:'Кто? Где? Когда?',cards:[['👤','Ki?','Кто?'],['📍','Hol?','Где?'],['⏰','Mikor?','Когда?']]},
 {icon:'📍',title:'Где находится?',subtitle:'Изучаем -ban и -ben',cards:[['🏠','házban','в доме'],['🏫','iskolában','в школе'],['🌳','kertben','в саду']]}
 ],
 A2:[
 {icon:'💬',title:'Разговор о планах',subtitle:'Из знакомых фраз строим настоящий диалог',cards:[['💬','Miről?','О чём?'],['📅','holnapi','завтрашний'],['🤝','beszélgetni','разговаривать']]},
 {icon:'🏢',title:'Новый адрес',subtitle:'Куда? Где? Откуда?',cards:[['➡️','házba','в дом'],['📍','házban','в доме'],['⬅️','házból','из дома']]},
 {icon:'🕰️',title:'Вчера и сегодня',subtitle:'Простое прошедшее время',cards:[['☀️','Ma tanulok.','Сегодня я учусь.'],['🕰️','Tegnap tanultam.','Вчера я учился / училась.'],['📖','olvastam','я читал / читала']]}
 ]
};
if(continuation)chapterVisuals.A1.push(...continuation.visuals);
if(familyAndWorkUnits)chapterVisuals.A1.push(...familyAndWorkUnits.visuals);
if(locationUnits)chapterVisuals.A1.push(...locationUnits.visuals);
if(actionUnits)chapterVisuals.A1.push(...actionUnits.visuals);
if(shoppingUnits)chapterVisuals.A1.push(...shoppingUnits.visuals);
if(transportUnits)chapterVisuals.A1.push(...transportUnits.visuals);
if(leisureUnits)chapterVisuals.A1.push(...leisureUnits.visuals);
if(healthUnits)chapterVisuals.A1.push(...healthUnits.visuals);
if(reviewUnits)chapterVisuals.A1.push(...reviewUnits.visuals);
if(expressionUnits)chapterVisuals.A1.push(...expressionUnits.visuals);
function renderVisual(){
 const box=$('lessonVisual');if(!box)return;
 box.replaceChildren();
 const data=chapterVisuals[level]?.[lessonIndex];if(!data)return;
 const header=el('div',undefined,'chapter-visual-header');
 const symbol=el('span',data.icon,'chapter-visual-symbol');symbol.setAttribute('aria-hidden','true');
 const text=el('div');text.append(el('strong',data.title),el('small',data.subtitle));
 header.append(symbol,text);box.append(header);
 const cards=el('div',undefined,'chapter-visual-cards');
 for(const [emoji,hu,ru]of data.cards){
  const card=el('div',undefined,'chapter-visual-card');
  const icon=el('span',emoji,'chapter-visual-emoji');icon.setAttribute('aria-hidden','true');
  const huWord=el('strong',hu);huWord.lang='hu';
  const ruWord=el('small',ru);ruWord.lang='ru';
  card.append(icon,huWord,ruWord);
  const listen=el('button','🔊');listen.type='button';listen.setAttribute('aria-label','Прослушать '+hu);listen.onclick=()=>say(hu);
  card.append(listen);cards.append(card)
 }
 box.append(cards);
 if(level==='A2'&&lessonIndex===1){
  const diagram=el('div',undefined,'chapter-direction-diagram');
  const from=el('span','Honnan?  házból');
  const where=el('span','Hol?  házban');
  const to=el('span','Hová?  házba');
  diagram.append(from,el('span','→','moving-arrow'),where,el('span','→','moving-arrow'),to);box.append(diagram)
 }
 if(level==='A2'&&lessonIndex===2){
  const timeline=el('div',undefined,'chapter-time-diagram');
  timeline.append(el('span','TEGNAP · tanultam'),el('span','→','moving-arrow'),el('span','MA · tanulok'));box.append(timeline)
 }
}
/* Optional game: lesson-specific five rounds, no penalty for exploring or repeating. */
const GAME_KEY='magyarorosz.lesson-game-best.v1';
let gameItems=[],gameRound=0,gameScore=0,gameAnswered=false;
function gameBestText(){
 const stored=read(GAME_KEY),best=stored[lessonKey()];
 $('lessonGameBest').textContent=Number.isInteger(best)?'Ваш лучший результат: '+best+' / 5.':'Результат игры сохраняется только в этом браузере.';
}
function showGameRound(){
 const box=$('lessonGameOptions');box.replaceChildren();
 const item=gameItems[gameRound];if(!item)return;
 gameAnswered=false;
 $('lessonGameProgress').textContent='Раунд '+(gameRound+1)+' / '+gameItems.length+' · Верно: '+gameScore;
 $('lessonGamePrompt').textContent=item.hu;
 $('lessonGameFeedback').textContent='Выберите русский перевод.';
 $('lessonGameNext').hidden=true;
 const known=new Set([item.ru]);
 const other=randomOrder(rows().filter(r=>r.hu!==item.hu&&r.ru!==item.ru)).filter(r=>{if(known.has(r.ru))return false;known.add(r.ru);return true}).slice(0,3);
 for(const candidate of randomOrder([item,...other])){
  const button=el('button',candidate.ru,'lesson-game-choice');button.type='button';
  button.onclick=()=>{
   if(gameAnswered)return;gameAnswered=true;
   const correct=candidate.ru===item.ru;
   rememberPractice('game',correct,item.hu,item.ru,[...new Set([item.ru,...rows().map(v=>v.ru)])].slice(0,4),item.example,item.hu);
   if(correct)gameScore++;
   const explanation=' '+item.hu+' — '+item.ru+'. '+(item.example?item.example+' — '+item.translation:'');
   $('lessonGameFeedback').textContent=(correct?'✓ Верно.':'✗ Пока неверно.')+explanation;
   for(const b of box.querySelectorAll('button')){
    b.disabled=true;
    if(b.textContent===item.ru)b.classList.add('right');
    else if(b===button&&!correct)b.classList.add('wrong');
   }
   $('lessonGameProgress').textContent='Раунд '+(gameRound+1)+' / '+gameItems.length+' · Верно: '+gameScore;
   $('lessonGameNext').hidden=false;
   $('lessonGameNext').textContent=gameRound+1===gameItems.length?'Посмотреть результат →':'Следующий раунд →';
  };
  box.append(button);
 }
}
function beginGame(){
 const words=rows();
 gameItems=randomOrder(words).slice(0,Math.min(5,words.length));
 gameRound=0;gameScore=0;gameAnswered=false;
 $('lessonGameArea').hidden=false;
 $('lessonGameStart').hidden=true;$('lessonGameRestart').hidden=true;
 showGameRound();
}
function resetGame(){
 gameItems=[];gameRound=0;gameScore=0;gameAnswered=false;
 $('lessonGameArea').hidden=true;
 $('lessonGameStart').hidden=false;$('lessonGameRestart').hidden=true;
 $('lessonGameOptions').replaceChildren();
 $('lessonGameFeedback').textContent='';
 gameBestText();
}
$('lessonGameStart').onclick=beginGame;
$('lessonGameRestart').onclick=beginGame;
$('lessonGameNext').onclick=()=>{
 if(!gameAnswered)return;
 if(gameRound+1<gameItems.length){gameRound++;showGameRound();return}
 const saved=read(GAME_KEY),previous=Number(saved[lessonKey()])||0;
 saved[lessonKey()]=Math.max(previous,gameScore);
 try{localStorage.setItem(GAME_KEY,JSON.stringify(saved))}catch(_){}
 $('lessonGamePrompt').textContent=gameScore+' / '+gameItems.length;
 $('lessonGameOptions').replaceChildren();
 $('lessonGameFeedback').textContent=gameScore===gameItems.length?'Отлично! Все пять значений определены верно.':'Раунд завершён. Повторите слова, которые вызвали затруднение, и сыграйте ещё раз.';
 $('lessonGameNext').hidden=true;$('lessonGameRestart').hidden=false;
 gameBestText();
};
/* CSS teaching animation only; no video file is claimed or loaded. */
function renderMotion(){
 const area=$('lessonMicroMotion'),scene=$('lessonMotionScene');
 area.hidden=true;scene.replaceChildren();scene.classList.remove('active');
 $('lessonMotionToggle').setAttribute('aria-pressed','false');
 $('lessonMotionToggle').textContent='▶ Показать движение';
 const isLocation=(level==='A1'&&lessonIndex===7)||(level==='A2'&&lessonIndex===1);
 const isTime=(level==='A1'&&lessonIndex===5)||(level==='A2'&&lessonIndex===2);
 if(!isLocation&&!isTime)return;
 area.hidden=false;
 $('lessonMotionTitle').textContent=isLocation?'Где? Куда? Откуда?':'Сегодня и вчера';
 $('lessonMotionHint').textContent=isLocation?'Наблюдайте, как направление движения меняет окончание слова.':'Сравните действия сейчас и в прошлом.';
 const stages=isLocation?[['🏠','házban','в доме'],['➡️','házba','в дом'],['⬅️','házból','из дома']]:[['☀️','ma tanulok','сегодня учусь'],['🕰️','tegnap tanultam','вчера учился / училась']];
 for(const [emoji,hu,ru] of stages){
  const item=el('div',undefined,'lesson-motion-step');
  const symbol=el('span',emoji,'lesson-motion-icon');symbol.setAttribute('aria-hidden','true');
  const h=el('strong',hu);h.lang='hu';
  const translation=el('small',ru);translation.lang='ru';
  const listen=el('button','🔊');listen.type='button';listen.onclick=()=>say(hu);
  item.append(symbol,h,translation,listen);scene.append(item)
 }
 $('lessonMotionToggle').onclick=()=>{
  const active=scene.classList.toggle('active');
  $('lessonMotionToggle').setAttribute('aria-pressed',String(active));
  $('lessonMotionToggle').textContent=active?'Ⅱ Остановить движение':'▶ Показать движение';
 };
}
function resetVideo(){
 const block=$('lessonVideoBlock'),player=$('lessonVideoPlayer');
 block.hidden=true;player.pause();player.removeAttribute('src');player.load();
 /* Real videos are only displayed when a verified media asset has been supplied. */
}
// Preserve original text and full-recording lookup; expand only verified multi-sentence pairs.
const integratedReadingSentencePairs={"Igen. Miről szeretnél beszélgetni?":[["Igen.","Да."],["Miről szeretnél beszélgetni?","О чём ты хотел(а) бы поговорить?"]],"Szia! Van egy perced?":[["Szia!","Привет!"],["Van egy perced?","У тебя есть минутка?"]],"Jó napot! Egy jegyet kérek.":[["Jó napot!","Добрый день!"],["Egy jegyet kérek.","Один билет, пожалуйста."]],"Jó napot! Időpontot szeretnék kérni.":[["Jó napot!","Добрый день!"],["Időpontot szeretnék kérni.","Я хотел(а) бы записаться на приём."]],"Jó napot! Egy lázmérőt szeretnék.":[["Jó napot!","Добрый день!"],["Egy lázmérőt szeretnék.","Я хотел(а) бы термометр."]],"Nem értem. Beszéljen lassabban, kérem!":[["Nem értem.","Я не понимаю."],["Beszéljen lassabban, kérem!","Говорите медленнее, пожалуйста!"]],"Anna vagyok. Szegeden lakom.":[["Anna vagyok.","Меня зовут Анна."],["Szegeden lakom.","Я живу в Сегеде."]]};
function dialogueStudyPairs(hu,ru){
 if(!ru)return [[hu,'']];
 if(Object.prototype.hasOwnProperty.call(integratedReadingSentencePairs,hu))return integratedReadingSentencePairs[hu];
 if(typeof Intl.Segmenter!=='function')return [[hu,ru]];
 const split=(text,lang)=>Array.from(new Intl.Segmenter(lang,{granularity:'sentence'}).segment(text),part=>part.segment.trim()).filter(Boolean);
 const left=split(hu,'hu'),right=split(ru,'ru');
 return left.length===right.length?left.map((sentence,i)=>[sentence,right[i]]):[[hu,ru]];
}
function renderA2IndependentReading(feedback){
 document.getElementById('a2IndependentReading')?.remove();
 if(level!=='A2'||!feedback)return;
 const id=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;
 const reading=window.A2IndependentReading?.[id];
 if(!reading)return;
 const panel=el('details',undefined,'lesson-reference');panel.id='a2IndependentReading';
 panel.append(el('summary','Дополнительное чтение — новая ситуация (без аудио)'));
 const instruction=el('p','Прочитайте текст по-венгерски. Если нужно, откройте перевод. Затем выберите ответ.');
 instruction.lang='ru';panel.append(instruction);
 for(const [hu,ru] of reading.lines)panel.append(a2Pair(hu,ru));
 const question=el('p',reading.q);question.lang='ru';panel.append(question);
 const answers=el('div',undefined,'lesson-answer-options');
 const response=el('p');response.lang='ru';response.setAttribute('aria-live','polite');
 let mistakes=0,solved=false;
 for(const {option,index} of randomOrder(reading.options.map((option,index)=>({option,index})))){
  const btn=el('button',option,'integrated-answer');btn.type='button';
  btn.onclick=()=>{
   if(solved)return;
   if(index===reading.answer||++mistakes>=reading.options.length-1){
    const correct=index===reading.answer;
    solved=true;highlightAnswerButtons(answers,btn,reading.options[reading.answer]);
    answers.querySelectorAll('button').forEach(button=>button.disabled=true);
    response.textContent=(correct?'✓ Верно! ':'Правильный ответ: '+reading.options[reading.answer]+' ')+reading.explanation;
   }else{
    btn.disabled=true;btn.classList.add('wrong');btn.setAttribute('aria-pressed','true');
    response.textContent='Пока неверно. Перечитайте текст и попробуйте ещё раз.';
   }
  };
  answers.append(btn);
 }
 panel.append(answers,response);feedback.after(panel);
}
function renderReading(){
 const reading=lesson().reading;
 const box=$('lessonReadingLines'),answers=$('lessonReadingAnswers');
 if(!box||!answers)return;
 box.replaceChildren();answers.replaceChildren();
 renderA2IndependentReading($('lessonReadingFeedback'));
 if(!reading||!Array.isArray(reading.lines)){ $('lessonReadingQuestion').textContent='';return; }
 let line=0;const audioSentences=[];
 for(const [wholeHungarian,wholeRussian] of reading.lines){
  const pieces=Object.prototype.hasOwnProperty.call(integratedReadingSentencePairs,wholeHungarian)?integratedReadingSentencePairs[wholeHungarian]:[[wholeHungarian,wholeRussian]];
  for(const [hu,ru] of pieces){
   line++;audioSentences.push(hu);
   const row=el('div',undefined,'lesson-reading-line');
   const pair=el('div',undefined,'lesson-reading-pair');
   const source=el('p',hu);source.lang='hu';
   const russian=el('p',ru,'course-ru-translation');russian.lang='ru';
   const listen=el('button','🔊 Прослушать');listen.type='button';
   listen.setAttribute('aria-label','Прослушать: '+hu);
   listen.onclick=()=>say(hu);
   pair.append(source);
   if(ru){
    const details=el('details',undefined,'course-inline-translation');
    const label=el('summary','Показать перевод');
    label.setAttribute('aria-label','Русский перевод предложения '+line);
    details.append(label,russian);pair.append(details);
   }
   pair.append(listen);
   row.append(pair);box.append(row);
  }
 }
 const play=$('lessonReadingPlay'),feedback=$('lessonReadingFeedback');
 let audioIndex=0,playing=false,request=0;
 const stopAudio=()=>{request++;playing=false;window.TanuloTTS?.cancel();if(window.tanmuhelyActiveTeacherReading){window.tanmuhelyActiveTeacherReading.pause();window.tanmuhelyActiveTeacherReading=null}play.textContent='🔊 Следующее предложение / Következő mondat';};
 let stopButton=$('lessonReadingStop');
 if(!stopButton){stopButton=el('button','■ Стоп / Leállítás');stopButton.type='button';stopButton.id='lessonReadingStop';play.after(stopButton)}
 stopButton.onclick=()=>{stopAudio();feedback.textContent='Остановлено. / Leállítva.'};
 play.textContent='🔊 Первое предложение / Első mondat';
 play.onclick=()=>{if(playing&&window.TanuloTTS?.isPlaying?.()){stopAudio();feedback.textContent='Остановлено. / Leállítva.';return}if(playing){playing=false;request++;}if(!audioSentences.length)return;const i=audioIndex,token=++request,text=audioSentences[i];playing=true;play.textContent='■ Стоп / Leállítás';feedback.textContent=(i+1)+' / '+audioSentences.length+' · '+text;
 const finish=(ok)=>{if(token!==request)return;playing=false;if(ok)audioIndex=(i+1)%audioSentences.length;play.textContent=ok&&audioIndex===0?'🔊 Сначала / Elölről':'🔊 Следующее предложение / Következő mondat';if(!ok)feedback.textContent='Запись недоступна. / A hang nem érhető el.'};
 if(!say(text,{onend:()=>finish(true),onerror:()=>finish(false)}))finish(false);
 };
 $('lessonReadingQuestion').textContent=reading.q;
 $('lessonReadingFeedback').textContent='Выберите ответ. После первой ошибки перечитайте текст и попробуйте ещё раз.';
 // Reading comprehension is formative: no disclosure of the answer on the first miss.
 // Retain original correct indices when displaying randomized answer positions.
 let readingMistakes=0,readingSolved=false;
 randomOrder(reading.options.map((option,i)=>({option,i}))).forEach(({option,i})=>{
  const button=el('button',option,'integrated-answer');button.type='button';
  button.onclick=()=>{
    if(readingSolved)return;
    const correct=i===reading.answer;
    rememberPractice('reading',correct,reading.lines.map(row=>row[0]).join(' ')+' '+reading.q,reading.options[reading.answer],reading.options,reading.lines.map(row=>row[1]).join(' '));
    const answer=reading.options[reading.answer];
    if(correct){
      readingSolved=true;
      highlightAnswerButtons(answers,button,answer);
      answers.querySelectorAll('button').forEach(b=>b.disabled=true);
      $('lessonReadingFeedback').textContent='✓ Верно! Найден правильный ответ.';
    }else{
      readingMistakes++;
      button.classList.add('wrong');
      button.setAttribute('aria-pressed','true');
      button.disabled=true;
      if(readingMistakes===1){
       $('lessonReadingFeedback').textContent='✗ Пока неверно. Найдите ответ в тексте и попробуйте ещё раз.';
      }else{
       readingSolved=true;
       answers.querySelectorAll('button').forEach(b=>{b.disabled=true;b.classList.toggle('right',b.textContent===answer)});
       $('lessonReadingFeedback').textContent='Правильный ответ: '+answer+(/[.!?]$/.test(answer)?'':'.')+' Перечитайте предложение, которое подтверждает ответ.';
      }
    }
  };
  answers.append(button);
 });
}
// A1 and A2: teach words and grammar before reading comprehension.
// Move existing DOM nodes rather than rebuilding activities or changing saved progress.
function placeReadingAfterTeaching(){
 const original=$('lessonWords')?.querySelector('.lesson-reading');
 const writing=$('lessonComposition');
 if(!original||!writing)return;
 const compositionHeading=writing.querySelector(':scope > h3');
 if(compositionHeading)compositionHeading.textContent='Теперь напишите свой текст';
 const moved=$('a1ReadingPractice');
 const heading=original.querySelector(':scope > h3');
 const actions=$('lessonReadingPlay')?.closest('.lesson-actions');
 const lines=$('lessonReadingLines'),check=original.querySelector('.lesson-reading-check');
 if(!moved&&(!heading||!actions||!lines||!check))return;
 const panel=moved||el('section',undefined,'lesson-reading');
 panel.id='a1ReadingPractice';
 if(!moved)panel.append(heading,actions,lines,check);
 writing.prepend(panel);
 $('integratedFlashcardOpen').after(original);
 // Supplementary vocabulary games are available on request, not another
 // mandatory-looking start button next to the primary learning cards.
 const game=$('lessonWords').querySelector('.lesson-minigame');
 if(game){
  let extra=$('lessonOptionalGame');
  if(!extra){
   extra=el('details',undefined,'lesson-reference');extra.id='lessonOptionalGame';
   extra.append(el('summary','Дополнительная игра со словами (по желанию)'));
   game.before(extra);extra.append(game);
  }
  extra.open=false;
 }
}
function renderGrammarExamples(){
 const target=$('integratedGrammarExamples');
 if(!target)return;
 target.replaceChildren();
 const examples=lesson().grammarTable||[];
 const heading=el('h4','Примеры правила — Nyelvtani minták');
 if(level==='A2'){
  const tableLessonId=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;
  // Reviewed #56 primary models. Exact row comparison fails open if the curriculum changes.
  const primaryRows={"parcel":[["Szeretnék átvenni egy csomagot.","Я хотел(а) бы забрать посылку.","egy csomagot — одну посылку"],["Megmutatná a kódot?","Не могли бы вы показать код?","-ná выражает вежливую просьбу"],["Elég a telefonomon megmutatni?","Достаточно показать на телефоне?","elég + инфинитив — достаточно сделать"],["Igen, utána itt írjon alá.","Да, потом распишитесь здесь.","írjon alá — распишитесь"]],"appointment":[["Módosíthatjuk a keddi időpontot?","Можем перенести встречу, назначенную на вторник?","-hat — возможность"],["Mikor ér rá szerdán?","Когда вы свободны в среду?","szerdán — в среду"],["Kettőtől négyig ráérek.","Я свободен с двух до четырёх.","kettő → kettőtől"],["Akkor találkozzunk háromkor!","Тогда встретимся в три!","-kor — в указанное время"]],"market":[["Melyik alma édesebb?","Какое яблоко слаще?","édes → édesebb"],["A piros édesebb a zöldnél.","Красное слаще зелёного.","zöld → zöldnél"],["És melyik olcsóbb?","А какое дешевле?","olcsó → olcsóbb"],["A zöld olcsóbb, mint a piros.","Зелёное дешевле красного.","mint — чем"]],"train":[["Át kell szállni Szeged felé?","По пути в Сегед нужна пересадка?","át + kell + szállni"],["Igen, Kecskeméten kell átszállni.","Да, нужно пересесть в Кечкемете.","В фокусе место пересадки."],["Mennyi időnk van?","Сколько у нас времени?","időnk — наше время"],["Tíz percünk van a következő vonatig.","У нас десять минут до следующего поезда.","vonatig — до поезда"]],"repair":[["Miért hívott?","Почему вы позвонили?","miért? — почему?"],["Azért, mert csöpög a csap.","Потому что кран капает.","azért, mert — потому что"],["Most dolgozom, ezért csak este tudok menni.","Сейчас я работаю, поэтому смогу прийти только вечером.","ezért — поэтому"],["Rendben, hat után otthon leszek.","Хорошо, после шести я буду дома.","leszek — буду"]],"invitation":[["Eljössz szombaton vacsorára?","Придёшь в субботу на ужин?","eljössz — придёшь"],["Szívesen! Vigyek valamit?","С удовольствием! Что-нибудь принести?","vigyek? — мне принести?"],["Ha van időd, hozz süteményt!","Если есть время, принеси выпечку!","ha — если"],["Ha korán végzek, sütök egy tortát.","Если закончу рано, испеку торт.","sütök — испеку"]],"lost":[["Elveszítettem a fekete táskámat.","Я потерял(а) свою чёрную сумку.","táska → táskám → táskámat"],["Ez a táska az öné?","Это ваша сумка?","az öné — ваша"],["Nem, az enyémen két zseb van.","Нет, у моей сумки два кармана.","enyém + -en — на моей"],["Akkor nézze meg ezt a másikat!","Тогда посмотрите на другую сумку!","ezt a másikat — эту другую"]],"pharmacy":[["Hol találom az utasítást?","Где мне найти инструкцию?","találom — определённое спряжение"],["Olvassa el a dobozon lévő utasítást!","Прочитайте инструкцию на коробке!","olvassa el — вежливое побуждение"],["És ha nem értem?","А если я не понимаю?","ha — если"],["Kérdezze meg a gyógyszerészt!","Спросите фармацевта!","kérdezze meg — определённое спряжение"]],"clothes":[["Felpróbálhatom ezt a kabátot?","Можно примерить это пальто?","ezt a kabátot — определённый объект"],["Persze, ott van a próbafülke.","Конечно, примерочная там.","ott van — находится там"],["Ez túl szűk. Van nagyobb méret?","Оно слишком тесное. Есть размер побольше?","nagyobb — больше"],["Igen, tessék, itt van.","Да, пожалуйста, вот оно.","tessék — пожалуйста"],["Köszönöm, ezt megveszem.","Спасибо, я куплю это пальто.","megveszem — определённое спряжение"]],"workhelp":[["Tudnál egy percre segíteni?","Не мог(ла) бы ты помочь на минутку?","tudnál — обращение на ты"],["Persze. Mi a probléma?","Конечно. В чём проблема?","mi — что"],["Megmutatnád a példát?","Не мог(ла) бы ты показать этот пример?","megmutatnád — определённое спряжение"],["Igen, utána befejezheted a feladatot.","Да, потом сможешь закончить задание.","-het — возможность"]],"new-colleague":[["Most dolgozom.","Сейчас я работаю.","настоящее"],["Tegnap dolgoztam.","Вчера я работал(а).","прошедшее"],["Holnap dolgozni fogok.","Завтра я буду работать.","будущее: инфинитив + fogok"]],"weekday":[["Reggel teát szoktam inni.","Обычно утром я пью чай.","szoktam + inni"],["Nyolctól négyig dolgozom.","Я работаю с восьми до четырёх.","-tól … -ig"],["Soha nem kések el.","Я никогда не опаздываю.","soha + nem"]],"neighbourhood":[["A piacon vagyok.","Я на рынке.","hol?"],["A piacra megyek.","Я иду на рынок.","hová?"],["A piacról jövök.","Я иду с рынка.","honnan?"]],"culture-leisure":[["Szeretek zenét hallgatni.","Я люблю слушать музыку.","инфинитив"],["Szeretem a zenét.","Я люблю музыку.","определённый объект"],["Nekem tetszenek a dalok.","Мне нравятся песни.","множественное число"]],"doctor":[["Fáj a fejem.","У меня болит голова.","fej + -em"],["Fájnak a lábaim.","У меня болят ноги.","множественное число"],["Pihennem kell.","Мне нужно отдохнуть.","личная форма инфинитива"]],"emotions":[["Örülök a sikernek.","Я рад(а) успеху.","-nak/-nek"],["Félek a vizsgától.","Я боюсь экзамена.","-tól/-től"],["Büszke vagyok a barátomra.","Я горжусь другом.","-ra/-re"]],"technology":[["Kapcsold be a telefont!","Включи телефон!","определённый объект"],["Tölts le egy alkalmazást!","Скачай приложение!","неопределённый объект"],["Ne kapcsold ki!","Не выключай!","отрицание с ne"]],"wishes":[["Ha lenne kertem, virágokat ültetnék.","Если бы у меня был сад, я бы посадил(а) цветы.","условие и результат"],["Megnézném a tengert.","Я бы посмотрел(а) на море.","определённый объект"],["Megnéznék egy filmet.","Я бы посмотрел(а) фильм.","неопределённый объект"]],"lost-past":[["Vettem egy kenyeret.","Я купил(а) хлеб.","неопределённый объект"],["Megtaláltam a táskát.","Я нашёл (нашла) сумку.","определённый объект"],["Nem hívtam fel a kávézót.","Я не позвонил(а) в кафе.","nem + глагол + приставка"]],"market-quantity":[["Három alma van az asztalon.","На столе три яблока.","числительное + единственное число"],["Kérek három almát.","Мне три яблока, пожалуйста.","винительный падеж"],["Kártyával fizetek.","Я плачу картой.","-val/-vel"]],"weekend-future":[["Holnap sütök egy tortát.","Завтра я испеку торт.","настоящее со значением будущего"],["Holnap sütni fogok.","Завтра я буду печь.","инфинитив + fogok"],["Ha esik az eső, otthon maradunk.","Если пойдёт дождь, останемся дома.","реальное условие"]],"travel-personal":[["Át kell szállnom.","Мне нужно пересесть.","я"],["Át kell szállnod.","Тебе нужно пересесть.","ты"],["Át kell szállnunk.","Нам нужно пересесть.","мы"]],"professions-role":[["Autószerelő vagyok.","Я автомеханик.","профессия"],["Autószerelőként dolgozom.","Я работаю автомехаником.","роль: -ként"],["Tudok autót szerelni.","Я умею ремонтировать автомобили.","tudok + инфинитив"]],"family-possessive":[["Ez a barátom.","Это мой друг.","один друг"],["Ők a barátaim.","Это мои друзья.","несколько друзей"],["Ezek a könyveim.","Это мои книги.","könyv → könyveim"]],"memorable-day":[["Mert esett az eső, később indultunk.","Поскольку шёл дождь, мы отправились позже.","причина: mert"],["Esett az eső, ezért később indultunk.","Шёл дождь, поэтому мы отправились позже.","следствие: ezért"],["Végül hazaértünk.","В конце мы добрались домой.","завершение"]],"restaurant-order":[["Kérek egy levest.","Мне суп, пожалуйста.","неопределённое"],["Kérem ezt a levest.","Мне этот суп, пожалуйста.","определённое"],["Abból kérek húsz dekát.","Мне двести граммов того продукта.","abból — из того"]],"city-village":[["A falu csendesebb, mint a város.","Деревня тише города.","-bb + mint"],["Itt sokkal jobb a levegő.","Здесь воздух гораздо лучше.","jó → jobb"],["Ez a legjobb megoldás.","Это лучшее решение.","leg- + jobb"]],"clothing-description":[["Kék kabátokat keresek.","Я ищу синие пальто.","прилагательное перед существительным"],["A kabátok kékek.","Пальто синие.","сказуемое во множественном числе"],["Ez a szín jól áll neked.","Этот цвет тебе идёт.","jól áll + -nak/-nek"]],"hotel-planning":[["Három napra utazunk.","Мы едем на три дня.","-ra"],["Két éjszakára foglalok szobát.","Я бронирую номер на две ночи.","-ra"],["A parkolásért külön fizetünk.","За парковку платим отдельно.","-ért — за"]],"unexpected-meeting":[["Két évvel ezelőtt érkeztem.","Я приехал(а) два года назад.","событие"],["Két éve itt élek.","Я живу здесь уже два года.","продолжающееся действие"],["Azóta tanulok magyarul.","С тех пор я учу венгерский.","azóta"]],"life-experience":[["Már jártam Pécsen.","Я уже побывал(а) в Пече.","már"],["Még nem voltam Egerben.","Я ещё не был(а) в Эгере.","még nem"],["Még soha nem voltam Debrecenben.","Я ещё ни разу не был(а) в Дебрецене.","még soha nem"]],"library":[["Péntekig nálam lehet a könyv.","Книга может оставаться у меня до пятницы.","meddig? — как долго книга может оставаться у вас"],["Péntekre visszahozom.","Я верну её к пятнице.","mikorra? — к какому дню вы обещаете её вернуть"],["Két hétre kölcsönzöm ki.","Я беру её на две недели.","на какой срок берёте книгу: две недели"]],"weather-change":[["Az eső miatt otthon maradunk.","Из-за дождя мы останемся дома.","существительное + miatt"],["Esik az eső, ezért otthon maradunk.","Идёт дождь, поэтому мы останемся дома.","ezért"],["A szél miatt elmarad a program.","Из-за ветра мероприятие отменяется.","причина"]],"moving-home":[["Az ablakhoz teszem a széket.","Я ставлю стул к окну.","hová?"],["A szék az ablaknál van.","Стул у окна.","hol?"],["Elviszem a széket az ablaktól.","Я убираю стул от окна.","honnan?"]],"course-enrolment":[["Jelentkezem egy tanfolyamra.","Я записываюсь на курсы.","-ra/-re"],["Részt veszek a tanfolyamon.","Я участвую в занятиях.","-on/-en/-ön"],["Érdeklődöm a tanfolyam iránt.","Я интересуюсь курсами.","iránt"]],"gift":[["Annának veszek virágot.","Я покупаю Анне цветы.","получатель: -nak"],["Péternek adok egy könyvet.","Я дарю Петеру книгу.","-nek"],["Neki készítem a tortát.","Я готовлю торт для него/неё.","neki"]],"sports":[["Tudok úszni.","Я умею плавать.","умение"],["Itt lehet úszni.","Здесь можно плавать.","общая возможность"],["Ma úszhatok.","Сегодня я могу поплавать.","личная возможность"]],"directions":[["A ház előtt állok.","Я стою перед домом.","hol?"],["A ház elé megyek.","Я иду к месту перед домом.","hová?"],["A két bolt között van a posta.","Почта между двумя магазинами.","között"]],"phone-message":[["Anna: „Később jövök.”","Анна: «Я приду позже».","прямая речь"],["Anna azt mondta, hogy később jön.","Анна сказала, что придёт позже.","передача речи"],["Azt kérte, hogy hívjam vissza.","Она попросила, чтобы я ей перезвонил(а).","просьба"]],"rules":[["Itt szabad fényképezni.","Здесь можно фотографировать.","разрешение"],["Itt tilos enni.","Здесь запрещено есть.","запрет"],["Nem kell jegyet venni.","Не нужно покупать билет.","нет необходимости"]],"shopping-online":[["Már megérkezett a csomag.","Посылка уже пришла.","már"],["Még nem érkezett meg.","Она ещё не пришла.","még nem + глагол + приставка"],["Holnap átveszem.","Завтра я её заберу.","настоящее со значением будущего"]],"help-neighbour":[["A szomszédommal beszélgetek.","Я разговариваю с соседом.","-val/-vel"],["Segítünk egymásnak.","Мы помогаем друг другу.","получатель"],["Megbeszéljük egymással.","Мы обсуждаем это друг с другом.","совместность"]],"a2-recap":[["Tegnap megvettem a jegyet.","Вчера я купил(а) билет.","прошедшее, определённый объект"],["Holnap utazni fogok.","Завтра я поеду.","будущее"],["Szeretnék többet beszélni.","Я хотел(а) бы больше говорить.","желание"],["Tudna segíteni?","Не могли бы вы помочь?","вежливая просьба к собеседнику"]]};
  const original=primaryRows[tableLessonId];
  const count=Array.isArray(original)&&JSON.stringify(examples.slice(0,original.length))===JSON.stringify(original)?original.length:examples.length;
  target.append(heading,...examples.slice(0,count).map(([hu,ru,explanation])=>a2Pair(hu,ru,explanation)));
  if(count<examples.length){
   const extra=el('details',undefined,'lesson-reference');extra.id='a2AdditionalGrammarExamples';extra.lang='ru';
   const summary=el('summary','Дополнительные примеры (по желанию) · '+(examples.length-count)),indicator=el('span','Открыть');
   indicator.setAttribute('aria-hidden','true');summary.append(indicator);
   const body=el('div',undefined,'lesson-reference-content');
   body.append(...examples.slice(count).map(([hu,ru,explanation])=>a2Pair(hu,ru,explanation)));
   extra.append(summary,body);target.append(extra);
  }
  // Contextual recall: no score, no new mandatory item and no saved index changes.
  const phrase=window.A2ContextPhrases?.[tableLessonId];
  if(phrase){
   const [hu,ru,tip]=phrase;
   const drill=el('section',undefined,'a2-learning-pair');drill.id='a2ContextRecall';
   drill.append(el('h4','Полезная фраза: скажите по-венгерски'));
   const task=el('p',ru);task.lang='ru';drill.append(task);
   const answer=el('details',undefined,'a2-reference-table');
   answer.append(el('summary','Проверить себя'));
   const model=el('p',hu);model.lang='hu';
   const hint=el('p',tip);hint.lang='ru';
   answer.append(model,hint);drill.append(answer);target.append(drill);
  }
  const tableBank=window.A2GrammarTables;
  for(const key of tableBank?.mapping?.[tableLessonId]||[]){
   const model=tableBank.tables[key];if(!model)continue;
   const details=el('details');details.className='a2-reference-table';
   details.append(el('summary',model.title));
   const scroll=el('div');scroll.style.overflowX='auto';scroll.tabIndex=0;
   scroll.setAttribute('aria-label',model.title);
   const table=el('table',undefined,'lesson-grammar-table');
   const head=el('thead'),header=el('tr');
   for(const label of model.heads){const th=el('th',label);th.scope='col';header.append(th);}
   head.append(header);table.append(head);
   const body=el('tbody');
   for(const values of model.rows){const tr=el('tr');values.forEach((value,i)=>{const cell=el(i===0?'th':'td',value);if(i===0)cell.scope='row';cell.lang='hu';tr.append(cell)});body.append(tr);}
   table.append(body);scroll.append(table);details.append(scroll,el('p',model.note));target.append(details);
  }
  // Optional productive practice: keep existing lesson checkpoints intact.
  const practice=el('details');practice.id='a2GrammarProduction';
  practice.append(el('summary','Дополнительная практика: составьте предложения'));
  const status=el('p','');status.setAttribute('role','status');
  let solved=new Set();
  examples.forEach(([hu,ru,explanation],i)=>{
   const section=el('section');
   section.append(el('p',(i+1)+'. Переведите на венгерский: '+ru));
   const input=el('input');input.type='text';input.lang='hu';input.autocomplete='off';input.setAttribute('aria-label','Венгерское предложение '+(i+1));
   const feedback=el('p');feedback.setAttribute('aria-live','polite');
   const canonical=s=>s.normalize('NFC').toLocaleLowerCase('hu-HU').trim().replace(/[.!?…]+$/u,'').replace(/\\s+/g,' ');
   const check=el('button','Проверить образец');check.type='button';
   check.onclick=()=>{
    if(!input.value.trim()){feedback.textContent='Сначала напишите предложение.';return;}
    if(canonical(input.value)===canonical(hu)){solved.add(i);feedback.textContent='✓ Совпадает с образцом. '+explanation;}
    else{feedback.textContent='Образец: '+hu+' · '+explanation+' Другие правильные формулировки возможны; сравните самостоятельно.';}
    status.textContent='Совпадения с образцом: '+solved.size+' / '+examples.length+' (не оценка свободного перевода).';
   };
   const hint=el('details');hint.append(el('summary','Подсказка'),el('p',hu),el('p',explanation));
   section.append(input,check,feedback,hint);practice.append(section);
  });
  practice.append(status);target.append(practice);
  // Sentence reconstruction: use the exact taught tokens, not arbitrary distractors.
  const game=el('details');game.id='a2SentenceBuilder';
  game.append(el('summary','Игра: соберите венгерское предложение'));
  const board=el('div'),result=el('p');result.setAttribute('role','status');
  const playable=examples.filter(row=>row[0].trim().split(/\s+/).length>=3);
  let round=0,score=0;
  function playRound(){
   board.replaceChildren();
   if(round>=playable.length){
    result.textContent='Готово! Собрано: '+score+' / '+playable.length+'.';
    const again=el('button','Играть ещё раз');again.type='button';
    again.onclick=()=>{round=0;score=0;playRound()};board.append(again);return;
   }
   const [hu,ru,why]=playable[round],tokens=hu.trim().split(/\s+/);
   const canonical=s=>s.normalize('NFC').toLocaleLowerCase('hu-HU').replace(/[.!?…]+$/u,'');
   const order=randomOrder(tokens.map((word,id)=>({word,id})));
   if(order.every((x,i)=>x.word===tokens[i]))order.push(order.shift());
   let selected=[],finished=false;
   const bank=el('div',undefined,'lesson-actions'),built=el('div',undefined,'lesson-actions');
   const progress=el('p','Раунд '+(round+1)+' / '+playable.length+' · '+ru);
   const feedback=el('p');feedback.setAttribute('aria-live','polite');
   const undo=el('button','Убрать последнее слово'),reset=el('button','Начать заново'),check=el('button','Проверить'),next=el('button','Далее');
   for(const b of [undo,reset,check,next])b.type='button';
   next.hidden=true;
   function draw(){
    bank.replaceChildren();built.replaceChildren();
    for(const token of order){
     const b=el('button',token.word);b.type='button';b.disabled=finished||selected.includes(token.id);
     b.onclick=()=>{selected.push(token.id);draw()};bank.append(b);
    }
    for(const id of selected){
     const b=el('button',tokens[id]);b.type='button';b.disabled=finished;
     b.setAttribute('aria-label','Убрать: '+tokens[id]);
     b.onclick=()=>{selected=selected.filter(x=>x!==id);draw()};built.append(b);
    }
    undo.disabled=finished||!selected.length;reset.disabled=finished||!selected.length;
    check.disabled=finished||selected.length!==tokens.length;
   }
   undo.onclick=()=>{selected.pop();draw()};reset.onclick=()=>{selected=[];feedback.textContent='';draw()};
   check.onclick=()=>{
    if(finished||selected.length!==tokens.length)return;
    const candidate=selected.map(id=>tokens[id]).join(' ');
    if(canonical(candidate)===canonical(hu)){
     finished=true;score++;feedback.textContent='✓ Собрано по образцу. '+why;next.hidden=false;draw();
    }else{
     feedback.textContent='Порядок отличается от образца. В венгерском возможны разные порядки слов. В этой игре восстановите именно изученный образец.';
    }
   };
   next.onclick=()=>{round++;playRound()};
   const hint=el('details');hint.append(el('summary','Показать образец'),el('p',hu),el('p',why));
   board.append(progress,el('p','Выберите слова по порядку.'),bank,el('p','Ваше предложение:'),built,undo,reset,check,feedback,hint,next);
   result.textContent='Собрано: '+score+' / '+playable.length;draw();
  }
  if(playable.length){game.append(board,result);target.append(game);playRound();}
  const drillId=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;
  const extraDrills=window.A2GrammarDrills?.[drillId]||[];
  if(extraDrills.length){
   const drill=el('details');drill.id='a2GrammarDrill';
   drill.append(el('summary','Грамматический спринт: окончания и формы'));
   const task=el('div'),progress=el('p');progress.setAttribute('role','status');
   let current=0,firstTry=0;
   function showDrill(){
    task.replaceChildren();
    if(current===extraDrills.length){
     progress.textContent='С первого раза: '+firstTry+' / '+extraDrills.length;
     const retry=el('button','Повторить');retry.type='button';retry.onclick=()=>{current=0;firstTry=0;showDrill()};task.append(retry);return;
    }
    const [prompt,right,...tail]=extraDrills[current],why=tail.pop(),options=[right,...tail];
    progress.textContent='Вопрос '+(current+1)+' / '+extraDrills.length;
    const question=el('p',prompt),choices=el('div',undefined,'lesson-actions'),feedback=el('p');feedback.setAttribute('aria-live','polite');
    let misses=0,answered=false;
    const next=el('button','Далее');next.type='button';next.hidden=true;next.onclick=()=>{current++;showDrill()};
    for(const option of randomOrder(options)){
     const button=el('button',option);button.type='button';
     button.onclick=()=>{
      if(answered)return;
      const good=option===right;
      if(good){answered=true;if(!misses)firstTry++;feedback.textContent='✓ Верно. '+why;next.hidden=false;choices.querySelectorAll('button').forEach(b=>b.disabled=true);}
      else{misses++;button.disabled=true;feedback.textContent='Попробуйте ещё раз. '+why;}
     };choices.append(button);
    }
    task.append(question,choices,feedback,next);
   }
   drill.append(progress,task);target.append(drill);showDrill();
  }
  return;
 }
 function tableFor(rows){
 const table=el('table',undefined,'lesson-grammar-table');
 const head=el('thead'),header=el('tr');
 for(const title of ['Magyarul · По-венгерски','Перевод · Oroszul','Объяснение · Magyarázat'])header.append(el('th',title));
 head.append(header);table.append(head);
 const body=el('tbody');
 for(const [hu,ru,explanation] of rows){
  const tr=el('tr');
  const huCell=el('td',hu);huCell.lang='hu';
  const ruCell=el('td',ru);ruCell.lang='ru';
  const infoCell=el('td',explanation);infoCell.lang='ru';
  tr.append(huCell,ruCell,infoCell);body.append(tr);
 }
 table.append(body);
 return table;
 }
 target.append(heading,tableFor(examples.slice(0,3)));
 if(examples.length>3){const more=el('details');more.id='a1GrammarMoreExamples';more.append(el('summary','Другие примеры · '+(examples.length-3)),tableFor(examples.slice(3)));target.append(more);}
}
function renderWords(){
 const box=$('integratedWords'),phrases=$('integratedPhrases'),expressions=$('integratedExpressions');box.replaceChildren();phrases.replaceChildren();expressions.replaceChildren();
 const w=rows();
 $('wordMemoryGame')?.remove();
 const memory=window.WordMemoryGame?.mount(w.slice(0,requiredCardCount()),{level,speak:say});
 if(memory)$('integratedWords').after(memory);
 $('wordQuestGame')?.remove();
 const quest=window.WordQuestGame?.mount(w.slice(0,requiredCardCount()),{level,speak:say});
 if(quest)(memory||$('integratedWords')).after(quest);
 $('integratedWordCount').textContent=level==='A1'&&lessonIndex===0?'Теперь посмотрите знакомые слова и их венгерское написание.':'Теперь повторите слова и их переводы.';
 const shown=new Set();
 const core=requiredCardCount();
 const wordGroups=[],phraseGroups=[],optionalSize=level==='A1'?5:10;
 function optionalGroup(parent,groups,i,label){
  if(i<core)return parent;
  const batch=Math.floor((i-core)/optionalSize);
  if(!groups[batch]){const d=el('details');d.append(el('summary',label+' '+(batch+1)+' · '+Math.min(optionalSize,w.length-core-batch*optionalSize)));parent.append(d);groups[batch]=d;}
  return groups[batch];
 }
 if(w.length>core){$('integratedWordCount').textContent+=' Обязательные слова: '+core+'. Дополнительные: '+(w.length-core)+'. Учите их небольшими блоками; они не входят в обязательную проверку.';}
 for(const [i,v] of w.entries()){
  const row=el('div',undefined,'integrated-word'),text=el('div');
  const hu=el('strong',v.hu);hu.lang='hu';
  text.append(hu,level==='A2'?a2Disclosure(v.ru):el('span',v.ru));
  const audio=el('button','🔊');audio.type='button';audio.onclick=()=>say(v.hu);audio.setAttribute('aria-label','Прослушать слово');
  row.append(text,audio);optionalGroup(box,wordGroups,i,'Дополнительные слова · блок').append(row);
  const example=String(v.example||'').trim();
  if(!example||shown.has(example)||example===v.hu||example===v.hu+'.')continue;
  shown.add(example);
  const phrase=el('div',undefined,'integrated-word');
  const phraseText=el('div');const phraseHu=el('strong',example);phraseHu.lang='hu';
  phraseText.append(phraseHu,level==='A2'&&v.translation?a2Disclosure(v.translation):el('span',v.translation||''));
  const play=el('button','🔊');play.type='button';play.onclick=()=>say(example);play.setAttribute('aria-label','Прослушать выражение');
  phrase.append(phraseText,play);optionalGroup(phrases,phraseGroups,i,'Дополнительные примеры · блок').append(phrase);
 }
 // Optional active recall is independent of the required lesson checkpoint.
 if(level==='A1')for(const [batch,group] of wordGroups.entries()){
  const items=w.slice(core+batch*optionalSize,core+(batch+1)*optionalSize);
  if(group&&items.length)renderOptionalRecall(group,items,lessonIndex);
 }
 const prepared=lesson().preparation||[];
 const expressionRows=level==='A2'?prepared.flatMap(([hu,ru,explanation])=>dialogueStudyPairs(hu,ru).map(([text,meaning],i)=>[text,meaning,i===0?explanation:''])):prepared;
 for(const [hu,ru,explanation] of expressionRows){
   const phrase=el('div',undefined,'integrated-word');
   const content=el('div');const hungarian=el('strong',hu);hungarian.lang='hu';
   const russian=el('span',ru);russian.lang='ru';const help=el('small',explanation);
   if(level==='A2')content.append(hungarian,a2Disclosure(ru,explanation));
   else content.append(hungarian,russian,help);
   const replay=el('button','🔊');replay.type='button';replay.onclick=()=>say(hu);replay.setAttribute('aria-label','Прослушать выражение');
   phrase.append(content,replay);expressions.append(phrase);
 }
 renderAlphabet()
}
function renderOptionalRecall(parent,items,index){
 const key='magyarorosz.a1-optional-recall.v1:'+index;
 const wordKey=v=>v.hu.normalize('NFC').trim().toLocaleLowerCase('hu-HU');
 let marks={};try{const saved=JSON.parse(localStorage.getItem(key)||'{}');if(saved&&typeof saved==='object'&&!Array.isArray(saved))marks=saved}catch(_){}
 const panel=el('section',undefined,'lesson-card-checkpoint'),status=el('p'),area=el('div');
 status.setAttribute('role','status');panel.append(el('h4','Активное повторение: русский → венгерский'),el('p','Вспомните венгерское слово, затем откройте ответ и честно оцените себя. Это дополнительная практика, а не обязательный тест.'),status,area);parent.append(panel);
 function count(){return items.filter(v=>marks[wordKey(v)]==='recalled').length}
 function overview(message=''){area.replaceChildren();status.textContent='Самооценка: '+count()+' / '+items.length+' слов удалось вспомнить. '+message;const start=el('button','Повторить весь блок','lesson-primary');start.type='button';start.onclick=()=>begin(items);area.append(start);const missed=items.filter(v=>marks[wordKey(v)]!=='recalled');if(missed.length){const retry=el('button','Повторить ещё не закреплённые слова ('+missed.length+')');retry.type='button';retry.onclick=()=>begin(missed);area.append(retry)}}
 function begin(pool){const queue=randomOrder(pool);let pos=0,score=0,stored=true;
  function show(){area.replaceChildren();if(pos===queue.length){overview('В этой попытке: '+score+' / '+queue.length+'. '+(stored?'Результат сохранён на устройстве.':'Не удалось сохранить результат на устройстве.'));return}
   const v=queue[pos];status.textContent=(pos+1)+' / '+queue.length;const prompt=el('h4',v.ru);prompt.lang='ru';const label=el('label','Напишите или произнесите ответ по-венгерски.');const input=el('input');input.type='text';input.lang='hu';input.autocomplete='off';label.append(input);const reveal=el('button','Показать ответ','lesson-primary');reveal.type='button';area.append(prompt,label,reveal);let revealed=false;
   reveal.onclick=()=>{if(revealed)return;revealed=true;reveal.disabled=true;input.readOnly=true;const solution=el('strong',v.hu);solution.lang='hu';const example=el('p',v.example||'');example.lang='hu';const play=el('button','🔊 Прослушать');play.type='button';play.onclick=()=>say(v.hu);area.append(solution,example,el('p',v.translation||''),play,el('p','Совпадает ли ваш ответ по смыслу и форме?'));
    let rated=false;for(const [caption,ok] of [['Вспомнил(а) без подсказки',true],['Нужно повторить',false]]){const b=el('button',caption);b.type='button';b.onclick=()=>{if(rated)return;rated=true;marks[wordKey(v)]=ok?'recalled':'repeat';if(ok)score++;try{const current=JSON.parse(localStorage.getItem(key)||'{}');const merged=current&&typeof current==='object'&&!Array.isArray(current)?current:{};merged[wordKey(v)]=marks[wordKey(v)];localStorage.setItem(key,JSON.stringify(merged));marks=merged}catch(_){stored=false}pos++;show()};area.append(b)}
   };
  }show();
 }overview();
}
function blockSeen(first,last){
 return Array.from({length:last-first},(_,i)=>first+i).filter(i=>flippedWords.has(i)).length;
}
function renderWordBlock(){
 const label=$('workshopWordBlockLabel'),bar=$('workshopWordBlockBar'),box=$('workshopWordBlock'),next=$('integratedCardNext'),jump=$('workshopBlockCheckJump');
 if(!label||!bar||!box||!next||!jump)return;
 const chunks=cardChunks(),block=chunks.findIndex(([first,last])=>cardIndex>=first&&cardIndex<last);
 const pending=chunks.findIndex(([first,last],i)=>blockSeen(first,last)<last-first||(level==='A1'&&!checkedBatches.has(i)));
 const check=$('a1CardCheckpoint');
 const activeCheck=level==='A1'&&pending>=0&&check&&!check.hidden&&checkBatch===pending;
 box.hidden=block<0;
 jump.hidden=!activeCheck;
 if(block<0){next.textContent='Следующее слово →';return}
 const [first,last]=chunks[block],count=blockSeen(first,last),total=last-first;
 bar.max=total;bar.value=count;
 label.textContent='Блок '+(block+1)+' из '+chunks.length+' · Открыто переводов: '+count+' / '+total;
 box.classList.toggle('is-ready',count===total);
 if(activeCheck){next.textContent='Повторить следующее слово →';label.textContent+=' · Два коротких вопроса';}
 else if(level==='A2'&&count===total&&pending>=0&&pending!==block){next.textContent='Следующий блок →';label.textContent+=' · Блок просмотрен';}
 else if(pending<0){next.textContent='Повторить следующее слово →';label.textContent+=' · '+(level==='A1'?'Проверено':'Просмотрено');}
 else next.textContent='Следующее слово →';
}
function updateCardProgress(){
 const flash=$('integratedFlashcard');let meter=flash.querySelector('.lesson-card-mastery');
 const pause=$('a1PackPause');
 pause.hidden=true;
 if(level!=='A1'){
  meter?.remove();const old=$('a1CardCheckpoint');if(old)old.hidden=true;
  let progress=$('a2CardProgress');
  if(!progress){progress=el('p',undefined,'lesson-step-status');progress.id='a2CardProgress';progress.setAttribute('role','status');flash.prepend(progress);}
  progress.hidden=false;
  const count=[...flippedWords].filter(i=>i<requiredCardCount()).length;
  progress.textContent='Обязательные слова: '+count+' / '+requiredCardCount()+(count===requiredCardCount()?' · ✓':'');
  const chunks=cardChunks();
  pause.hidden=!(chunks.length>1&&blockSeen(...chunks[0])===chunks[0][1]&&blockSeen(...chunks[1])<chunks[1][1]-chunks[1][0]&&[chunks[0][1]-1,chunks[1][0]].includes(cardIndex));
  renderWordBlock();
  return;
 }
 if($('a2CardProgress'))$('a2CardProgress').hidden=true;
 if(!meter){
  meter=el('details',undefined,'lesson-card-mastery');
  const head=el('summary',undefined,'lesson-card-mastery-heading');
  head.append(el('strong','Открыто переводов'),el('span','0 / 10','lesson-card-mastery-count'));
  const bar=el('progress',undefined,'lesson-card-mastery-bar');bar.max=requiredCardCount();
  bar.setAttribute('aria-label','Открыто переводов из обязательных слов');
  const packs=el('div',undefined,'lesson-card-packs');
  for(const [i,[first,last]] of cardChunks().entries()){
   const pack=el('div',undefined,'lesson-card-pack');
   const label=el('strong','Блок '+(i+1)+' · '+(last-first)+' слов');
   const status=el('span','0 / '+(last-first));
   const progress=el('progress');progress.max=last-first;
   progress.setAttribute('aria-label','Изучено слов в блоке '+(i+1));
   pack.append(label,status,progress);packs.append(pack);
  }
  meter.append(head,bar,packs);flash.prepend(meter);
 }
 const count=[...flippedWords].filter(i=>i<requiredCardCount()).length;
 pause.hidden=!(count===5&&cardIndex===5&&checkedBatches.has(0)&&!checkedBatches.has(1)&&new URLSearchParams(location.search).get('review')!=='1');
 meter.querySelector('.lesson-card-mastery-count').textContent=count+' / '+requiredCardCount();
 meter.querySelector('.lesson-card-mastery-bar').max=requiredCardCount();
 meter.querySelector('.lesson-card-mastery-bar').value=count;
 for(const [i,[first,last]] of cardChunks().entries()){
  const pack=meter.querySelectorAll('.lesson-card-pack')[i];
  const known=[...Array(last-first).keys()].filter(offset=>flippedWords.has(first+offset)).length;
  pack.querySelector('strong').textContent='Блок '+(i+1)+' · '+(last-first)+' слов';
  pack.querySelector('span').textContent=known+' / '+(last-first)+(checkedBatches.has(i)?' · ✓ проверено':'');
  pack.querySelector('progress').max=last-first;
  pack.querySelector('progress').value=known;
  pack.classList.toggle('is-complete',checkedBatches.has(i));
 }
 meter.classList.toggle('is-complete',count===requiredCardCount());
 renderCardCheckpoint();
 renderWordBlock();
}
function a1LoadInfo(w=rows()){return window.TanmuhelyA1LoadGuide?.describe(courses.A1,lessonIndex,w,requiredCardCount(),read('magyarorosz.a1-coverage-trainer-senses.v1'),priorA1Cards(lessonIndex))}
function renderCardCheckpoint(){
 let panel=$('a1CardCheckpoint');
 if(!panel){
  panel=el('section');panel.id='a1CardCheckpoint';panel.className='lesson-card-checkpoint';panel.hidden=true;
  panel.append(el('h4','Проверьте себя: пять слов'));
  panel.append(el('p','Два коротких вопроса: вспомните венгерское слово. Сначала проверяем новые слова и другие значения знакомых слов.'));
  const prompt=el('strong');prompt.id='a1CardCheckPrompt';prompt.lang='ru';panel.append(prompt);
  const choices=el('div');choices.id='a1CardCheckOptions';choices.className='lesson-card-check-options';panel.append(choices);
  const feedback=el('p');feedback.id='a1CardCheckFeedback';feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');panel.append(feedback);
  $('integratedFlashcard').after(panel);
 }
 if(level!=='A1'){panel.hidden=true;return}
 const chunks=cardChunks();
 const eligible=chunks.findIndex(([first,last],i)=>!checkedBatches.has(i)&&[...Array(last-first).keys()].every(offset=>flippedWords.has(first+offset)));
 if(eligible<0){panel.hidden=true;return}
 if(checkBatch!==eligible){
  resetCardCheck();checkBatch=eligible;const [first,last]=chunks[eligible];
  checkTargets=window.TanmuhelyA1LoadGuide?.checkpointTargets(a1LoadInfo(),first,last)||[Math.min(last-1,first+1),Math.min(last-1,first+3)];
 }
 const token=eligible+':'+checkStep;
 if(checkRendered===token&&!panel.hidden)return;
 checkRendered=token;panel.hidden=false;
 const [first,last]=chunks[eligible],wordIndex=checkTargets[checkStep]??checkTargets[0]??first;
 const target=rows()[wordIndex],choices=$('a1CardCheckOptions');
 $('a1CardCheckPrompt').textContent='Блок '+(eligible+1)+' · Вопрос '+(checkStep+1)+' из 2. Как по-венгерски: «'+target.ru+'»?';
 if(!checkChoices.length){
  const distractors=randomOrder(rows().slice(first,last).filter(item=>item.hu!==target.hu&&item.ru!==target.ru)).slice(0,2);
  checkChoices=randomOrder([target,...distractors]);
 }
 $('a1CardCheckFeedback').textContent=checkAnswered?'✓ Верно! '+target.hu+' — '+target.ru:checkWrong.size?'Пока неверно. Вспомните карточку «'+target.ru+'» и попробуйте ещё раз.':'Выберите одно из трёх слов.';
 choices.replaceChildren();
 for(const item of checkChoices){
  const button=el('button',item.hu,'integrated-answer');button.type='button';button.lang='hu';
  if(checkWrong.has(item.hu)){button.classList.add('wrong');button.disabled=true;}
  if(checkAnswered){button.disabled=true;if(item.hu===target.hu)button.classList.add('right');}
  button.onclick=()=>{
   if(checkAnswered||checkWrong.has(item.hu))return;
   if(isPending(checkpointKey,lessonKey())&&!flushLessonWrites())return;
   rememberPractice('card',item.hu===target.hu,target.ru,target.hu,checkChoices.map(v=>v.hu),target.example,target.hu);
   if(item.hu!==target.hu)checkWrong.add(item.hu);else checkAnswered=true;
   saveCheckpoint();checkRendered='';renderCardCheckpoint();
   if(checkAnswered)$('a1CardCheckOptions').querySelector('button.primary')?.focus();
   else $('a1CardCheckOptions').querySelector('button:not(:disabled)')?.focus({preventScroll:true});
  };
  choices.append(button);
 }
 if(checkAnswered){
  const next=el('button',checkStep===0?'Следующий вопрос →':'Дальше →','primary');next.type='button';choices.append(next);
  next.onclick=()=>{
   if(isPending(checkpointKey,lessonKey())&&!flushLessonWrites())return;
   checkStep++;checkChoices=[];checkWrong=new Set();checkAnswered=false;checkRendered='';
   if(checkStep<2){renderCardCheckpoint();saveCheckpoint();$('a1CardCheckOptions').querySelector('button')?.focus();return}
   checkedBatches.add(eligible);resetCardCheck();
   if(eligible<chunks.length-1)cardIndex=chunks[eligible+1][0];
   card();saveCheckpoint();
   if(step===0&&canAdvance())stepButton.disabled=false;
   if(step===0){const target=canAdvance()?stepButton:$('integratedCardFlip');target?.focus({preventScroll:true});target?.scrollIntoView({block:'nearest'});}
   note(eligible<chunks.length-1?'✓ Первый блок закреплён. Можно сделать перерыв или перейти к следующей пятёрке.':'✓ Оба блока закреплены. Можно перейти к правилу.');
  };
 }
}
// Store actual HU/RU identities instead of implicit indices. A changed
// vocabulary edition invalidates incompatible choices without losing mastery.
function cardPair(v){return v?{hu:v.hu,ru:v.ru}:null}
function cardPairIndex(pair){return pair&&typeof pair.hu==='string'&&typeof pair.ru==='string'?rows().findIndex(v=>v.hu===pair.hu&&v.ru===pair.ru):-1}
function resetCardCheck(){checkBatch=-1;checkStep=0;checkRendered='';checkTargets=[];checkChoices=[];checkWrong=new Set();checkAnswered=false;}
function restoreCardCheck(c){
 if(level!=='A1'||!c||c.version!==1||![0,1].includes(c.step)||typeof c.answered!=='boolean'||!Array.isArray(c.targets)||c.targets.length!==2||!Array.isArray(c.choices)||c.choices.length<1||c.choices.length>3||!Array.isArray(c.wrong))return;
 const chunks=cardChunks(),eligible=chunks.findIndex(([first,last],i)=>!checkedBatches.has(i)&&blockSeen(first,last)===last-first);
 if(eligible<0||c.batch!==eligible)return;
 const [first,last]=chunks[eligible],inBlock=i=>Number.isInteger(i)&&i>=first&&i<last;
 const targets=c.targets.map(cardPairIndex),options=c.choices.map(cardPairIndex);
 if(!targets.every(inBlock)||!options.every(inBlock)||new Set(options).size!==options.length||!options.includes(targets[c.step]))return;
 const target=rows()[targets[c.step]],items=options.map(i=>rows()[i]);
 if(items.some(v=>v.hu!==target.hu&&v.ru===target.ru)||new Set(c.wrong).size!==c.wrong.length||!c.wrong.every(hu=>typeof hu==='string'&&items.some(v=>v.hu===hu&&hu!==target.hu)))return;
 checkBatch=eligible;checkStep=c.step;checkTargets=targets;checkChoices=items;checkWrong=new Set(c.wrong);checkAnswered=c.answered;
}
function savedCardIndex(){
 const c=checkpoint().cardResume,i=cardPairIndex(c);
 if(i<0||typeof c.revealed!=='boolean'||(c.revealed&&!flippedWords.has(i)))return -1;
 if(level==='A1'){
  const chunks=cardChunks(),locked=chunks.findIndex((_,b)=>!checkedBatches.has(b));
  if(locked>=0&&i>=chunks[locked][1])return -1;
 }
 return i;
}

function resumeWordCard(){
 const exact=savedCardIndex();if(exact>=0)return exact;
 if(level!=='A1'){
  const first=Array.from({length:requiredCardCount()},(_,i)=>i).find(i=>!flippedWords.has(i));
  return first??0;
 }
 for(const [block,[first,last]] of cardChunks().entries()){
  if(checkedBatches.has(block))continue;
  for(let index=first;index<last;index++){
   if(!flippedWords.has(index))return index;
  }
  return last-1;
 }
 return 0;
}
function card(revealed=false){
 const w=rows(),v=w[cardIndex%w.length];if(!v)return;
 const guide=$('a1LoadGuide');
 if(guide){guide.hidden=level!=='A1'||!window.TanmuhelyA1LoadGuide;if(!guide.hidden){const info=a1LoadInfo(w);$('a1LoadSummary').textContent='Обязательные слова: '+info.core+' · новых среди обязательных: '+info.newCore+' · другой перевод или значение: '+info.newSense+' · были в обязательных карточках раньше: '+info.earlier+' · проверены письменно: '+info.verified+'. Дополнительно: '+info.optional+'.';const pack=info.blocks.find(x=>cardIndex>=x.first&&cardIndex<x.last);$('a1LoadAdvice').textContent=pack?'В этом блоке: '+(pack.newCore+pack.newSense)+' новых слов или переводов, '+(pack.earlier+pack.verified)+' для повторения. '+(info.highLoad?'После проверки можно сделать перерыв. Дополнительные слова оставьте на другое занятие.':'Вспомните знакомые карточки и изучите новые.'):'Дополнительные слова изучайте отдельно, блоками до 5.';$('a1LoadCardStatus').textContent=({new:'Новое среди обязательных карточек',newSense:'Знакомое слово — другой перевод или значение',earlier:'Встречалось в обязательных карточках — вспомните значение',verified:'Ранее проверено письменно'})[info.status[cardIndex]]||'Дополнительная карточка';}}
 const core=requiredCardCount();
 const block=cardChunks().find(([first,last])=>cardIndex>=first&&cardIndex<last);
 $('integratedCardPosition').textContent=block?'Слово '+(cardIndex-block[0]+1)+' из '+(block[1]-block[0]):'Дополнительно · '+(cardIndex-core+1)+' из '+(w.length-core);
 $('integratedCardHungarian').textContent=v.hu;
 $('integratedCardRussian').textContent=v.ru;
 $('integratedCardRussian').hidden=!revealed;
 const example=$('a1CardExample');if(example){example.hidden=level!=='A1'||!revealed;example.open=false;$('a1CardExampleHu').textContent=v.example;$('a1CardExampleRu').textContent=v.translation;}
 $('integratedCardFlip').textContent=revealed?'Скрыть перевод':'Показать перевод';
 $('integratedCardFlip').setAttribute('aria-expanded',String(revealed));
 updateCardProgress();
}
function norm(s){return String(s).normalize('NFC').toLocaleLowerCase('hu-HU').trim().replace(/[.!?]+$/,'').replace(/\s+/g,' ')}
// Hungarian vowels can differ by length AND quality (a/á, e/é, ö/ő, ü/ű).
// Never accept an accentless form as correct merely because base letters match.
function hungarianAccentFeedback(attempt,expected){
 const strip=value=>String(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(strip(attempt)!==strip(expected)||attempt===expected)return '';
 const from=[...attempt],to=[...expected],edits=[];
 for(let i=0;i<Math.min(from.length,to.length);i++){
  if(from[i]!==to[i])edits.push(from[i]+' → '+to[i]);
 }
 return 'Почти верно: различается долгота или качество венгерских гласных. '+
  (edits.length?'Исправьте: '+edits.slice(0,4).join(', ')+'. ':'')+
  'Знаки á, é, í, ó, ö, ő, ú, ü, ű важны для значения слова.';
}
function sentencePractice(reset=false){
 const ui=$('lessonSentencePractice');
 ui.hidden=correctWriting.size<Math.min(3,rows().length);
 if(!reset)return;
 const i=lesson().dialogue.findIndex(line=>line.trim().split(/\s+/).length>1);
 const target=lesson().dialogue[i];
 $('lessonSentenceTarget').textContent=target;
 $('lessonSentenceTranslation').textContent=currentDialogueTranslations()[i]||'';
 $('lessonSentenceInput').value=String(checkpoint().sentence||'');
 $('lessonSentenceFeedback').textContent='';
 $('lessonSentenceModel').open=false;
}
$('lessonSentenceInput').addEventListener('input',saveCheckpoint);
$('lessonSentenceCheck').onclick=()=>{
 const target=$('lessonSentenceTarget').textContent,got=$('lessonSentenceInput').value;
 const actual=norm(got),correct=norm(target);
 $('lessonSentenceFeedback').textContent=actual===correct
  ?'✓ Слова и диакритические знаки совпадают с образцом.'
  :(hungarianAccentFeedback(actual,correct)||'Сравните порядок букв и слов с образцом. ')+
   'Правильно: '+target;
};
function spelling(restore=false){$('integratedWritingInput').removeAttribute('aria-invalid');writingMisses=0;const w=rows();let draft;
 if(restore){
  const saved=checkpoint().spellingDraft,matched=saved&&w.findIndex(v=>v.hu===saved.hu&&v.ru===saved.ru);
  if(Number.isInteger(matched)&&matched>=0&&typeof saved.value==='string'){writeIndex=matched;draft=saved.value;writingMisses=Number.isInteger(saved.misses)&&saved.misses>=0?saved.misses:0;}
 }
 const v=w[writeIndex%w.length];$('integratedWritingPrompt').textContent='Напишите по-венгерски: '+v.ru;$('integratedWritingInput').value=draft??'';$('integratedWritingFeedback').textContent='';$('integratedWritingProgress').textContent='Верно написано: '+correctWriting.size+' / '+w.length+(level==='A1'&&lessonIndex===0?' · с долгой гласной: '+[...correctWriting].filter(i=>/[áéíóöőúüű]/.test(w[i]?.hu||'')).length+' / 2':'')}
function spellingCheck(){const v=rows()[writeIndex%rows().length],got=norm($('integratedWritingInput').value),target=norm(v.hu);if(!got){$('integratedWritingFeedback').textContent='Введите слово.';return}if(level==='A1'&&got!==target&&[['bocsánat','elnézést'],['fagyi','fagylalt'],['repülő','repülőgép'],['busz','autóbusz'],['indul','elindul'],['foci','futball'],['focizik','futballozik']].some(pair=>pair.includes(got)&&pair.includes(target))){$('integratedWritingFeedback').textContent='Близкое по смыслу слово. В этом задании закрепляем форму: '+v.hu+'. Напишите её. Этот вариант не записан как ошибка.';return}rememberPractice('write',got===target,v.ru,v.hu,[],v.example,v.hu);
 $('integratedWritingInput').setAttribute('aria-invalid',String(got!==target));
 const spellingErrors=read(spellingErrorsKey),current=Array.isArray(spellingErrors[lessonKey()])?spellingErrors[lessonKey()]:[];if(got===target){spellingErrors[lessonKey()]=current.filter(hu=>hu!==v.hu);try{localStorage.setItem(spellingErrorsKey,JSON.stringify(spellingErrors))}catch(_){}correctWriting.add(writeIndex);saveCheckpoint();$('integratedWritingFeedback').textContent='✓ Правильно! '+v.hu+' — '+v.ru}else{spellingErrors[lessonKey()]=[...new Set([...current,v.hu])];try{localStorage.setItem(spellingErrorsKey,JSON.stringify(spellingErrors))}catch(_){}writingMisses++;const accentTip=hungarianAccentFeedback(got,target);const correction=level==='A1'&&writingMisses===1
 ?'Попробуйте написать слово ещё раз без подсказки.'
 :'Правильно: '+v.hu+'. Напишите ещё раз.';
 $('integratedWritingFeedback').textContent=(accentTip||'Есть ошибка в буквах или их порядке. ')+correction;saveCheckpoint()}$('integratedWritingProgress').textContent='Верно написано: '+correctWriting.size+' / '+rows().length}
function writingBridge(hints){
 $('lessonWritingBridge')?.remove();
 const extension=window.A2Units?.[lessonIndex-3]?.id;
 const task=level==='A1'?({1:'intro',4:'coffee',7:'place'})[lessonIndex]:
  ({0:'meet',2:'read'})[lessonIndex]||({parcel:'parcel',appointment:'change',market:'market',train:'train',repair:'repair'})[extension];
 if(!task)return;
 const box=el('p');box.id='lessonWritingBridge';
 const link=el('a','Потренировать одну фразу с разбором');
 link.href='mondatiras.html?level='+level+'&task='+task+'&from='+(lessonIndex+1)+(guided?'&guided=1':'');
 box.append(link,document.createTextNode(' · По желанию. Тренажёр объяснит типичные ошибки, но не оценивает весь текст.'));
 hints.before(box);
}
function composition(){compositionChecked=false;const l=lesson(),key=level+':'+lessonIndex,prompt=$('integratedCompositionPrompt'),raw=l.composition[1];
 prompt.textContent=l.composition[0]+'. '+raw;
 $('a2CompositionOptional')?.remove();
 if(level==='A2'){
  const at=raw.indexOf(' По желанию, устно:');
  if(at>=0){
   prompt.textContent=l.composition[0]+'. '+raw.slice(0,at);
   const optional=el('details',undefined,'lesson-reference');optional.id='a2CompositionOptional';optional.lang='ru';
   const summary=el('summary','Дополнительно: устная практика и повторение (по желанию)'),indicator=el('span','Открыть');
   indicator.setAttribute('aria-hidden','true');summary.append(indicator);
   optional.append(summary,el('p',raw.slice(at+1),'lesson-reference-content'));
   prompt.after(optional);
  }
 }
 const hints=$('integratedCompositionHints'),old=$('a2WritingModels');
 if(old)old.remove();
 writingBridge(hints);
 hints.textContent=level==='A2'?'Анна: 1. Попробуйте написать текст самостоятельно. 2. Если нужно, откройте примеры. 3. Сравните с ними свой текст.':'Примеры начала предложений: '+l.composition[2];
 if(level==='A2'){
  const models=el('details');models.id='a2WritingModels';
  models.append(el('summary','Показать примеры (по желанию)'));
  l.composition[2].split(/\s+\/\s+/).forEach((hu,i)=>models.append(a2Pair(hu,(window.A2Units?.[lessonIndex-3]?.writingTranslations||a2WritingTranslations[lessonIndex])?.[i])));
  hints.after(models);
 }captureDisplayedBase(compositionDraftKey,key);$('integratedCompositionText').value=read(compositionDraftKey)[key]||'';compositionChecked=compositionVerifiedDraft!==null&&$('integratedCompositionText').value===compositionVerifiedDraft;$('integratedCompositionFeedback').textContent=compositionChecked?'✓ Формальные условия ранее проверены для этого текста.':level==='A2'?'Самопроверка. Кнопка проверяет количество и оформление предложений, но не оценивает грамматику и смысл. Текст сохраняется только в этом браузере.':'Напишите собственный текст. Он сохранится только в этом браузере.';restoreCompositionChecklist()}
const compositionChecklistKey='magyarorosz.a1-composition-checklist.v1';
function compositionChecklistBoxes(){return [...document.querySelectorAll('#integratedCompositionSelfcheck input[data-a1-selfcheck]')];}
function updateCompositionChecklistLabel(){
 const boxes=compositionChecklistBoxes(),label=$('integratedCompositionSelfcheckStatus');
 if(label)label.textContent='Отмечено: '+boxes.filter(box=>box.checked).length+' / '+boxes.length;
}
function restoreCompositionChecklist(){
 const fieldset=$('integratedCompositionSelfcheck');if(!fieldset)return;
 fieldset.hidden=level!=='A1';
 const saved=read(compositionChecklistKey)[lessonKey()];
 const checked=Array.isArray(saved)?saved:[];
 compositionChecklistBoxes().forEach((box,i)=>{box.checked=checked.includes(i);});
 updateCompositionChecklistLabel();
}
document.querySelectorAll('#integratedCompositionSelfcheck input[data-a1-selfcheck]').forEach(box=>{
 box.addEventListener('change',()=>{
  if(level!=='A1')return;
  const saved=read(compositionChecklistKey);
  saved[lessonKey()]=compositionChecklistBoxes().flatMap((item,i)=>item.checked?[i]:[]);
  try{localStorage.setItem(compositionChecklistKey,JSON.stringify(saved));}
  catch(_){$('integratedCompositionSelfcheckStatus').textContent='Не удалось сохранить самопроверку на этом устройстве.';return;}
  updateCompositionChecklistLabel();
 });
});

function saveComposition(){const saved=writeLesson(compositionDraftKey,lessonKey(),$('integratedCompositionText').value);$('integratedCompositionFeedback').textContent=saved?'✓ Текст сохранён на этом устройстве.':'Не удалось сохранить. Повторите сохранение или скачайте аварийную копию.';return saved}
function checkComposition(){
 const draftSaved=saveComposition();
 const source=$('integratedCompositionText').value.normalize('NFC').trim();
 const sentences=(source.match(/[^.!?]+[.!?]+|[^.!?]+$/g)||[]).map(t=>t.trim()).filter(Boolean);
 const minimum=lesson().min, phrases=sentences.map(t=>norm(t).replace(/[.!?]/g,'').trim());
 const duplicates=phrases.length-new Set(phrases).size;
 const missingFinalPunctuation=source!==''&&!/[.!?]\s*$/.test(source);
 const nonHungarian=sentences.filter(t=>!/[a-záéíóöőúüű]/i.test(t)||/\p{Script=Cyrillic}/u.test(t));
 // A full stop after a single word is not by itself evidence of sentence writing.
 // This is only a structural minimum; genuinely valid one-word replies belong
 // in dialogue practice, not in the requested multi-sentence composition.
 const incompleteSentences=level==='A1'?sentences.filter(t=>{
  const words=t.replace(/[.!?]+$/g,'').trim().split(/\s+/).filter(Boolean);
  // Short complete Hungarian questions such as "Ki ő?" and "Mi ez?" are valid.
  // Reject isolated words and one-letter gibberish, not correct short pronouns.
  const alphabetic=words.filter(word=>/^[a-záéíóöőúüű]+$/i.test(word));
  const letterCount=alphabetic.join('').length;
  return alphabetic.length<2||letterCount<3;
 }):[];
 const beginner=level==='A1'&&lessonIndex===0;
 let unsuitable=[];
 if(beginner){
  const valid=new Set(rows().filter(r=>r.hu!=='internet').map(r=>norm(r.hu)));
  unsuitable=phrases.filter(t=>{const m=/^ez egy (.+)$/.exec(t);return !m||!valid.has(m[1])});
 }
 const enough=sentences.length>=minimum;
 const questionCount=sentences.filter(t=>t.endsWith('?')).length;
 const answerCount=sentences.filter(t=>/[.!]$/.test(t)).length;
 const requiresQuestions=level==='A1'&&lessonIndex===6;
 compositionChecked=enough&&!duplicates&&!missingFinalPunctuation&&!nonHungarian.length&&!incompleteSentences.length&&!unsuitable.length&&(!requiresQuestions||(questionCount>=2&&answerCount>=2));
 if(compositionChecked){compositionVerifiedDraft=$('integratedCompositionText').value;saveCheckpoint();}
 stepButton.disabled=!compositionChecked||!draftSaved||hasCurrentPending();
 const messages=draftSaved?[]:['Не удалось сохранить текст. Повторите сохранение или скачайте аварийную копию.'];
 messages.push('Предложений: '+sentences.length+' / '+minimum+'.');
 if(!enough)messages.push('Добавьте ещё '+(minimum-sentences.length)+' предложение(я).');
 if(duplicates)messages.push('Есть повторяющиеся предложения. Напишите разные примеры.');
 if(missingFinalPunctuation)messages.push('Поставьте знак конца предложения.');
 if(nonHungarian.length)messages.push('Напишите предложения по-венгерски латинскими буквами.');
 if(incompleteSentences.length)messages.push('В мини-сочинении нужны предложения как минимум из двух слов. Короткие вопросы вроде «Ki ő?» подходят, отдельное слово с точкой не засчитывается.');
 if(unsuitable.length)messages.push('В этом первом задании используйте образец «Ez egy …» и слово из списка урока. Например: «Ez egy telefon.»');
 if(requiresQuestions&&(questionCount<2||answerCount<2))messages.push('В уроке о вопросах напишите не менее двух вопросов со знаком «?», а также два ответа.');

 messages.push(compositionChecked?(draftSaved&&!hasCurrentPending()?'✓ Формальные условия выполнены. Можно продолжать.':'Формальные условия выполнены, но сначала сохраните текст и отметку проверки.'):'Исправьте отмеченные пункты и проверьте ещё раз.');
 messages.push('Это проверка формы, а не полная оценка грамматики и содержания.');
 $('integratedCompositionFeedback').textContent=messages.join(' ');
 if(compositionChecked)note('Проверка формы завершена. Содержание можно обсудить с преподавателем.');
}
let quizAnswers=[],quizChoices={},quizAttemptId='';
const newQuizAttempt=()=>globalThis.crypto?.randomUUID?.()||'local-'+Date.now()+'-'+Math.random().toString(36).slice(2);
function persistQuiz(clear=false){
 const value=clear?null:{order:testOrder.map(i=>rows()[i].hu),answers:quizAnswers,index:testIndex,done:testCompleted,choices:quizChoices,attemptId:quizAttemptId};
 return writeLesson(quizKey,lessonKey(),value);
}
function resumeQuiz(){
 captureDisplayedBase(quizKey,lessonKey());
 quizAnswers=[];quizChoices={};quizAttemptId=newQuizAttempt();
 testOrder=initialTestOrder();
 const saved=read(quizKey)[lessonKey()],w=rows();
 if(!saved||!Array.isArray(saved.order)||!Array.isArray(saved.answers))return;
 // Keep the earlier ten-question quiz stable if new vocabulary was appended.
 // Never silently reinterpret an old shorter quiz as a longer one.
 const oldOrder=saved.order.map(hu=>w.findIndex(r=>r.hu===hu));
 const n=Math.min(10,w.length),oldN=Math.min(10,saved.order.length);
 if(!saved.order.length||saved.order.length>w.length||oldOrder.includes(-1)||
    new Set(oldOrder).size!==oldOrder.length||oldN!==n||
    !Number.isInteger(saved.index)||saved.index<0||saved.index>=n||
    ![saved.index,saved.index+1].includes(saved.answers.length)||
    saved.answers.some(a=>typeof a!=='string')||(saved.done&&saved.answers.length!==n))return;
 const kept=new Set(oldOrder);
 const order=[...oldOrder,...w.map((_,i)=>i).filter(i=>!kept.has(i))];
 testOrder=order;testIndex=saved.index;quizAnswers=saved.answers;
 if(typeof saved.attemptId==='string'&&/^[a-z0-9-]{10,100}$/i.test(saved.attemptId))quizAttemptId=saved.attemptId;
 if(saved.choices&&typeof saved.choices==='object'&&!Array.isArray(saved.choices)){
  for(const [i,pairs] of Object.entries(saved.choices)){
   if(/^\d$/.test(i)&&Array.isArray(pairs)&&pairs.length>=1&&pairs.length<=4&&pairs.every(pair=>Array.isArray(pair)&&pair.length===2&&pair.every(t=>typeof t==='string')))quizChoices[i]=pairs;
  }
 }
 for(const [i,a] of quizAnswers.entries()){
  const v=w[order[i]];
  if(a===v.ru)testCorrect++;else quizMisses.push(v);
 }
 hasAnswered=quizAnswers.length>testIndex;testCompleted=!!saved.done;
}

function renderGameRecommendation(current=false){
 const hint=$('integratedLessonChoiceHint');if(!hint)return;
 let link=$('a1LessonGameRecommendation');if(!link){link=el('a','');link.id='a1LessonGameRecommendation';link.className='secondary';link.style.cssText='display:inline-block;margin:8px 0;padding:10px;border-radius:8px';hint.after(link)}
 let basketLink=$('a1BasketLink');if(!basketLink){basketLink=el('a','🛒 Корзина Анны — покупки по-венгерски');basketLink.id='a1BasketLink';basketLink.className='secondary';basketLink.style.cssText='display:inline-block;margin:8px 0;padding:10px;border-radius:8px';link.after(basketLink)}
 const basketAvailable=level==='A1'&&[4,23,24,25].includes(lessonIndex);basketLink.hidden=!basketAvailable;basketLink.style.display=basketAvailable?'inline-block':'none';if(basketAvailable)basketLink.href='a1-anna-kosar.html?lesson='+lessonIndex;
 let cityLink=$('a1CityLink');if(!cityLink){cityLink=el('a','🗺 Город Анны — найдите дорогу');cityLink.id='a1CityLink';cityLink.className='secondary';cityLink.style.cssText='display:inline-block;margin:8px 0;padding:10px;border-radius:8px';basketLink.after(cityLink)}
 const cityAvailable=level==='A1'&&[17,28,29].includes(lessonIndex);cityLink.hidden=!cityAvailable;cityLink.style.display=cityAvailable?'inline-block':'none';if(cityAvailable)cityLink.href='a1-anna-varos.html?lesson='+lessonIndex;
 let dayLink=$('a1DayLink');if(!dayLink){dayLink=el('a','🕒 День Анны — время и распорядок');dayLink.id='a1DayLink';dayLink.className='secondary';dayLink.style.cssText='display:inline-block;margin:8px 0;padding:10px;border-radius:8px';cityLink.after(dayLink)}
 const dayAvailable=level==='A1'&&[5,20,22].includes(lessonIndex);dayLink.hidden=!dayAvailable;dayLink.style.display=dayAvailable?'inline-block':'none';if(dayAvailable)dayLink.href='a1-anna-napirend.html?lesson='+lessonIndex;
 let homeLink=$('a1HomeLink');if(!homeLink){homeLink=el('a','🏠 Дом Анны — комнаты и предметы');homeLink.id='a1HomeLink';homeLink.className='secondary';homeLink.style.cssText='display:inline-block;margin:8px 0;padding:10px;border-radius:8px';dayLink.after(homeLink)}
 const homeAvailable=level==='A1'&&[3,16,17,18].includes(lessonIndex);homeLink.hidden=!homeAvailable;homeLink.style.display=homeAvailable?'inline-block':'none';if(homeAvailable)homeLink.href='a1-anna-otthona.html?lesson='+lessonIndex;
 link.hidden=level!=='A1';if(level!=='A1'){link.style.display='none';return}link.style.display='inline-block';
 const previous=read(KEY).completed?.[lessonKey()];const errors=current?quizMisses.map(v=>v.hu):(Array.isArray(previous?.errors)?previous.errors:[]);const priority=new Set(errors);const passed=current?testCorrect/Math.max(1,Math.min(10,rows().length))>=.9:previous&&previous.score/Math.max(1,previous.max)>=.9;
 const recommendation=errors.length||!passed?'match':'build';link.textContent=errors.length?'🎯 Повторить слова с ошибками в игре':recommendation==='build'?'🎯 Собрать фразы этого урока':'🎯 Играть со словами этого урока';
 link.href='a1-oktatokjatekok.html?lesson='+lessonIndex;link.onclick=()=>{const cards=rows().map(({hu,ru,example,translation})=>({hu,ru,example,translation}));cards.sort((a,b)=>Number(priority.has(b.hu))-Number(priority.has(a.hu)));try{sessionStorage.setItem('magyarorosz.a1-game-context.v1',JSON.stringify({index:lessonIndex,title:lesson().title,mode:recommendation,rows:cards,at:Date.now()}))}catch(_){}};
}
function showQuizResult(){
 resetWordRepair();
 renderGameRecommendation(true);
 renderErrorSummary();
 $('integratedQuestion').hidden=true;
 const n=Math.min(10,rows().length),percent=Math.round(testCorrect/n*100);
 const passed=CourseLinear.pass(testCorrect,n);
 const retry=$('guidedRetry');
 if(retry)retry.hidden=!guided||passed;
 $('integratedAnswerFeedback').dataset.result=passed?'pass':'review';
 $('integratedAnswerFeedback').textContent='Результат: '+testCorrect+' / '+n+' ('+percent+'%). '+(passed?'✓ Проверка слов пройдена. Отлично!':guided?'Для следующего урока нужно 90%. Давайте повторим трудные слова и попробуем ещё раз.':'◔ Пока не достигнуто 90%. Повторите трудные слова по желанию.');
 $('integratedNextQuestion').hidden=true;stepButton.disabled=guided&&!passed||isPending(quizKey,lessonKey())||isPending(KEY,null);
}
function quizDistractorPool(cards,order){
 const n=requiredCardCount();
 const legacyA2=level==='A2'&&order.slice(0,n).some(i=>i>=n);
 return legacyA2?cards:cards.slice(0,n);
}
function resetWordRepair(){
 const repair=$('integratedWordRepair');
 if(!repair)return;
 repair.hidden=true;repair.open=false;
 $('integratedWordRepairBody').replaceChildren();
 $('integratedQuestion').hidden=false;
 $('integratedAnswerFeedback').hidden=false;
}
function quizWordFeedback(card,answer){
 if(answer===card.ru)return '✓ Верно! '+card.hu+' — '+card.ru;
 const alternatives=rows().filter(r=>r.ru===answer&&r.hu!==card.hu);
 const distinction=alternatives.length===1?' В этом уроке «'+answer+'» — это '+alternatives[0].hu+'.':'';
 return '✗ Вы выбрали: '+answer+'. Правильный перевод: '+card.ru+'.'+distinction+' Пример: '+card.example+' — '+card.translation+'.';
}
function showWordRepair(card,options){
 const repair=$('integratedWordRepair'),body=$('integratedWordRepairBody');
 if(!repair||!body||options.length<2)return;
 const prompt=el('p','Выберите венгерское слово: «'+card.ru+'».');
 const note=el('p','Это тренировка. Первый ответ и баллы не изменятся.');
 const choices=el('div',undefined,'lesson-actions');
 choices.setAttribute('role','group');choices.setAttribute('aria-label','Варианты по-венгерски');
 const feedback=el('p');feedback.setAttribute('role','status');
 const cardChoices=randomOrder(options);
 let correct=false;
 for(const candidate of cardChoices){
  const button=el('button',candidate.hu,'integrated-answer');
  button.type='button';button.lang='hu';
  button.onclick=()=>{
   if(correct)return;
   correct=candidate===card;
   if(correct){
    for(const choice of choices.children)choice.disabled=true;
    feedback.textContent='✓ Верно: '+card.hu+'. Баллы не изменились.';
   }else{
    button.disabled=true;
    feedback.textContent='Пока неверно. Нужное слово начинается с «'+Array.from(card.hu)[0]+'». Попробуйте ещё раз.';
   }
  };
  choices.append(button);
 }
 body.replaceChildren(prompt,note,choices,feedback);
 repair.hidden=false;
 repair.ontoggle=()=>{
  const hiding=repair.open&&!repair.hidden;
  $('integratedQuestion').hidden=hiding||testCompleted;
  $('integratedAnswerFeedback').hidden=hiding;
 };
}
// Reuse the exact displayed HU/RU option set and order for an in-progress
// question. Only keep identities still in the taught vocabulary pool.
function questionOptions(v,pool){
 const available=[v,...pool.filter(r=>r.ru!==v.ru)];
 const selected=hasAnswered?available.find(r=>r.ru===quizAnswers[testIndex]&&r!==v):null;
 const saved=quizChoices[testIndex],wanted=Math.min(4,new Set(available.map(r=>r.ru)).size);
 if(saved&&saved.length===wanted){
  const found=saved.map(([hu,ru])=>available.find(r=>r.hu===hu&&r.ru===ru));
  if(found.every(Boolean)&&found.includes(v)&&(!selected||found.includes(selected))&&new Set(found.map(r=>r.ru)).size===found.length)return found;
 }
 const seen=new Set([v.ru]);const others=[];
 // A legacy attempt might not have option metadata. Keep its known wrong
 // answer visible if it still exists; never regrade or add a new answer.
 if(selected){seen.add(selected.ru);others.push(selected);}
 for(const r of randomOrder(pool)){
  if(others.length===3)break;
  if(seen.has(r.ru))continue;seen.add(r.ru);others.push(r);
 }
 const options=randomOrder([v,...others]);
 quizChoices[testIndex]=options.map(r=>[r.hu,r.ru]);
 return options;
}
function test(){delete $('integratedAnswerFeedback').dataset.result;resetWordRepair();const w=rows(),v=w[testOrder[testIndex]??testIndex%w.length],box=$('integratedQuestion');box.replaceChildren();$('integratedErrorSummary').hidden=true;if(!v)return;const p=el('p',v.hu);p.lang='hu';box.append(p);const distractors=quizDistractorPool(w,testOrder);const options=questionOptions(v,distractors);for(const candidate of options){const b=el('button',candidate.ru,'integrated-answer');b.type='button';b.onclick=()=>{if(hasAnswered||testCompleted)return;hasAnswered=true;quizAnswers[testIndex]=candidate.ru;persistQuiz();const good=candidate.ru===v.ru;highlightAnswerButtons(box,b,v.ru);
 rememberPractice('word',good,v.hu,v.ru,options.map(item=>item.ru),v.example+' — '+v.translation,v.hu,level==='A2'?{example:v.example,translation:v.translation,words:options.map(item=>item.hu)}:undefined);if(good){testCorrect++;if(level==='A1'){window.TanmuhelyRewards?.record('word',v.hu);window.TanmuhelyAdaptive?.save(v.hu,true,'hu-ru')}}else {quizMisses.push({hu:v.hu,ru:v.ru,example:v.example,translation:v.translation});if(level==='A1')window.TanmuhelyAdaptive?.miss(v.hu)}$('integratedAnswerFeedback').textContent=quizWordFeedback(v,candidate.ru);if(!good)showWordRepair(v,options);$('integratedNextQuestion').hidden=false;box.querySelectorAll('button').forEach(btn=>btn.disabled=true);$('integratedStepNext').disabled=true};box.append(b)}$('integratedNextQuestion').hidden=true;$('integratedAnswerFeedback').textContent='Вопрос '+(testIndex+1)+' / '+Math.min(10,w.length);
 if(hasAnswered){
  box.querySelectorAll('button').forEach(b=>b.disabled=true);
  const a=quizAnswers[testIndex];
  highlightAnswerButtons(box,[...box.querySelectorAll('button')].find(b=>b.textContent===a),v.ru);
  $('integratedAnswerFeedback').textContent=quizWordFeedback(v,a);
  if(a!==v.ru&&!testCompleted)showWordRepair(v,options);
  $('integratedNextQuestion').hidden=false;
 }
 if(testCompleted)showQuizResult();
 syncQuizSaveControls();
}
// The last quiz retains its first-attempt score. This optional drill never
// calls rememberPractice, increments XP, changes the schedule or writes quiz data.
function wordContext(card){
 const example=String(card.example||''),target=String(card.hu||'');
 if(!example||!target||!card.translation)return null;
 const matches=[...example.matchAll(/\p{L}+/gu)].filter(m=>norm(m[0])===norm(target));
 if(matches.length!==1)return null;
 const m=matches[0];
 return {prompt:example.slice(0,m.index)+'_____'+example.slice(m.index+m[0].length),answer:m[0],translation:card.translation};
}
function addMissedWordPractice(box,misses){
 if(!misses.length)return;
 const panel=el('section',undefined,'workshop-repair workshop-targeted-review');panel.id='integratedTargetedReview';
 const title=el('h4','Анна: повторим трудные слова');
 const area=el('div'),status=el('p');status.setAttribute('role','status');status.id='integratedTargetedStatus';
 panel.append(title,el('p','Только слова с ошибками. Первый результат останется прежним.'),status,area);box.append(panel);
 const tasks=[...misses];let position=0,solved=0;
 function finish(){
  area.replaceChildren();status.textContent='Повторение завершено: '+solved+' / '+tasks.length+' слов восстановлено без показа ответа.';
  const restart=el('button','Повторить трудные слова ещё раз');restart.type='button';restart.onclick=begin;area.append(restart);
 }
 function begin(){position=0;solved=0;draw()}
 function draw(){
  area.replaceChildren();
  if(position>=tasks.length){finish();return}
  const card=tasks[position],context=wordContext(card),answer=context?.answer||card.hu;
  status.textContent='Слово '+(position+1)+' из '+tasks.length;
  const prompt=el('p',context?'Восстановите слово в знакомом предложении.':'Вспомните именно венгерское слово из этого урока.');
  const question=el('strong',context?context.prompt:card.ru);question.lang=context?'hu':'ru';
  const meaning=el('p',context?'Перевод: '+context.translation:'');
  meaning.hidden=!context;
  const choices=el('div',undefined,'lesson-answer-options');
  const reveal=el('button','Показать образец');reveal.type='button';
  const feedback=el('p');feedback.id='integratedTargetedFeedback';feedback.setAttribute('role','status');
  area.append(prompt,question,meaning,choices,reveal,feedback);
  let done=false;
  function complete(verified){
   if(done)return;done=true;
   if(verified)solved++;
   for(const button of choices.children)button.disabled=true;
   reveal.disabled=true;
   feedback.textContent=(verified?'✓ Верно! ':'Образец: ')+card.hu+' — '+card.ru+'. '+(card.example||'')+' — '+(card.translation||'');
   const next=el('button',position+1<tasks.length?'Следующее слово →':'Готово');next.type='button';next.onclick=()=>{position++;draw()};area.append(next);next.focus();
  }
  // Other learned words from the same lesson, not invented grammatical forms.
  const distractors=[...new Set(rows().filter(v=>v.hu!==card.hu&&v.ru!==card.ru).map(v=>v.hu))].filter(v=>norm(v)!==norm(answer));
  for(const value of randomOrder([answer,...randomOrder(distractors).slice(0,3)])){
   const button=el('button',value,'integrated-answer');button.lang='hu';button.type='button';
   button.onclick=()=>{
    if(done)return;
    if(norm(value)===norm(answer)){button.classList.add('right');complete(true);}
    else{
     button.classList.add('wrong');button.disabled=true;
     feedback.textContent='Попробуйте ещё раз. Первая буква: «'+Array.from(answer)[0]+'». Можно открыть образец.';
    }
   };choices.append(button);
  }
  reveal.onclick=()=>complete(false);
  choices.querySelector('button')?.focus({preventScroll:true});
 }
 const start=el('button','Повторить только эти слова','lesson-primary');start.type='button';start.onclick=begin;area.append(start);
}
function renderErrorSummary(){
 const box=$('integratedErrorSummary');box.replaceChildren();box.hidden=false;
 if(!quizMisses.length){box.append(el('p','✓ Все слова в проверке переведены правильно.'));return}
 box.append(el('strong','Повторите слова, в которых была ошибка ('+quizMisses.length+'):'));
 for(const missed of quizMisses){const row=el('div',undefined,'lesson-error-row');const description=el('span',missed.hu+' — '+missed.ru);const speakButton=el('button','🔊 Слушать');speakButton.type='button';speakButton.setAttribute('aria-label','Прослушать '+missed.hu);speakButton.onclick=()=>say(missed.hu);row.append(description,speakButton);box.append(row)}
 box.append(el('p','Прослушайте ошибочные слова ещё раз. При необходимости вернитесь к разделу «Слова».'));
 addMissedWordPractice(box,quizMisses);
}
function renderAnnaLesson(){
 const panel=$('annaLesson');
 if(!panel)return;
 panel.hidden=!['A1','A2'].includes(level);
 if(panel.hidden)return;
 const phase=step<2?0:step<5?1:2;
 panel.querySelectorAll('#annaLessonPlan > li').forEach((item,i)=>{
  if(i===phase){item.setAttribute('aria-current','step');item.style.fontWeight='700';}
  else {item.removeAttribute('aria-current');item.style.fontWeight='';}
 });
 $('annaLessonPosition').textContent='Сейчас: урок '+(lessonIndex+1)+' · «'+stepsRu[step]+'».';
 const suggestions=[
  ['Откройте перевод одного слова и послушайте его. После каждых пяти слов ответьте на два вопроса.','Nyisd meg egy szó fordítását, és hallgasd meg. Öt szó után válaszolj két kérdésre.'],
  ['Прочитайте правило по-русски и ответьте на один вопрос.','Olvasd el az orosz magyarázatot, majd válaszolj egy kérdésre.'],
  ['Послушайте одну реплику и повторите её вслух.','Hallgass meg egy mondatot a párbeszédből, majd ismételd el hangosan.'],
  ['Послушайте одно слово и напишите его по памяти.','Hallgass meg egy szót, majd írd le emlékezetből.'],
  ['Прочитайте короткий текст и ответьте на вопрос по нему.','Olvasd el a rövid szöveget, majd válaszolj a hozzá tartozó kérdésre.'],
  ['Ответьте на текущий вопрос. Проверку можно проходить не спеша.','Válaszolj az éppen látható kérdésre. Nem kell sietni.']
 ];
 if(level==='A2'){
  suggestions[0]=['Откройте переводы первых '+requiredCardCount()+' обязательных карточек. Начните с одной.','A továbblépéshez nyisd meg az első '+requiredCardCount()+' kötelező kártya fordítását. Kezdj eggyel.'];
  suggestions[4]=['Прочитайте текст и ответьте на вопрос. Затем напишите свой текст по образцу и проверьте его структуру.','Olvasd el a szöveget, válaszolj a kérdésre, majd írj saját szöveget a minta alapján, és ellenőrizd a szerkezetét.'];
 }
 const failedGate=guided&&step===5&&testCompleted&&!CourseLinear.pass(testCorrect,Math.min(10,rows().length));
 if(failedGate){
  $('annaLessonNext').textContent='Посмотрите слова с ошибками и нажмите «Повторить проверку слов».';
  $('annaLessonNextHu').textContent='Nézd át az eltévesztett szavakat, majd próbáld újra a szóellenőrzést.';
  return;
 }
 const [ru,hu]=canAdvance()
  ? (step===5?['Нажмите «Завершить урок».','Nyomd meg a Lecke befejezése gombot.']:['Нажмите «Следующий шаг».','Nyomd meg a Következő lépés gombot.'])
  : suggestions[step];
 $('annaLessonNext').textContent=ru;
 $('annaLessonNextHu').textContent=hu;
}
// Display only already verified work; opening a translation is not word mastery.
// These figures are derived from existing checkpoints, with no new save keys.
function renderMicroTask(){
 const label=$('integratedMicroLabel'),meter=$('integratedMicroBar'),panel=$('integratedMicroTask');
 if(!label||!meter||!panel)return;
 const preview=$('integratedStepNext')?.hidden;
 panel.hidden=!!preview;
 if(preview)return;
 const words=rows(),required=requiredCardCount(),quizMax=Math.min(10,words.length);
 let value=0,max=1,message='';
 if(step===0){
  value=[...flippedWords].filter(i=>i<required).length;max=required;
  message='Открыто переводов: '+value+' / '+max;
  if(level==='A1')message+=' · Проверено блоков: '+checkedBatches.size+' / '+cardChunks().length;
 }else if(step===1){
  value=Number(grammarReviewed);message=grammarReviewed?'Ответ на правило верный.':'Один вопрос по правилу.';
 }else if(step===2){
  max=level==='A1'&&canAssessDialogueSequence()?2:1;
  value=Number(dialoguePractised)+(max===2?Number(dialogueUnderstood):0);
  message='Повторение вслух: '+(dialoguePractised?'отмечено':'ещё не отмечено');
  if(max===2)message+=' · Перевод: '+(dialogueUnderstood?'верно':'ещё не проверен');
 }else if(step===3){
  max=Math.min(3,words.length);value=Math.min(max,correctWriting.size);
  message='Правильно написано разных слов: '+value+' / '+max;
  if(level==='A1'&&lessonIndex===0)message+=' · С особыми гласными: '+Math.min(2,[...correctWriting].filter(i=>/[áéíóöőúüű]/.test(words[i]?.hu||'')).length)+' / 2';
 }else if(step===4){
  value=Number(compositionChecked);message=compositionChecked?'Структура текста проверена.':'Напишите текст и проверьте его структуру.';
 }else if(step===5){
  max=quizMax;value=quizAnswers.length;
  message=testCompleted?'Проверка слов: '+testCorrect+' / '+max+' верно.':'Ответов в проверке: '+value+' / '+max;
  if(testCompleted)value=testCorrect;
 }
 const ready=canAdvance()&&!(guided&&step===5&&!CourseLinear.pass(testCorrect,quizMax));
 // A successful checkpoint is not the same thing as finishing the whole lesson.
 panel.classList.toggle('is-ready',ready);
 if(ready)message+=' · '+(step===5?'Можно завершить урок.':'Можно продолжать!');
 if(label.textContent!==message)label.textContent=message;
 meter.max=Math.max(1,max);meter.value=Math.min(value,meter.max);
}
$('lessonGoalCards')?.addEventListener('click',()=>{$('integratedFlashcard').scrollIntoView({block:'start',behavior:'instant'});$('integratedCardFlip').focus({preventScroll:true})});
$('integratedCoachPause')?.addEventListener('click',()=>document.querySelector('.landing-back')?.click());
view.addEventListener('click',renderMicroTask);
view.addEventListener('input',renderMicroTask);
// Always-visible action guidance: the learner should not have to open Anna's
// optional panel to understand why the next step is locked.
function renderNextStepHint(){
 const button=$('integratedStepNext'), hint=$('integratedNextStepHint');
 if(!button||!hint)return;
 hint.hidden=button.hidden;
 if(button.hidden)return;
 let message;
 if(!button.disabled){
  message=step===5?'Готово! Нажмите «Завершить урок».':'Готово! Нажмите «Следующий шаг».';
 }else if(guided&&step===5&&testCompleted&&!CourseLinear.pass(testCorrect,Math.min(10,rows().length))){
  message='Повторите слова с ошибками и нажмите «Повторить проверку слов».';
 }else{
  const count=requiredCardCount(), writingCount=Math.min(3,rows().length);
  message=[
   level==='A1'?'Откройте переводы первых '+count+' карточек и выполните короткие проверки после каждого блока.':'Откройте переводы первых '+count+' обязательных карточек.',
   'Прочитайте правило и выберите правильный ответ.',
   level==='A1'&&canAssessDialogueSequence()?'Повторите реплику вслух, отметьте повторение и выберите правильный перевод.':'Повторите реплику вслух и отметьте повторение.',
   'Правильно напишите '+writingCount+' разных слова.'+(level==='A1'&&lessonIndex===0?' В том числе два с особыми венгерскими буквами, например á, é, ö.':''),
   'Напишите текст по образцу и нажмите «Проверить структуру».',
   'Ответьте на все вопросы проверки.'
  ][step];
 }
 if(hint.textContent!==message)hint.textContent=message;
}
const annaLessonPanel=$('annaLesson');
if(annaLessonPanel)annaLessonPanel.addEventListener('toggle',()=>{if(annaLessonPanel.open)renderAnnaLesson()});
function stageView(){
 // A saved stage may predate the current vocabulary gate. Before a new
 // quiz, review the assessed words; do not touch an already-started quiz.
 if((level==='A2'||(level==='A1'&&guided))&&step===5&&!quizAnswers.length&&!requiredCardsSeen()){
  step=0;save();cardIndex=resumeWordCard();card(savedCardIndex()===cardIndex&&checkpoint().cardResume?.revealed===true);
  note('Перед новой проверкой изучите оставшиеся обязательные слова. Ваши предыдущие результаты сохранены.');
 }
 if($('annaLesson'))$('annaLesson').hidden=!['A1','A2'].includes(level);
 const quick=$('integratedQuickSections');
 if(quick){quick.hidden=level!=='A1';quick.querySelectorAll('[data-preview-section]').forEach(b=>{b.setAttribute('aria-pressed','false');});$('integratedQuickReturn').hidden=true;$('integratedQuickHint').textContent='Просмотр не меняет ваш этап и не заменяет проверку знаний.';}
 $('integratedStepNext').hidden=false;
 steps.forEach((id,i)=>$(id).hidden=i!==step);
 if(step!==2){window.TanmuhelyStopA2Roleplay?.();if(level==='A2')a2ListeningStopIfActive?.();}
 $('integratedPreviousStep').hidden=step===0;
 $('integratedRouteProgress').textContent='Этап '+(step+1)+' из 6 · '+stepsRu[step];
 $('integratedRouteBar').value=step+1;
 document.querySelectorAll('#integratedStageTrack li').forEach((item,i)=>{
  item.classList.toggle('is-done',i<step);
  item.classList.toggle('is-current',i===step);
  if(i===step)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');
 });
 document.querySelectorAll('.lesson-sections a').forEach((a,i)=>{a.hidden=i!==step;a.textContent=(i+1)+'. '+stepsRu[i]});
 const goal=$('integratedLessonGoal');if(goal){goal.hidden=step!==0;$('lessonGoalTopic').textContent=lesson().grammar?.[0]||lesson().title;$('lessonGoalWords').textContent='Обязательных слов в проверке: '+Math.min(10,requiredCardCount())+'.';$('lessonGoalCards').textContent=flippedWords.size?'Продолжить карточки →':'К карточкам →';}
 const vocabularyIntro=level==='A1'
  ? (lessonIndex===0?'Слушайте слова, изучайте венгерские буквы и открывайте перевод.':'Послушайте слово и откройте перевод.')+' После каждых пяти слов ответьте на два вопроса.'
  : 'Открывайте переводы обязательных слов блоками по пять. После блока можно сделать перерыв. Остальные слова — по желанию.';
 const cardHint=$('lessonCardHint');
 if(cardHint)cardHint.hidden=level==='A1';
 if(cardHint)cardHint.textContent=level==='A1'?'Послушайте и откройте перевод первых '+requiredCardCount()+' слов: именно они войдут в итоговую проверку. Остальные карточки доступны для дополнительного изучения.':'Послушайте слово, вспомните значение и откройте переводы первых '+requiredCardCount()+' карточек. Эти слова войдут в итоговую проверку.';
 $('integratedLessonIntro').textContent=[vocabularyIntro,'Прочитайте правило по-русски и ответьте на один вопрос.','Послушайте реплику и повторите её вслух.',level==='A2'?'Напишите правильно три разных слова.':'Напишите правильно три разных слова; в первом уроке минимум два с долгой гласной.','Прочитайте и прослушайте текст, ответьте на вопрос по содержанию. Затем напишите свой текст по образцу и проверьте его структуру.','Ответьте на вопросы и узнайте результат сразу.'][step];
 if(step===5&&new URLSearchParams(location.search).get('review')!=='1')persistQuiz();
 $('integratedStepNext').textContent=step===5?'Завершить урок':'Следующий шаг';
 $('integratedStepNext').disabled=!canAdvance()||(guided&&step===5&&testCompleted&&!CourseLinear.pass(testCorrect,Math.min(10,rows().length)))||(step===5&&testCompleted&&(isPending(quizKey,lessonKey())||isPending(KEY,null)));
 guidedUI();
 if($('annaLesson')?.open)renderAnnaLesson();
 renderNextStepHint();
 renderMicroTask();
 document.querySelector('.lesson-end').hidden=true;
 view.scrollIntoView({block:'start',behavior:'instant'});
}
let a2ListeningStopCleanup=null,a2ListeningStopIfActive=null;
function renderA2Listening(){
 a2ListeningStopCleanup?.();a2ListeningStopCleanup=null;a2ListeningStopIfActive=null;
 $('a2IndependentListening')?.remove();
 if(level!=='A2')return;
 const id=lessonIndex<3?'core-'+(lessonIndex+1):window.A2Units?.[lessonIndex-3]?.id;
 const item=window.A2IndependentListening?.[id],parent=$('lessonDialogue');
 if(!item||!parent)return;
 const panel=el('details');panel.id='a2IndependentListening';
 panel.append(el('summary','Аудирование: новый текст без подсказки'));
 const intro=el('p','Послушайте новый текст и выберите ответ. Это тренировка без баллов. Текст откроется после ответа или при недоступном звуке для чтения.');
 const controls=el('div',undefined,'lesson-actions'),play=el('button','🔊 Слушать'),stop=el('button','■ Стоп');
 const question=el('p',item.q),choices=el('div',undefined,'lesson-answer-options'),feedback=el('p');feedback.setAttribute('role','status');
 const transcript=el('details');transcript.hidden=true;transcript.append(el('summary','Показать текст'),el('p',item.text));
 const retry=el('button','Повторить упражнение');retry.type='button';retry.hidden=true;
 play.type=stop.type='button';stop.disabled=true;let token=0,heard=false,done=false;
 function enable(){for(const b of choices.querySelectorAll('button'))b.disabled=!heard||done;}
 function cancel(){token++;window.TanuloTTS?.cancel();if(window.tanmuhelyActiveTeacherReading){window.tanmuhelyActiveTeacherReading.pause();window.tanmuhelyActiveTeacherReading=null;}play.disabled=false;stop.disabled=true;}
 play.onclick=()=>{
  if(!done){heard=false;enable();transcript.hidden=true;transcript.open=false;}
  const request=++token;play.disabled=true;stop.disabled=false;feedback.textContent='Воспроизведение…';
  const finish=ok=>{if(request!==token||!panel.isConnected)return;play.disabled=false;stop.disabled=true;if(ok){heard=true;feedback.textContent='Теперь выберите ответ.';enable();}else feedback.textContent='Звук недоступен. Попробуйте ещё раз или откройте текст для чтения.';if(!ok)transcript.hidden=false;};
  if(!say(item.text,{a2IndependentListening:true,onend:()=>finish(true),onerror:()=>finish(false)}))finish(false);
 };
 const stopped=()=>{cancel();feedback.textContent='Остановлено. Можно прослушать снова.';};
 stop.onclick=stopped;
 const stopIfActive=()=>{if(panel.isConnected&&play.disabled&&!stop.disabled)stopped();};
 a2ListeningStopIfActive=stopIfActive;
 window.addEventListener('tanulo-audio-stopped',stopIfActive);
 a2ListeningStopCleanup=()=>{stopIfActive();window.removeEventListener('tanulo-audio-stopped',stopIfActive);};
 function reset(){cancel();heard=false;done=false;transcript.hidden=true;transcript.open=false;retry.hidden=true;feedback.textContent='';choices.replaceChildren();
  for(const option of randomOrder(item.options.map((text,i)=>({text,i})))){
   const b=el('button',option.text,'integrated-answer');b.type='button';b.disabled=true;
   b.onclick=()=>{if(!heard||done)return;done=true;cancel();const ok=option.i===item.answer;highlightAnswerButtons(choices,b,item.options[item.answer]);enable();feedback.textContent=ok?'✓ Верно!':'Правильный ответ: '+item.options[item.answer];transcript.hidden=false;retry.hidden=false;};choices.append(b);
  }
 }
 retry.onclick=reset;panel.addEventListener('toggle',()=>{if(!panel.open)stopIfActive();});
 controls.append(play,stop);panel.append(intro,controls,question,choices,feedback,transcript,retry);parent.append(panel);reset();
}
function renderDialogueUnderstanding(){
 const container=$('integratedDialogueUnderstanding'),choices=$('integratedDialogueUnderstandingOptions');
 if(!container||!choices)return;
 container.hidden=level!=='A1';
 choices.replaceChildren();
 if(level!=='A1')return;
 if(!canAssessDialogueSequence()){
  container.hidden=true;
  $('integratedDialogueUnderstandingFeedback').textContent='Для этого диалога отдельная проверка перевода недоступна.';
  return;
 }
 const lines=lesson().dialogue,translations=currentDialogueTranslations();
 const prompt=lines[1],correct=translations[1];
 // A language-understanding task should ask about meaning, not merely which
 // visible dialogue line follows another one.
 $('integratedDialogueUnderstandingPrompt').textContent='Что означает венгерская реплика «'+prompt+'»?';
 const feedback=$('integratedDialogueUnderstandingFeedback');
 const promptNode=$('integratedDialogueUnderstandingPrompt');
 const translationsOnScreen=Array.from($('integratedDialogue').querySelectorAll('.lesson-dialogue-text > .course-inline-translation'));
 // Teach first: learners can read the translations and listen before testing.
 // Starting the check hides those translations, so the answer cannot simply
 // be copied from the visible line immediately above the question.
 // Reuse stable controls: rerendering a saved lesson must not add more
 // "Start" buttons. An unfinished test can also return to learning safely.
 let begin=$('integratedDialogueUnderstandingBegin');
 if(!begin){
  begin=el('button','Начать проверку без подсказок');
  begin.type='button';begin.id='integratedDialogueUnderstandingBegin';
  container.insertBefore(begin,promptNode);
 }
 let review=$('integratedDialogueUnderstandingReview');
 if(!review){
  review=el('button','Вернуться к изучению');
  review.type='button';review.id='integratedDialogueUnderstandingReview';
  container.insertBefore(review,promptNode);
 }
 const showStudy=()=>{
  translationsOnScreen.forEach(node=>{node.hidden=false;});
  promptNode.hidden=true;choices.hidden=true;
  begin.hidden=dialogueUnderstood;review.hidden=true;
  feedback.textContent=dialogueUnderstood
   ?'✓ Вы уже правильно ответили на этот вопрос.'
   :'Сначала изучите диалог и его перевод. Затем начните проверку без подсказок.';
 };
 const startAssessment=()=>{
  translationsOnScreen.forEach(node=>{node.open=false;node.hidden=true;});
  promptNode.hidden=false;choices.hidden=false;begin.hidden=true;review.hidden=false;
  feedback.textContent='Выберите правильный русский перевод. Во время проверки перевод диалога скрыт.';
 };
 begin.onclick=startAssessment;
 review.onclick=showStudy;
 showStudy();
 if(dialogueUnderstood){
  promptNode.hidden=false;choices.hidden=false;
 }
 const alternatives=[correct,...randomOrder([...new Set(translations.filter(v=>typeof v==='string'&&v.trim()&&v!==correct))]).slice(0,2)];
 randomOrder(alternatives).forEach(answer=>{
  const button=el('button',answer,'integrated-answer');button.type='button';button.lang='ru';
  button.disabled=dialogueUnderstood;
  button.onclick=()=>{
   if(dialogueUnderstood)return;
   const good=answer===correct;
   rememberPractice('dialogue',good,prompt,correct,alternatives,correct);
   if(good){
    dialogueUnderstood=true;saveCheckpoint();
    // After assessment, restore bilingual lines for revision.
    translationsOnScreen.forEach(node=>{node.hidden=false;});
    review.hidden=true;
    choices.querySelectorAll('button').forEach(b=>{
     b.disabled=true;b.classList.toggle('right',b.textContent===correct);
    });
    feedback.textContent='✓ Верно! Значение венгерской реплики определено правильно.';
    if(step===2)stepButton.disabled=!canAdvance();
   }else{
    button.disabled=true;button.classList.add('wrong');
    button.setAttribute('aria-pressed','true');
    feedback.textContent='Пока неверно. Прочитайте или прослушайте реплику ещё раз и попробуйте другой перевод.';
   }
  };choices.append(button);
 });
}

// Optional topic links: one canonical copy of every reading and dialogue.
const linkedTopics={"A1:1":[["Знакомство","Bemutatkozás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=0"]],"A1:6":[["Знакомство","Bemutatkozás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=0"]],"A1:8":[["Знакомство","Bemutatkozás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=0"]],"A1:9":[["Знакомство","Bemutatkozás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=0"]],"A1:11":[["Знакомство","Bemutatkozás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=0"]],"A1:2":[["Семья","Család","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=1"]],"A1:12":[["Семья","Család","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=1"]],"A1:3":[["Жильё","Lakás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=4"]],"A1:7":[["Жильё","Lakás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=4"]],"A1:16":[["Жильё","Lakás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=4"]],"A1:17":[["Жильё","Lakás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=4"]],"A1:18":[["Жильё","Lakás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=4"]],"A1:19":[["Жильё","Lakás","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=4"]],"A1:13":[["Работа","Munka","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=2"]],"A1:5":[["Работа","Munka","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=2"]],"A1:20":[["Работа","Munka","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=2"]],"A1:22":[["Работа","Munka","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=2"]],"A1:43":[["Работа","Munka","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=2"],["В гостях на Рождество","Vendégség karácsonykor","elo-magyar-a1-parbeszedek.html?tema=a1-3"],["Раньше и сейчас","Régen és most","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=6"],["Венгерские традиции","Magyar szokások","magyar-szokasok.html?level=A1"]],"A1:15":[["Досуг","Szabadidő","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=3"]],"A1:21":[["Досуг","Szabadidő","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=3"]],"A1:32":[["Досуг","Szabadidő","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=3"]],"A1:35":[["Досуг","Szabadidő","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=3"],["В гостях на Рождество","Vendégség karácsonykor","elo-magyar-a1-parbeszedek.html?tema=a1-3"]],"A1:33":[["Умения","Képességek","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=5"]],"A1:4":[["Покупки для рождественского ужина","Karácsonyi menü – a boltban","elo-magyar-a1-parbeszedek.html?tema=a1-1"]],"A1:23":[["Покупки для рождественского ужина","Karácsonyi menü – a boltban","elo-magyar-a1-parbeszedek.html?tema=a1-1"],["Покупка подарков","Ajándékvásárlás","elo-magyar-a1-parbeszedek.html?tema=a1-2"]],"A1:24":[["Покупки для рождественского ужина","Karácsonyi menü – a boltban","elo-magyar-a1-parbeszedek.html?tema=a1-1"],["Покупка подарков","Ajándékvásárlás","elo-magyar-a1-parbeszedek.html?tema=a1-2"],["Заказ в пекарне","Pékségi szituáció","pekseg.html"]],"A1:25":[["Покупки для рождественского ужина","Karácsonyi menü – a boltban","elo-magyar-a1-parbeszedek.html?tema=a1-1"],["Покупка подарков","Ajándékvásárlás","elo-magyar-a1-parbeszedek.html?tema=a1-2"]],"A1:26":[["Покупки для рождественского ужина","Karácsonyi menü – a boltban","elo-magyar-a1-parbeszedek.html?tema=a1-1"],["Заказ в пекарне","Pékségi szituáció","pekseg.html"]],"A1:27":[["Покупки для рождественского ужина","Karácsonyi menü – a boltban","elo-magyar-a1-parbeszedek.html?tema=a1-1"],["Покупка подарков","Ajándékvásárlás","elo-magyar-a1-parbeszedek.html?tema=a1-2"]],"A1:28":[["Опоздание и транспорт","Késés és közlekedés","elo-magyar-a1-parbeszedek.html?tema=a1-4"]],"A1:29":[["Опоздание и транспорт","Késés és közlekedés","elo-magyar-a1-parbeszedek.html?tema=a1-4"]],"A1:30":[["Опоздание и транспорт","Késés és közlekedés","elo-magyar-a1-parbeszedek.html?tema=a1-4"]],"A1:31":[["Опоздание и транспорт","Késés és közlekedés","elo-magyar-a1-parbeszedek.html?tema=a1-4"]],"A1:44":[["В гостях на Рождество","Vendégség karácsonykor","elo-magyar-a1-parbeszedek.html?tema=a1-3"],["Раньше и сейчас","Régen és most","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=6"],["Венгерские традиции","Magyar szokások","magyar-szokasok.html?level=A1"]],"A1:40":[["Раньше и сейчас","Régen és most","a1-a2-tematikus-olvasmanyok.html?level=A1&tema=6"]],"A2:0":[["Планы путешествия","Utazási tervek","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=11"],["Планы изменились","Megváltozott a terv","a2-b1-uj-helyzetek.html?lecke=15"]],"A2:1":[["Город или деревня?","Város vagy falu?","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=9"],["Выходные за городом","Egy hétvége vidéken","a2-b1-uj-helyzetek.html?lecke=16"]],"A2:2":[["Памятный день","Egy emlékezetes nap","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=7"],["Неожиданная встреча","Egy váratlan találkozás","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=12"],["Жизненный опыт","Élettapasztalatok","a1-a2-tematikus-olvasmanyok.html?level=A2&tema=13"]]};
function renderLinkedTopics(){
 const menu=$('lessonRelatedMaterials');if(!menu)return;
 const list=$('lessonRelatedLinks');if(!list)return;
 const links=linkedTopics[lessonKey()]||[];
 menu.hidden=!links.length;menu.open=false;list.replaceChildren();
 for(const [ru,hu,target] of links){
  const link=el('a');link.href=target;link.append(el('strong',ru),el('small',hu));
  link.addEventListener('click',()=>{try{sessionStorage.setItem('tanmuhely-nav-level',level)}catch(_){}});
  list.append(link);
 }
}
function renderFirstPhrases(){
 const anchor=$('integratedWords')?.closest('details');if(!anchor)return;
 let starter=$('firstLessonPhrases');
 if(!starter){starter=el('details');starter.id='firstLessonPhrases';starter.className='level-word-card';anchor.after(starter);}
 starter.hidden=level!=='A1'||lessonIndex!==0;
 starter.open=false;starter.replaceChildren();
 if(starter.hidden)return;
 starter.append(el('summary','После слов: пять первых фраз'),el('p','Прочитайте и прослушайте по одной фразе. Перевод можно открыть под каждым примером.'));
 const items=[
  ['Szia!','Привет! (неформально)'],
  ['Jó napot kívánok!','Добрый день! (вежливо)'],
  ['Anna vagyok.','Я Анна.'],
  ['Elnézést, nem értem.','Извините, я не понимаю.'],
  ['Kérem, mondja lassabban!','Пожалуйста, скажите медленнее!']
 ];
 const list=el('ol');
 for(const [hu,ru] of items){
  const row=el('li');const line=el('strong',hu);line.lang='hu';
  const pronunciation=el('button','🔊 Слушать');pronunciation.type='button';
  pronunciation.setAttribute('aria-label','Прослушать: '+hu);
  const status=el('p');status.setAttribute('role','status');
  pronunciation.onclick=()=>{
   const speech=window.TanuloTTS;
   if(!speech||!window.SpeechSynthesisUtterance){status.textContent='Озвучивание недоступно.';return;}
   const u=new SpeechSynthesisUtterance(hu);u.lang='hu-HU';u.rate=.85;u.allowLegacyVoice=true;
   u.onend=()=>{status.textContent='';};
   u.onerror=()=>{status.textContent='Воспроизведение не удалось.';};
   status.textContent=speech.speak(u)?'':'Нет записи или венгерского голоса на этом устройстве.';
  };
  const reveal=el('details');reveal.append(el('summary','Перевод'),el('p',ru));
  row.append(line,reveal,pronunciation,status);list.append(row);
 }
 starter.append(list);
}
function render(){resetLessonCompletion();window.TanuloVoiceCompareReset?.();$('integratedAdvanceAdvice').hidden=true;note('');const l=lesson();reviewPreviousErrors();renderTransferBridge();
 renderLinkedTopics();
 renderFirstPhrases();
 const shortPractice=$('integratedShortPractice');
 if(shortPractice){shortPractice.hidden=level!=='A1';if(level==='A1')shortPractice.href='a1-lesson-practice.html?lesson='+(lessonIndex+1);}

const conversation=level==='A1'?window.TanmuhelyA1Conversations?.[lessonIndex]:null;
 const listeningButton=$('lessonListenOnly');
 listeningButton.hidden=!conversation||!window.TanmuhelyListening.items.some(item=>item.id===conversation.id);
 if(!listeningButton.hidden)listeningButton.onclick=()=>window.TanmuhelyListening.open(conversation.id);
 const practiceButton=$('lessonConversation');
 practiceButton.hidden=!conversation;
 if(conversation){
  practiceButton.textContent='Разыграть диалог · '+conversation.title;
  practiceButton.onclick=()=>window.TanmuhelyConversation.open(lessonIndex);
 }
const prerequisite=$('lessonPrerequisite');
if(prerequisite){
 const bridges={
  0:'Основа из A1: приветствия, разговор о сегодняшнем и завтрашнем дне, простые вопросы (уроки 2, 6, 7). Теперь учимся говорить о планах и задавать более развёрнутые вопросы.',
  1:'Основа из A1: дом, квартира, вопрос hol? и суффиксы -ban/-ben (уроки 4 и 8). Теперь различаем «куда?», «где?» и «откуда?».',
  2:'Основа из A1: настоящее время tanulok, olvasok, dolgozom и слова ma, holnap (урок 6). Теперь сравниваем настоящее и прошедшее время.'
 };
 prerequisite.hidden=level!=='A2';
 prerequisite.textContent=level==='A2'?'Связь с A1 / Kapcsolat az A1 szinttel. '+(l.bridge||bridges[lessonIndex]):'';
}$('integratedLessonLevel').textContent=level;$('integratedLessonCounter').textContent='Урок '+(lessonIndex+1)+' из '+courses[level].length;$('integratedLessonHeading').textContent=l.title;$('integratedLessonSelect').replaceChildren();courses[level].forEach((x,i)=>{const finished=read(KEY).completed?.[level+':'+i];const pct=finished&&Number.isFinite(finished.bestScore)&&Number.isFinite(finished.bestMax)&&finished.bestMax>0&&(level==='A1'||level==='A2')?Math.round(finished.bestScore/finished.bestMax*100):finished&&Number.isFinite(finished.score)&&Number.isFinite(finished.max)&&finished.max>0?Math.round(finished.score/finished.max*100):null;const mark=pct===null?(finished?'◔ ':''):pct>=90?'✓ ':'◔ ';const suffix=pct===null?'':' · '+pct+'%';const o=el('option',mark+(i+1)+'. '+x.title+suffix);o.value=String(i);$('integratedLessonSelect').append(o)});$('integratedLessonSelect').value=String(lessonIndex);$('integratedLessonPrev').disabled=lessonIndex===0;$('integratedLessonForward').disabled=lessonIndex>=courses[level].length-1;$('integratedLessonChoiceHint').textContent='Урок '+(lessonIndex+1)+' из '+courses[level].length+'. ✓ — лучший результат от 90%; ◔ — выполнено, но стоит повторить. Любой урок доступен сразу.';placeReadingAfterTeaching();renderVisual();renderMotion();resetVideo();renderReading();window.TanmuhelyRenderA1LongReadings?.(level,lessonIndex);renderWords();renderGrammarExamples();window.TanmuhelyRenderErrorCards?.(level,lessonIndex);resetGame();const grammar=$('integratedGrammar');grammar.replaceChildren();grammar.append(el('strong',l.grammar[0]));const focus=level==='A1'?window.TanmuhelyA1GrammarFocus?.[lessonIndex]:null;if(focus){const short=el('p',focus);short.id='a1GrammarFocus';const detail=el('details');detail.id='a1GrammarDetails';detail.append(el('summary','Подробное объяснение и дополнительные формы'),el('p',l.grammar[1]),el('p',l.grammar[2]));grammar.append(short,detail)}else grammar.append(el('p',l.grammar[1]),el('p',l.grammar[2]));const dialog=$('integratedDialogue');dialog.replaceChildren();for(const [i,line] of l.dialogue.entries()){const row=el('div',undefined,'integrated-dialogue-line');const words=el('div',undefined,'lesson-dialogue-text');const speakerLabel=level==='A1'?(i%2===0?'Собеседник A':'Собеседник B'):(i%2===0?'Анна':'Петер');
 const speaker=el('small',speakerLabel,'lesson-speaker');
 speaker.lang='ru';
 words.append(speaker);
 const translatedLine=currentDialogueTranslations()[i];
 for(const [hu,ru] of dialogueStudyPairs(line,translatedLine)){
  const source=el('p',hu);source.lang='hu';words.append(source);const linePlay=el('button','🔊 Прослушать');linePlay.type='button';linePlay.setAttribute('aria-label','Прослушать: '+hu);linePlay.onclick=()=>{spokenTargetIndex=i;spokenTargetSentence=hu;const played=say(hu);$('integratedDialogueFeedback').textContent=played?'Женский голос ElevenLabs. Прослушайте и повторите: '+hu:'Женская запись ElevenLabs ещё недоступна.';note('Для проверки нажмите микрофон или отметьте, что повторили вслух.')};words.append(linePlay);
  if(!ru)continue;
  const disclosure=el('details',undefined,'course-inline-translation');
  const summary=el('summary','Показать перевод');
  const translation=el('p',ru);translation.lang='ru';
  disclosure.append(summary,translation);words.append(disclosure);
 }
 row.append(words);dialog.append(row)}window.TanmuhelyRenderA2Roleplay?.(dialog,level==='A2'?window.A2Units?.[lessonIndex-3]?.id:null);cardIndex=0;writeIndex=0;writingMisses=0;correctWriting=new Set();testIndex=0;testCorrect=0;hasAnswered=false;testCompleted=false;flashcardsOpened=false;grammarReviewed=false;dialoguePractised=false;dialogueUnderstood=false;spokenTargetIndex=0;spokenTargetSentence='';flippedWords=new Set();checkedBatches=new Set();resetCardCheck();quizMisses=[];testOrder=randomOrder(rows().map((_,i)=>i));restoreCheckpoint();cardIndex=resumeWordCard();grammarQuestion();renderDialogueUnderstanding();renderA2Listening();resumeQuiz();sentencePractice(true);$('integratedFlashcard').hidden=false;card(savedCardIndex()===cardIndex&&checkpoint().cardResume?.revealed===true);spelling(true);composition();test();stageView();renderGameRecommendation(testCompleted)}
function validStep(value){
 const number=Number(value);
 return Number.isInteger(number)&&number>=0&&number<steps.length?number:0;
}
function routePosition(courseLevel,state){
 const saved=state[courseLevel];
 let index=Number(saved?.lessonIndex);
 if(!Number.isInteger(index)||index<0)index=0;
 // Older A1 routes predate the introductory unit. Previewing never migrates a save.
 if(courseLevel==='A1'&&index>0&&!state.migratedFirstUnit20261121)index++;
 index=Math.min(index,courses[courseLevel].length-1);
 return {index,step:validStep(state[stageKeys[courseLevel]]?.[index]??saved?.step),started:!!saved};
}
function overview(courseLevel){
 if(!courses[courseLevel])return null;
 const state=read(KEY);
 const route=routePosition(courseLevel,state);
 const lessons=courses[courseLevel].map((unit,index)=>({
  title:unit.title,completed:!!state.completed?.[courseLevel+':'+index]
 }));
 let stageName=stepsRu[route.step];
 if(courseLevel==='A1'&&route.started&&route.step===0){
  const progress=read(checkpointKey)['A1:'+route.index];
  if(progress?.a1CheckedBatches?.includes(0)&&!progress.a1CheckedBatches.includes(1))stageName+=' · блок 2 из 2';
 }
 return {...route,stageName,lessons};
}
function guidedOverview(courseLevel){
 const view=overview(courseLevel);
 if(!view||!window.CourseLinear)return view;
 const state=read(KEY);
 const route=CourseLinear.position(state,courseLevel,view.index,view.lessons.length);
 const s=validStep(state[stageKeys[courseLevel]]?.[route.index]??(route.index===view.index?view.step:0));
 return {...view,...route,step:s,started:route.enrolled||view.started,stageName:route.index===view.index&&s===view.step?view.stageName:stepsRu[s]};
}
function guidedUI(){
 const badge=$('guidedGateLabel'), retry=$('guidedRetry');
 if(badge)badge.hidden=!guided;
 if(retry)retry.hidden=!(guided&&step===5&&testCompleted&&!CourseLinear.pass(testCorrect,Math.min(10,rows().length)));
 const select=$('integratedLessonSelect'), forward=$('integratedLessonForward');
 if(!select||!forward)return;
 const unlocked=guided?guidedOverview(level)?.frontier:Infinity;
 const label=document.querySelector('label[for="integratedLessonSelect"]');
 if(label)label.textContent=guided?'Доступные уроки маршрута':'Любой урок доступен для свободной практики';

 Array.from(select.options).forEach((option,i)=>{option.disabled=i>unlocked;});
 forward.disabled=lessonIndex+1>unlocked || lessonIndex+1>=courses[level].length;
}
function open(mode,targetIndex){
 level=document.querySelector('.welcome .level.active')?.dataset.level||'A1';
 if(!courses[level]){
  if(mode==='words')document.querySelector('[data-hub-view="cards"]')?.click();
  else if(level==='B1'||level==='B2')location.assign(level.toLowerCase()+'.html');
  return;
 }
 const state=read(KEY),route=routePosition(level,state);
 guided=mode==='guided'&&!!window.CourseLinear;
 // A free A1/A2 visit can update the bookmark, but must not move the guided frontier.
 if((level==='A1'||level==='A2')&&mode==='resume'&&Number.isInteger(targetIndex)&&window.CourseLinear&&!state.guidedPath?.[level]){
  CourseLinear.enter(state,level,route.index,courses[level].length);
  writeLesson(KEY,null,state);
 }
 if(guided){
  const path=CourseLinear.enter(state,level,route.index,courses[level].length);
  writeLesson(KEY,null,state);
  targetIndex=Number.isInteger(targetIndex)&&targetIndex>=0&&targetIndex<=path.frontier&&targetIndex<courses[level].length?targetIndex:path.index;
 }
 lessonIndex=route.index;
 step=route.step;
 if(Number.isInteger(targetIndex)&&targetIndex>=0&&targetIndex<courses[level].length&&targetIndex!==lessonIndex){
  if(route.started)save();
  lessonIndex=targetIndex;
  step=validStep(state[stageKeys[level]]?.[targetIndex]);
 }
 if(mode==='grammar')step=1;
 if(mode==='words')step=0;
 else save();
 root.classList.remove('study-menu','study-active','study-coach','study-online','study-exam','study-daily');
 root.classList.add('study-book');hub.hidden=true;view.hidden=false;back.hidden=false;
 $('lessonMenu').open=false;
 if($('annaLesson'))$('annaLesson').open=false;
 render();
 $('integratedLessonHeading').focus({preventScroll:true});
 view.scrollIntoView({block:'start'});
}
window.TanuloWorkbook={overview,guidedOverview,openLesson:index=>open('resume',index),openGuided:index=>open('guided',index)};
let stepButton=$('integratedStepNext');if(!stepButton){stepButton=el('button','Следующий шаг →','lesson-primary');stepButton.type='button';stepButton.id='integratedStepNext';view.insertBefore(stepButton,$('lessonWords'))}
const nextHint=el('p','','lesson-step-status');
nextHint.id='integratedNextStepHint';
nextHint.style.cssText='margin:.15rem 0 .65rem;font-size:.95rem;line-height:1.45;color:#294c3c';
nextHint.setAttribute('role','status');
nextHint.setAttribute('aria-live','polite');
stepButton.before(nextHint);
stepButton.setAttribute('aria-describedby',nextHint.id);
stepButton.onclick=moveNext;
const retryGate=$('guidedRetry');
if(retryGate)retryGate.onclick=()=>{
 if(!guided||step!==5||!testCompleted)return;
 testIndex=0;testCorrect=0;hasAnswered=false;testCompleted=false;quizAnswers=[];quizChoices={};quizAttemptId=newQuizAttempt();quizMisses=[];
 testOrder=initialTestOrder();
 persistQuiz(true);retryGate.hidden=true;stepButton.disabled=true;test();guidedUI();
 if(level==='A2'&&!requiredCardsSeen()){stageView();return;}
 persistQuiz();
 $('integratedQuestion').querySelector('button')?.focus();note('Новая попытка. Остальные части урока сохранены.');
};

if(annaLessonPanel&&typeof MutationObserver==='function'){
 new MutationObserver(()=>{
  renderNextStepHint();
  renderMicroTask();
  if(annaLessonPanel.open&&!annaLessonPanel.hidden)renderAnnaLesson();
 }).observe(stepButton,{attributes:true,attributeFilter:['disabled','hidden']});
}
$('integratedPreviousStep').onclick=()=>{if(step>0){window.TanuloTTS?.cancel?.();step--;save();stageView();note('Вы вернулись к предыдущему шагу. Уже проверенные ответы сохранены.') }};

$('integratedQuickSections')?.querySelectorAll('[data-preview-section]').forEach(button=>{
 button.addEventListener('click',()=>{
  if(level!=='A1')return;
  const target=button.dataset.previewSection;
  if(!['lessonWords','lessonGrammar','lessonDialogue','lessonComposition'].includes(target))return;
  steps.forEach(id=>$(id).hidden=id!==target);
  $('integratedStepNext').hidden=true;
  renderNextStepHint();
  $('integratedPreviousStep').hidden=true;
  document.querySelectorAll('.lesson-sections a').forEach(a=>a.hidden=true);
  $('integratedQuickSections').querySelectorAll('[data-preview-section]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  $('integratedQuickReturn').hidden=false;
  $('integratedQuickHint').textContent='Это только просмотр материала. Ваш сохранённый этап: '+stepsRu[step]+'.';
  $(target).scrollIntoView({block:'start',behavior:'instant'});
 });
});
$('integratedQuickReturn')?.addEventListener('click',()=>stageView());

$('lessonsPrimary')?.addEventListener('click',()=>open('resume'));$('lessonsVocabulary')?.addEventListener('click',()=>open('words'));
function completedScore(index){return read(KEY).completed?.[level+':'+index]}
function reviewAdvice(targetIndex){
 if(targetIndex<=0)return '';
 const prev=completedScore(targetIndex-1);
 if(!prev)return '';
 if(!Number.isFinite(prev.max)||prev.max<=0)return 'Для предыдущего урока нет проверенного результата. Перед продолжением рекомендуем повторить материал.';
 const percent=Math.round(((level==='A1'||level==='A2')&&Number.isFinite(prev.bestScore)&&Number.isFinite(prev.bestMax)&&prev.bestMax>0?prev.bestScore/prev.bestMax:prev.score/prev.max)*100);
 if(percent>=90)return '';
 const errors=(prev.errors||[]).slice(0,5);
 return 'Результат предыдущего урока — '+percent+'%. Рекомендуем повторить материал'+(errors.length?', особенно: '+errors.join(', '):'')+'. Это рекомендация, а не ограничение.';
}
function confirmLessonChange(targetIndex){
 // A learner may enter ANY lesson directly. Prerequisite review is advisory only.
 if(!Number.isInteger(targetIndex)||targetIndex<0||targetIndex>=courses[level].length)return;
 if(guided&&targetIndex>guidedOverview(level).frontier){
  $('integratedLessonSelect').value=String(lessonIndex);
  note('Сначала завершите проверку слов в текущем уроке маршрута.');return;
 }
 if(targetIndex===lessonIndex){$('integratedAdvanceAdvice').hidden=true;return;}
 window.TanuloTTS?.cancel?.();
 const advice=reviewAdvice(targetIndex);
 // Save the current lesson before changing the selected lesson.
 // Older progress (without a per-lesson map) stays readable.
 save();
 const prior=read(KEY);
 const restored=prior[stageKeys[level]]?.[targetIndex];
 lessonIndex=targetIndex;
 step=validStep(restored);
 save();
 render();
 const box=$('integratedAdvanceAdvice');
 box.replaceChildren();
 if(advice){
  box.append(el('strong','Необязательное повторение'),el('p',advice));
  const dismiss=el('button','Продолжить выбранный урок');
  dismiss.type='button';
  dismiss.onclick=()=>{box.hidden=true};
  box.append(dismiss);
  box.hidden=false;
 }else box.hidden=true;
 note('Урок '+(lessonIndex+1)+' открыт. '+(step>0?'Восстановлен ваш этап: '+stepsRu[step]+'.':'Начните с первого этапа или откройте материалы для просмотра.')+ (guided?'':' Предыдущие уроки проходить необязательно.'));
}
$('integratedLessonSelect').addEventListener('change',e=>{
 const target=Number(e.target.value);
 confirmLessonChange(target);
});
$('integratedLessonPrev').addEventListener('click',()=>confirmLessonChange(lessonIndex-1));
$('integratedLessonForward').addEventListener('click',()=>confirmLessonChange(lessonIndex+1));
$('a1PackPause').onclick=()=>document.querySelector('.landing-back')?.click();
$('integratedFlashcardOpen').onclick=()=>{window.TanuloTTS?.cancel?.();cardIndex=0;card();saveCheckpoint();$('integratedFlashcard').hidden=false;note('Повторите карточки. Уже открытые переводы сохраняются в прогрессе урока.')};
$('integratedCardFlip').onclick=()=>{const node=$('integratedCardRussian');node.hidden=!node.hidden;const example=$('a1CardExample');if(example){example.hidden=level!=='A1'||node.hidden;if(example.hidden)example.open=false;}$('integratedCardFlip').setAttribute('aria-expanded',String(!node.hidden));if(!node.hidden){flippedWords.add(cardIndex);if(step===0&&canAdvance())stepButton.disabled=false;const count=[...flippedWords].filter(i=>i<requiredCardCount()).length;note(level==='A1'&&canAdvance()?'✓ Два блока изучены и проверены. Можно перейти к правилу.':'Открыто переводов: '+count+' / '+requiredCardCount()+(level==='A1'?' · после пяти слов ответьте на два коротких вопроса.':'.'));updateCardProgress()} $('integratedCardFlip').textContent=node.hidden?'Показать перевод':'Скрыть перевод';saveCheckpoint()};
function nextCardIndex(){
 const total=rows().length;
 if(level!=='A1'){
  const pending=cardChunks().find(([first,last])=>blockSeen(first,last)<last-first);
  if(!pending)return(cardIndex+1)%total;
  const [first,last]=pending;
  const unseen=[...Array(last-first).keys()].map(i=>first+i).filter(i=>!flippedWords.has(i));
  return unseen.find(i=>i>cardIndex)??unseen[0];
 }
 const chunks=cardChunks(),locked=chunks.findIndex((_,i)=>!checkedBatches.has(i));
 if(locked<0)return(cardIndex+1)%total;
 const [first,last]=chunks[locked];
 if(cardIndex<first)return Math.min(cardIndex+1,first);
 if(cardIndex>=last)return first;
 return cardIndex+1<last?cardIndex+1:first;
}
$('workshopBlockCheckJump').onclick=()=>{
 const panel=$('a1CardCheckpoint');
 if(level!=='A1'||!panel||panel.hidden)return;
 panel.querySelector('button:not(:disabled)')?.focus({preventScroll:true});
 panel.scrollIntoView({block:'start',behavior:'instant'});
};
$('integratedCardNext').onclick=()=>{const next=nextCardIndex();if(next!==cardIndex)window.TanuloTTS?.cancel?.();cardIndex=next;card();saveCheckpoint()};
$('integratedCardSpeak').onclick=()=>say(rows()[cardIndex%rows().length].hu);
const grammarLinks={
 'A1:0':'A magyar magánhangzók',
 'A1:1':'A létige: vagyok, vagy, van',
 'A1:2':'Szótő és toldalék: hogyan épül fel egy szó?',
 'A1:3':'Magánhangzó-harmónia: -ban/-ben',
 'A1:4':'Szótő és toldalék: hogyan épül fel egy szó?',
 'A1:5':'Határozatlan igeragozás – jelen idő',
 'A1:6':'Ki cselekszik? Alany, ige és tárgy',
 'A1:7':'Magánhangzó-harmónia: -ban/-ben',
 'A2:0':'Határozatlan igeragozás – jelen idő',
 'A2:1':'Hová? Hol? Honnan?',
 'A2:2':'A múlt idő alapjai'
};
$('lessonReviewListen').onclick=()=>{const item=reviewItems[reviewPosition];if(item)say(item.hu)};
$('lessonReviewCheck').onclick=()=>{
 const item=reviewItems[reviewPosition];if(!item)return;
 const received=norm($('lessonReviewInput').value),expected=norm(item.hu);
 if(!received){$('lessonReviewFeedback').textContent='Введите слово для проверки.';return}
 if(received===expected){
   item.corrected=true;saveReviewedError(item.hu);
   $('lessonReviewFeedback').textContent='✓ Правильно: '+item.hu+' — '+item.ru+'.';
 }else{
   const unaccented=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
   $('lessonReviewFeedback').textContent=(unaccented(received)===unaccented(expected)?'Проверьте долготу гласных. ':'Слово пока написано неверно. ')+'Правильно: '+item.hu+'. Попробуйте ещё раз.';
 }
 $('lessonReviewStatus').textContent='Повторено верно: '+reviewItems.filter(x=>x.corrected).length+' / '+reviewItems.length;
};
$('lessonReviewNext').onclick=()=>{if(!reviewItems.length)return;reviewPosition=(reviewPosition+1)%reviewItems.length;showReview()};
$('lessonReviewInput').addEventListener('keydown',event=>{if(event.key==='Enter'){$('lessonReviewCheck').click();event.preventDefault()}});
$('integratedGrammarMore').onclick=()=>{
 const topic=grammarLinks[lessonKey()];
 const grammarLevel=lessonKey()==='A2:0'?'A1':level;
 const params=new URLSearchParams({level:grammarLevel,from:'workbook',returnLevel:level,returnLesson:String(lessonIndex)});
 if(topic)params.set('topic',topic);
 location.href='nyelvtan.html?'+params.toString();
};
/* A nyelvtani állomás teljesítését a példára épülő helyes válasz igazolja. */
const dialogueLines=()=>lesson().dialogue;
$('integratedDialogueRepeat').onclick=()=>{dialoguePractised=true;saveCheckpoint();if(step===2)stepButton.disabled=!canAdvance();$('integratedDialogueFeedback').textContent=level==='A1'?'Повторение отмечено по вашей самооценке, произношение автоматически не проверено. Для продолжения правильно выберите перевод венгерской реплики.':'Повторение отмечено по вашей самооценке. Произношение автоматически не проверялось.';};
$('integratedDialogueMic').onclick=()=>{
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Recognition){$('integratedDialogueFeedback').textContent='В этом браузере распознавание речи недоступно. Повторите фразу вслух, затем нажмите «Я повторил(а) вслух».';return}
 try{
   const rec=new Recognition();rec.lang='hu-HU';rec.interimResults=false;rec.maxAlternatives=1;
   const target=spokenTargetSentence||dialogueLines()[spokenTargetIndex%dialogueLines().length];
   $('integratedDialogueFeedback').textContent='Произнесите: '+target;
   rec.onresult=e=>{
     const heard=e.results?.[0]?.[0]?.transcript||'';
     const simplified=v=>norm(v).replace(/[,.!?]/g,'');
     const exact=simplified(heard)===simplified(target);
     $('integratedDialogueFeedback').textContent='Распознано: «'+heard+'». Образец: «'+target+'». '+(exact?'✓ Совпадает с образцом.':'Возможны другие верные ответы. Самопроверка: если смысл передан, нажмите «Я повторил(а) вслух». Произношение не оценивается.');
     if(exact){dialoguePractised=true;saveCheckpoint();if(step===2)stepButton.disabled=!canAdvance()}
   };
   rec.onerror=e=>{$('integratedDialogueFeedback').textContent=e.error==='not-allowed'?'Разрешите использование микрофона.':'Не удалось распознать речь. Повторите вслух или используйте кнопку самооценки.'};
   rec.start();
 }catch(_){$('integratedDialogueFeedback').textContent='Микрофон недоступен. Повторите вслух и используйте самооценку.'}
};
$('integratedSpeakPractice').onclick=()=>location.href=level.toLowerCase()+'.html#spokenDialogue';
$('integratedWritingListen').onclick=()=>say(rows()[writeIndex%rows().length].hu);
$('integratedWritingCheck').onclick=()=>{spellingCheck();sentencePractice();if(canAdvance()){stepButton.disabled=false;note('✓ Условия письма выполнены. Можно продолжать.')}else{stepButton.disabled=true;note('Правильно записано '+correctWriting.size+' слов. В первом уроке среди них должны быть хотя бы два слова с долгой гласной (например metró, rádió, banán).')}};
$('integratedWritingNext').onclick=()=>{window.TanuloTTS?.cancel?.();writeIndex=(writeIndex+1)%rows().length;spelling();saveCheckpoint()};
$('integratedWritingInput').addEventListener('input',saveCheckpoint);
$('integratedCompositionSave').onclick=saveComposition;
$('integratedCompositionCheck').onclick=checkComposition;
$('integratedCompositionText').addEventListener('input',()=>{compositionChecked=false;const saved=saveComposition();if(step===4)stepButton.disabled=true;$('integratedCompositionFeedback').textContent=saved?'Черновик сохранён на этом устройстве. Проверьте текст ещё раз.':'Не удалось сохранить черновик. Повторите сохранение или скачайте аварийную копию.';});
$('integratedNextQuestion').onclick=()=>{if(isPending(quizKey,lessonKey())){flushLessonWrites();if(isPending(quizKey,lessonKey()))return;}if(testIndex+1>=Math.min(10,rows().length)){testCompleted=true;persistQuiz();showQuizResult();note(guided&&!CourseLinear.pass(testCorrect,Math.min(10,rows().length))?'Следующий урок пока закрыт. Можно повторить проверку.':'Проверка завершена.');return}testIndex++;hasAnswered=false;test();persistQuiz();stepButton.disabled=true};
$('integratedNextLesson').onclick=()=>confirmLessonChange(Math.min(courses[level].length-1,lessonIndex+1));
$('integratedAllWords').onclick=()=>{root.classList.remove('study-book');view.hidden=true;document.querySelector('.tab[data-view="list"]')?.click();root.classList.add('study-active')};
const accentBox=$('integratedAccentKeys');for(const letter of 'áéíóöőúüű'){const b=el('button',letter);b.type='button';b.onclick=()=>{const input=$('integratedWritingInput');const start=input.selectionStart??input.value.length,end=input.selectionEnd??start;input.value=input.value.slice(0,start)+letter+input.value.slice(end);input.focus();input.setSelectionRange(start+1,start+1);saveCheckpoint()};accentBox.append(b)}
back.addEventListener('click',()=>{window.TanuloTTS?.cancel?.();resetLessonCompletion();view.hidden=true;root.classList.remove('study-book')});
/* Non-destructive review deep links: ?review=1&level=A1&lesson=1&section=dialogue
   Unlike the older workbook=1 route, this does NOT overwrite saved lesson progress. */
const reviewParams=new URLSearchParams(location.search);
if(reviewParams.get('review')==='1'){
  const requestedLevel=reviewParams.get('level');
  const lessonRaw=reviewParams.get('lesson');
  const requestedLesson=lessonRaw===null?NaN:Number(lessonRaw);
  const sectionName=reviewParams.get('section')||'words';
  const reviewSteps={words:0,grammar:1,dialogue:2,writing:3,composition:4,exercise:5};
  if(['A1','A2'].includes(requestedLevel)&&
     Number.isInteger(requestedLesson)&&
     requestedLesson>=0&&requestedLesson<courses[requestedLevel].length&&
     Object.prototype.hasOwnProperty.call(reviewSteps,sectionName)){
    document.querySelector('.welcome .level[data-level="'+requestedLevel+'"]')?.click();
    level=requestedLevel;
    lessonIndex=requestedLesson;
    step=reviewSteps[sectionName];
    root.classList.remove('study-menu','study-active','study-coach','study-online','study-exam','study-daily');
    root.classList.add('study-book');
    hub.hidden=true;view.hidden=false;back.hidden=false;
    render();
    const part=$(steps[step]);
    const selectedScene=reviewParams.get('scene');
    const scene=level==='A2'&&sectionName==='dialogue'?part?.querySelector('[data-a2-roleplay]'):null;
    if(scene&&scene.dataset.a2Roleplay===selectedScene){
      scene.open=true;
      const backToScenes=el('a','← К списку ситуаций A2');
      backToScenes.href='tanulasi-terkep.html?level=A2#a2-roleplays-title';
      const footer=el('p');footer.append(backToScenes);scene.append(footer);
      requestAnimationFrame(()=>{
        scene.scrollIntoView({block:'start'});
        scene.querySelector(':scope > summary')?.focus({preventScroll:true});
      });
    }else requestAnimationFrame(()=>part?.scrollIntoView({block:'start'}));
  }
}
if(reviewParams.get('workbook')==='1'&&reviewParams.get('review')!=='1'){
 const requestedLevel=reviewParams.get('level');
 const raw=reviewParams.get('lesson');
 const requestedLesson=raw===null?NaN:Number(raw);
 if(['A1','A2'].includes(requestedLevel)&&Number.isInteger(requestedLesson)&&
    requestedLesson>=0&&requestedLesson<courses[requestedLevel].length){
  document.querySelector('.welcome .level[data-level="'+requestedLevel+'"]')?.click();
  open('grammar',requestedLesson);
 }
}
})();
