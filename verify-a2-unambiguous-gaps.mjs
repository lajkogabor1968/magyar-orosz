import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./a2.html", import.meta.url), "utf8");
const gaps = [...source.matchAll(/"gap":(\["(?:[^"\\]|\\.)*",\[(?:"(?:[^"\\]|\\.)*"(?:,)?)*\],\d+,"(?:[^"\\]|\\.)*"\])/g)].map(m => JSON.parse(m[1]));
assert.ok(gaps.length >= 10, "A2 gap questions missing");
const expected = [
  ["Én holnap délután ___ a lakást?", "megnézhetem"],
  ["Tegnap ___ volt, mint ma.", "olcsóbb"],
  ["Én Szegedre ___ utazni.", "szeretnék"],
  ["Én két napja ___.", "köhögök"],
  ["Én hetente kétszer ___ órára.", "járok"],
];
for (const [prompt, answer] of expected) {
  const match = gaps.filter(g => g[0] === prompt);
  assert.equal(match.length, 1, prompt);
  assert.equal(match[0][1][match[0][2]], answer, prompt);
}
for (const [prompt, choices, index] of gaps) {
  assert.ok(Number.isInteger(index) && index >= 0 && index < choices.length, prompt);
  assert.equal(new Set(choices).size, choices.length, prompt);
}
console.log("PASS: A2 gap prompts, answer keys and choice integrity");
