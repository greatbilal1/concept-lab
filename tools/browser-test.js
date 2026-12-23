#!/usr/bin/env node
/* ============================================================
   Concept Lab — browser tests
   ------------------------------------------------------------
   Opens every page in headless Chrome, straight from disk, and
   fails on any script or console error or missing file. Then it
   uses the site like a learner: quiz, completion, search, lab.

   Needs Chrome and Node 22 or later, nothing else.
     node tools/browser-test.js                 every page
     node tools/browser-test.js index.html ...   only these pages
     CHROME=/path/to/chrome node tools/browser-test.js
   ============================================================ */
"use strict";

const { spawn, execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");

const ROOT = path.join(__dirname, "..");
/* One browser each: pages from disk share a process, so tabs in one browser would take turns. */
const WORKERS = Math.max(2, Math.min(6, Math.floor(os.cpus().length / 2)));
const CHROME = process.env.CHROME || ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => fs.existsSync(p));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function openBrowser() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), "concept-lab-test-"));
  const proc = spawn(CHROME, ["--headless=new", "--remote-debugging-port=0", "--no-first-run",
    "--disable-background-networking", "--disable-component-update", "--disable-extensions", "--disable-sync",
    "--disable-background-timer-throttling", "--user-data-dir=" + profile, "about:blank"], { stdio: ["ignore", "ignore", "pipe"] });
  const address = await new Promise((resolve, reject) => {
    let log = "";
    proc.stderr.on("data", (d) => {
      log += d;
      const m = log.match(/DevTools listening on (\S+)/);
      if (m) resolve(m[1]);
    });
    proc.on("exit", () => reject(new Error("Chrome did not start:\n" + log)));
  });

  const ws = new WebSocket(address);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  const waiting = new Map();
  const tabs = new Map();
  let id = 0;
  ws.onmessage = (e) => {
    const msg = JSON.parse(e.data);
    if (msg.id) {
      const w = waiting.get(msg.id);
      waiting.delete(msg.id);
      if (msg.error) w.reject(new Error(msg.error.message)); else w.resolve(msg.result);
    } else if (tabs.has(msg.sessionId)) tabs.get(msg.sessionId)(msg.method, msg.params);
  };
  const send = (method, params, sessionId) => new Promise((resolve, reject) => {
    waiting.set(++id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });

  async function newTab() {
    const { targetId } = await send("Target.createTarget", { url: "about:blank" });
    const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
    const tab = { errors: [] };
    let loaded = () => {};
    tabs.set(sessionId, (method, p) => {
      if (method === "Page.loadEventFired") loaded();
      if (method === "Runtime.exceptionThrown") {
        const d = p.exceptionDetails;
        tab.errors.push((d.exception && d.exception.description) || d.text);
      }
      if (method === "Log.entryAdded" && p.entry.level === "error") tab.errors.push(p.entry.text + " " + (p.entry.url || ""));
      if (method === "Runtime.consoleAPICalled" && p.type === "error") {
        tab.errors.push(p.args.map((a) => a.value || a.description).join(" "));
      }
    });
    for (const domain of ["Page", "Runtime", "Log"]) await send(domain + ".enable", {}, sessionId);

    /** Run `js` in the page and return its value. */
    tab.run = async (js) => {
      const r = await send("Runtime.evaluate", { expression: js, awaitPromise: true, returnByValue: true }, sessionId);
      if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception.description);
      return r.result.value;
    };
    /** Wait until `js` is true in the page. */
    tab.until = async (js, ms = 5000) => {
      for (const end = Date.now() + ms; Date.now() < end; await sleep(50)) if (await tab.run(js)) return;
      throw new Error("Timed out waiting for: " + js);
    };
    tab.open = async (file) => {
      const url = pathToFileURL(path.join(ROOT, file)).href;
      tab.errors.length = 0;
      const done = new Promise((resolve, reject) => {
        loaded = resolve;
        setTimeout(() => reject(new Error("Page did not finish loading")), 20000).unref();
      });
      const r = await send("Page.navigate", { url }, sessionId);
      if (r.errorText) throw new Error(r.errorText);
      await done;
      assert.strictEqual(await tab.run("location.href"), url);
    };
    return tab;
  }

  return {
    newTab,
    close: async () => {
      const gone = new Promise((r) => { proc.removeAllListeners("exit"); proc.on("exit", r); });
      await send("Browser.close").catch(() => {});
      await gone;
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
  };
}

/* ---------- what a learner does ---------- */

const LESSON = "courses/data-structures/lessons/0003-stacks.html";

const TESTS = {
  "a quiz can be answered, scored and tried again": async (tab) => {
    await tab.open(LESSON);
    const n = await tab.run("document.querySelectorAll('.tq-card').length");
    assert(n > 0, "no quiz cards");
    await tab.run("document.querySelectorAll('.tq-card').forEach(c => c.querySelector('.tq-opt').click())");
    assert.match(await tab.run("document.querySelector('.tq-score').textContent"), new RegExp("^\\d / " + n));
    assert.strictEqual(await tab.run("document.querySelectorAll('.tq-why').length > 0"), true);
    await tab.run("document.querySelector('.tq-again').click()");
    assert.match(await tab.run("document.querySelector('.tq-score').textContent"), /^0 \//);
  },

  "a finished lesson is remembered and shown on My progress": async (tab) => {
    await tab.open(LESSON);
    await tab.run("document.getElementById('markDone').click()");
    await tab.open(LESSON);
    assert.match(await tab.run("document.getElementById('markDone').textContent"), /Completed/);
    await tab.open("progress.html");
    assert.match(await tab.run("document.getElementById('progressPage').innerText"), /Data Structures[\s\S]*1 of 8/);
    assert.match(await tab.run("document.getElementById('continueCard').innerText"), /Continue where you left off/);
  },

  "search finds a lesson": async (tab) => {
    await tab.open("index.html");
    await tab.run("var s = document.getElementById('siteSearch'); s.focus(); s.value = 'stacks'; s.dispatchEvent(new Event('input'))");
    await tab.until("!!document.querySelector('#searchResults a[href*=\"0003-stacks\"]')");
  },

  "code is highlighted in its own language": async (tab) => {
    await tab.open("courses/vector-databases/lessons/0004-metadata-filtering-pre-vs-post.html");
    await tab.until("[...document.querySelectorAll('pre code .tok-kw')].some(e => e.textContent === 'SELECT')");
  },

  "a lab runs and shows its output": async (tab) => {
    await tab.open("courses/data-structures/lessons/0003-stacks.html");
    await tab.run("[...document.querySelectorAll('.lesson-wrap button')].find(b => /Run/.test(b.textContent)).click()");
    await tab.until("!/Click Run/.test(document.querySelector('.l-out').textContent)");
  }
};

async function main() {
  if (!CHROME) throw new Error("Chrome not found. Set CHROME to its path.");
  const pages = process.argv.length > 2 ? process.argv.slice(2) : execFileSync("git", ["ls-files", "*.html"], { cwd: ROOT, encoding: "utf8" }).trim().split("\n");
  const failures = [];
  const queue = pages.slice();

  async function inBrowser(work) {
    const browser = await openBrowser();
    try { await work(await browser.newTab()); } finally { await browser.close(); }
  }

  async function runTests(tab) {
    for (const [name, test] of Object.entries(TESTS)) {
      try {
        await test(tab);
        assert.deepStrictEqual(tab.errors, []);
        console.log("ok    " + name);
      } catch (e) {
        failures.push(name + "\n      " + e.message);
      }
    }
  }

  async function openPages(tab) {
    while (queue.length) {
      const file = queue.shift();
      try {
        await tab.open(file);
        if (/\/lessons\//.test(file) && !(await tab.run("!!document.getElementById('markDone')"))) {
          tab.errors.push("the lesson controls are missing");
        }
        if (await tab.run("!!document.querySelector('pre code :not(span)')")) {
          tab.errors.push("a code sample has an unescaped < in it, so part of it is hidden");
        }
        if (tab.errors.length) failures.push(file + "\n      " + tab.errors.join("\n      "));
      } catch (e) {
        failures.push(file + "\n      " + e.message);
      }
    }
  }

  await Promise.all([inBrowser(runTests), ...Array.from({ length: WORKERS }, () => inBrowser(openPages))]);
  failures.forEach((f) => console.log("FAIL  " + f));
  console.log(pages.length + " pages opened, " + failures.length + " failures");
  process.exitCode = failures.length ? 1 : 0;
}

main().catch((e) => { console.error(e); process.exit(1); });
