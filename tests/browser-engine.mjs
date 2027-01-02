import {join} from "node:path";
const pw=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES?await import(join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES,"playwright/index.mjs")):await import("playwright");
export const qaEngineName=process.env.QA_BROWSER||"chromium";
if(!["chromium","webkit","firefox"].includes(qaEngineName))throw Error("Unsupported QA_BROWSER");
export const qaEngine=pw[qaEngineName];
export const qaLaunch=qaEngineName==="chromium"?{headless:true,executablePath:process.env.CHROMIUM_EXECUTABLE||undefined,args:["--no-sandbox"]}:{headless:true};
console.log("QA browser engine:",qaEngineName);
