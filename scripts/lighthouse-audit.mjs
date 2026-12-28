import lighthouse from "lighthouse";
import { launch } from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";
import desktopConfig from "lighthouse/core/config/desktop-config.js";

const origin = process.env.AUDIT_BASE_URL || "http://localhost:3000";
const groups = {
  home: [["/", "mobile"], ["/", "desktop"]],
  content: [["/about","mobile"], ["/stay","mobile"], ["/experiences","mobile"], ["/dining","mobile"]],
  enquiry: [["/events","mobile"], ["/packages","mobile"], ["/gallery","mobile"], ["/contact","mobile"], ["/booking","mobile"]]
};
const group = process.env.AUDIT_GROUP || "home";
const output = "test-results/lighthouse/" + group;
await mkdir(output, { recursive: true });
const chrome = await launch({ chromeFlags: ["--headless=new","--no-sandbox","--disable-dev-shm-usage"] });
try {
  for (const [path, device] of groups[group]) {
    const options = { port: chrome.port, logLevel: "error", output: ["json","html"], onlyCategories: ["performance","accessibility","best-practices","seo"] };
    const result = await lighthouse(new URL(path, origin).href, options, device === "desktop" ? desktopConfig : undefined);
    const lhr = result.lhr;
    if (lhr.runtimeError) throw new Error(JSON.stringify(lhr.runtimeError));
    const a = lhr.audits;
    const metrics = Object.fromEntries(["first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index","total-byte-weight"].map(k => [k, a[k]?.numericValue]));
    const opportunities = Object.entries(a).filter(([,v])=>v.score !== null && v.score < 0.9 && (v.details?.overallSavingsMs || v.details?.overallSavingsBytes || ["seo","accessibility"].includes(v.group))).map(([k,v])=>({id:k,display:v.displayValue,score:v.score,ms:v.details?.overallSavingsMs,bytes:v.details?.overallSavingsBytes}));
    const failed = Object.entries(a).filter(([,v])=>v.score !== null && v.score < 1 && v.scoreDisplayMode==="binary").map(([k,v])=>({id:k,score:v.score,display:v.displayValue}));
    console.log("RHINO_LIGHTHOUSE " + JSON.stringify({url:lhr.finalDisplayedUrl,device,version:lhr.lighthouseVersion,scores:Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics,opportunities,failed}));
    const name = (path === "/" ? "home" : path.slice(1))+"-"+device;
    await writeFile(output+"/"+name+".json",result.report[0]);
    await writeFile(output+"/"+name+".html",result.report[1]);
  }
} finally { await chrome.kill(); }
