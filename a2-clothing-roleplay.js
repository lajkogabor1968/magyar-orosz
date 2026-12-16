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
  const make=(tag,text,lang)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(lang)e.lang=lang;return e};
  const action=(text,fn,lang)=>{const b=make('button',text,lang);b.type='button';b.onclick=fn;b.style.cssText='min-height:44px;max-width:100%;white-space:normal;overflow-wrap:anywhere';return b};
  let closeAudio=()=>{};
  window.TanmuhelyStopClothing=()=>closeAudio();
  window.TanmuhelyRenderClothing=(dialog,enabled)=>{
    closeAudio();
    document.getElementById('a2ClothingRoleplay')?.remove();
    if(!enabled)return;
    const panel=make('details');
    panel.id='a2ClothingRoleplay';panel.className='lesson-reference';panel.lang='ru';panel.style.minWidth='0';
    const intro=make('summary','Сыграть сцену: в магазине одежды');
    const info=make('p','Примерьте вещь, спросите размер и примите решение. Это необязательная тренировка без баллов и микрофона.');
    const body=make('div'), status=make('p'), player=make('audio');
    status.setAttribute('role','status');player.preload='none';
    panel.append(intro,info,body,status,player);dialog.after(panel);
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
      const [hu,ru,audio]=lines[index], row=make('div'), translation=make('details');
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
      const scene=scenes[i], h=make('h4',scene.title);
      h.tabIndex=-1;
      body.replaceChildren(h,...scene.lines.map(([index,speaker])=>phrase(index,speaker)));
      if(scene.hint)body.append(make('p',scene.hint));
      if(scene.choices){
        body.append(make('p','Что вы скажете? Оба пути возможны.'));
        for(const [index,next] of scene.choices)body.append(phrase(index,null,next));
      }else body.append(action('Сыграть ещё раз',()=>show(0,true)));
      if(focus)h.focus();
    }
    show(0,false);
  };
})();
