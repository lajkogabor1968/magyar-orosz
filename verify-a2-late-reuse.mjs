import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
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
const prompt="Альтернативная проверка памяти (по желанию, без оценки): вместо предыдущего дополнительного задания, прежде чем смотреть на примеры, оставьте короткое сообщение другу. Скажите, где сесть в автобус и где выйти: он едет от вокзала до конечной остановки. Сравните с грамматическими моделями урока 25. Допустимы разные правильные ответы.";
assert.equal(Object.keys(expected).length,11);
for(const [id,rows] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-2),rows);
 assert.equal(rows.length,2);
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
const u=data.A2Units.find(x=>x.id==='phone-message');
assert.ok(u.lesson.composition[1].endsWith(' '+prompt));
assert.match(prompt,/по желанию, без оценки.*вместо предыдущего дополнительного задания/);
if(process.env.A2_LATE_BASE){
 const prev=load(process.env.A2_LATE_BASE);
 for(const id of Object.keys(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-2);
 u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 assert.deepEqual(data,prev,'Only new optional model rows and alternative RU recall prompt may differ');
}
console.log('PASS: 22 new optional models, alternative phone recall and full prior data invariant.');
