"use strict";
const {readFileSync}=require("node:fs"),{runInNewContext}=require("node:vm"),{test}=require("node:test"),assert=require("node:assert/strict");
test("account workbook storage namespace, safe clear, revocation and no guest or other-account access",()=>{
 const window={frameElement:null},context={window,location:{search:""},URLSearchParams};
 runInNewContext(readFileSync("account-workbook-scope.js","utf8"),context);
 const rows=new Map([["guest","private"]]),raw={get length(){return rows.size},key(i){return [...rows.keys()][i]??null},getItem(k){return rows.get(k)??null},setItem(k,v){rows.set(k,v)},removeItem(k){rows.delete(k)}};
 let live=true;const writes=[],a=window.TanmuhelyAccountStorage.storageFor(raw,"a",()=>live,k=>writes.push(k)),b=window.TanmuhelyAccountStorage.storageFor(raw,"b",()=>true);
 assert.equal(a.getItem("guest"),null);a.setItem("route","mine");b.setItem("route","other");assert.equal(a.getItem("route"),"mine");assert.equal(b.getItem("route"),"other");
 assert.equal(a.length,1);assert.equal(a.key(0),"route");a.clear();assert.equal(rows.get("guest"),"private");assert.equal(b.getItem("route"),"other");assert.equal(a.length,0);
 assert.deepEqual(writes,["route","route"]);live=false;assert.throws(()=>a.getItem("route"),/ended/);assert.throws(()=>a.setItem("route","no"),/ended/);assert.throws(()=>window.TanmuhelyAccountStorage.storageFor(raw,"bad:scope",()=>true),/identity/);
});
