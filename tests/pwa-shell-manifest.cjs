"use strict";
// Exact content-addressed allowlist. Run with --write whenever any listed
// index dependency changes; CI rejects stale or incomplete manifests.
const {readFileSync, writeFileSync} = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const assert = require("node:assert/strict");
const root = path.join(__dirname, "..");
const read = file => readFileSync(path.join(root,file));
const hash = body => crypto.createHash("sha256").update(body).digest("hex");
const html = read("index.html").toString();
const paths = new Set(["index.html","pwa-icon-512.png","pwa-card-audio.json"]);
for(const match of html.matchAll(/<(?:script|link|img)\b[^>]*?\b(?:src|href)="([^"]+)"/g)) paths.add(match[1]);
for(const file of [...paths]) if(file.split("?")[0].endsWith(".css")){
  for(const match of read(file.split("?")[0]).toString().matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) paths.add(match[1]);
}
const assets = [...paths].sort().map(url=>{
  assert.match(url,/^(?:[\w-]+\/)*[\w.-]+\.(?:html|js|css|webmanifest|png|webp|json)(?:\?v=[\w.-]+)?$/);
  // Only public runtime index dependencies; no account or private page.
  assert.ok(!/(?:billing|premium|checkout|paddle|supabase|payment|auth)/i.test(url),url);
  assert.ok(!url.includes(".."),url);
  return [url,hash(read(url.split("?")[0]))];
});
const build = hash(JSON.stringify(assets)).slice(0,20);
const file = path.join(root,"pwa-sw.js");
const original = read("pwa-sw.js").toString();
const expected = original.replace(/const SHELL_BUILD = "[^"]+";/, 'const SHELL_BUILD = "'+build+'";')
 .replace(/const SHELL_ASSETS = \[[\s\S]*?\];/,"const SHELL_ASSETS = "+JSON.stringify(assets,null,1)+";");
if(process.argv.includes("--write")) writeFileSync(file,expected);
else assert.equal(original,expected,"Regenerate public offline shell manifest (node tests/pwa-shell-manifest.cjs --write)");
console.log("Public offline shell: "+assets.length+" SHA-256 verified assets, "+build);
