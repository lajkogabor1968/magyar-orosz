(() => {
  'use strict';
  const tasks = window.A2_WRITING_TASKS || [];
  const modelTranslations = {
    'szomszednak-uzenet': [
      'Привет, Эва!', 'В субботу утром я уезжаю за город к родным.', 'В воскресенье вечером вернусь домой.',
      'Могу я попросить тебя полить мои цветы в субботу после обеда?', 'Ключ я передам тебе в пятницу.',
      'Большое спасибо за помощь!', 'На следующей неделе я с удовольствием помогу и тебе, если тебе что-нибудь понадобится.',
      'Хороших выходных!', 'Ольга'
    ],
    'magyar-tanfolyam': [
      'Я хожу на курсы венгерского с сентября, потому что работаю в Венгрии и хочу лучше общаться с коллегами.',
      'У нас занятия два раза в неделю, по вторникам и четвергам.', 'Мы разыгрываем много коротких диалогов и учим новые слова.',
      'У нас терпеливый преподаватель и очень дружная группа.', 'Теперь я уже увереннее говорю по-венгерски в магазине и в автобусе.'
    ],
    'munkahelyi-uzenet': [
      'Привет, Анна!', 'В следующий четверг утром мне нужно к врачу, поэтому я не смогу прийти на работу к восьми.',
      'Можешь заменить меня в первой половине дня?', 'А я с удовольствием помогу тебе в пятницу после обеда.',
      'Напиши, пожалуйста, сегодня вечером, подходит ли тебе это.', 'Большое спасибо!', 'Завтра можем обсудить и детали.', 'С наилучшими пожеланиями, Виктор'
    ],
    'kozos-vacsora': [
      'Дорогая Марина!', 'В пятницу в шесть вечера мы устраиваем ужин у нас дома.', 'Я хочу, чтобы ты тоже пришла.',
      'Мы приготовим овощной суп и жареную курицу, а потом поедим фруктов.', 'Ничего не нужно приносить, просто приходи в хорошем настроении!',
      'Можешь до четверга написать, получится ли у тебя прийти?', 'Если не найдёшь дом, я позвоню и помогу.', 'Будем очень рады тебя видеть!', 'Ольга'
    ]
  };
  const cueTranslations = {
    'szomszednak-uzenet': ['Напишите, когда вы уезжаете!', 'Объясните, почему вас не будет дома!', 'Попросите соседа полить ваши цветы!', 'Напишите, когда вернётесь домой, и поблагодарите за помощь!'],
    'magyar-tanfolyam': ['Напишите, почему вы учите венгерский!', 'Расскажите, как часто ходите на занятия!', 'Назовите два задания, которые вы выполняете на уроках!', 'Напишите, что вам нравится на курсах!'],
    'munkahelyi-uzenet': ['Укажите, в какой день и в какое время вы заняты!', 'Кратко объясните причину!', 'Попросите коллегу о помощи!', 'Предложите, когда вы сможете помочь, и попросите ответить!'],
    'kozos-vacsora': ['Напишите, где и когда будет ужин!', 'Расскажите, что будете есть!', 'Напишите, нужно ли гостю что-нибудь принести!', 'Попросите сообщить, сможет ли гость прийти!']
  };
  const $ = id => document.getElementById(id);
  let active = 0;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function splitSentences(text) {
    return (text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).map(sentence => sentence.trim()).filter(Boolean);
  }

  function appendBilingual(parent, hungarian, russian) {
    const row = element('div', '', 'writing-bilingual');
    const original = element('div', hungarian);
    original.lang = 'hu';
    row.append(original);
    if (russian) {
      const details = element('details', '');
      const summary = element('summary', 'Показать перевод');
      const translation = element('p', russian, 'writing-translation');
      summary.lang = translation.lang = 'ru';
      details.addEventListener('toggle', () => {
        summary.textContent = details.open ? 'Скрыть перевод' : 'Показать перевод';
      });
      details.append(summary, translation);
      row.append(details);
    }
    parent.append(row);
  }

  function appendSentences(parent, hungarian, russian = []) {
    const originals = splitSentences(hungarian);
    const translations = russian.length === originals.length ? russian : [];
    originals.forEach((text, index) => appendBilingual(parent, text, translations[index]));
  }

  function countWords(text) {
    const words = text.trim().match(/\S+/g);
    return words ? words.length : 0;
  }

  function showCount() {
    const words = countWords($('answer').value);
    let hint = '';
    if (words === 0) hint = 'Kezdj el írni! / Начните писать.';
    else if (words < 40) hint = 'Még bővítheted a szöveget. / Можно написать ещё немного.';
    else if (words > 65) hint = 'Érdemes rövidíteni. / Стоит немного сократить текст.';
    else hint = 'A gyakorláshoz javasolt hosszban vagy. / Объём текста подходит для тренировки.';
    $('word-count').textContent = 'Szavak száma / Количество слов: ' + words + '. ' + hint;
  }

  function render() {
    const task = tasks[active];
    $('task').value = task.id;
    $('previous').disabled = active === 0;
    $('next').disabled = active === tasks.length - 1;
    $('title').textContent = (active + 1) + '. ' + task.title;
    $('kind').textContent = task.kind + ' · A2 · kb. 50 szó';
    $('situation').replaceChildren();
    appendSentences($('situation'), task.situation, splitSentences(task.situationRu));
    if ($('situation-ru')) $('situation-ru').hidden = true;
    $('cues').replaceChildren();
    task.cues.forEach((cue, index) => {
      const item = element('li', '');
      appendBilingual(item, cue, cueTranslations[task.id]?.[index]);
      $('cues').append(item);
    });
    $('expressions').replaceChildren();
    task.expressions.forEach(([hungarian, russian]) => appendBilingual($('expressions'), hungarian, russian));
    document.querySelector('.expressions').open = false;
    $('answer').value = '';
    $('checklist').replaceChildren();
    task.cues.forEach((cue, index) => {
      const label = element('label', '', 'check-row');
      const input = document.createElement('input');
      input.type = 'checkbox';
      input.name = 'cue';
      input.value = String(index);
      label.append(input, element('span', cue));
      $('checklist').append(label);
    });
    $('feedback').replaceChildren();
    $('model').classList.add('hidden');
    $('model').textContent = '';
    $('show-model').disabled = false;
    showCount();
  }

  function changeTask(index) {
    if (index < 0 || index >= tasks.length) return;
    active = index;
    render();
    const url = new URL(window.location.href);
    url.searchParams.set('task', tasks[active].id);
    history.replaceState(null, '', url.pathname + url.search + url.hash);
    window.scrollTo(0, 0);
  }

  function review() {
    const wordCount = countWords($('answer').value);
    const marked = $('checklist').querySelectorAll('input:checked').length;
    $('feedback').replaceChildren();
    if (wordCount === 0) {
      $('feedback').append(element('p', 'Először írj saját szöveget! / Сначала напишите свой текст.', 'feedback warning'));
      return;
    }
    const message = [];
    message.push('A négy tartalmi pontból ' + marked + '-et jelöltél teljesítettnek.');
    if (wordCount < 40) message.push('Próbáld legalább 40 szóra bővíteni a szöveget!');
    else if (wordCount > 65) message.push('Próbáld 65 szó alá rövidíteni!');
    else message.push('A szöveg hossza megfelelő a gyakorláshoz.');
    if (marked < 4) message.push('Nézd meg, melyik tartalmi pontra nem válaszoltál!');
    message.push('A nyelvhelyességet és az érthetőséget tanár vagy más hozzáértő személy tudja megbízhatóan értékelni.');
    $('feedback').append(element('p', message.join(' '), 'feedback' + (marked < 4 || wordCount < 40 || wordCount > 65 ? ' warning' : '')));
  }

  if (!tasks.length) {
    $('title').textContent = 'Jelenleg nem érhetők el az írásfeladatok.';
    $('review').disabled = true;
    return;
  }
  tasks.forEach((task, index) => {
    const option = document.createElement('option');
    option.value = task.id;
    option.textContent = (index + 1) + '. ' + task.title;
    $('task').append(option);
  });
  const requested = new URLSearchParams(location.search).get('task');
  const index = tasks.findIndex(task => task.id === requested);
  if (index >= 0) active = index;
  $('task').addEventListener('change', event => changeTask(tasks.findIndex(task => task.id === event.target.value)));
  $('previous').addEventListener('click', () => changeTask(active - 1));
  $('next').addEventListener('click', () => changeTask(active + 1));
  $('answer').addEventListener('input', showCount);
  $('review').addEventListener('click', review);
  $('show-model').addEventListener('click', () => {
    const task = tasks[active];
    $('model').replaceChildren(element('h3', 'Mintaválasz / Пример ответа'));
    appendSentences($('model'), task.sample, modelTranslations[task.id]);
    $('model').classList.remove('hidden');
    $('show-model').disabled = true;
  });
  render();
})();
