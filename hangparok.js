'use strict';
const pairs=[
 {
  "contrast": "a / á",
  "why": "a — более закрытый и округлённый звук, á — более открытый и долгий. Это не просто один и тот же звук разной длины.",
  "words": [
   [
    "kar",
    "рука (от плеча до кисти)",
    "audio/elevenlabs/3d7bbb0e49898d90a4b9d18f403baf79.mp3"
   ],
   [
    "kár",
    "ущерб",
    "audio/elevenlabs/d63047853e74447c4ce1a4827dcb547d.mp3"
   ]
  ]
 },
 {
  "contrast": "ö / ő",
  "why": "У ö и ő одинаковое положение губ: они округлены. Ő произносится дольше.",
  "words": [
   [
    "tör",
    "ломает",
    "audio/elevenlabs/60eadaecf5c4b87a6c26e11cff21d21a.mp3"
   ],
   [
    "tőr",
    "кинжал",
    "audio/elevenlabs/e696ccaff74b24d7952c18456fd17cdb.mp3"
   ]
  ]
 },
 {
  "contrast": "sz / s",
  "why": "В венгерском sz звучит примерно как русское «с», а s — как «ш».",
  "words": [
   [
    "szár",
    "стебель",
    "audio/elevenlabs/da8535c90d60198eae26c5fddb971fe4.mp3"
   ],
   [
    "sár",
    "грязь",
    "audio/elevenlabs/823aa9b1f8c622b8a5c20e099818ad69.mp3"
   ]
  ]
 },
 {
  "contrast": "s / zs",
  "why": "Венгерское s звучит примерно как «ш», а zs — как «ж». Во втором звуке работает голос.",
  "words": [
   [
    "seb",
    "рана",
    "audio/elevenlabs/ad8b7cc1ff18204bb271efad578a3a34.mp3"
   ],
   [
    "zseb",
    "карман",
    "audio/elevenlabs/0f9d87c3793a6098cb3891f3aaccf297.mp3"
   ]
  ]
 },
 {
  "contrast": "k / g",
  "why": "Прислушайтесь к началу: k — глухой звук, g — его звонкая пара.",
  "words": [
   [
    "kép",
    "картинка",
    "audio/elevenlabs/3361997c634144114e4606fadbd35a1f.mp3"
   ],
   [
    "gép",
    "машина, аппарат",
    "audio/elevenlabs/b4b6c16be049e4836cdcdd679ddb6e2c.mp3"
   ]
  ]
 },
 {
  "contrast": "l / r",
  "why": "Прислушайтесь к концу: в tél слышно l, а в tér кончик языка вибрирует или быстро ударяет за верхними зубами.",
  "words": [
   [
    "tél",
    "зима",
    "audio/elevenlabs/0adb9c51840434a7817caca902dda6ac.mp3"
   ],
   [
    "tér",
    "площадь, пространство",
    "audio/elevenlabs/a8bf4b05f7771e8c46d0ed08ff2b729e.mp3"
   ]
  ]
 },
 {
  "contrast": "l / r",
  "why": "Оба слова содержат долгое á. Разница слышна только в конце: l или r.",
  "words": [
   [
    "tál",
    "миска, блюдо",
    "audio/elevenlabs/120ff37dc4d88e08343f9254e4d83350.mp3"
   ],
   [
    "tár",
    "хранилище; магазин (оружия)",
    "audio/elevenlabs/d30df575f28887838016dbe05042e4c2.mp3"
   ]
  ]
 },
 {
  "contrast": "b / p",
  "why": "Прислушайтесь к первому звуку: b — звонкий, p — глухой. Гласная o одинакова.",
  "words": [
   [
    "bor",
    "вино",
    "audio/elevenlabs/c4d9de89621f673c9b5edfb2d4ef391d.mp3"
   ],
   [
    "por",
    "пыль",
    "audio/elevenlabs/23926f802ba18aef25165691a6b881a8.mp3"
   ]
  ]
 }
];
const el=id=>document.getElementById(id);
const show=(id,yes)=>{el(id).hidden=!yes};
const txt=(id,value)=>{el(id).textContent=value};
const make=(tag,value,lang)=>{const node=document.createElement(tag);node.textContent=value;if(lang)node.lang=lang;return node};
const button=(value,fn,lang)=>{const b=make('button',value,lang);b.type='button';b.addEventListener('click',fn);return b};
function shuffled(items){
 const copy=[...items];
 for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]]}
 return copy;
}
let round=[],position=0,target=0,heard=false,resolved=false,attempt=[],first=null,repair=false,token=0,audio=null,studyMode=false;
function cancel(){
 token++;
 if(audio){audio.onended=null;audio.onerror=null;audio.pause();audio=null}
 show('stop',false);show('studyStop',false);
}
function play(path,rate,counts){
 cancel();
 const id=token;
 const current=new Audio(path);
 audio=current;current.playbackRate=rate;
 const statusId=studyMode?'studyStatus':'audioStatus';
 show(studyMode?'studyStop':'stop',true);
 txt(statusId,rate===1?'Идёт воспроизведение.':'Идёт медленное воспроизведение.');
 const fail=()=>{
  if(id!==token||audio!==current)return;
  cancel();
  txt(statusId,'Запись не загрузилась. Попробуйте ещё раз или сравните слова без оценки.');
 };
 current.onerror=fail;
 current.onended=()=>{
  if(id!==token||audio!==current)return;
  cancel();
  if(counts&&!resolved){
   heard=true;
   for(const b of el('choices').children)b.disabled=false;
   txt('audioStatus','Запись закончилась. Выберите слово.');
   const focusId=document.activeElement?.id;
   if(focusId==='play'||focusId==='slow'||focusId==='stop')el('choices').firstElementChild?.focus();
  }else txt(statusId,'Запись закончилась.');
 };
 current.play().catch(fail);
}
function reveal(answer){
 if(resolved||(!heard&&answer!==null))return;
 cancel();resolved=true;
 const id=round[position],pair=pairs[id];
 attempt.push({id,outcome:answer===null?'skip':answer===target?'correct':'wrong'});
 for(const b of el('choices').children){
  b.disabled=true;
  const index=Number(b.dataset.index);
  if(answer!==null){if(index===target)b.classList.add('right');else if(index===answer)b.classList.add('wrong');}
 }
 txt('audioStatus','');
 const status=el('answerStatus');
 status.replaceChildren();
 if(answer===null)status.append('Без оценки. Сравните записи двух слов.');
 else status.append(answer===target?'Верно: ':'В записи прозвучало: ',make('strong',pair.words[target][0],'hu'),'.');
 txt('explanation',pair.why);
 const examples=el('examples');examples.replaceChildren();
 for(const [hu,ru,path] of pair.words){
  const row=make('div','');row.className='word-row';
  const sound=button('▶',()=>play(path,.75,false));sound.setAttribute('aria-label','Послушать слово '+hu+' медленно');
  const word=make('span',hu,'hu');word.className='word';
  const translation=make('details','');translation.append(make('summary','Показать перевод'),make('p',ru,'ru'));
  row.append(word,' ',sound,translation);examples.append(row);
 }
 show('playback',true);show('play',false);show('slow',false);
 show('feedback',true);show('skip',false);show('next',true);
 txt('next',position+1===round.length?'Посмотреть результат →':'Следующее задание →');
 el('next').focus({preventScroll:true});
}
function card(focus){
 cancel();heard=false;resolved=false;target=Math.random()<.5?0:1;
 const pair=pairs[round[position]];
 txt('progress',(repair?'Повторение · ':'')+'Задание '+(position+1)+' из '+round.length);
 txt('contrast',pair.contrast);
 txt('audioStatus','Сначала прослушайте запись до конца.');
 txt('annaStatus','');
 const choices=el('choices');choices.replaceChildren();
 for(const index of shuffled([0,1])){
  const b=button(pair.words[index][0],()=>reveal(index),'hu');b.dataset.index=String(index);b.disabled=true;choices.append(b);
 }
 show('round',true);show('result',false);show('playback',true);show('play',true);show('slow',true);
 show('feedback',false);show('skip',true);show('next',false);
 if(focus)el('play').focus();
}
function stats(entries){
 return {correct:entries.filter(e=>e.outcome==='correct').length,available:entries.filter(e=>e.outcome!=='skip').length,skip:entries.filter(e=>e.outcome==='skip').length};
}
function summary(s){
 return (s.available?'Верных ответов: '+s.correct+' из '+s.available+'.':'Нет ответов с оценкой.')+' Без оценки: '+s.skip+'.';
}
function result(){
 cancel();
 const s=stats(attempt);
 if(!repair)first=s;
 txt('score',summary(s));show('prior',repair);
 if(repair)txt('prior','Первый круг: '+summary(first));
 show('retry',attempt.some(e=>e.outcome==='wrong'));show('round',false);show('result',true);
 txt('annaStatus','');el('resultTitle').focus();
}
function start(ids,isRepair,focus){
 round=shuffled(ids);position=0;attempt=[];repair=isRepair;
 if(!repair)first=null;
 card(focus);
}
const ids=pairs.map((_,i)=>i);
el('play').addEventListener('click',()=>play(pairs[round[position]].words[target][2],1,true));
el('slow').addEventListener('click',()=>play(pairs[round[position]].words[target][2],.75,true));
el('stop').addEventListener('click',()=>{cancel();txt('audioStatus','Воспроизведение остановлено.');if(!resolved)el('play').focus()});
el('skip').addEventListener('click',()=>reveal(null));
el('next').addEventListener('click',()=>{if(!resolved)return;position++;if(position===round.length)result();else card(true)});
el('retry').addEventListener('click',()=>start(attempt.filter(e=>e.outcome==='wrong').map(e=>e.id),true,true));
el('restart').addEventListener('click',()=>start(ids,false,true));
el('ask').addEventListener('click',()=>{
 if(!el('result').hidden){
  const id=el('retry').hidden?'restart':'retry';txt('annaStatus',id==='retry'?'Повторите задания с ошибками.':'При желании начните новый круг.');el(id).focus();
 }else if(resolved){
  txt('annaStatus','3. Сравните записи и переходите дальше.');el('examples').querySelector('button').focus();
 }else if(heard){
  txt('annaStatus','2. Выберите слово, которое прозвучало.');el('choices').firstElementChild.focus();
 }else{
  txt('annaStatus','1. Прослушайте слово до конца.');el('play').focus();
 }
});
window.addEventListener('pagehide',cancel);
start(ids,false,false);
el('ask').disabled=false;
const params=new URLSearchParams(location.search);
if(params.get('from')==='start'){
 el('courseBack').href='kezdes.html';
 txt('courseBack','← Назад к первым словам с Анной');
}
for(const [i,pair] of pairs.entries()){
 const option=make('option',pair.words.map(w=>w[0]).join(' / '),'hu');
 option.value=String(i);el('studyPair').append(option);
}
function studyCard(){
 cancel();
 const pair=pairs[Number(el('studyPair').value)]||pairs[0];
 txt('studyWhy',pair.why);txt('studyStatus','');
 const list=el('studyWords');list.replaceChildren();
 for(const [hu,ru,path] of pair.words){
  const row=make('div','');row.className='word-row';
  const word=make('strong',hu,'hu');
  const controls=make('div','');controls.className='controls study-buttons';
  for(const [caption,rate] of [['▶ Послушать',1],['🐢 Медленно · 75%',.75]]){
   const b=button(caption,()=>play(path,rate,false));b.setAttribute('aria-label',caption+' — '+hu);controls.append(b);
  }
  const translation=make('details','');
  translation.append(make('summary','Показать перевод'),make('p',ru,'ru'));
  row.append(word,controls,translation);list.append(row);
 }
}
let wasResult=false;
function setMode(on,focus){
 if(on===studyMode)return;
 cancel();
 if(on)wasResult=!el('result').hidden;
 studyMode=on;
 show('study',on);show('quizGuide',!on);show('round',!on&&!wasResult);show('result',!on&&wasResult);
 txt('pageTitle',on?'Два похожих слова':'Какое слово вы слышите?');
 txt('mode',on?'Проверить себя на слух':'Сначала сравнить слова без оценки');
 if(on){studyCard();if(focus)el('studyTitle').focus();}
 else {
  if(!wasResult)txt('audioStatus',resolved?'':heard?'Выберите слово.':'Сначала прослушайте запись до конца.');
  if(focus)(wasResult?el('resultTitle'):resolved?el('next'):heard?el('choices').firstElementChild:el('play')).focus();
 }
}
el('studyPair').addEventListener('change',studyCard);
el('studyStop').addEventListener('click',()=>{cancel();txt('studyStatus','Воспроизведение остановлено.');el('studyPair').focus();});
el('mode').addEventListener('click',()=>setMode(!studyMode,true));
if(params.get('mode')==='study')setMode(true,false);
el('mode').disabled=false;
