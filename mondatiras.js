(() => {
"use strict";
const rows = [
  {
    "id": "coffee",
    "level": "A1",
    "goal": "Могу вежливо заказать кофе.",
    "prompt": "В кафе закажите один кофе. Напишите короткую вежливую фразу, используя kérek.",
    "hint": "После kérek название напитка отвечает на вопрос «что?».",
    "ok": [
      "Kérek egy kávét.",
      "Egy kávét kérek.",
      "Én egy kávét kérek.",
      "Én kérek egy kávét."
    ],
    "ru": "Мне, пожалуйста, один кофе.",
    "errors": {
      "object": {
        "forms": [
          "Kérek egy kávé",
          "Egy kávé kérek",
          "Kérek kávé",
          "Kérek egy kávéot"
        ],
        "fix": "После kérek нужно дополнение в винительном падеже: kávé → kávét. Здесь не kávé и не kávéot.",
        "a": "kávé"
      },
      "definite": {
        "forms": [
          "Kérem egy kávét",
          "Egy kávét kérem"
        ],
        "fix": "С egy заказываем один, не заранее выбранный кофе: неопределённая форма kérek. Kérem подходит, например, к a kávét («этот кофе»).",
        "a": "kérem"
      }
    }
  },
  {
    "id": "shop",
    "level": "A1",
    "goal": "Могу сказать, куда иду.",
    "prompt": "Скажите: «Я иду в магазин». Используйте bolt и megyek.",
    "hint": "Вопрос «куда?» отличается от вопроса «где?».",
    "ok": [
      "A boltba megyek.",
      "Megyek a boltba.",
      "Én a boltba megyek.",
      "Én megyek a boltba."
    ],
    "ru": "Я иду в магазин.",
    "errors": {
      "location": {
        "forms": [
          "A boltban megyek",
          "Megyek a boltban"
        ],
        "fix": "-ban отвечает на «где?», как в «в магазине». Здесь движение внутрь: boltba («в магазин»).",
        "a": "boltban"
      },
      "source": {
        "forms": [
          "A boltból megyek",
          "Megyek a boltból"
        ],
        "fix": "-ból значит «из». Здесь «в магазин», поэтому нужно -ba: boltba.",
        "a": "boltból"
      }
    }
  },
  {
    "id": "poss",
    "level": "A1",
    "goal": "Могу сказать, что у меня есть.",
    "prompt": "Скажите: «У меня есть билет». Используйте jegy, egy и van.",
    "hint": "В венгерском принадлежность видна по окончанию существительного.",
    "ok": [
      "Van egy jegyem.",
      "Egy jegyem van.",
      "Nekem van egy jegyem.",
      "Van nekem egy jegyem."
    ],
    "ru": "У меня есть билет.",
    "errors": {
      "owner": {
        "forms": [
          "Van egy jegy",
          "Nekem van egy jegy",
          "Van nekem egy jegy"
        ],
        "fix": "Van egy jegy значит «есть билет», без владельца. Чтобы сказать «у меня», добавьте к jegy окончание -em: jegyem.",
        "a": "jegy"
      },
      "missing": {
        "forms": [
          "Nekem egy jegyem",
          "Egy jegyem"
        ],
        "fix": "В этой фразе по-венгерски нужно van: оно передаёт «есть». Окончание -em передаёт «мой».",
        "a": ""
      }
    }
  },
  {
    "id": "read",
    "level": "A2",
    "goal": "Могу сказать, что прочитал(а) конкретное письмо.",
    "prompt": "Ответьте коллеге: «Я прочитал(а) письмо». Используйте elolvas в прошедшем времени и определённый артикль a.",
    "hint": "Письмо известно собеседнику: это влияет на форму глагола.",
    "ok": [
      "Elolvastam a levelet.",
      "A levelet elolvastam.",
      "Én elolvastam a levelet."
    ],
    "ru": "Я прочитал(а) письмо.",
    "errors": {
      "tense": {
        "forms": [
          "Elolvasom a levelet",
          "A levelet elolvasom"
        ],
        "fix": "Elolvasom не сообщает о прошлом. Для уже прочитанного письма нужна форма elolvastam.",
        "a": "elolvasom"
      },
      "object": {
        "forms": [
          "Elolvastam a levél",
          "Elolvastam a levélt",
          "A levél elolvastam"
        ],
        "fix": "Письмо здесь дополнение («что?»). У слова levél меняется и основа: levél → levelet.",
        "a": "levél"
      },
      "person": {
        "forms": [
          "Elolvasta a levelet",
          "A levelet elolvasta"
        ],
        "fix": "Elolvasta значит «он/она прочитал(а)» (или вежливое «Вы»). Для «я» нужна форма elolvastam.",
        "a": "elolvasta"
      }
    }
  },
  {
    "id": "meet",
    "level": "A2",
    "goal": "Могу предложить встречу у вокзала.",
    "prompt": "Предложите: «Давай встретимся у вокзала в шесть». Используйте találkozzunk, állomás и óra.",
    "hint": "«У вокзала» — рядом с ним, а не внутри. Время встречи требует своего окончания.",
    "ok": [
      "Találkozzunk hat órakor az állomásnál.",
      "Találkozzunk az állomásnál hat órakor.",
      "Hat órakor az állomásnál találkozzunk.",
      "Az állomásnál hat órakor találkozzunk.",
      "Hat órakor találkozzunk az állomásnál.",
      "Az állomásnál találkozzunk hat órakor.",
      "Találkozzunk hat órakor a vasútállomásnál.",
      "Találkozzunk a vasútállomásnál hat órakor."
    ],
    "ru": "Давай встретимся у вокзала в шесть.",
    "errors": {
      "location": {
        "forms": [
          "Találkozzunk hat órakor az állomásban",
          "Találkozzunk az állomásban hat órakor"
        ],
        "fix": "-ban означает «внутри». Для встречи «у вокзала, рядом» используйте -nál: állomásnál.",
        "a": "állomásban"
      },
      "time": {
        "forms": [
          "Találkozzunk hat órában az állomásnál",
          "Találkozzunk az állomásnál hat órában",
          "Találkozzunk hat óra az állomásnál"
        ],
        "fix": "Для времени события «в шесть» используется -kor: hat órakor.",
        "a": "óra"
      }
    }
  },
  {
    "id": "change",
    "level": "A2",
    "goal": "Могу написать, что меняю время встречи.",
    "prompt": "Напишите короткое сообщение в поликлинику: «Я хотел(а) бы изменить время приёма». Используйте szeretném, módosítani и időpont.",
    "hint": "Речь о конкретном времени приёма: нужен определённый артикль.",
    "ok": [
      "Szeretném módosítani az időpontot.",
      "Az időpontot szeretném módosítani.",
      "Szeretném az időpontot módosítani.",
      "Módosítani szeretném az időpontot."
    ],
    "ru": "Я хотел(а) бы изменить время приёма.",
    "errors": {
      "definite": {
        "forms": [
          "Szeretnék módosítani az időpontot",
          "Az időpontot szeretnék módosítani",
          "Szeretnék az időpontot módosítani"
        ],
        "fix": "Для конкретного az időpontot употребляется szeretném. Szeretnék подходит, когда объект неопределённый или не назван.",
        "a": "szeretnék"
      },
      "object": {
        "forms": [
          "Szeretném módosítani az időpont",
          "Szeretném az időpont módosítani"
        ],
        "fix": "Время приёма — дополнение («изменить что?»). Нужна форма időpontot, а не időpont.",
        "a": "időpont"
      }
    }
  }
];
const normalize = value => String(value).normalize('NFC').trim().toLowerCase().replace(/\s+/g,' ').replace(/[.!?…]+$/u,'').trim();
const fold = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function assess(row, value) {
  const clean = normalize(value);
  if (!clean || /^[\s,;:…!?\."“”«»…–—()\[\]-]+$/u.test(clean)) return {kind:'empty'};
  const expected = row.ok.map(normalize);
  if (expected.includes(clean)) return {kind:'correct'};
  const wrongAccent = expected.find(candidate => fold(candidate) === fold(clean));
  if (wrongAccent) {
    const actual = clean.split(' ');
    const target = wrongAccent.split(' ');
    const words = target.filter((word, i) => word !== actual[i]);
    return {kind:'accent',words};
  }
  for (const [category, rule] of Object.entries(row.errors)) {
    if (rule.forms.map(normalize).includes(clean)) return {kind:'known',category,...rule};
  }
  return {kind:'unknown'};
}
if (typeof module !== 'undefined') {module.exports = {rows,assess}; return;}
const get = id => document.getElementById(id);
const input = get('answer'), feedback = get('feedback'), model = get('model');
const controls = [...document.querySelectorAll('[data-level]')];
const initial = new URLSearchParams(location.search).get('level');
let level = initial === 'A2' ? 'A2' : 'A1', idx = 0;
const drafts = new Map(), findings = new Map();
const collection = () => rows.filter(row => row.level === level);
const current = () => collection()[idx];
function append(parent, tag, value, lang) {
  const element = document.createElement(tag);
  element.textContent = value;
  if (lang) element.lang = lang;
  parent.append(element);
  return element;
}
function showFinding(result) {
  feedback.textContent = '';
  feedback.dataset.state = result ? result.kind : '';
  if (!result) return;
  if (result.kind === 'empty') {
    append(feedback,'p','Сначала напишите фразу по-венгерски.');
  } else if (result.kind === 'correct') {
    append(feedback,'p','Верно. Этот вариант подходит.');
  } else if (result.kind === 'accent') {
    append(feedback,'p','Форма подходит, но проверьте венгерские надстрочные знаки в этих словах:');
    append(feedback,'mark',result.words.join(', '),'hu');
  } else if (result.kind === 'known') {
    if (result.a) append(feedback,'mark',result.a,'hu');
    append(feedback,'p',result.fix);
  } else {
    append(feedback,'p','Тренажёр не распознал этот вариант. Он не обязательно неверный. Сравните с примером или попробуйте ещё раз.');
  }
}
function draw() {
  const row = current(), result = findings.get(row.id);
  document.title = 'Пишем по-венгерски · ' + level;
  controls.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.level === level)));
  get('position').textContent = level + ' · Задание ' + (idx + 1) + ' из ' + collection().length;
  get('goal').textContent = row.goal;
  get('prompt').textContent = row.prompt;
  get('hint').textContent = row.hint;
  input.value = drafts.get(row.id) || '';
  get('anna').open = model.open = get('translation').open = false;
  model.hidden = !result;
  get('sample').textContent = row.ok[0];
  get('ru').textContent = row.ru;
  get('prev').disabled = idx === 0;
  get('next').disabled = idx === collection().length - 1;
  showFinding(result);
}
function inputChanged() {
  drafts.set(current().id,input.value);
  findings.delete(current().id);
  model.open = get('translation').open = false;
  model.hidden = true;
  showFinding(null);
}
for (const letter of 'áéíóöőúüű') {
  const button = append(get('letters'),'button',letter,'hu');
  button.type = 'button';
  button.addEventListener('click',() => {
    const start=input.selectionStart,end=input.selectionEnd;
    if (input.value.length - (end-start) >= input.maxLength) return;
    input.setRangeText(letter,start,end,'end');
    inputChanged();
    input.focus();
  });
}
input.addEventListener('input',inputChanged);
get('writing').addEventListener('submit',event => {
  event.preventDefault();
  const result = assess(current(),input.value);
  if (result.kind !== 'empty') {
    findings.set(current().id,result);
    model.hidden = false;
  }
  showFinding(result);
  if (result.kind === 'empty') input.focus();
});
function move(delta) {idx += delta; draw(); get('goal').focus();}
get('prev').addEventListener('click',() => move(-1));
get('next').addEventListener('click',() => move(1));
controls.forEach(button => button.addEventListener('click',() => {
  if (button.dataset.level === level) return;
  level = button.dataset.level; idx = 0; draw(); get('goal').focus();
}));
for (const row of rows) {
  const item = append(get('key'),'li',row.level + ' · ' + row.prompt);
  append(item,'p',row.ok.join(' / '),'hu');
  const list = append(item,'ul','');
  for (const rule of Object.values(row.errors)) {
    const point = append(list,'li',rule.fix);
    append(point,'p',rule.forms.join(' / '),'hu');
  }
}
draw();
})();
