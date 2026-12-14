(() => {
  'use strict';
  const missions = [
    { id:'doctor', title:'В поликлинике', goal:'Записаться на приём и уточнить время.',
      words:[['időpont','время приёма'],['délelőtt','до полудня'],['megfelel','подходит']],
      context:'В регистратуре предлагают четверг. Вы свободны только в пятницу утром. Что ответите?',
      options:['Csütörtökön nem érek rá. Péntek délelőtt van szabad időpont?', 'Köszönöm, a csütörtök megfelel.', 'Péntek délután ráérek.'],
      hints:['Вы объяснили, что четверг не подходит, и предложили пятницу до полудня.', 'Megfelel означает, что вы согласны на четверг.', 'Délután — после полудня. Вам нужно délelőtt.'],
      ru:'В четверг я занят(а). Есть свободное время в пятницу до полудня?', alternativesRu:['Спасибо, четверг мне подходит.','В пятницу после обеда я свободен(-на).'], correction:[/(?:kérni időpont|időpont kérni)(?:\s|$)/iu,'В сочетании с kérni предмет просьбы получает -t: időpontot kérni.'],
      culture:'В регистратуре можно начать с Jó napot kívánok! и вежливой просьбы с szeretnék.',
      task:'Попросите записать вас на приём в понедельник утром.', model:'Hétfő reggelre szeretnék időpontot kérni.', meaning:'Я хотел(а) бы записаться на понедельник утром.',
      checks:[['Указали понедельник утром?',/hétfő.*(reggel|délelőtt)/iu],['Есть просьба о записи?',/időpont|bejelentkez/iu]] },
    { id:'office', title:'В учреждении', goal:'Узнать, где взять талон и куда пройти.',
      words:[['sorszám','номер очереди, талон'],['ablak','окно'],['húzni','тянуть, здесь — брать талон']],
      context:'У входа стоят люди и терминал. Вы хотите узнать, нужен ли вам талон.',
      options:['Elnézést, kell sorszámot húznom?', 'Elnézést, hány óra van?', 'Mikor zár az iroda?'],
      hints:['Kell … húznom? — «Мне нужно взять…?»', 'Так спрашивают, который час.', 'Вы спросили, когда закрывается учреждение.'],
      ru:'Извините, мне нужно взять талон?', alternativesRu:['Извините, который час?','Когда закрывается учреждение?'], correction:[/ablakban\s+menj/iu,'При движении к окну примените -hoz: melyik ablakhoz menjek?'],culture:'Если на табло рядом с номером талона стоит ablak, это номер окна обслуживания.',
      task:'Напишите сотруднику короткий вопрос: к какому окну подойти?',model:'Elnézést, melyik ablakhoz menjek?',meaning:'Извините, к какому окну мне подойти?',
      checks:[['Назвали окно?',/ablak/iu],['Спросили, к какому или куда?',/melyik|hova|hová/iu]] },
    { id:'school',title:'В школе',goal:'Предупредить учителя об отсутствии ребёнка.',
      words:[['beteg','больной'],['hiányzik','отсутствует'],['ma','сегодня']],
      context:'Сегодня ребёнок заболел. Нужно сообщить учителю, почему ребёнка не будет.',
      options:['A lányom ma beteg, ezért nem megy iskolába.', 'A lányom már az iskolában van.', 'A lányom ma később érkezik.'],
      hints:['Вы назвали и причину, и то, что ребёнок останется дома.', 'Это значит, что дочь уже в школе.', 'Később érkezik значит «придёт позже».'],
      ru:'Моя дочь сегодня заболела, поэтому не пойдёт в школу.', alternativesRu:['Моя дочь уже в школе.','Моя дочь сегодня придёт позже.'], correction:[/fiamat\s+(?:holnap\s+)?(?:beteg|otthon)/iu,'Сын здесь подлежащее: a fiam. Окончание -t не требуется.'],culture:'В письме учительнице подойдёт обращение Kedves Tanárnő!, учителю — Kedves Tanár Úr!',
      task:'Напишите учителю, что ваш сын завтра останется дома из-за болезни.',model:'A fiam beteg, ezért holnap otthon marad.',meaning:'Мой сын болен, поэтому завтра останется дома.',
      checks:[['Указали, что это будет завтра?',/holnap/iu],['Понятна причина отсутствия?',/beteg|láz|rosszul/iu]] },
    { id:'work',title:'На работе',goal:'Сообщить коллеге об опоздании и назвать время.',
      words:[['kések','я опоздаю / опаздываю'],['perc','минута'],['beérek','доберусь до работы']],
      context:'Автобус задерживается. Вы опоздаете на десять минут. Что напишете коллеге?',
      options:['Szia! Tíz percet kések.', 'Szia! Tízkor indulok.', 'Szia! Tíz perce itt vagyok.'],
      hints:['Tíz percet kések — опоздаю на десять минут.', 'Tízkor — в десять часов.', 'Tíz perce itt vagyok — я здесь уже десять минут.'],
      ru:'Привет! Я опоздаю на десять минут.', alternativesRu:['Привет! Я выезжаю в десять.','Привет! Я здесь уже десять минут.'], correction:[/(?:tizenöt|15)\s+perckor/iu,'Perckor указывает время на часах. На сколько вы опоздаете? Tizenöt percet kések.'],culture:'Szia уместно с коллегой, с которым вы уже на «ты». При официальном обращении подойдёт Jó napot kívánok!',
      task:'Предупредите коллегу, что опоздаете примерно на четверть часа.',model:'Szia! Körülbelül negyedórát kések.',meaning:'Привет! Я опоздаю примерно на четверть часа.',
      checks:[['Назвали четверть часа или 15 минут?',/negyed|tizenöt|15/u],['Сообщили об опоздании?',/kés|később/iu]] },
    { id:'rent',title:'При съёме квартиры',goal:'Уточнить по объявлению, что входит в стоимость.',
      words:[['lakbér','арендная плата'],['rezsi','коммунальные расходы'],['benne van','входит в стоимость']],
      context:'В объявлении указана арендная плата. Вы хотите понять, придётся ли отдельно платить за коммунальные услуги.',
      options:['A rezsi benne van a lakbérben?', 'Mekkora a lakás?', 'Mikor nézhetem meg a lakást?'],
      hints:['Вы спрашиваете именно о расходах сверх арендной платы.', 'Это вопрос о размере квартиры.', 'Это вопрос о времени просмотра.'],
      ru:'Коммунальные расходы входят в арендную плату?', alternativesRu:['Какова площадь квартиры?','Когда я могу посмотреть квартиру?'], correction:[/benne van az árba(?:\s|$)/iu,'Benne van отвечает на вопрос «в чём?»: az árban, с окончанием -ban.'],culture:'В объявлениях lakbér — аренда, rezsi — коммунальные расходы, а közös költség — общие расходы дома. Уточните у владельца, что включено.',
      task:'Спросите владельца, входят ли в стоимость общие расходы дома.',model:'A közös költség benne van az árban?',meaning:'Общие расходы дома входят в стоимость?',
      checks:[['Уточнили именно общие расходы дома?',/közös\s+költség/iu],['Спросили, включены ли они?',/benne|tartalmaz|külön|beleszám/iu]] }
  ];
  const $ = id => document.getElementById(id);
  const scope = () => 'mission:' + current.id;
  let current;
  const normalize = s => s.normalize('NFC').trim().toLocaleLowerCase('hu').replace(/[.,!?]+/g,'').replace(/\s+/g,' ');
  function render(i) {
    window.TanuloVoiceCompareReset?.(); window.TanuloTTS?.cancel();
    current=missions[i]; $('mission').value=String(i);
    $('goal').textContent=current.goal; $('context').textContent=current.context;
    $('culture').textContent=current.culture; $('phrase').textContent=current.options[0]; $('translation').textContent=current.ru;
    $('task').textContent=current.task; $('example').textContent=current.model; $('meaning').textContent=current.meaning;
    for(const id of ['culture','talk','write','model']) $(id).hidden=true;
    $('model').open=false; $('talk').querySelector('details').open=false; $('check').disabled=true;
    for(const id of ['feedback','response','audioStatus','words','options']) $(id).replaceChildren();
    $('draft').value='';
    for(const [hu,ru] of current.words){
      const d=document.createElement('details'),s=document.createElement('summary');s.textContent=hu;s.lang='hu';d.append(s,ru);$('words').append(d);
    }
    const order=[0,1,2];
    for(let j=order.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]];}
    for(const j of order){
      const b=document.createElement('button');b.textContent=current.options[j];b.lang='hu';
      b.onclick=()=>{
        StudyHabit.answer(scope(),j===0);$('feedback').textContent=current.hints[j];b.disabled=true;
        if(j===0){
          for(const o of $('options').querySelectorAll('button'))o.disabled=true;
          for(const id of ['culture','talk','write'])$(id).hidden=false;
        }
      };
      const pair=document.createElement('div'),translation=document.createElement('details'),label=document.createElement('summary');
      label.textContent='Перевод';translation.append(label,j?current.alternativesRu[j-1]:current.ru);
      pair.append(b,translation);$('options').append(pair);
    }
  }
  $('draft').oninput=()=>{$('response').replaceChildren();$('model').hidden=true;$('model').open=false;$('check').disabled=!$('draft').value.trim();};
  $('check').onclick=()=>{
    const value=normalize($('draft').value);
    $('response').replaceChildren();$('model').hidden=false;
    const match=value===normalize(current.model);
    // Open writing accepts other phrasings and is assessed through the criteria.
    StudyHabit.answer(scope()+':writing',false);
    if(match){$('response').textContent='✓ Ваш текст совпадает с образцом по словам. Проверьте также оформление фразы.';return;}
    const lead=document.createElement('p');lead.textContent='Проверьте, решает ли ваша фраза задачу. Возможны разные формулировки.';$('response').append(lead);
    const [pattern,tip]=current.correction;
    if(pattern.test(value)){const p=document.createElement('p');p.textContent=tip;$('response').append(p);}
    for(const [question,pattern] of current.checks){
      const p=document.createElement('p');p.textContent=(pattern.test(value)?'Нашлась подходящая формулировка. ':'Сверьтесь с образцом. ')+question;$('response').append(p);
    }
  };
  $('listen').onclick=()=>{
    const fail=()=>{$('audioStatus').textContent='Венгерская озвучка на этом устройстве недоступна.';};
    $('audioStatus').textContent='';if(!window.TanuloTTS?.speak({text:current.options[0],lang:'hu-HU',rate:.85,onerror:fail}))fail();
  };
  missions.forEach((m,i)=>$('mission').add(new Option(m.title,i)));
  $('mission').onchange=()=>render(Number($('mission').value));
  if(window.frameElement?.hasAttribute('data-workshop'))$('back').hidden=true;
  StudyHabit.track(()=>true); render(0);
})();
