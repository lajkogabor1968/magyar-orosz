"use strict";

const SCOPE = new URL(self.registration.scope);
const PREFIX = "tanmuhely-pwa-offline-" + encodeURIComponent(SCOPE.href) + "-";
// Generated from the public index dependencies by tests/pwa-shell-manifest.cjs.
const SHELL_BUILD = "43cb00d397a603845815";
const SHELL_ASSETS = [
 [
  "a1-a2-study-pairs.js?v=1",
  "3212203f91751c837a4aac2ef6d54efe3b16be4109bc4c2cdaa78d47eb8ef6fe"
 ],
 [
  "a1-adaptive.js?v=20261231-januari-candidate",
  "01a6e976249ea3db87c2dcd2c514c3f5dd00e9cbd048711585c1a8582647cecd"
 ],
 [
  "a1-anna-dialogue-review.js?v=20261221",
  "157e5b5cdf0c0c59e70e98956b7bd2748621ada744f21990353e4edb978f7035"
 ],
 [
  "a1-city-tiles.webp",
  "2c97a3d0b17e8a848fcca6f2ff22d7454e0b9a2b0ddf125335779df65646414b"
 ],
 [
  "a1-conversations.js?v=20261124-a1-practice2",
  "1c9ae97358ba697f3ffd551fd5c411c3cf4c26b7d755226421919a452b74971b"
 ],
 [
  "a1-daily-plan.js?v=20261220-recurring",
  "169e1b9393f26deecd7960311c8cd14e7cbd69786bd447bbf2038e0c02c920f5"
 ],
 [
  "a1-grammar-focus.js?v=1",
  "860c416a9c5828700321be024d75c5626967e367b10ce62361f784804ff5f962"
 ],
 [
  "a1-grammar-journal.js?v=1",
  "dc2603f7f788c579adfd6b33225fdf14180d0d6ab03ad18a05c3d8bf43395cdc"
 ],
 [
  "a1-grammar-review-bank.js?v=20261231-januari-candidate",
  "13dc45aa242de2f843535f5669909a87b42f341daaeea57f6e885e8db1f56f09"
 ],
 [
  "a1-guided-lessons-13-16.js?v=20261129-consolidation1",
  "6a823fd6ff515fd046a92ba20a4f1c1556ae02d5ff511d5fdf2070f98c442ce5"
 ],
 [
  "a1-guided-lessons-17-20.js?v=20261129-consolidation1",
  "aad13d85672780a11e93c62f3f4270a8c9a88d417adf6377cd04e8ad95e675b8"
 ],
 [
  "a1-guided-lessons-21-24.js?v=20261129-consolidation1",
  "de5b84d18a8ecb8fefc9a801b245bf661da6248bc690635d3afaad4fafc8b095"
 ],
 [
  "a1-guided-lessons-25-28.js?v=20261129-consolidation1",
  "27cddb07f6d61424cba2fe8ef8ff2976cedf393786a22e2cb7bbfa059127347c"
 ],
 [
  "a1-guided-lessons-29-32.js?v=20261129-audit3",
  "884ab05520eada0c8de31770e2a42ec053386c633f7ab6fe4fd4a6f7e8c573c7"
 ],
 [
  "a1-guided-lessons-33-36.js?v=20261129-audit2",
  "b2715d918181b7d2916432d3fd808bcceec12eac359ada8d541ab58926db9117"
 ],
 [
  "a1-guided-lessons-37-40.js?v=20261129-audit2",
  "46bd9fa06c091b6032aa05270cf86f3a29e6d07de225166bc8e3f6616587c888"
 ],
 [
  "a1-guided-lessons-41-44.js?v=20261129-audit3",
  "4d8687748c3a4ee704372019b744b26757f892de4459359760cc2d76f4e0dade"
 ],
 [
  "a1-guided-lessons-45-46.js?v=20261129-review1",
  "d5971c5ed5c35dd47fa29a14036c1cbfbc3fffbcea8accf875f4ed15544e4613"
 ],
 [
  "a1-guided-lessons-next.js?v=20261129-consolidation1",
  "c4c7125166b3e2fd14d593278268c6a566e9554bc5fb2ebf3b539d600877d0ed"
 ],
 [
  "a1-home-tiles.webp",
  "77b3c908f5de530cd6adf041c0bc9b32ec4229f379cda2ca94723c8af90241ae"
 ],
 [
  "a1-listening.js?v=20261214-journey2",
  "88a77875797e6fdc7dc6757f460c9727d74a263a39ca95133219dd4c1ab1d5f0"
 ],
 [
  "a1-load-guide.js?v=20261221-senses",
  "b6ecf3165c47c534ac984bb1fbe40e21807e16b3ebfd16fe62b6c116f0558a4f"
 ],
 [
  "a1-motivation.js?v=20261220-weekly",
  "b17aa9aecfd7bc99009984ba3bb609d71c10a3aa65b8a9d16947019b1c720cbd"
 ],
 [
  "a1-personal-review.js?v=20261220-recurring",
  "0ce0a3ade11139c8b97a7c7460e16ebbd45df748f93fd7d0580762bb7f2da4a3"
 ],
 [
  "a1-practice-tools.js?v=20261124-recall1",
  "34ae0a84b6870a1e75161882f267579af2ffa5ab6fde5bcaeb6f3a8c310100bb"
 ],
 [
  "a1-recall.js?v=20261124-recall1",
  "8891974577479bf32820ef749c26b1af9d9271b78877b573fb414a9f139c0115"
 ],
 [
  "a1-rewards.js?v=20261220-goal",
  "403f6b420cc95ed522033c12b0af1cf0205aa0c4456ab5312757143a19af61e0"
 ],
 [
  "a1-sense-history.js?v=20261231-januari-candidate",
  "8c4c576060e7d6a31f462def9a45e6c3c6bfed22dc68e32cc12a22187a73d5f6"
 ],
 [
  "a1-shopping-tiles.webp",
  "c0a609737c808040b8fb5af67daf5e665cd913c0391319f616fa56b3ef037c28"
 ],
 [
  "a1-skill-review.js?v=20261220-missions",
  "5e6d876c4ebfa38de1921dc2778103c0317e8a96454a1dfc6394789bf35e3e97"
 ],
 [
  "a1-story-scenes.webp",
  "a584dc9af3115b8f52d60183d06c2a7066fec33b92e192647f3d32cfe64d95a7"
 ],
 [
  "a1-tematikus-szovegek.js?v=20261207-manual-audio",
  "547e54f7722ce6149611f81583d393eb7b4025806fbbcd628a2d970ba0830d36"
 ],
 [
  "a1-topic-supplements.js?v=20261231-januari-candidate",
  "83623e63529fff909c691c9be7bd873f4bdf73e4ea545672da32159c6e00b114"
 ],
 [
  "a1a2-hibakartyak.js?v=20261123-a1-contextfix1",
  "8e531a708a576b3398637343bb9f7747111e21b935c06a46491bf0291c791f4c"
 ],
 [
  "a1a2-tankonyvi-kiegeszites.js?v=20261122-napirend-multido2",
  "867a20601b6d74bb85d11681a18cc923dfbae278d24f08b3d15b99e95654a481"
 ],
 [
  "a2-clothing-roleplay.js?v=20261231-januari-candidate",
  "62609c006c62d16a8de8eecd14c3051af0ff52969ec2e04684c0867c4bbab454"
 ],
 [
  "a2-grammar-drills.js?v=20261231-januari-candidate",
  "4d32ed66ea114dbf61ddcd8566d29c0f0ef99ebca8cf39421ccf1d9f8415ccec"
 ],
 [
  "a2-grammar-tables.js?v=2",
  "4b110f9ec6a437cfe859946cbd91fca085e3f25e478f02bf8877f1d6cb1bb28c"
 ],
 [
  "a2-guided-lessons.js?v=20261231-januari-candidate",
  "18046604bdb4dbd82202b55a34dfc00ea7b0c4b03c87ca9d89f796bdb34fe13f"
 ],
 [
  "a2-independent-listening.js?v=20261227-a2-integrated2",
  "3b3efd9aca58e322970f38d62a69439e73410dbef004d2fae5b77b1ec928c9e7"
 ],
 [
  "account-workbook-scope.js?v=20270102-active-sync",
  "ba8a52ef0f94110225140e42221709da9415333acb7f7b2e3354d8d01e9f25e0"
 ],
 [
  "anna-character.webp",
  "8e9acf4d4a66d10300aa2e7e4e630965b5157e8dfc67646fb4f378dad5f15393"
 ],
 [
  "app.js?v=20261214-journey2",
  "b54633c5915275f819ea9576c68a1b9c7be2841dfa489abe0ec1862ec972cfae"
 ],
 [
  "audio/a1-piper.js?v=f3052837eb412379",
  "f3052837eb412379284065938a6831d5be3f3e7ab4cf541adcb67ef7527861e6"
 ],
 [
  "audio/dialogue-manifest.js?v=20261122-gabor-tts1",
  "1c328bba62076462174df2cb6a6988cc80a13c274f45cb06797f307e33c2b190"
 ],
 [
  "audio/elevenlabs-pilot.js?v=20261231-januari-candidate",
  "1a67ba8f159cade3b81d1b09e8731b684b414b6d026c8a23b7d3e93f6355e304"
 ],
 [
  "audio/gabor-a1-pilot.js?v=20261124-a1-practice2",
  "01ccc4d33e33af1f1266578c11237f90fa8e710e714ff02b92cdb8cc5f9decff"
 ],
 [
  "audio/hu-manifest.js",
  "fc3451825aed614a60120cda31981d9070ad2e0656972100b3cadcdfa7fed812"
 ],
 [
  "choice-options.js?v=20261124-conversations",
  "da6a61883ff3f12780ced9f63e3d4543ce4122c1cf50c6aff6e57bb9c1063f38"
 ],
 [
  "clean-interface.css?v=20270102-audio-controls",
  "bc2110f6d71dc833e6886a4cc2581e99ae6af213764e947a9169911b867d861d"
 ],
 [
  "coach.js?v=20261129-consolidation1",
  "fc88f83f450965070587d551ddf91dd84de1e26e372f18f2f8772338348fde18"
 ],
 [
  "conversation.js?v=20261214-journey2",
  "c6d06cae9b90bf5b2c8aad16078b1d04a89aa525d397ee5dee540afcb8bcb9aa"
 ],
 [
  "course-language.js?v=20261216-guest-entry",
  "e78fc1971747ae12b09aaf39ec857f2154f525a576f3f0fd5c592a546ec0f3f8"
 ],
 [
  "course-linear.js?v=1",
  "a12cb98f1bbbb4e1108ad4507fb0b55b15706a9f9ac262fa00df3a230790dd8e"
 ],
 [
  "course-review.js?v=20270102-review-priority",
  "0208730f1a1b4c88398a09be36898ede55ec4c90a06c8cbe36a99cd709553ab1"
 ],
 [
  "course-routes.js?v=20261216-b2-twenty",
  "d2509f37f2a37f0273e1de68287dc47acc7634773ea5600c1e133b6c682a43d5"
 ],
 [
  "data.js?v=20261231-januari-candidate",
  "4f0f43ead3d04b2c0ffef460b98475bc416af0cf26b3e3d27a1d3016dfdc9ac3"
 ],
 [
  "ecl-vocab.js?v=20261129-dict1",
  "55d8129533b3fb5ec10c65f82e28d085e51fed823f0d175586c5c1da6d3095b3"
 ],
 [
  "exam.js?v=20261121-exam-audit",
  "bf6c88632e6155b8ea9e7e9959ef91145cea42a633702e02be38a93e429e7a18"
 ],
 [
  "grammar-habit.js?v=20261214-1",
  "0875c22512f60a7f58515a139b6f617b80e1b00f217068450721fe3c4e11d26e"
 ],
 [
  "index.html",
  "1db79a30cd4b0c7b788d6a2a8b9e9b6685d4092ece05f68ca14ce448ddcc0363"
 ],
 [
  "landing.css?v=20261123-a1-less-clutter3",
  "21da242e1545608034ab6f796afaa6fd44a54c560be73a9fba2d4a33bfea65d2"
 ],
 [
  "landing.js?v=20270102-a1-a2-transition",
  "aca0c46e08cb69440d0a7ad9eae0e041aa947aa325bff80b9457cc191046f692"
 ],
 [
  "lesson-book.js?v=20270102-card-resume",
  "d552e19d13957633d02cc8cb0a8981e0fee4d0bba7c01ff49f35b44e4fcae000"
 ],
 [
  "lesson-progress-core.js?v=20270102-active-history",
  "fa407a508151e56ae6cb2b387ad025bafa722bdea4f60ef7279a4058169008e7"
 ],
 [
  "level-navigation.css?v=20261214-course-search",
  "c4178bde089102d31201127952454a5082f55efd44a00f3f6fd673a1b642db59"
 ],
 [
  "level-navigation.js?v=20261218-youtube",
  "e0afac92fe603ca5b7f397d431cd00174bd692db9696b84c47182c15fe294c0f"
 ],
 [
  "manifest.webmanifest",
  "e2bb030bf91c2e42c644600f2cf014ba88323269f76708b9226cee55be703ed1"
 ],
 [
  "online-lessons.js?v=20261121-01",
  "94111c354a87652c8da126f0e72a84e5e7f23591bbd464e0a3029f0bbca7bd16"
 ],
 [
  "progress-backup.js?v=6-shared-core",
  "fb4f61bb2eaca8a70660f6782657c4f0706af673e3bb0bad22346b8b9c7f567b"
 ],
 [
  "pwa-card-audio.json",
  "354b23dd2e23be5c520a1aa61f8e709282739f48cf3286d0e1df858c610d9cee"
 ],
 [
  "pwa-icon-192.png",
  "60e18e9142fee2ff8a3e7fb6df683b18a9f46ff6e904ae55daae63dcd5fddf00"
 ],
 [
  "pwa-icon-512.png",
  "05e023f1ee132a33077724d2e241660593ba0066f2b4b560f4e5c4b08835e640"
 ],
 [
  "pwa-install.js?v=20270102-offline-lesson-audio",
  "867237f6ecfdb11797dcd4f0a583ced2e700c39075d14e4b071a6581a129bd6a"
 ],
 [
  "quizlet-lesson-links.js?v=20261122-lesson-links1",
  "77ec400bc084d72f5c3452b0b74bf125ef9a120f13d51e4ba50b340ce9835b80"
 ],
 [
  "quizlet-reviewed-2.js?v=20261122-reviewed2",
  "3c7e76ebe952f83594cd2334888471b3a2d4f9c60940454e9a7daf5137630623"
 ],
 [
  "quizlet-reviewed-3.js?v=20261129-audit2",
  "5f2b96b7bef7945dcd1e86cd2af550e70c6921d87d05829cdac23251b31470c4"
 ],
 [
  "quizlet-reviewed.js?v=20261122-reviewed1",
  "1bfdc9aa237f30a9378d3e28e612601d9ff8bd19011e555e1e0a031260f39b02"
 ],
 [
  "speech.js?v=20261207-female-strict",
  "1ab7a5b9efa0b5824e97325142e1d560d55227070104514ed43285e98dfe8f84"
 ],
 [
  "study-habit.js?v=20270102-review-priority",
  "6de1484f5247af50da4503fe2e27fc183788e8838ce3cf0cbc41d59dea257c4b"
 ],
 [
  "study-route.css",
  "fa946064d31e6ffff973615e82e080c7a91f00d96dc36e430b7186d95a1806f3"
 ],
 [
  "study.js?v=20261124-course-home",
  "247d73387711af11f24629f987a735249f0beae5a44ccc72b03229402a49baf1"
 ],
 [
  "style.css",
  "824b81feb481411bfe90ddf803abe097a7fcecb772326dd05de411714e1d086c"
 ],
 [
  "voice-compare.js?v=20261123-a1-selfcheck-voice-reset11",
  "d214cb421a9736f5d2a28230e45612a00180f4713b3e8e980c1fd15eeb2d59df"
 ],
 [
  "word-memory-game.js?v=20261216-no-rush",
  "81bf5862742edc83d62713e4eaca751332e3759752f3bc68d2b7ab6faea35c5c"
 ],
 [
  "word-quest-game.js?v=20261216-keyboard",
  "bc09f873eda7d6c45daf770594a7c2a668ce10f324e152ccf9564ad0c22e2e34"
 ],
 [
  "workshop-focus.css?v=20261220-personal",
  "99f216d838c88be4555a6269c8860053daf7a3033d6e2010b1b02b2aeb86869c"
 ]
];
const CACHE = PREFIX + "v4-" + SHELL_BUILD;
const OFFLINE = new URL("pwa-offline.html", SCOPE).href;
const INDEX = new URL("index.html", SCOPE).href;
const MARKER = new URL(".pwa-shell-ready-" + SHELL_BUILD, SCOPE).href;
const AUDIO_LIST = new URL("pwa-card-audio.json",SCOPE).href;
const AUDIO_SELECTED = new URL(".pwa-card-audio-selected",SCOPE).href;
const AUDIO_PREFIX = CACHE + "-cards-";
const AUDIO_LIMIT = 8 * 1024 * 1024;
const ASSETS = new Map(SHELL_ASSETS.map(([path, hash]) => [new URL(path, SCOPE).href, hash]));
const PUBLIC_PATHS = new Set(["", "index.html", "szintfelmero.html", "napi-magyar.html"]
  .map(path => new URL(path, SCOPE).pathname));
const anonymous = url => new Request(url, {
  cache: "reload", credentials: "omit", redirect: "error", mode: "same-origin"
});
let preparation, audioPreparation;
// Reading a retired worker cache must not recreate it during controllerchange.
const readCache = {match: url => caches.match(url,{cacheName: CACHE})};

self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.add(anonymous(OFFLINE));
  await self.skipWaiting();
})()));

self.addEventListener("activate", event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE && !key.startsWith(AUDIO_PREFIX))
    .map(key => caches.delete(key)));
  await self.clients.claim();
})()));

function courseShell(url) {
  if (url.pathname !== SCOPE.pathname && url.pathname !== new URL(INDEX).pathname) return false;
  const entries = [...url.searchParams], params = url.searchParams;
  if (!entries.length) return true;
  const level = params.get("level");
  if (!["A1", "A2"].includes(level) || new Set(entries.map(([key]) => key)).size !== entries.length) return false;
  const key = level === "A1" ? "a1lesson" : "lesson";
  return entries.every(([name,value]) => name === "level" ||
    (name === "guided" && value === "1") ||
    (name === key && /^(?:[1-9]|[1-3][0-9]|4[0-6])$/.test(value)));
}

async function ready(cache, verifyAll = false) {
  if (!await cache.match(MARKER)) return false;
  if (verifyAll) for (const url of ASSETS.keys()) if (!await cache.match(url)) return false;
  return true;
}
async function prepare() {
  const cache = await caches.open(CACHE);
  if (await ready(cache, true)) return;
  await cache.delete(MARKER);
  try {
    // All downloads are anonymous, exact static URLs, and content-verified.
    // No runtime page, account, learner answer, API, payment or audio is stored.
    for (const [url, expected] of ASSETS) {
      const response = await fetch(anonymous(url));
      if (!response.ok || response.url !== url || response.redirected) throw Error("asset response");
      const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", await response.clone().arrayBuffer()));
      const hash = Array.from(digest, b => b.toString(16).padStart(2, "0")).join("");
      if (hash !== expected) throw Error("asset version mismatch");
      await cache.put(url, response);
    }
    await cache.put(MARKER, new Response(SHELL_BUILD));
  } catch (error) {
    await cache.delete(MARKER);
    for (const url of ASSETS.keys()) await cache.delete(url);
    throw error;
  }
}
async function audioCatalog() {
  const response = await readCache.match(AUDIO_LIST);
  return response ? response.json() : null;
}
async function selectedPack() {
  const response = await readCache.match(AUDIO_SELECTED);
  if (!response) return null;
  const id = await response.text();
  return /^(A1|A2):(?:[1-9]|[1-3][0-9]|4[0-6])$/.test(id) ? id : null;
}
function audioCache(id) { return AUDIO_PREFIX + id.replace(":", "-"); }
async function audioStatus(id) {
  const selected = await selectedPack(), catalog = await audioCatalog();
  const pack = catalog?.packs[id];
  let complete = selected === id && !!pack;
  if (complete) for (const file of pack.files) {
    if (!await caches.match(new URL(file,SCOPE).href,{cacheName:audioCache(id)})) { complete=false; break; }
  }
  return {ready:complete,selected,count:pack?.files.length||0,missing:pack?.missing||0,available:!!pack};
}
async function prepareAudio(id) {
  if (!preparation) preparation=prepare().finally(()=>{preparation=undefined;});
  await preparation;
  const catalog=await audioCatalog(), pack=catalog?.packs[id];
  if (!pack || pack.files.length>180) throw Error("unknown pack");
  if ((await audioStatus(id)).ready) return;
  const previous=await selectedPack(), name=audioCache(id), cache=await caches.open(name);
  try {
    let size=0;
    for (const file of pack.files) {
      if (!/^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(file)) throw Error("invalid path");
      const url=new URL(file,SCOPE).href, expected=catalog.assets[file];
      const response=await fetch(anonymous(url));
      if (!response.ok || response.status!==200 || response.url!==url || response.redirected) throw Error("audio response");
      const bytes=new Uint8Array(await response.clone().arrayBuffer());
      size+=bytes.length;
      if (!bytes.length || size>AUDIO_LIMIT) throw Error("audio size limit");
      // Git blob SHA-1 includes the object header, exactly as pinned by git ls-tree.
      const header=new TextEncoder().encode("blob "+bytes.length+"\0");
      const input=new Uint8Array(header.length+bytes.length);input.set(header);input.set(bytes,header.length);
      const digest=new Uint8Array(await crypto.subtle.digest("SHA-1",input));
      if (Array.from(digest,b=>b.toString(16).padStart(2,"0")).join("")!==expected) throw Error("audio file version mismatch");
      await cache.put(url,response);
    }
    const shell=await caches.open(CACHE);
    await shell.put(AUDIO_SELECTED,new Response(id));
    // Keep at most one explicitly selected lesson pack.
    const keys=await caches.keys();
    await Promise.all(keys.filter(key=>key.startsWith(AUDIO_PREFIX)&&key!==name).map(key=>caches.delete(key)));
  } catch(error) {
    if(previous!==id)await caches.delete(name);
    throw error;
  }
}
async function offlineAudio(url,range) {
  const id=await selectedPack(), catalog=await audioCatalog();
  const pack=catalog?.packs[id];
  if (!pack || !pack.files.includes(url.pathname.slice(SCOPE.pathname.length))) return null;
  const response=await caches.match(url.href,{cacheName:audioCache(id)});
  if (!response) return null;
  // A full, exact, hash-verified body also needs deterministic media
  // metadata: browsers may make a second byte-range probe while decoding.
  const bytes=await response.arrayBuffer(), total=bytes.byteLength;
  if (!range) return new Response(bytes,{status:200,headers:{"Content-Type":"audio/mpeg","Accept-Ranges":"bytes","Content-Length":String(total)}});
  const match=/^bytes=(\d*)-(\d*)$/.exec(range);
  let start=0,end=total-1;
  if (match && (match[1]||match[2])) {
    if (!match[1]) start=Math.max(0,total-Number(match[2]));
    else { start=Number(match[1]); if(match[2])end=Math.min(end,Number(match[2])); }
    if (Number.isSafeInteger(start)&&Number.isSafeInteger(end)&&start>=0&&start<=end&&start<total)
      return new Response(bytes.slice(start,end+1),{status:206,headers:{"Content-Type":"audio/mpeg","Accept-Ranges":"bytes","Content-Range":"bytes "+start+"-"+end+"/"+total,"Content-Length":String(end-start+1)}});
  }
  return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+total}});
}

self.addEventListener("message", event => {
  const port = event.ports?.[0], type = event.data?.type, sender = event.source?.url;
  if (!port || !sender || !["shell-status", "shell-prepare","audio-status","audio-prepare"].includes(type)) return;
  const url = new URL(sender);
  if (url.origin !== SCOPE.origin || !courseShell(url)) return;
  event.waitUntil((async () => {
    try {
      if (type.startsWith("audio-")) {
        const id=event.data?.id;
        if(!/^(A1|A2):(?:[1-9]|[1-3][0-9]|4[0-6])$/.test(id))throw Error("unknown pack");
        if(type==="audio-prepare"){
          if(audioPreparation)throw Error("another preparation");
          audioPreparation=prepareAudio(id).finally(()=>{audioPreparation=undefined;});
          await audioPreparation;
        }
        port.postMessage(await audioStatus(id));return;
      }
      if (type === "shell-prepare") {
        if (!preparation) preparation = prepare().finally(() => { preparation = undefined; });
        await preparation;
      }
      port.postMessage({ready: await ready(readCache, true), build: SHELL_BUILD});
    } catch { port.postMessage({ready: false, failed: true, build: SHELL_BUILD}); }
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("authorization")) return;
  const url = new URL(request.url);
  if (url.origin !== SCOPE.origin) return;
  // Only an exact public female-recording file, never arbitrary media or query.
  if(request.mode!=="navigate" && !url.search && url.pathname.startsWith(SCOPE.pathname) &&
      /^audio\/elevenlabs\/[a-f0-9]{32}\.mp3$/.test(url.pathname.slice(SCOPE.pathname.length))){
    event.respondWith((async()=>{
      // Only a user-selected, complete and version-pinned recording pack
      // is cache-first. Unselected audio still uses the network, never
      // another cache or another voice. Avoid offline speculative probes.
      let saved;try{saved=await offlineAudio(url,request.headers.get("range"));}catch{/* Storage disabled: the online recording can still play. */}
      if(saved)return saved;
      try{return await fetch(request);}catch{return Response.error();}
    })());return;
  }
  if(request.headers.has("range"))return;
  if (request.mode !== "navigate") {
    if (!["script", "style", "image", "manifest"].includes(request.destination) || !ASSETS.has(url.href)) return;
    event.respondWith((async () => {
      try { return await fetch(request); }
      catch {
        return (await ready(readCache) && await readCache.match(url.href)) || Response.error();
      }
    })());
    return;
  }
  if (!PUBLIC_PATHS.has(url.pathname)) return;
  const shell = courseShell(url);
  if (url.search && !shell) {
    const params = [...url.searchParams];
    if (url.pathname !== new URL("napi-magyar.html", SCOPE).pathname ||
        params.length !== 1 || params[0][0] !== "level" ||
        !["A1", "A2", "B1", "B2"].includes(params[0][1])) return;
  }
  event.respondWith((async () => {
    try { return await fetch(request, { cache: "no-store" }); }
    catch {
      if (shell && await ready(readCache, true)) {
        const index = await readCache.match(INDEX);
        if (index) return index;
      }
      return (await readCache.match(OFFLINE)) || Response.error();
    }
  })());
});
