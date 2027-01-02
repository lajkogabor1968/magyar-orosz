import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const scope = {window: {}};
runInNewContext(readFileSync(new URL("./a2-grammar-drills.js", import.meta.url), "utf8"), scope);
const drills = scope.window.A2GrammarDrills;
assert.equal(Object.keys(drills).length, 46);
assert.ok(Object.values(drills).every(rows => rows.length === 4 || rows.length === 8));
assert.equal(Object.values(drills).flatMap(rows => rows.slice(0, 4)).length, 184);
const cases = [
["culture-leisure", 2, "Anná___ tetszik a dal.", "nak"],
["restaurant-order", 2, "A sajtból húsz deká___ kérek.", "t"],
["core-2", 0, "в новую квартиру", "ba"],
["travel-personal", 2, "в Печ", "re"],
["sports", 3, "на тренировку", "re"],
["moving-home", 2, "уношу стул от окна", "tól"],
["gift", 0, "для Анны", "nak"],
["memorable-day", 2, "несмотря на плохую погоду", "ellenére"],
["technology", 1, "скачай приложение", "le"],
["parcel", 3, "распишитесь здесь", "alá"],
];
for (const [id,i,hint,answer] of cases) {
  const row=drills[id][i];
  assert.ok(row[0].includes(hint), id);
  assert.equal(row[1],answer,id);
  assert.equal(new Set(row.slice(1,4)).size,3,id);
}
assert.equal(drills["culture-leisure"][2][0].replace("___",drills["culture-leisure"][2][1]), "Annának tetszik a dal.");
assert.equal(drills["restaurant-order"][2][0].replace("___",drills["restaurant-order"][2][1]), "A sajtból húsz dekát kérek.");
assert.ok(drills.doctor[1][4].includes("Fáj a lábam"));
const guided=readFileSync(new URL("./a2-guided-lessons.js",import.meta.url),"utf8");
assert.ok(guided.includes("Lábam может означать и одну ногу, и обе ноги"));
assert.ok(!guided.includes("Это одна моя нога; fájnak требует множественного подлежащего."));
console.log("PASS: A2 184 original drills (also supports 184 appended sprint items), 2 stem corrections, 8 hints, paired body-part explanation");
