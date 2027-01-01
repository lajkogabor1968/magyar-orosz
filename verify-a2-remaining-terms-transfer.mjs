import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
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
const prompts={
  "train": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что вы записаны к парикмахеру на 8:45 (без пятнадцати девять), и скажите попутчику, что осталось полчаса. Сверьтесь с грамматическими моделями урока 5.",
  "travel-personal": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, скажите, что хотите осмотреть квартиру, и опишите, что находится над окном и на полу. Сверьтесь с грамматическими моделями урока 16.",
  "sports": "Короткая проверка памяти (по желанию, без оценки): прежде чем смотреть на примеры, расскажите, пробовали ли вы верховую езду и какой отдых вам нравится. Сверьтесь с грамматическими моделями урока 24."
};
assert.equal(Object.keys(expected).length,15);
let count=0;
for(const [id,{tail,rows}] of Object.entries(expected)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u);
 assert.deepEqual(u.lesson.grammarTable.slice(-tail-rows.length,-tail),rows);
 count+=rows.length;
 for(const row of rows){assert.equal(row.length,3);assert.match(row[1],/[А-Яа-яЁё]/u);assert.match(row[2],/[А-Яа-яЁё]/u)}
}
assert.equal(count,28);
assert.equal(Object.keys(prompts).length,3);
for(const [id,prompt] of Object.entries(prompts)){
 const u=data.A2Units.find(x=>x.id===id);assert.ok(u.lesson.composition[1].endsWith(' '+prompt));assert.match(prompt,/по желанию, без оценки.*прежде чем смотреть на примеры/);
}
if(process.env.A2_REMAINING_BASE){
 const prev=load(process.env.A2_REMAINING_BASE);
 for(const [id,{tail,rows}] of Object.entries(expected))data.A2Units.find(u=>u.id===id).lesson.grammarTable.splice(-tail-rows.length,rows.length);
 for(const [id,prompt] of Object.entries(prompts)){
  const u=data.A2Units.find(x=>x.id===id);u.lesson.composition[1]=u.lesson.composition[1].slice(0,-(' '+prompt).length);
 }
 assert.deepEqual(data,prev,'Only twenty-eight new models and three RU recall prompts may differ');
}
console.log('PASS: twenty-eight new models, three earlier-to-later recall prompts, full prior data invariant.');
