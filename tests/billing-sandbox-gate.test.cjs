"use strict";

// Execute the actual Edge Function source with a fake Deno runtime and a
// strict in-memory fetch stub. No external traffic or credentials are used.
const { readFileSync } = require("node:fs");
const { stripTypeScriptTypes } = require("node:module");
const { createHmac } = require("node:crypto");
const { runInNewContext } = require("node:vm");
const { test } = require("node:test");
const assert = require("node:assert/strict");
const source = stripTypeScriptTypes(readFileSync(
  require("node:path").join(__dirname, "../billing-backend/index.ts"), "utf8"));

const origin = "https://course.example.test";
const root = "https://db.example.test";
const monthly = "pri_" + "a".repeat(26);
const yearly = "pri_" + "b".repeat(26);
const sub = "sub_" + "c".repeat(26);
const txn = "txn_" + "d".repeat(26);
const user = "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const other = "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb";
const secret = "local-test-secret-not-a-provider-credential";
const future = () => new Date(Date.now() + 86400000).toISOString();
const row = (patch = {}) => ({
  subscription_id: sub, status: "active", paid_until: future(),
  price_id: monthly, review_hold: false, ...patch
});
const asJson = (value, status = 200) =>
  new Response(JSON.stringify(value), { status });
const confirmed = { id: user, email_confirmed_at: "2026-01-01T00:00:00Z" };

function setup({ subscriptions = [], identity = confirmed, known = [],
  pending = [], provider = { id: sub, updated_at: future(), status: "active",
    items: [{ price: { id: monthly } }] }, paymentResult = true } = {}) {
  const calls = [];
  let handler;
  const env = {
    SUPABASE_URL: root, SUPABASE_SERVICE_ROLE_KEY: "local-db-key",
    SUPABASE_ANON_KEY: "local-public-key", PADDLE_SANDBOX_API_KEY: "local-test-key",
    PADDLE_SANDBOX_WEBHOOK_SECRET: secret, TANMUHELY_ORIGIN: origin,
    PADDLE_SANDBOX_MONTHLY_PRICE: monthly, PADDLE_SANDBOX_YEARLY_PRICE: yearly
  };
  async function fetchStub(input, init = {}) {
    const url = new URL(input);
    const method = init.method || "GET";
    const body = init.body ? JSON.parse(init.body) : undefined;
    calls.push({ url, method, body, headers: init.headers });
    if (url.origin === root) {
      if (url.pathname === "/auth/v1/user") return identity
        ? asJson(identity) : asJson({}, 401);
      if (url.pathname === "/rest/v1/tm_subscription") {
        if (method === "PATCH") return new Response(null, {status:204});
        if (url.searchParams.has("user_id")) {
          // Simulate server-side user filtering and fail if it is omitted.
          assert.equal(url.searchParams.get("user_id"), "eq." + identity.id);
          return asJson(subscriptions.filter(r => (r.user_id || user) === identity.id));
        }
        assert.equal(url.searchParams.get("subscription_id"), "eq." + sub);
        return asJson(known);
      }
      if (url.pathname === "/rest/v1/tm_checkout") return asJson(pending);
      if (url.pathname === "/rest/v1/tm_premium_lesson") return asJson([
        {slug:"a2-idopontcsere", title:"Tesztlecke", content:"Teszt"}
      ]);
      if (url.pathname === "/rest/v1/tm_lesson_progress") {
        assert.equal(url.searchParams.get("user_id"), "eq." + identity.id);
        return asJson([]);
      }
      if (url.pathname === "/rest/v1/rpc/tm_apply_payment") return asJson(paymentResult);
      if (url.pathname === "/rest/v1/rpc/tm_hold_adjustment") return asJson(null);
    }
    if (url.origin === "https://sandbox-api.paddle.com" &&
        url.pathname === "/subscriptions/" + sub) return asJson({data: provider});
    throw Error("Unexpected mocked request: " + method + " " + url);
  }
  runInNewContext(source, {
    Deno: { env: {get: key => env[key]}, serve: fn => {handler = fn;} },
    fetch: fetchStub, Response, Request, URL, crypto, TextEncoder, Date,
    console: {error(){}}
  });
  return { calls, handler, request: (body, options = {}) => handler(new Request(
    root + "/functions/v1/tanmuhely-billing", {
      method: "POST", headers: {Origin: origin, Authorization: "Bearer mock-token",
        "Content-Type":"application/json", ...options.headers},
      body: JSON.stringify(body)
    })) };
}

function noPrivateRead(calls) {
  assert.ok(calls.every(({url}) => ![
    "/rest/v1/tm_premium_lesson", "/rest/v1/tm_lesson_progress",
    "/rest/v1/tm_lesson_audio", "/rest/v1/rpc/tm_save_progress"
  ].includes(url.pathname)), "Denied request must not read or write premium data");
}
function noReconciliation(calls) {
  assert.ok(calls.every(({url,method}) =>
    !url.pathname.includes("/rpc/") && method !== "PATCH"),
    "Rejected webhook must not change subscription state");
}
async function signed(handler, event, {age=0, bad=false} = {}) {
  const raw = JSON.stringify(event);
  const ts = Math.floor(Date.now()/1000)-age;
  const hash = bad ? "0".repeat(64) : createHmac("sha256",secret)
    .update(ts+":"+raw).digest("hex");
  return handler(new Request(root+"/functions/v1/tanmuhely-billing", {
    method:"POST", headers:{"Paddle-Signature":"ts="+ts+";h1="+hash},
    body: raw
  }));
}
const completed = {event_type:"transaction.completed",data:{
  id:txn,subscription_id:sub,status:"completed",items:[{quantity:1,price:{id:monthly}}],
  billing_period:{ends_at:future()}
}};
const changed = {event_type:"subscription.updated",data:{id:sub}};

test("wrong Origin never reaches Auth or billing", async () => {
  const s = setup();
  assert.equal((await s.request({action:"catalog"},{headers:{Origin:"https://other.example.test"}})).status,403);
  assert.equal(s.calls.length,0);
});
test("no bearer token -> 401, no upstream call", async () => {
  const s = setup();
  assert.equal((await s.request({action:"catalog"},{headers:{Authorization:""}})).status,401);
  assert.equal(s.calls.length,0);
});
test("unconfirmed email -> 401, no premium read", async () => {
  const s = setup({identity:{id:user,email_confirmed_at:null},subscriptions:[row()]});
  assert.equal((await s.request({action:"catalog"})).status,401);
  assert.equal(s.calls.length,1);
  noPrivateRead(s.calls);
});

for (const [label, rows] of [
  ["free", []],
  ["other account's active subscription", [row({user_id:other})]],
  ["expired", [row({paid_until:"2000-01-01T00:00:00Z"})]],
  ["paused", [row({status:"paused"})]],
  ["past due", [row({status:"past_due"})]],
  ["canceled", [row({status:"canceled"})]],
  ["refund/review hold", [row({review_hold:true})]],
  ["unknown plan after price configuration changes", [row({price_id:"pri_"+"x".repeat(26)})]],
  ["missing hold metadata", [row({review_hold:undefined})]]
]) {
  test(label+" -> no entitlement and all four protected actions denied",async()=>{
    const s=setup({subscriptions:rows});
    const status=await s.request({action:"status"});
    assert.equal(status.status,200);
    assert.equal((await status.json()).premium,false);
    for(const action of ["catalog","lesson","audio","progress"]) {
      assert.equal((await s.request({action,slug:"a2-idopontcsere",line:0,index:0,answer:0})).status,403);
    }
    noPrivateRead(s.calls);
  });
}
for (const price_id of [monthly,yearly]) {
  test("configured paid price "+price_id.slice(-1)+" permits catalog and own progress", async()=>{
    const s=setup({subscriptions:[row({price_id})]});
    const status=await s.request({action:"status"});
    assert.equal((await status.json()).premium,true);
    const catalog=await s.request({action:"catalog"});
    assert.equal(catalog.status,200);
    assert.equal((await catalog.json()).lessons.length,1);
    assert.equal(catalog.headers.get("cache-control"),"no-store");
  });
}
test("unknown noncanceled plan stays blocked from duplicate checkout",async()=>{
  const s=setup({subscriptions:[row({price_id:"pri_"+"x".repeat(26)})]});
  const response=await s.request({action:"status"});
  assert.deepEqual(Object.fromEntries(Object.entries(await response.json()).filter(([k])=>["premium","blocked","state"].includes(k))),
    {premium:false,blocked:true,state:"review"});
  assert.equal((await s.request({action:"checkout",plan:"monthly"})).status,409);
  assert.ok(s.calls.every(({url})=>url.origin===root));
});
test("invalid HMAC and stale signed webhook -> 401 without upstream calls",async()=>{
  for(const options of [{bad:true},{age:301}]){
    const s=setup({pending:[{transaction_id:txn}]});
    assert.equal((await signed(s.handler,completed,options)).status,401);
    assert.equal(s.calls.length,0);
  }
});
test("valid payment without an existing server mapping is ignored",async()=>{
  const s=setup();
  const response=await signed(s.handler,completed);
  assert.equal(response.status,200);
  assert.equal((await response.json()).ignored,true);
  noReconciliation(s.calls);
});
test("valid mapped payment is handed to the reconciliation RPC",async()=>{
  const s=setup({pending:[{transaction_id:txn}]});
  assert.equal((await signed(s.handler,completed)).status,200);
  const rpc=s.calls.find(({url})=>url.pathname.endsWith("/tm_apply_payment"));
  assert.equal(rpc.body.p_tx,txn);
  assert.equal(rpc.body.p_sub,sub);
  assert.equal(rpc.body.p_price,monthly);
});
for (const [label,event,opts] of [
  ["payment",completed,{pending:[{transaction_id:txn}]}],
  ["subscription change",changed,{known:[{subscription_id:sub,price_id:monthly}]}]
]) {
  test(label+" with mismatched provider subscription id cannot mutate DB",async()=>{
    const provider={id:"sub_"+"z".repeat(26),status:"active",updated_at:future(),items:[{price:{id:monthly}}]};
    const s=setup({...opts,provider});
    assert.equal((await signed(s.handler,event)).status,503);
    noReconciliation(s.calls);
  });
}
test("matching provider subscription update remains accepted",async()=>{
  const s=setup({known:[{subscription_id:sub,price_id:monthly}]});
  assert.equal((await signed(s.handler,changed)).status,200);
  const patch=s.calls.find(({method})=>method==="PATCH");
  assert.equal(patch.url.searchParams.get("subscription_id"),"eq."+sub);
  assert.ok(patch.url.searchParams.get("provider_updated_at").startsWith("lte."));
  assert.equal(patch.body.status,"active");
});
test("provider price change is sent to review, not granted access",async()=>{
  const provider={id:sub,status:"active",updated_at:future(),items:[{price:{id:yearly}}]};
  const s=setup({known:[{subscription_id:sub,price_id:monthly}],provider});
  assert.equal((await signed(s.handler,changed)).status,200);
  assert.equal(s.calls.find(({method})=>method==="PATCH").body.status,"review");
});
test("approved adjustment requests conservative review hold",async()=>{
  const s=setup();
  const id="adj_"+"e".repeat(26);
  assert.equal((await signed(s.handler,{event_type:"adjustment.updated",data:{
    id,transaction_id:txn,status:"approved"
  }})).status,200);
  const rpc=s.calls.find(({url})=>url.pathname.endsWith("/tm_hold_adjustment"));
  assert.deepEqual(rpc.body,{p_id:id,p_tx:txn});
});
