"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.join(__dirname, "..");
const sw = fs.readFileSync(path.join(root, "pwa-sw.js"), "utf8");
const ui = fs.readFileSync(path.join(root, "pwa-install.js"), "utf8");
const origin = "https://example.test";
const scope = origin + "/magyar-orosz/";

function worker(fetch = async () => ({ status: 200 })) {
  const handlers = {}, added = [], deleted = [], fetched = [];
  const fallback = { status: 200, body: "Offline" };
  const names = ["tanmuhely-pwa-offline-v1", "tanmuhely-pwa-offline-v2", "unrelated-cache"];
  const state = { claimed: false, skipped: false };
  vm.runInNewContext(sw, {
    URL, Request, Response,
    self: {
      addEventListener(name, fn) { handlers[name] = fn; },
      registration: { scope },
      skipWaiting() { state.skipped = true; },
      clients: { claim() { state.claimed = true; } },
    },
    fetch(...args) { fetched.push(args); return fetch(...args); },
    caches: {
      async keys() { return names; },
      async delete(key) { deleted.push(key); },
      async open(key) {
        assert.equal(key, names[1]);
        return {
          async add(request) { added.push(request); },
          async match(url) { assert.equal(url, scope + "pwa-offline.html"); return fallback; },
        };
      },
    },
  });
  const fetchEvent = (url, opts = {}) => {
    let promise;
    handlers.fetch({
      request: { url: new URL(url, scope).href, mode: "navigate", method: "GET", headers: new Headers(), ...opts },
      respondWith(value) { promise = value; },
    });
    return promise;
  };
  return { handlers, added, deleted, fetched, fallback, fetchEvent, state };
}

test("worker precaches only an anonymous offline document and removes only its old cache", async () => {
  const w = worker();
  await new Promise(resolve => w.handlers.install({ waitUntil: resolve }));
  assert.equal(w.added.length, 1);
  assert.equal(w.added[0].url, scope + "pwa-offline.html");
  assert.equal(w.added[0].credentials, "omit");
  assert.equal(w.added[0].redirect, "error");
  assert.equal(w.state.skipped, true);
  await new Promise(resolve => w.handlers.activate({ waitUntil: resolve }));
  assert.deepEqual(w.deleted, ["tanmuhely-pwa-offline-v1"]);
  assert.equal(w.state.claimed, true);
});

test("only explicit public navigations fall back; successful and server-denial responses pass through", async () => {
  const w = worker(async request => {
    if (request.url.endsWith("szintfelmero.html")) return { status: 403 };
    if (request.url.endsWith("?level=A1")) return { status: 200 };
    throw new TypeError("Unauthenticated offline check");
  });
  assert.equal(await w.fetchEvent("./"), w.fallback);
  assert.equal((await w.fetchEvent("napi-magyar.html?level=A1")).status, 200);
  assert.equal((await w.fetchEvent("szintfelmero.html")).status, 403);
  assert.ok(w.fetched.every(([, options]) => options.cache === "no-store"));
});

test("billing, account, unknown routes, external hosts, auth and APIs are not intercepted", () => {
  const w = worker();
  for (const url of ["paddle-sandbox.html", "checkout", "premium.html", "login.html", "account",
    "?_ptxn=sample", "?code=sample", "napi-magyar.html?level=A1&code=sample",
    "napi-magyar.html?level=A1&level=A2", "../magyar-orosz-other/index.html",
    "https://sandbox.example.test/functions/v1/premium-lesson"]) {
    assert.equal(w.fetchEvent(url), undefined, url);
  }
  assert.equal(w.fetchEvent("./", { method: "POST" }), undefined);
  assert.equal(w.fetchEvent("./", { mode: "cors" }), undefined);
  assert.equal(w.fetchEvent("./", { headers: new Headers({ Authorization: "synthetic" }) }), undefined);
  assert.equal(w.fetched.length, 0);
});

function installer(standalone = false) {
  const events = {}, calls = [];
  const button = {
    hidden: false, disabled: false, attrs: {},
    setAttribute(name, value) { this.attrs[name] = value; },
    addEventListener(name, fn) { this[name] = fn; },
  };
  const help = { hidden: true };
  vm.runInNewContext(ui, {
    URL, console,
    location: { href: scope + "nested/view" },
    window: {
      isSecureContext: true,
      matchMedia: () => ({ matches: standalone }),
      addEventListener(name, cb) { events[name] = cb; },
    },
    navigator: { serviceWorker: { async register(...args) { calls.push(args); } } },
    document: {
      readyState: "complete", currentScript: { src: scope + "pwa-install.js?v=2" },
      getElementById: name => name === "tanmuhelyInstall" ? button : help,
    },
  });
  return { button, help, events, calls };
}

test("installation instructions toggle accessibly and registration works after document load", async () => {
  const d = installer();
  assert.equal(d.calls[0][0], scope + "pwa-sw.js");
  assert.equal(d.calls[0][1].scope, scope);
  assert.equal(d.calls[0][1].updateViaCache, "none");
  await d.button.click();
  assert.equal(d.help.hidden, false);
  assert.equal(d.button.attrs["aria-expanded"], "true");
  await d.button.click();
  assert.equal(d.help.hidden, true);
});

test("native install uses one prompt; standalone hides the install control", async () => {
  const d = installer();
  let prompted = 0, prevented = false;
  d.events.beforeinstallprompt({
    preventDefault() { prevented = true; },
    async prompt() { prompted++; },
    userChoice: Promise.resolve({ outcome: "accepted" }),
  });
  await d.button.click();
  await d.button.click();
  assert.equal(prevented, true);
  assert.equal(prompted, 1);
  assert.equal(d.button.hidden, true);
  assert.equal(d.button.disabled, false);
  assert.equal(installer(true).button.hidden, true);
});
