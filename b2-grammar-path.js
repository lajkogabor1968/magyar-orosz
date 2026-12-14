/* Canonical titles, addresses and progress key for the B2 grammar practice. */
(() => {
 'use strict';
 const topics=[
  ['Нереальное условие в прошлом','Ha tudtam volna…'],
  ['Цель действия: hogy и повелительное наклонение','…hogy elérjem a vonatot.'],
  ['Уступка и противопоставление','Bár esett, mégis elindultunk.'],
  ['Косвенная речь и пересказ','Azt mondta, hogy…'],
  ['Личные формы инфинитива','Nekem kell indulnom.'],
  ['Фокус: «только» и отрицание','Csak Mari… / Mari csak a címet…']
 ];
 const scoreKey=profile=>'magyar-orosz.kontrasztiv.v1'+(profile&&profile!=='guest'?':'+profile:'');
 const href=i=>'kontrasztiv-nyelvtan.html?level=B2&topic='+(i+1)+'&from=map';
 window.B2GrammarPath={topics,scoreKey,href};
})();
