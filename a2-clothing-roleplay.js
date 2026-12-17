(() => {
  'use strict';
  const lines = [
    ['Ezt a kéket ajánlom. Most akciós.','Рекомендую вот эту синюю модель. Сейчас она со скидкой.','3be1abd849c0786f27d872f43472eb85'],
    ['Felpróbálhatom?','Можно примерить?','08480577fac7a78ab75a30dd132aa5dd'],
    ['Persze, a próbafülke ott van jobbra.','Конечно, примерочная справа.','60bc00d981a3418e4447b25eb68ae77b'],
    ['Sajnos egy kicsit szűk. Van nagyobb méret?','К сожалению, немного тесно. Есть размер побольше?','5c9f343221c1c1cd8d690fb9812f980e'],
    ['Igen, itt a negyvennégyes.','Да, вот 44-й размер.','4286555bc7adaa3be3a44e0681417144'],
    ['Nem, köszönöm.','Нет, спасибо.','75bff52935e2c6ae3026166bf4d326f7'],
    ['Rendben, megveszem. Kártyával fizethetek?','Хорошо, я куплю. Можно оплатить картой?','556a724961f76002591d54d8b0539c71'],
    ['Természetesen. Tessék, itt a blokk.','Конечно. Вот ваш чек.','6d1047b4b66d48bf277b1f2172ed44b9']
  ];
  const scenes = [
    {title:'Продавец предлагает вещь', lines:[[0,'Продавец']], choices:[[1,1],[5,4]]},
    {title:'После примерки', lines:[[1,'Вы'],[2,'Продавец']], hint:'Вещь тесная. Попросите размер побольше или откажитесь.', choices:[[3,2],[5,4]]},
    {title:'Размер подошёл?', lines:[[3,'Вы'],[4,'Продавец']], hint:'Решите, купить вещь или отказаться.', choices:[[6,3],[5,4]]},
    {title:'Покупка завершена', lines:[[6,'Вы'],[7,'Продавец']], hint:'Вы попросили другой размер и вежливо спросили, можно ли оплатить картой.'},
    {title:'Вы вежливо отказались', lines:[[5,'Вы']], hint:'Отказ — тоже удачный исход разговора. Вы ничего не обязаны покупать.'}
  ];
  const parcelLines = [
    ['Szeretnék átvenni egy csomagot.','Я хотел(а) бы забрать посылку.','b950ffa631037e45af32a56e45540ba5'],
    ['Megmutatná a kódot?','Не могли бы вы показать код?','a4b5848ed446bd6036863f0724e79e6e'],
    ['Mutatom az üzenetet.','Я покажу сообщение.','3c2aa3854a358fabecbc36d83de98923'],
    ['Elég a telefonomon megmutatni?','Достаточно показать на телефоне?','76ca9ffe47727e6b2a89e0edfde40831'],
    ['Igen, utána itt írjon alá.','Да, потом распишитесь здесь.','d2f71848a01889c0474b336a15e70d93'],
    ['Itt írok alá.','Я распишусь здесь.','9720263bec82d319bb77788384a8ec78'],
    ['Köszönöm szépen.','Большое спасибо.','e1fd36effa445b206d0af89d50e11c63']
  ];
  const parcelScenes = [
    {title:'Сотрудник просит показать код', lines:[[0,'Вы'],[1,'Сотрудник']], hint:'Можно показать сообщение или сначала уточнить, достаточно ли экрана телефона.', choices:[[2,1],[3,2]], next:['Выберите одну из двух реплик.','Válassz a két válasz közül.']},
    {title:'Сообщение показано', lines:[[2,'Вы'],[4,'Сотрудник']], hint:'Вы показали код. В этой сцене осталось расписаться.', choices:[[5,3]], next:['Выберите фразу о подписи.','Válaszd az aláírásról szóló mondatot.']},
    {title:'Сотрудник ответил на ваш вопрос', lines:[[3,'Вы'],[4,'Сотрудник']], hint:'В этой сцене код можно показать на телефоне. Покажите сообщение.', choices:[[2,1]], next:['Выберите фразу о сообщении.','Válaszd az üzenet megmutatásáról szóló mondatot.']},
    {title:'Посылка получена', lines:[[5,'Вы'],[6,'Вы']], hint:'Вы показали код и расписались. Попробуйте другой путь: показать сообщение сразу или сперва задать вопрос.', next:['Если хотите, сыграйте другой вариант.','Ha szeretnéd, próbáld ki a másik változatot.']}
  ];
  const appointmentLines = [
    ['Módosíthatjuk a keddi időpontot?','Можем перенести встречу, назначенную на вторник?','dc082889d86f8daf199bfb3fa501e702'],
    ['Mikor ér rá szerdán?','Когда вы свободны в среду?','0a2f7bf0f4213e99ca00259e8a027a94'],
    ['Kettőtől négyig ráérek.','Я свободен (свободна) с двух до четырёх.','7c12bbd856f758bceb066de050880f4c'],
    ['Délután ráérek.','После обеда я свободен (свободна).','0d9f544fd1e7f0b56883cd0f40ec1fe7'],
    ['Mikor?','А когда именно?','81d2ff7d4d1fd1f294e089309f2e8c6d'],
    ['Akkor találkozzunk háromkor!','Тогда встретимся в три!','6dbdd3e04e3af6d14a25253a226d60e3'],
    ['Rendben.','Хорошо.','57452f34dc80e0c640eee6d6ce204671']
  ];
  const appointmentScenes = [
    {title:'Переносим встречу со вторника на среду',lines:[[0,'Вы'],[1,'Собеседник']],hint:'Назовите точный интервал или скажите, что свободны после обеда.',choices:[[2,1],[3,2]],next:['Выберите, как сообщить, когда вы свободны.','Válaszd ki, hogyan mondanád meg, mikor érsz rá.']},
    {title:'Предложено точное время встречи',lines:[[2,'Вы'],[5,'Собеседник']],hint:'Три часа входят в ваш интервал с двух до четырёх. Подтвердите время встречи.',choices:[[6,3]],next:['Подтвердите встречу в три часа.','Erősítsd meg a háromórás találkozót.']},
    {title:'Собеседник просит уточнить время',lines:[[3,'Вы'],[4,'Собеседник']],hint:'«После обеда» — это ещё не точное время. Назовите интервал, когда вы свободны.',choices:[[2,1]],next:['Выберите фразу «с двух до четырёх».','Válaszd a „kettőtől négyig” kifejezést.']},
    {title:'Договорились: в среду в три',lines:[[6,'Вы']],hint:'Kettőtől négyig — интервал «с двух до четырёх», háromkor — точное время «в три». Это разные ответы на вопросы «когда вы свободны?» и «во сколько встречаемся?».',next:['Если хотите, попробуйте другой путь.','Ha szeretnéd, próbáld ki a másik utat.']}
  ];
  const roleplays={
    clothes:{panelId:'a2ClothingRoleplay',lines,scenes,label:'в магазине одежды',goal:'Примерьте вещь, спросите размер и примите решение.'},
    parcel:{panelId:'a2ParcelRoleplay',lines:parcelLines,scenes:parcelScenes,label:'получение посылки',goal:'Покажите код или уточните, можно ли показать его на телефоне.'},
    appointment:{panelId:'a2AppointmentRoleplay',lines:appointmentLines,scenes:appointmentScenes,label:'перенос встречи',goal:'Перенесите встречу на среду и договоритесь о точном времени.'}
  };
  const make=(tag,text,lang)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(lang)e.lang=lang;return e};
  const action=(text,fn,lang)=>{const b=make('button',text,lang);b.type='button';b.onclick=fn;b.style.cssText='min-height:44px;max-width:100%;white-space:normal;overflow-wrap:anywhere';return b};
  let closeAudio=()=>{};
  window.TanmuhelyStopA2Roleplay=()=>closeAudio();
  window.TanmuhelyRenderA2Roleplay=(dialog,id)=>{
    closeAudio();
    for(const {panelId} of Object.values(roleplays))document.getElementById(panelId)?.remove();
    if(!Object.prototype.hasOwnProperty.call(roleplays,id))return;
    const {panelId,lines:activeLines,scenes:activeScenes,label,goal}=roleplays[id];
    const panel=make('details');
    panel.id=panelId;panel.dataset.a2Roleplay=id;panel.className='lesson-reference';panel.lang='ru';panel.style.minWidth='0';
    const intro=make('summary','Сыграть сцену: '+label);
    const info=make('p',goal+' Это необязательная тренировка без баллов и микрофона.');
    const body=make('div'), status=make('p'), player=make('audio');
    status.setAttribute('role','status');player.preload='none';
    const help=make('details'), helpHu=make('details',null,'hu');
    help.append(make('summary','Анна: что дальше?'));
    helpHu.append(make('summary','Magyarul'));
    for(const [container,steps] of [
      [help,['Послушайте реплику.','Выберите, что сказать.','При желании попробуйте другой путь.']],
      [helpHu,['Hallgasd meg a mondatot.','Válaszd ki, mit mondanál.','Ha szeretnéd, próbáld ki a másik utat.']]
    ]){
      const ol=make('ol');for(const step of steps)ol.append(make('li',step));container.append(ol);
    }
    const nextRu=make('p'),nextHu=make('p');
    helpHu.append(nextHu);help.append(nextRu,helpHu);
    panel.append(intro,info,body,status,player,help);dialog.after(panel);
    let version=0;
    closeAudio=()=>{version++;player.pause();player.removeAttribute('src');player.load();status.textContent=''};
    panel.addEventListener('toggle',()=>{if(!panel.open)closeAudio()});
    const play=(path)=>{
      closeAudio();const current=version;
      player.src='audio/elevenlabs/'+path+'.mp3';
      status.textContent='Воспроизводится венгерская запись…';
      const finish=text=>{if(current===version)status.textContent=text};
      player.onended=()=>finish('Прослушано. Попробуйте повторить вслух.');
      const fail=()=>finish('Запись недоступна. Можно продолжить по тексту.');
      player.onerror=fail;
      player.play().catch(fail);
    };
    function phrase(index,speaker,next) {
      const [hu,ru,audio]=activeLines[index], row=make('div'), translation=make('details');
      row.style.marginBlock='.75rem';translation.className='course-inline-translation';
      translation.append(make('summary','Показать перевод'),make('p',ru,'ru'));
      if(speaker)row.append(make('small',speaker));
      if(next===undefined)row.append(make('p',hu,'hu'));
      else row.append(action(hu,()=>show(next,true),'hu'));
      const listen=action('🔊 Прослушать',()=>play(audio));
      listen.setAttribute('aria-label','Прослушать: '+hu);listen.style.display='block';listen.style.marginTop='.25rem';
      row.append(listen,translation);return row;
    }
    function show(i,focus) {
      closeAudio();
      const scene=activeScenes[i], h=make('h4',scene.title);
      h.tabIndex=-1;
      body.replaceChildren(h,...scene.lines.map(([index,speaker])=>phrase(index,speaker)));
      if(scene.hint)body.append(make('p',scene.hint));
      const [ru,hu]=scene.next||(scene.choices?['Выберите реплику по ситуации.','Válaszd ki a helyzethez illő mondatot.']:['Если хотите, сыграйте другой вариант.','Ha szeretnéd, próbáld ki a másik változatot.']);
      nextRu.textContent=ru;nextHu.textContent=hu;
      if(scene.choices){
        body.append(make('p',scene.choices.length>1?'Что вы скажете? Оба пути возможны.':'Что вы скажете дальше?'));
        for(const [index,next] of scene.choices)body.append(phrase(index,null,next));
      }else body.append(action('Сыграть ещё раз',()=>show(0,true)));
      if(focus)h.focus();
    }
    show(0,false);
  };
})();
