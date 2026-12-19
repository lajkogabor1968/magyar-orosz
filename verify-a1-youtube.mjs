import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('./a1-youtube-atiratok.html',import.meta.url),'utf8');
const src=html.match(/<script>\s*([\s\S]*?)<\/script>/)[1];
const nav=fs.readFileSync(new URL('./level-navigation.js',import.meta.url),'utf8');
assert.match(nav,/youtube:a\?\[entry\(/);
assert.match(nav,/YouTube videók átirata/);
assert.match(html,/wp2Iq3ej5s0&amp;t=657s/);
assert.doesNotMatch(html,/\[Zene\]|\[Bizonytalan átirat\]/);
class Node {
 constructor(){this.children=[];this.value='';this.textContent='';this.classList={add(){}};this.disabled=false;}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 setAttribute(){}
 addEventListener(){}
 setRangeText(text,start,end,mode){
  assert.equal(mode,'end');
  this.value=this.value.slice(0,start)+text+this.value.slice(end);
  this.selectionStart=this.selectionEnd=start+text.length;
 }
 focus(){}
}
const nodes=new Map(),storage=new Map();
const context=vm.createContext({document:{getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Node());return nodes.get(id)},createElement:()=>new Node()},window:{},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},console});
vm.runInContext(src,context);
const run=x=>vm.runInContext(x,context);
assert.equal(run('UNITS.length'),5);
assert.equal(run('dict.length'),58);
assert.equal(run('UNITS.every(u=>u.q.length===5&&u.words.every(w=>w.length===2)&&u.lines.every(w=>w.length===2)&&u.q.every(q=>new Set(q.slice(1,4)).size===3))'),true);
assert.equal(run('content.children.filter(n=>n.className==="word").length'),5);
run('$("forward").onclick();$("forward").onclick();');assert.equal(run('s().stage'),1);
run('$("forward").onclick();$("forward").onclick();');assert.equal(run('s().stage'),3);
assert.equal(run('s().question'),0);assert.equal(run('$("forward").disabled'),true);
run('content.children.find(n=>n.className==="stack").children.find(b=>b.textContent==="apa").onclick()');
assert.equal(run('s().first[0]'),false);assert.equal(run('$("forward").disabled'),true);
for(let i=0;i<5;i++){run('content.children.find(n=>n.className==="stack").children.find(b=>b.textContent===unit().q[s().question][1]).onclick();$("forward").onclick()')}
assert.equal(run('s().stage'),4);
run('content.children.find(n=>n.type==="button"&&n.textContent==="Проверить").onclick()');
assert.equal(run('s().writing'),false);
run('content.children.find(n=>n.autocomplete==="off").value="vagyok";content.children.find(n=>n.type==="button"&&n.textContent==="Проверить").onclick();$("forward").onclick()');
assert.equal(run('s().complete'),true);assert.equal(run('s().stage'),5);
assert.equal(run('read().states[0].complete'),true);
assert.equal(run('read().states[0].first[0]'),false);
run('$("forward").onclick()');assert.equal(run('state.unit'),1);
const savedFirstTopic = run('JSON.stringify(state.states[0])');
run('state.unit=3;s().stage=4;render()');
const field='content.children.find(n=>n.autocomplete==="off")';
const check='content.children.find(n=>n.type==="button"&&n.textContent==="Проверить").onclick()';
run(field+'.value="no";'+check);
assert.equal(run('s().writing'),false);
assert.equal(run('$("forward").disabled'),true);
assert.match(run('content.children.find(n=>n.className==="feedback bad").textContent'),/здесь нужна ő/);
run(field+'.selectionStart=1;'+field+'.selectionEnd=2');
run('content.children.find(n=>n.id==="writingLetters").children.find(b=>b.textContent==="ő").onclick()');
assert.equal(run(field+'.value'),'nő');
run(check);
assert.equal(run('s().writing'),true);
assert.equal(run('$("forward").disabled'),false);
assert.equal(run('JSON.stringify(state.states[0])'),savedFirstTopic);
console.log('PASS: A1 menu entry, 5 units, 58 words, 25 unique-option tasks, progression, correction, writing and local progress persistence (DOM simulation; not real browser).');
