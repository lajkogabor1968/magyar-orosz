"use strict";
// Verify the exact checked-out Git tree, not the contents of a partial local
// checkout. Legacy paths remain intact and aliases are classified, not deleted.
const {execFileSync}=require("node:child_process"),{readFileSync}=require("node:fs"),{runInNewContext}=require("node:vm"),assert=require("node:assert/strict");
const vm={window:{}};runInNewContext(readFileSync("audio/elevenlabs-pilot.js","utf8"),vm);
const manifest=vm.window.TanuloElevenLabsPilot;assert.equal(manifest.voiceMode,"female-only");
const clips=manifest.clips,files=new Map(),groups=new Map(),voices={female:0,male:0};
for(const line of execFileSync("git",["ls-tree","-r","HEAD","audio/elevenlabs"],{encoding:"utf8"}).trim().split("\n")){
 const [meta,path]=line.split("\t");if(path)files.set(path,meta.split(" ")[2]);
}
for(const [key,path] of Object.entries(clips)){
 const parsed=JSON.parse(key);assert(Array.isArray(parsed)&&parsed.length===2);
 const [voice,phrase]=parsed;assert(Object.hasOwn(voices,voice)&&typeof phrase==="string"&&phrase.trim());voices[voice]++;
 assert.match(path,/^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/);
 assert(files.has(path),"missing "+path);
 if(!groups.has(path))groups.set(path,[]);groups.get(path).push(parsed);
}
const norm=s=>s.normalize("NFC").trim().toLocaleLowerCase("hu-HU").replace(/[.!?]+$/,"");
let voiceAliases=0,phraseAliases=0;
for(const [p,aliases] of groups){
 if(aliases.length===1)continue;
 assert.equal(aliases.length,2,"unexpected alias count "+p);
 if(aliases[0][1]===aliases[1][1]&&aliases[0][0]!==aliases[1][0])voiceAliases++;
 else{assert.equal(aliases[0][0],aliases[1][0]);assert.equal(norm(aliases[0][1]),norm(aliases[1][1]),"unexpected phrase alias "+p);phraseAliases++;}
}
const blobs=new Map();for(const [path,sha] of files){if(!blobs.has(sha))blobs.set(sha,[]);blobs.get(sha).push(path);}
const duplicateBlobs=[...blobs.values()].filter(a=>a.length>1).length;
const referencedDuplicateBlobs=[...blobs.values()].filter(a=>a.filter(p=>groups.has(p)).length>1).length;
assert.equal(referencedDuplicateBlobs,0,"unexpected duplicate referenced audio blobs");
console.log("INVENTORY",JSON.stringify({mode:manifest.voiceMode,keys:Object.keys(clips).length,voices,uniqueReferenced:groups.size,trackedFiles:files.size,missing:0,malformed:0,voiceAliases,phraseAliases,unreferencedToThisManifest:files.size-groups.size,duplicateBlobs,referencedDuplicateBlobs}));
