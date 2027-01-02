import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>{const env={window:{}};runInNewContext(readFileSync(new URL(p,import.meta.url),'utf8'),env);return JSON.parse(JSON.stringify(env.window))};
const data=load('./a2-guided-lessons.js');
const expected={
 "parcel": [
  "Megmutatná az átvételi értesítőt és az igazolványát?",
  "Itt van a csomagkövetési szám. A címzett én vagyok.",
  "Szeretnék feladni egy ajánlott levelet.",
  "Mennyibe kerül a csomag feladása normál szállítással?"
 ],
 "appointment": [
  "Szeretném módosítani az orvosi időpontomat.",
  "Ha nem érek rá kedden, lemondom az időpontot.",
  "Kérhetek új időpontot szerdára?",
  "Megfelel az időpont, de mennyi a várakozási idő?"
 ],
 "market": [
  "Összehasonlítom a két árus árait.",
  "Ez drágább, nem éri meg megvenni.",
  "Milyen fizetési módot fogadnak el?",
  "Kérek egy kiló szőlőt és fél kiló málnát."
 ],
 "train": [
  "Van közvetlen járat Szegedre?",
  "Megnézem a menetrendet a kijelzőn.",
  "Ha lekésem a járatot, új jegyet kell vennem?",
  "Másodosztályú jegyet kérek. Hol kell érvényesíteni?"
 ],
 "repair": [
  "Nem folyik a víz, ezért megnézem a vízóraállást.",
  "Tegnap áramszünet volt, ma már megfelelően működik a készülék.",
  "A bojler nem melegíti fel a vizet.",
  "A készülék meghibásodott. Lehetséges még a garanciális javítás?"
 ],
 "pharmacy": [
  "Szeretném kiváltani ezt a gyógyszert.",
  "Receptre kapható? Hol olvashatok a gyógyszer adagolásáról?",
  "Hol vannak felsorolva a lehetséges mellékhatások?",
  "A tájékoztatón az áll, hogy étkezés után. Mit jelent ez?"
 ],
 "clothes": [
  "Felpróbálhatok egy másik ruhát?",
  "Kiárusítás van, de ez a termék hibás.",
  "Visszavihetem a hibás terméket?",
  "Pénzvisszatérítést szeretnék kérni."
 ],
 "workhelp": [
  "Új feladatot kaptam. Mikor kell elvégeznem?",
  "Ma délután részt veszek egy megbeszélésen.",
  "Tudnál visszajelzést adni? Kijavítom a hibákat.",
  "Holnapra kivehetek egy szabadnapot?"
 ]
};
assert.equal(Object.keys(expected).length,8);
for(const [id,models] of Object.entries(expected)){
 const u=data.A2Units.find(u=>u.id===id);assert.ok(u,id);
 const tail=u.lesson.grammarTable.slice(-4);
 assert.deepEqual(tail.map(r=>r[0]),models);
 assert.equal(tail.length,4);
 assert.ok(!u.lesson.preparation.some(r=>models.includes(r[0])),id+" new silent models must not enter spoken preparation");
 for(const [hu,ru,tip] of tail){assert.ok(hu&&/[А-Яа-яЁё]/u.test(ru)&&/[А-Яа-яЁё]/u.test(tip));}
}
if(process.env.A2_EARLY_BASE){
 const before=load(process.env.A2_EARLY_BASE),after=JSON.parse(JSON.stringify(data));
 for(const u of after.A2Units)if(expected[u.id])u.lesson.grammarTable.splice(-4);
 assert.deepEqual(after,before,'Only 32 optional models may differ from the prior PR57 data.');
 console.log('PASS: all preexisting A2 data exactly unchanged after removing new models.');
}
console.log('PASS: 8 early A2 units, 32 original Hungarian/Russian production models.');
