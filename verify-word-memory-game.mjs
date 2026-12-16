import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const load=p=>readFileSync(new URL('./'+p,import.meta.url),'utf8');
const sandbox={window:{}};runInNewContext(load('word-memory-game.js'),sandbox);
const game=sandbox.window.WordMemoryGame;
const sample=[{hu:'alma',ru:'яблоко'},{hu:'ALMA',ru:'фрукт'},{hu:'körte',ru:'груша'},{hu:'szőlő',ru:'виноград'},{hu:'más',ru:'груша'},{hu:'',ru:'пусто'},{hu:'banán',ru:'банан'},{hu:'citrom',ru:'лимон'},{hu:'narancs',ru:'апельсин'}];
const pairs=game.pairs(sample);
assert.equal(pairs.length,5);
assert.equal(pairs[0].hu,'alma');
assert.equal(new Set(pairs.map(p=>p.ru)).size,5);
for(let round=0;round<20;round++){
 const deck=game.deck(pairs);assert.equal(deck.length,10);
 for(let i=0;i<5;i++){const cards=deck.filter(c=>c.pair===i);assert.equal(cards.length,2);assert.equal(cards.find(c=>c.lang==='hu').text,pairs[i].hu);assert.equal(cards.find(c=>c.lang==='ru').text,pairs[i].ru);}
}
for(const p of ['index.html','b1.html','b2.html'])assert.match(load(p),/src="word-memory-game\.js\?v=/);
assert.match(load('lesson-book.js'),/WordMemoryGame\?\.mount\(w\.slice\(0,requiredCardCount\(\)\)/);
for(const p of ['b1.html','b2.html'])assert.match(load(p),/WordMemoryGame\?\.mount\(words\.map/);
console.log('PASS memory game unique pairs, twenty shuffled decks and all four levels wired');
