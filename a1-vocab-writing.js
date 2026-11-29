'use strict';
(()=>{
function normalize(value){
 return String(value??'').normalize('NFC').trim().toLocaleLowerCase('hu-HU').replace(/\s+/gu,' ').replace(/[.!?]+$/u,'').trim();
}
function variants(target){
 const key=normalize(target);
 const aliases={
  'nincs(en)':['nincs','nincsen'],
  'segít (valakinek)':['segít','segít valakinek'],
  'szülő (szüleim)':['szülő','szüleim'],
  'tábla (csoki)':['tábla','tábla csoki','tábla csokoládé'],
  'ad valamit valakinek':['ad','ad valamit','ad valakinek'],
  'csinál valamit':['csinál'],
  'kér valamit':['kér'],
  'vesz valamit':['vesz']
 };
 return [...new Set([key,...(aliases[key]||[]).map(normalize)])];
}
function fold(value){return normalize(value).normalize('NFD').replace(/\p{M}/gu,'').normalize('NFC')}
function grade(input,row,words=[]){
 const value=normalize(input),allowed=variants(row[0]);
 if(!value)return {kind:'empty',correct:false};
 if(allowed.includes(value))return {kind:'correct',correct:true};
 if(allowed.some(v=>fold(v)===fold(value)))return {kind:'accent',correct:false};
 // Other dictionary words sharing the exact Russian gloss are not necessarily
 // interchangeable in context. Do not call them wrong or award mastery.
 const other=words.some(r=>r!==row&&normalize(r[1])===normalize(row[1])&&variants(r[0]).includes(value));
 if(other)return {kind:'alternative',correct:false};
 return {kind:'retry',correct:false};
}
function promptHint(row){
 const key=normalize(row[0]);
 if((key==='a'||key==='az')&&row[1].includes('артикль')){
  return row[2].replace(/^(a|az)\s+/iu,'___ ');
 }
 return '';
}
window.TanmuhelyA1Writing={normalize,variants,grade,promptHint};
})();
