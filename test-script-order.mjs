import assert from 'node:assert/strict';
export function assertBlockingScriptOrder(html, expected) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, '');
  const scripts = [...clean.matchAll(/<script\b[^>]*\ssrc="([^"]+)"[^>]*>/gi)]
    .map(match => ({src:match[1].split(/[?#]/)[0].replace(/^\.\//,''), tag:match[0]}));
  let last = -1;
  for (const name of expected) {
    const indices = scripts.flatMap((entry,index) => entry.src===name?[index]:[]);
    assert.equal(indices.length,1,`Exactly one script is required: ${name}`);
    const index = indices[0];
    assert.ok(index > last,`Script out of order: ${name}`);
    assert.doesNotMatch(scripts[index].tag,/\s(?:async|defer)(?=\s|=|>)/i,`Loading must block: ${name}`);
    last=index;
  }
}
