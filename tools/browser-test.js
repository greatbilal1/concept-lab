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
const http = require("http");
const { pathToFileURL } = require("url");
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const buildMoved = require("./build-moved.js");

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
      for (const end = Date.now() + ms; Date.now() < end; await sleep(50)) {
        const yes = await tab.run(js).catch((e) => {
          if (!/navigated or closed|context/.test(e.message)) throw e; /* the page is just changing: ask again */
        });
        if (yes) return;
      }
      throw new Error("Timed out waiting for: " + js);
    };
    tab.open = async (file) => {
      const url = new URL(file, pathToFileURL(ROOT + "/")).href;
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
      send("Browser.close").catch(() => {}); /* Chrome can be gone before it answers, so wait for its exit instead */
      await gone;
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
  };
}

/* ---------- what a learner does ---------- */

const LESSON = "courses/data-structures/lessons/0003-stacks.html";

/* Loops get a time limit in web labs. Text, names and valid code that only look like loops do not change. */
global.window = global;
require("../assets/js/teach/web-runner.js");
for (const [code, safe] of [
  ["\nwhile (x) y();", "\nwhile (__tick(2),x) y();"],
  ["do { x++ } while (x < 3)", "do { x++ } while (__tick(1),x < 3)"],
  ["for (;;) {}", "for (;__tick(1),true;) {}"],
  ["for (let i = 0, f = () => { return 1; }; i < 2; i++) x();", "for (let i = 0, f = () => { return 1; };__tick(1), i < 2; i++) x();"],
  ["for (const a of b) { c(a) }", "for (const a of b) {__tick(1); c(a) }"],
  ["`${ (() => { while (1) {} })() } while (1)`", "`${ (() => { while (__tick(1),1) {} })() } while (1)`"],
  ["r = /while \\(['\"`]/g; while (r) {}", "r = /while \\(['\"`]/g; while (__tick(1),r) {}"],
  ...["// while (x)", "'for (;;)'", "a.while(1)", "o = { while(a) { return 1 } }", "for (const a of b) c(a)", "x = a / b / c"].map((same) => [same, same])
]) assert.strictEqual(global.WebRunner.guard(code), safe);

const TESTS = {
  "from a lesson you can search, see where you are and go home": async (tab) => {
    await tab.open("courses/data-structures/lessons/0001-arrays-the-default.html");
    await tab.until("!!document.querySelector('.crumbs') && !!window.Search");
    assert.match(await tab.run("document.querySelector('.crumbs').textContent"), /Home › Courses › .+ › Lesson 1/);
    await tab.run("var i = document.getElementById('siteSearch'); i.value = 'stacks'; i.dispatchEvent(new Event('input'))");
    await tab.until("!!document.querySelector('#searchResults a[href*=\\'0003-stacks\\']')");
    assert.match(await tab.run("document.querySelector('#searchResults a[href*=\\'0003-stacks\\']').getAttribute('href')"), /^(file|https?):/);
    const shown = () => tab.run("getComputedStyle(document.getElementById('siteMenu')).display !== 'none'");
    if (await tab.run("innerWidth <= 1040")) {
      assert.strictEqual(await shown(), false, "the menu should start closed on a narrow screen");
      await tab.run("document.querySelector('.nav-toggle').click()");
    }
    assert.strictEqual(await shown(), true, "the menu does not open");
    await tab.run("document.querySelector('.topnav a').click()");
    await tab.until("location.pathname.endsWith('/index.html') && document.readyState === 'complete'");
  },

  "a term in a lesson links to its definition in the glossary": async (tab) => {
    await tab.open("courses/rag/lessons/0006-prompt-construction-grounding-context.html");
    const link = await tab.run("(function () { var a = document.querySelector('.lesson-wrap a.gterm'); return a && a.getAttribute('href') + '|' + a.title; })()");
    assert(link && link.startsWith("../reference/rag-glossary.html#term-") && link.split("|")[1], "no glossary link: " + link);
    await tab.run("document.querySelector('.lesson-wrap a.gterm').click()");
    await tab.until("document.readyState === 'complete' && !!document.querySelector('.gloss.gloss-hit')");
  },

  "a quiz can be answered, scored and tried again": async (tab) => {
    await tab.open(LESSON);
    const n = await tab.run("document.querySelectorAll('.tq-card').length");
    assert(n > 0, "no quiz cards");
    await tab.run("document.querySelectorAll('.tq-card').forEach(c => c.querySelector('.tq-opt').click())");
    assert.match(await tab.run("document.querySelector('.tq-score').textContent"), new RegExp("^\\d / " + n));
    assert.strictEqual(await tab.run("document.querySelectorAll('.tq-why').length > 0"), true);
    await tab.run("document.querySelector('.tq-again').click()");
    assert.match(await tab.run("document.querySelector('.tq-score').textContent"), /^0 \//);
    await tab.run("localStorage.clear()"); /* lucky answers master the lesson, which later tests start without */
  },

  "find the bug, predict the output and put in order can be answered and scored": async (tab) => {
    const dir = "courses/algorithms-problem-solving/lessons/";
    const why = (card) => tab.run(card + ".querySelector('.tq-why').textContent");
    const pick = (card, text) => tab.run("[..." + card + ".querySelectorAll('.tq-opt')].find(b => b.textContent.includes(" + JSON.stringify(text) + ")).click()");
    const first = "document.querySelectorAll('.tq-card')[0]";
    const second = "document.querySelectorAll('.tq-card')[1]";

    await tab.open(dir + "0002-linear-search.html");
    await pick(first, "return i");
    assert.match(await why(first), /^Not quite\. Returning the position/, "the reason did not match the chosen line");

    await tab.open(dir + "0003-binary-search.html");
    assert.match(await tab.run(second + ".querySelector('pre code').textContent"), /^items = [\s\S]*\n    mid = /);
    await pick(second, "4 8 15");
    assert.match(await why(second), /^Not quite\. That is linear search/, "the reason did not move with its option");

    await tab.open(dir + "0001-what-an-algorithm-really-is.html");
    const steps = "[..." + second + ".querySelectorAll('.tq-step')]";
    assert.notStrictEqual(await tab.run(steps + ".map(r => r.dataset.step).join('')"), "01234", "the steps start in the right order");
    for (let round = 0; round < 5; round++) {
      await tab.run(steps + ".forEach(r => { const p = r.previousElementSibling; if (p && +p.dataset.step > +r.dataset.step) r.querySelector('.tq-move').click(); })");
    }
    assert.match(await tab.run("document.activeElement.getAttribute('aria-label')"), /^Move up: /, "moving a step lost the focus");
    assert.match(await tab.run(second + ".querySelector('[role=status]').textContent"), /is now step \d of 5/);
    await tab.run(second + ".querySelector('.tq-again').click()");
    assert.match(await why(second), /^Correct\./);
    await pick(first, "always stops");
    await tab.run("document.querySelectorAll('.tq-card').forEach((c, i) => i > 1 && c.querySelector('.tq-opt').click())");
    assert.match(await tab.run("document.querySelector('.tq-score').textContent"), /^[234] \/ 4/);
    assert.match(await tab.run("localStorage.getItem('teachlab:algorithms-problem-solving:quiz:1')"), /^[234]$/);
    await tab.run("document.querySelector('.tq > .tq-again').click()");
    assert.strictEqual(await tab.run(steps + ".length"), 5);
  },

  "fill in the blanks explains every answer": async (tab) => {
    await tab.open("courses/rag/lessons/0001-why-llms-need-external-knowledge.html");
    const names = await tab.run("[...document.querySelectorAll('#fill1 input')].map(i => i.getAttribute('aria-label'))");
    assert.deepStrictEqual(names, ["Blank 1", "Blank 2", "Blank 3", "Blank 4"]);
    await tab.run("document.querySelector('#fill1 input').value = 'memory'");
    for (let press = 0; press < 2; press++) await tab.run("document.querySelector('#fill1 button').click()");
    const whys = await tab.run("[...document.querySelectorAll('#fill1 .f-whys li')].map(n => n.textContent)");
    assert.strictEqual(whys.length, 4);
    assert.match(whys[0], /^Correct\. \S/);
    assert.match(whys[1], /^Not quite\. \S/);
  },

  "a step-through shows HTML tags as text": async (tab) => {
    const step = () => tab.run("(() => { const t = document.querySelector('.trace'); [...t.querySelectorAll('button')].pop().click(); return t.querySelector('.t-state').textContent; })()");
    await tab.open("courses/web-accessibility/lessons/0001-why-accessibility-and-assistive-tech.html");
    assert.match(await step(), /Generic <div> without/);
    await tab.open("courses/html-dom/lessons/0003-the-dom-tree-representation.html");
    assert.match(await step(), /<main><h1>Title/);
  },

  "a web lab's preview can be dragged wider, so that a media query starts to count": async (tab) => {
    await tab.open("courses/css-layout/lessons/0007-media-queries-and-responsive-units.html");
    const lab = "document.querySelectorAll('.lab')[1]";
    const press = (name) => tab.run("[..." + lab + ".querySelectorAll('button')].find(b => b.textContent === '" + name + "').click()");
    const marks = () => tab.run("[..." + lab + ".querySelectorAll('.l-checks li')].map(li => li.className).join(' ')");
    await tab.until("!!" + lab + ".querySelector('iframe')");
    const wide = () => tab.run(lab + ".querySelector('iframe').clientWidth");
    assert.strictEqual(await wide(), 320);
    await tab.run("(i => { i.value = 900; i.dispatchEvent(new Event('input')); })(" + lab + ".querySelector('[type=range]'))");
    assert.strictEqual(await wide(), 900);
    assert.strictEqual(await tab.run("(f => f.right <= " + lab + ".querySelector('.l-view').getBoundingClientRect().right + 1)(" + lab + ".querySelector('iframe').getBoundingClientRect())"), true, "the wide preview does not fit in its box");
    await press("Run");
    await tab.until(lab + ".querySelectorAll('.l-checks li').length === 8", 20000);
    assert.strictEqual(await marks(), "no no ok ok no ok no no", "the checks do not run at their own widths");
    assert.strictEqual(await tab.run("document.querySelector('.lab .l-actions button').hidden"), true, "an example without checks has a Run button");
  },

  "the Flexbox and Grid playground asks first, moves real boxes and checks its challenges": async (tab) => {
    const dir = "courses/css-layout/lessons/";
    const at = "document.querySelector('.explore')";
    const pick = (value) => tab.run("[..." + at + ".querySelectorAll('.x-choices input')].find(i => i.value === " + JSON.stringify(value) + " && !i.checked).click()");
    const slide = (n, value) => tab.run("(i => { i.value = " + value + "; i.dispatchEvent(new Event('input')); })(" + at + ".querySelectorAll('[type=range]')[" + n + "])");
    const text = (cls) => tab.run(at + ".querySelector('" + cls + "').textContent");
    const reset = () => tab.run("[..." + at + ".querySelectorAll('.x-quiet')].pop().click()");
    const hidden = () => tab.run(at + ".querySelector('.x-body').hidden");
    const solve = async (n, moves) => {
      await pick("Challenge " + n);
      assert.match(await text(".pg-done"), /^Not yet/, "challenge " + n + " starts solved");
      for (const move of moves) await move();
      assert.match(await text(".pg-done"), /^✓/, "challenge " + n + " is not solved");
    };

    await tab.open(dir + "0005-flexbox-one-dimensional-layout.html");
    await tab.until("!!" + at + ".querySelector('.p-opt')");
    assert.strictEqual(await hidden(), true, "the answer shows before the prediction");
    await tab.run(at + ".querySelector('.p-opt').click()");
    assert.strictEqual(await hidden(), false);
    await tab.until(at + ".querySelector('.x-words').textContent.includes('from top to bottom')");
    assert.match(await text("pre code"), /flex-direction: column;/);
    assert.strictEqual(await text(".pg-axis.main span"), "Main axis");
    assert.strictEqual(await tab.run(at + ".querySelector('.pg-axis.side').classList.contains('main')"), true);
    await pick("row-reverse");
    assert.strictEqual(await tab.run(at + ".querySelector('.pg-axis.top').classList.contains('main') && !!" + at + ".querySelector('.pg-axis.top .back')"), true, "the arrow did not turn");
    await tab.until(at + ".querySelector('.x-words').textContent.includes('from right to left')");
    await reset();
    assert.match(await text("pre code"), /flex-direction: column;/);
    await slide(1, 2);
    assert.match(await text("pre code"), /nth-child\(2\) \{\n  flex-grow: 2;/);

    /* "center" is a value of both justify-content and align-items: the first one not chosen yet is clicked */
    await solve(1, [() => pick("center"), () => pick("center")]);
    await solve(2, [() => pick("column"), () => pick("space-between"), () => tab.run(at + ".querySelectorAll('.x-controls .x-choices')[2].querySelector('[value=flex-end]').click()")]);
    await solve(3, [() => pick("wrap"), () => slide(0, 16), () => pick("center")]);
    assert.strictEqual(await tab.run("[..." + at + ".querySelectorAll('.pg-frame')][1].hidden"), false);
    await reset();
    assert.match(await text(".pg-done"), /^Not yet/, "Reset keeps the answer");

    await tab.open(dir + "0006-css-grid-two-dimensional-layout.html");
    await tab.until("!!" + at + ".querySelector('.x-quiet')");
    await tab.run(at + ".querySelector('.x-quiet').click()");
    assert.strictEqual(await hidden(), false, "skip does not open the playground");
    assert.strictEqual(await tab.run("document.activeElement.closest('.explore') !== null"), true, "skip lost the focus");
    await tab.until(at + ".querySelector('.x-words').textContent.includes('2 columns and 3 rows')");
    await solve(1, [() => pick("1fr 1fr 1fr")]);
    await solve(2, [() => pick("100px 1fr"), () => slide(0, 16)]);
    await solve(3, [() => pick("1fr 2fr"), () => pick("60px 1fr")]);
  },

  "a finished lesson is remembered and shown on My progress": async (tab) => {
    await tab.open(LESSON);
    await tab.run("document.getElementById('markDone').click()");
    await tab.open(LESSON);
    assert.match(await tab.run("document.getElementById('markDone').textContent"), /Completed/);
    await tab.open("progress.html");
    assert.match(await tab.run("document.getElementById('progressPage').innerText"), /Data Structures[\s\S]*1 of 8 read\s+0 mastered/);
    assert.match(await tab.run("document.getElementById('continueCard').innerText"), /Continue where you left off/);
  },

  "after finishing a course, Continue offers another started one": async (tab) => {
    const card = async (progress) => {
      await tab.run("localStorage.clear(); localStorage.setItem('teachlab:last', '{\"course\":\"data-structures\",\"lesson\":8}');" +
        "Object.entries(" + JSON.stringify(progress) + ").forEach(([id, done]) => localStorage.setItem('teachlab:' + id + ':progress', JSON.stringify(done)))");
      await tab.open("progress.html");
      return tab.run("(c => c.hidden ? '' : c.innerText)(document.getElementById('continueCard'))");
    };
    const all = [1, 2, 3, 4, 5, 6, 7, 8];
    await tab.open("progress.html");
    assert.match(await card({ "data-structures": all, rag: [1, 2] }), /RAG[\s\S]*Lesson 3/);
    assert.strictEqual(await card({ "data-structures": all }), "");
    assert.match(await card({ "data-structures": [1, 2], rag: [1] }), /Data Structures · Lesson 8/);
    await tab.run("localStorage.clear()");
  },

  "progress can be reset, after asking": async (tab) => {
    await tab.open("progress.html");
    await tab.run("localStorage.setItem('teachlab:data-structures:progress', '[1]'); localStorage.setItem('teachlab:data-structures:lab:1:x', 'code'); localStorage.setItem('labby_api_model', 'kept')");
    await tab.open("progress.html");
    await tab.run("window.confirm = () => false; document.getElementById('resetAll').click()");
    assert.strictEqual(await tab.run("localStorage.getItem('teachlab:data-structures:progress')"), "[1]", "cancel erased progress");
    await tab.run("window.confirm = () => true; document.getElementById('resetAll').click()");
    assert.deepStrictEqual(await tab.run("Object.keys(localStorage).filter(k => k.startsWith('teachlab:'))"), []);
    assert.strictEqual(await tab.run("localStorage.getItem('labby_api_model')"), "kept");
    assert.match(await tab.run("document.getElementById('progressPage').innerText"), /Nothing finished yet/);
    assert.strictEqual(await tab.run("document.getElementById('continueCard').hidden"), true);
    await tab.run("localStorage.removeItem('labby_api_model')");
  },

  "a course page shows progress, continues at the next lesson and can be reset": async (tab) => {
    const page = "courses/data-structures/course.html";
    const shown = () => tab.run("['statDone', 'miniPct', 'startBtn'].map(id => document.getElementById(id).textContent)" +
      ".concat(document.querySelectorAll('.state.read').length, document.getElementById('startBtn').href.split('/').pop().slice(0, 4))");
    await tab.open(page);
    await tab.run("localStorage.setItem('teachlab:data-structures:progress', '[1, 2]')");
    await tab.open(page);
    const total = await tab.run("TeachLessons.length");
    const started = ["2", Math.round(200 / total) + "%", "Continue Lesson 03 →", 2, "0003"];
    assert.deepStrictEqual(await shown(), started);
    await tab.run("window.confirm = () => false; document.getElementById('resetBtn').click()");
    assert.deepStrictEqual(await shown(), started, "cancel erased progress");
    await tab.run("window.confirm = () => true; document.getElementById('resetBtn').click()");
    assert.deepStrictEqual(await shown(), ["0", "0%", "Continue Lesson 01 →", 0, "0001"]);
    await tab.run("localStorage.removeItem('teachlab:data-structures:progress')");
  },

  "a lesson is mastered with the quiz and the lab, and seen answers count from the next day": async (tab) => {
    const page = "courses/javascript-fundamentals/lessons/0003-functions-parameters-and-returns.html";
    const key = "'teachlab:javascript-fundamentals:mastery'";
    const record = () => tab.run("(JSON.parse(localStorage.getItem(" + key + ")) || {})[3]");
    const nextDay = async () => {
      await tab.run("localStorage.setItem(" + key + ", localStorage.getItem(" + key + ").replace(/\\d{4}-\\d\\d-\\d\\d/g, '2026-01-01'))");
      await tab.open(page);
    };
    const text = (sel) => tab.run("document.querySelector('" + sel + "').innerText");
    const press = (name) => tab.run("[...document.querySelectorAll('#lab1 button')].find(b => b.textContent === '" + name + "').click()");
    const solve = async () => {
      await tab.run("var h = document.querySelector('#lab1'), t = h.querySelector('textarea[aria-label=JavaScript]'); t.value = h.labConfig.solution.js; t.dispatchEvent(new Event('input'))");
      await press("Run");
      await tab.until("document.querySelectorAll('#lab1 .l-checks li.ok').length === 3", 15000);
    };
    /* picks the known right answers, except in the first `wrong` questions */
    const quiz = (right, wrong) => tab.run("document.querySelectorAll('.tq-card').forEach((c, i) => [...c.querySelectorAll('.tq-opt')]" +
      ".find(b => " + JSON.stringify(right) + ".includes(b.textContent) === (i >= " + wrong + ")).click())");

    await tab.open(page);
    await tab.run("localStorage.clear()");
    await tab.open(page);
    assert.deepStrictEqual(await record(), { lab: 0 });
    assert.match(await text(".lnav-left"), /^To master this lesson: get at least 3 of 4 on the quiz, and pass the lab\.$/);

    await tab.run("document.querySelectorAll('.tq-card').forEach(c => c.querySelector('.tq-opt').click())");
    const right = await tab.run("[...document.querySelectorAll('.tq-opt.right')].map(b => b.textContent)");
    await tab.run("localStorage.clear()");
    await tab.open(page);
    await quiz(right, 2);
    assert.match(await text(".tq-note"), /^2 of 4\. Look at the answers, then try again tomorrow/);
    await tab.run("document.querySelector('.tq > .tq-again').click()");
    await quiz(right, 0);
    assert.match(await text(".tq-note"), /counts again from tomorrow/);
    assert.strictEqual((await record()).quiz, undefined, "a retry on the same day counted");

    for (let i = 0; i < 4; i++) await tab.run("[...document.querySelectorAll('#lab1 button')].find(b => /^(Hint|Show solution)$/.test(b.textContent)).click()");
    await solve();
    assert.match(await text("#lab1"), /a pass counts from tomorrow/);
    assert.strictEqual((await record()).lab, 0, "a pass right after the solution counted");

    await nextDay();
    await quiz(right, 1);
    assert.match(await text(".tq-note"), /^That counts\. To master this lesson: pass the lab\.$/);
    await tab.open("courses/javascript-fundamentals/course.html");
    assert.match(await text(".lesson-card:has(.state.started)"), /Left to master: the lab\s+STARTED/i);
    await tab.open(page);
    await solve();
    assert.match(await text("#lab1"), /That counts\. You have mastered this lesson\./);
    assert.match(await text("#markDone"), /Mastered/);
    assert.match(await text("#courseMap .current"), /★ Mastered/);

    /* a worse try later takes nothing away */
    await nextDay();
    await quiz(right, 4);
    assert.strictEqual((await record()).mastered, 1);
    await tab.open("courses/javascript-fundamentals/course.html");
    assert.match(await text(".hub-stat"), /^1 of 8 read · 1 mastered$/);
    assert.strictEqual(await tab.run("document.querySelectorAll('.state.mastered').length"), 1);

    /* a lesson without a lab needs only the quiz; one finished before mastery existed is read */
    await tab.run("localStorage.setItem('teachlab:big-o-complexity:progress', '[1, 2]'); localStorage.setItem('teachlab:big-o-complexity:quiz:1', '4')");
    await tab.open("courses/big-o-complexity/lessons/0001-counting-the-work.html");
    assert.match(await text(".lnav-left"), /^To master this lesson: get at least 3 of 4 on the quiz\.$/);
    await tab.open("progress.html");
    await tab.run("document.querySelectorAll('.pg-left').forEach(d => { d.open = true; })");
    const shown = await text("#progressPage");
    assert.match(shown, /3 lessons read · 1 mastered/);
    assert.match(shown, /2 of \d+ read\s+0 mastered\s+2 lessons left to master\s+Lesson 1: Counting the work · the quiz\s+Lesson 2: .+ · the quiz, and the lab if it has one/);

    /* the backup keeps it, and restoring adds up without taking anything away */
    const backup = await tab.run("JSON.stringify(Progress.exportData())");
    await tab.run("localStorage.clear(); Progress.importData(" + JSON.stringify(backup) + ")");
    assert.deepStrictEqual(JSON.parse(await tab.run("JSON.stringify(Progress.exportData())")), JSON.parse(backup));
    await tab.run("Progress.importData(JSON.stringify({ app: 'concept-lab', version: 1, progress: {}, mastery: { rag: { 1: { quiz: 1, lab: 0, tried: '<b>', x: 1 }, 99: { mastered: 1 } }, 'javascript-fundamentals': { 3: { lab: 0 } } } }))");
    const after = JSON.parse(await tab.run("JSON.stringify(Progress.exportData().mastery)"));
    assert.deepStrictEqual(after.rag, { 1: { quiz: 1, lab: 0 } });
    assert.strictEqual(after["javascript-fundamentals"][3].mastered, 1);
    await tab.run("localStorage.clear()");
  },

  "search finds a lesson": async (tab) => {
    await tab.open("index.html");
    await tab.run("var s = document.getElementById('siteSearch'); s.focus(); s.value = 'stacks'; s.dispatchEvent(new Event('input'))");
    await tab.until("!!document.querySelector('#searchResults a[href*=\"0003-stacks\"]')");
  },

  "a glossary result in search opens the term's definition": async (tab) => {
    await tab.open("index.html");
    await tab.run("var s = document.getElementById('siteSearch'); s.focus(); s.value = 'hash table'; s.dispatchEvent(new Event('input'))");
    const link = "[...document.querySelectorAll('#searchResults a')].find(a => a.href.includes('#term-hash-table'))";
    await tab.until("!!" + link);
    await tab.run(link + ".click()");
    await tab.until("document.readyState === 'complete' && !!document.querySelector('#term-hash-table.gloss-hit')");
  },

  "Labby answers without a model, and says a model does better": async (tab) => {
    const ask = (q) => tab.run("document.getElementById('chat-buddy-input').value = " + JSON.stringify(q) +
      "; document.getElementById('chat-buddy-send').click()");
    const said = "[...document.querySelectorAll('#chat-buddy-messages .msg.bot')].slice(-1)[0].innerText";
    await tab.open("index.html");
    await tab.run("document.getElementById('chat-buddy-toggle').click()");
    assert.match(await tab.run("document.getElementById('chat-buddy-note').innerText"), /without AI[\s\S]*Connect an AI model/);
    await ask("difference between a stack and a queue");
    await tab.until("/LIFO[\\s\\S]*FIFO/.test(" + said + ")");
    await ask("What is recursion?");
    await tab.until("/calling itself/.test(" + said + ")");
    await ask("and why is that?");
    await tab.until("/^(?!.*couldn't)[\\s\\S]*Recursion/.test(" + said + ")");

    await tab.run("document.querySelector('#chat-buddy-note button').click()");
    assert.strictEqual(await tab.run("getComputedStyle(document.getElementById('chat-buddy-settings')).display"), "block");
    await tab.run("document.getElementById('cb-api-key').value = 'test'; document.getElementById('chat-buddy-save-settings').click()");
    assert.strictEqual(await tab.run("document.getElementById('chat-buddy-note').hidden"), true, "the note stays after a model is connected");
    await tab.run("sessionStorage.clear(); ['labby_api_url', 'labby_api_model'].forEach(k => localStorage.removeItem(k))");
  },

  "Labby opens and answers when the browser blocks storage": async (tab) => {
    await tab.open("index.html");
    await tab.run("document.getElementById('chat-buddy-container').remove(); window.TeachChatBuddy = false;" +
      "for (const k of ['localStorage', 'sessionStorage']) Object.defineProperty(window, k, { get() { throw new Error('storage is blocked'); } });" +
      "var s = document.createElement('script'); s.src = 'assets/js/chat-buddy.js'; document.head.append(s)");
    await tab.until("!!document.getElementById('chat-buddy-toggle')");
    await tab.run("document.getElementById('chat-buddy-toggle').click(); document.getElementById('chat-buddy-input').value = 'What is recursion?'; document.getElementById('chat-buddy-send').click()");
    await tab.until("/calling itself/.test(document.getElementById('chat-buddy-messages').innerText)");
    await tab.run("document.querySelector('#chat-buddy-note button').click(); document.getElementById('chat-buddy-save-settings').click()");
    assert.match(await tab.run("document.getElementById('cb-settings-error').textContent"), /could not be saved/);
  },

  "a connected model gets the open lesson and what the site says": async (tab) => {
    await tab.open(LESSON);
    await tab.run("sessionStorage.setItem('labby_api_key', 'test'); window.sent = []; window.fetch = (url, o) => { sent.push(JSON.parse(o.body).messages);" +
      "return Promise.resolve(new Response('data: ' + JSON.stringify({ choices: [{ delta: { content: 'Reply ' + sent.length + ' [Recursion](courses/algorithms-problem-solving/course.html)' } }] }) + '\\n\\ndata: [DONE]\\n')); };" +
      "document.getElementById('chat-buddy-toggle').click()");
    const ask = async (q, n) => {
      await tab.run("document.getElementById('chat-buddy-input').value = " + JSON.stringify(q) + "; document.getElementById('chat-buddy-send').click()");
      await tab.until("[...document.querySelectorAll('#chat-buddy-messages .msg.bot')].slice(-1)[0].innerText.trim() === 'Reply " + n + " Recursion'");
      return tab.run("sent[" + (n - 1) + "]");
    };
    const first = await ask("What is recursion?", 1);
    assert.deepStrictEqual(first.map((m) => m.role), ["system", "user"]);
    const title = await tab.run("document.querySelector('h1').textContent.trim()");
    assert(first[0].content.split("THE LESSON THE USER HAS OPEN:")[1].includes(title), "the open lesson is not sent");
    assert.match(first[0].content, /FOUND ON THE SITE[\s\S]*Glossary, Recursion: A function that solves/);
    assert(!first[0].content.includes("file://"), "the learner's folder path is sent");
    assert.strictEqual(await tab.run("[...document.querySelectorAll('#chat-buddy-messages .course-link')].pop().href"),
      pathToFileURL(path.join(ROOT, "courses/algorithms-problem-solving/course.html")).href);
    const quiz = await tab.run("[...document.querySelectorAll('.tq')].map(q => q.textContent.trim().slice(0, 60)).filter(Boolean)");
    assert(quiz.length && quiz.every((q) => !first[0].content.includes(q)), "quiz text is sent");
    const second = await ask("why is that?", 2);
    assert.deepStrictEqual(second.map((m) => m.role), ["system", "user", "assistant", "user"]);
    assert.match(second[0].content, /FOUND ON THE SITE[\s\S]*[Rr]ecurs/, "a follow-up loses the topic");
    await tab.run("sessionStorage.clear()");
  },

  "Labby says what went wrong when the AI provider fails": async (tab) => {
    await tab.open("index.html");
    await tab.run("sessionStorage.setItem('labby_api_key', 'test'); document.getElementById('chat-buddy-toggle').click();" +
      "window.piece = (o) => 'data: ' + JSON.stringify(o) + '\\n\\n'; window.hello = piece({ choices: [{ delta: { content: 'Half an' } }] })");
    const fails = async (reply, expected) => {
      await tab.run("window.fetch = async () => " + reply + "; document.getElementById('chat-buddy-input').value = 'What is recursion?'; document.getElementById('chat-buddy-send').click()");
      const last = "[...document.querySelectorAll('#chat-buddy-messages .msg.bot')].slice(-1)[0]";
      await tab.until(expected + ".test(" + last + ".innerText)");
      assert.strictEqual(await tab.run("!!" + last + ".querySelector('.cb-cursor, .cb-typing, b')"), false, "it still looks busy, or shows the error as HTML");
    };
    await fails("new Response(new ReadableStream({ start(c) { c.enqueue(new TextEncoder().encode(hello)); setTimeout(() => c.error(new Error('lost')), 100); } }))",
      "/^Half an\\s+The connection was lost/");
    await fails("new Response(piece({ error: { message: 'quota <b>exceeded</b>' } }))", "/problem: quota <b>exceeded<\\/b>/");
    await fails("new Response('<html>Bad gateway</html>', { status: 502 })", "/problem: status 502/");
    await fails("new Response(JSON.stringify({ error: { message: 'wrong key' } }), { status: 401 })", "/problem: wrong key/");
    await fails("new Response('')", "/problem: the answer was empty/");
    await fails("Promise.reject(new TypeError('offline'))", "/Network error/");
    await tab.run("sessionStorage.clear()");
  },

  "Labby takes one question at a time and forgets a failed one": async (tab) => {
    await tab.open("index.html");
    await tab.run("sessionStorage.setItem('labby_api_key', 'test'); document.getElementById('chat-buddy-toggle').click(); window.sent = [];" +
      "window.fetch = (url, o) => { sent.push(JSON.parse(o.body).messages.slice(1).map(m => m.content)); return new Promise((ok, no) => { window.reply = (t) => ok(new Response('data: ' + JSON.stringify({ choices: [{ delta: { content: t } }] }) + '\\n\\n')); window.failNow = () => no(new Error('x')); }); }");
    const ask = (q) => tab.run("document.getElementById('chat-buddy-input').value = '" + q + "'; document.getElementById('chat-buddy-input-area').dispatchEvent(new Event('submit', { cancelable: true }))");
    const free = "!document.getElementById('chat-buddy-send').disabled";
    await ask("Q1");
    await tab.until("sent.length === 1");
    await ask("Q2");
    assert.deepStrictEqual(await tab.run("[sent.length, " + free + ", document.getElementById('chat-buddy-input').value]"), [1, false, "Q2"]);
    await tab.run("failNow()");
    await tab.until(free);
    await ask("Q2");
    await tab.until("sent.length === 2");
    await tab.run("reply('A2')");
    await tab.until(free);
    await ask("Q3");
    await tab.until("sent.length === 3");
    assert.deepStrictEqual(await tab.run("sent[2]"), ["Q2", "A2", "Q3"]);
    await tab.run("reply('A3')");
    await tab.until(free);
    await tab.run("sessionStorage.clear()");
  },

  "a new learner is led to a finished course, and can skip": async (tab) => {
    await tab.open("index.html");
    await tab.run("localStorage.clear()");
    await tab.open("index.html");
    assert.strictEqual(await tab.run("!!window.LESSONS"), false, "the lesson list loads before it is needed");
    const values = (name) => tab.run("[...document.querySelectorAll('#startForm [name=" + name + "]')].map(i => i.value)");
    const goals = await values("goal");
    assert(goals.length > 1, "no goals to pick from");
    for (const goal of goals) for (const level of await values("level")) {
      await tab.run("for (const v of ['" + goal + "', '" + level + "']) document.querySelector('#startForm [value=\"' + v + '\"]').click();" +
        "document.querySelector('#startForm [type=submit]').click()");
      await tab.until("!document.getElementById('startResult').hidden");
      const href = await tab.run("document.querySelector('#startResult .pg-next').getAttribute('href')");
      assert.match(href, /^courses\/[^/]+\/lessons\/0001-/, goal + ", " + level);
      assert(fs.existsSync(path.join(ROOT, href)), href + " does not exist");
      assert.strictEqual(await tab.run("COURSES.some(c => c.id === '" + href.split("/")[1] + "' && c.status === 'live' && !c.draft)"), true, href + " is a draft");
      /* a course that is being rebuilt is not suggested, but the learner hears that the first course needs it */
      const needed = await tab.run("(() => COURSES.filter(c => c.draft && COURSES.find(x => x.id === '" + href.split("/")[1] + "').prereq.includes(c.id)).map(c => c.href))()");
      for (const link of needed) assert(await tab.run("!!document.querySelector('#startResult p a[href=\"" + link + "\"]')"), goal + ": does not mention " + link);
      await tab.run("document.querySelector('#startResult button').click()");
    }
    assert.strictEqual(await tab.run("document.querySelectorAll('#courseGrid .status-draft').length"), 0, "a featured course is being rebuilt");
    await tab.run("document.getElementById('startSkip').click()");
    await tab.open("index.html");
    assert.deepStrictEqual(await tab.run("[document.getElementById('startForm').hidden, Progress.hasSaved(), !!window.LESSONS]"), [true, false, false]);

    await tab.open(LESSON);
    await tab.open("index.html");
    await tab.until("!document.getElementById('continueCard').hidden");
    assert.strictEqual(await tab.run("document.getElementById('startHere').hidden"), true, "both cards are shown");
  },

  "the old OOP page leads to the OOP course": async (tab) => {
    await tab.open("index.html");
    await tab.run("void (location.href = 'oop_interactive_course.html')");
    await tab.until("location.pathname.endsWith('/courses/oop/course.html') && document.querySelectorAll('.lesson-card').length === 14");
  },

  "a merged course: old links lead to the new pages, and old progress is kept apart": async (tab) => {
    /* a small copy of the site, in which two old courses are gone */
    const site = fs.mkdtempSync(path.join(os.tmpdir(), "concept-lab-moved-"));
    for (const f of ["assets", "data", "courses/css-layout", "progress.html", "courses.html"]) fs.cpSync(path.join(ROOT, f), path.join(site, f), { recursive: true });
    const [box, , , , flex] = fs.readdirSync(path.join(site, "courses/css-layout/lessons")).sort();
    fs.writeFileSync(path.join(site, "data/moved.js"), "window.MOVED = " + JSON.stringify({
      "old-boxes": { title: "Old Boxes", to: "css-layout", lessons: { "0001-flex.html": flex, "0002-boxes.html": box, "0003-floats.html": "" } },
      "old-retired": { title: "Old Retired", to: "", lessons: { "0001-gone.html": "" } }
    }));
    assert.strictEqual(buildMoved.write(site), 6 + 4);

    const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml" };
    const server = http.createServer((req, res) => {
      fs.readFile(path.join(site, decodeURIComponent(new URL(req.url, "http://x").pathname)), (e, data) => {
        res.writeHead(e ? 404 : 200, { "Content-Type": types[path.extname(req.url.split("?")[0])] || "application/octet-stream" });
        res.end(data);
      });
    });
    await new Promise((r) => server.listen(0, "127.0.0.1", r));

    try {
      for (const base of [pathToFileURL(site + "/").href, "http://127.0.0.1:" + server.address().port + "/"]) {
        for (const [from, to] of [
          ["old-boxes/course.html", "courses/css-layout/course.html"],
          ["old-boxes/lessons/0001-flex.html", "courses/css-layout/lessons/" + flex],
          ["old-boxes/lessons/0002-boxes.html", "courses/css-layout/lessons/" + box],
          ["old-boxes/lessons/0003-floats.html", "courses/css-layout/course.html"],
          ["old-boxes/reference/old-boxes-glossary.html#term-box-model", "courses/css-layout/reference/css-layout-glossary.html#term-box-model"],
          ["old-boxes/reference/old-boxes-cheatsheet.html", "courses/css-layout/reference/css-layout-cheatsheet.html"],
          ["old-retired/lessons/0001-gone.html", "courses.html"]
        ]) {
          await tab.run("void (location.href = " + JSON.stringify(base + "courses/" + from) + ")");
          await tab.until("location.href.endsWith(" + JSON.stringify("/" + to) + ") && document.readyState === 'complete' && !!document.querySelector('#siteNav')");
        }

        /* a backup from before the merge */
        await tab.open(base + "progress.html");
        await tab.run("localStorage.clear()");
        const old = { app: "concept-lab", version: 1, progress: { "old-boxes": [1, 2, 3], "old-retired": [1] }, quiz: { "old-boxes": { 1: 4 } } };
        assert.strictEqual(await tab.run("Progress.importData(" + JSON.stringify(JSON.stringify(old)) + ")"), 4);
        await tab.open(base + "progress.html");
        const text = () => tab.run("document.querySelector('#progressPage').innerText");
        assert.match(await text(), /^Done before the rebuild[\s\S]*Old Boxes · now part of CSS & Layout Systems\s+✓ All 3 lessons\s+Old Retired · retired\s+✓ All 1 lessons/);
        assert.deepStrictEqual(await tab.run("(({ progress, quiz }) => ({ progress, quiz }))(Progress.exportData())"), { progress: old.progress, quiz: old.quiz });

        /* the new course starts at nothing, and keeps its own count */
        await tab.open(base + "courses/css-layout/course.html");
        assert.strictEqual(await tab.run("document.getElementById('statDone').textContent"), "0");
        await tab.run("localStorage.setItem('teachlab:css-layout:progress', '[1]'); localStorage.setItem('teachlab:old-boxes:progress', '[1]')");
        await tab.open(base + "progress.html");
        assert.match(await text(), /^1 lesson read[\s\S]*1 of 8 read[\s\S]*Done before the rebuild[\s\S]*1 of 3 lessons/);
        await tab.run("localStorage.clear()");
      }
    } finally {
      server.closeAllConnections();
      server.close();
      fs.rmSync(site, { recursive: true, force: true });
    }
  },

  "code is highlighted in its own language": async (tab) => {
    await tab.open("courses/vector-databases/lessons/0004-metadata-filtering-pre-vs-post.html");
    await tab.until("[...document.querySelectorAll('pre code .tok-kw')].some(e => e.textContent === 'SELECT')");
  },

  "a lab runs Python, checks the answer and keeps the code": async (tab) => {
    const page = "courses/procedural-programming/lessons/0006-shared-state-and-globals.html";
    const button = (name) => "[...document.querySelectorAll('#lab1 button')].find(b => b.textContent === '" + name + "')";
    const type = (code) => tab.run("var t = document.querySelector('#lab1 textarea'); t.value = " + JSON.stringify(code) +
      "; t.dispatchEvent(new Event('input')); " + button("Run") + ".click()");
    const text = () => tab.run("document.querySelector('#lab1').innerText");

    await tab.open(page);
    assert.strictEqual(await tab.run("!!window.PythonRunner"), false, "Python loads before it is needed");
    await tab.run(button("Run") + ".click()");
    await tab.until("document.querySelectorAll('#lab1 .l-checks li.no').length === 2", 30000);

    await type("def f(n):\n    return n / 0\nf(1)");
    await tab.until("!!document.querySelector('#lab1 .l-err')");
    assert.match(await text(), /Traceback \(most recent call last\):\n  File "lab.py", line 3, in <module>\n    f\(1\)[\s\S]*ZeroDivisionError: division by zero/);

    await type("print('start')\nwhile True: pass");
    await tab.until("/start/.test(document.querySelector('#lab1 .l-out').textContent)");
    await tab.run(button("Stop") + ".click()");
    await tab.until("/Stopped/.test(document.querySelector('#lab1 .l-out').textContent)");

    await tab.open(page);
    assert.match(await tab.run("document.querySelector('#lab1 textarea').value"), /while True/, "the code was not kept");
    await tab.run("window.confirm = () => true; " + button("Reset") + ".click()");
    assert.match(await tab.run("document.querySelector('#lab1 textarea').value"), /^total = 0/);
    for (const name of ["Hint", "Hint", "Show solution"]) await tab.run(button(name) + ".click()");
    assert.match(await tab.run("document.querySelector('#lab1 .l-help').innerText"), /Hint 1[\s\S]*Hint 2[\s\S]*return total/);
  },

  "a web lab shows a live preview, checks it and keeps the code": async (tab) => {
    const button = (name) => "[...document.querySelectorAll('#lab1 button')].find(b => b.textContent === '" + name + "')";
    const type = (language, code) => tab.run("var t = document.querySelector('#lab1 textarea[aria-label=" + language + "]'); t.value = " + JSON.stringify(code) + "; t.dispatchEvent(new Event('input'))");
    const text = (sel) => tab.run("document.querySelector('#lab1 " + sel + "').textContent");
    const run = async () => {
      await tab.run(button("Run") + ".click()");
      await tab.until("!!" + button("Run"), 15000);
    };
    const marks = () => tab.run("[...document.querySelectorAll('#lab1 .l-checks li')].map(li => li.className)");
    const page = "courses/javascript-fundamentals/lessons/0003-functions-parameters-and-returns.html";

    await tab.open(page);
    await tab.until("document.querySelector('#lab1 .l-out').textContent === '20\\n'"); /* runs by itself at first */
    await run();
    assert.deepStrictEqual(await marks(), ["ok", "no", "no"]);
    assert.strictEqual(await tab.run("document.querySelectorAll('#lab1 iframe').length"), 1, "the checking frame stays");
    const solution = await tab.run("document.querySelector('#lab1').labConfig.solution.js");
    await type("JavaScript", solution);
    await run();
    assert.deepStrictEqual(await marks(), ["ok", "ok", "ok"]);

    /* the frame is not allowed near the site's data, or anything else outside it */
    await tab.run("localStorage.setItem('teachlab:x:progress', '[7]')");
    await type("JavaScript", ["() => localStorage.getItem('teachlab:x:progress')", "() => parent.localStorage", "() => parent.document.title",
      "() => document.cookie", "() => { top.location = 'about:blank' }"].map((f) => "try { console.log('GOT', (" + f + ")()) } catch (e) { console.log(e.name) }").join("\n") +
      "\nfetch('https://example.com').then(() => console.log('GOT'), () => console.log('no network'))");
    await run();
    await tab.until("/no network/.test(document.querySelector('#lab1 .l-out').textContent)");
    assert.strictEqual(await text(".l-out"), "SecurityError\n".repeat(5) + "no network\n");
    await tab.run("localStorage.removeItem('teachlab:x:progress')");

    /* errors name the line; endless loops end, even when the code catches errors */
    await type("JavaScript", "let a = 1;\n\nmissing();");
    await run();
    assert.match(await text(".l-out"), /missing is not defined.*line 3/);
    for (const loop of ["while (true) {}", "for (;;) { try { x } catch (e) {} }", "do {} while (1)", "const l = [1]; for (const x of l) { l.push(x); }", "(async () => { while (1) { await 0; } })()"]) {
      await type("JavaScript", "console.log('before');\n" + loop);
      await run();
      assert.match(await text(".l-out"), /^before\nStopped: the loop on line 2 was still going after 2 seconds/, loop);
    }
    /* an endless regular expression has no loop to limit, but Stop still works */
    await type("JavaScript", "/^(a+)+$/.test('a'.repeat(60) + 'b')");
    await tab.run(button("Run") + ".click()");
    await tab.until("!!" + button("Stop"));
    await tab.run(button("Stop") + ".click()");
    await tab.until("!!" + button("Run"));
    assert.match(await text(".l-out"), /Stopped/);

    await tab.open(page);
    assert.match(await tab.run("document.querySelector('#lab1 textarea[aria-label=JavaScript]').value"), /repeat/, "the code was not kept");
    await tab.run("window.confirm = () => true; " + button("Reset") + ".click()");
    assert.match(await tab.run("document.querySelector('#lab1 textarea[aria-label=JavaScript]').value"), /^const prices/);
    assert.strictEqual(await tab.run("localStorage.getItem('teachlab:javascript-fundamentals:lab:3:lab1')"), null);
    await tab.until("document.querySelector('#lab1 .l-out').textContent === '20\\n'");
    for (const name of ["Hint", "Hint", "Hint", "Show solution"]) await tab.run(button(name) + ".click()");
    assert.match(await tab.run("document.querySelector('#lab1 .l-help').innerText"), /Hint 3[\s\S]*JavaScript[\s\S]*discount = 0/);

    /* HTML and CSS show while typing, but not half-typed JavaScript */
    await type("JavaScript", "console.log('not yet')");
    await type("HTML", "<p id=total></p><script>1</script>");
    await tab.until("/inside the HTML does not run/.test(document.querySelector('#lab1 .l-out').textContent)");
    assert.doesNotMatch(await text(".l-out"), /not yet/);
    await tab.run(button("Reset") + ".click()");
  },

  "the code box runs Python, SQL and web code beside a lesson, apart from its own lab": async (tab) => {
    const page = "courses/sql-relational-databases/lessons/0006-foreign-keys-and-referential-integrity.html";
    const shown = "document.querySelector('.code-box .lab:not([hidden])')";
    const button = (name) => "[..." + shown + ".querySelectorAll('button')].find(b => b.textContent === '" + name + "')";
    const run = async (code) => {
      await tab.run("(t => { t.value = " + JSON.stringify(code) + "; t.dispatchEvent(new Event('input')); })(" + shown + ".querySelector('textarea')); " + button("Run") + ".click()");
      await tab.until("!!" + button("Run"), 30000);
      return tab.run(shown + ".querySelector('.l-out').innerText");
    };
    const choose = (kind) => tab.run("(s => { s.value = '" + kind + "'; s.dispatchEvent(new Event('change')); })(document.querySelector('.code-box select'))");
    const started = () => tab.until("!!document.querySelector('.cb-tasks button')");

    /* the tasks of this lesson, on an empty database */
    await tab.open(page);
    await tab.run("localStorage.clear()");
    await tab.open(page);
    await started();
    await tab.run("document.querySelector('.cb-tasks button').click()");
    assert.strictEqual(await tab.run("document.querySelector('.code-box select').value + document.activeElement.tagName"), "sqlTEXTAREA");
    await run("CREATE TABLE users (id INTEGER PRIMARY KEY);\nCREATE TABLE orders (id INTEGER, user_id INTEGER REFERENCES users(id));\nINSERT INTO users VALUES (1);");
    assert.match(await run("INSERT INTO orders VALUES (1, 1);"), /1 row changed/, "tables made in an earlier run are gone");
    assert.match(await run("INSERT INTO orders VALUES (2, 99);"), /FOREIGN KEY constraint failed/);

    /* the sample shop is another database, and resetting it leaves the first one alone */
    await choose("shop");
    assert.match(await run("SELECT name FROM products;"), /Desk/);
    await run("DELETE FROM orders; DELETE FROM products;");
    await tab.run(button("Reset database") + ".click()");
    assert.match(await run("SELECT count(*) AS n FROM products;"), /6/);
    await choose("sql");
    assert.match(await run("SELECT count(*) AS n FROM orders;"), /n\s+1\s+1 row/);

    await choose("python");
    assert.match(await run("print(6 * 7)"), /42/);
    assert.match(await run("import anthropic"), /Only the modules that come with Python work here/);
    await choose("web");
    await tab.run(button("Run") + ".click()");
    await tab.until("!!" + button("Run") + " && !!" + shown + ".querySelector('iframe')", 15000);

    /* Escape closes it; the code is kept; nothing counts towards mastery */
    await tab.run("document.querySelector('.code-box textarea').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))");
    assert.strictEqual(await tab.run("document.querySelector('.code-box').hidden && document.activeElement === document.querySelector('.cb-tasks button')"), true);
    assert.strictEqual(await tab.run("localStorage.getItem('teachlab:sql-relational-databases:mastery')"), '{"6":{"lab":0}}');
    await tab.open(page);
    await started();
    await tab.run("document.querySelector('.code-launch').click()");
    assert.match(await tab.run(shown + ".querySelector('textarea').value"), /FROM orders/, "the code was not kept");

    /* a SQL sample opens on the untouched shop and gives the result that the lesson shows, whatever an earlier one changed */
    await tab.open("courses/sql-relational-databases/lessons/0005-inserting-updating-and-deleting-records.html");
    await tab.until("document.querySelectorAll('.try-btn').length === 4");
    const sample = async (n, cell) => {
      await tab.run("document.querySelectorAll('.try-btn')[" + n + "].click(); " + button("Run") + ".click()");
      await tab.until("!!" + button("Run") + " && [..." + shown + ".querySelectorAll('td')].some(c => c.textContent === '" + cell + "')", 30000);
      return tab.run("[" + shown + ", document.querySelectorAll('.lesson-wrap > .l-table')[" + n + "]].map(t => [...t.querySelectorAll('td')].map(c => c.textContent).join(' '))");
    };
    for (const [n, cell] of [[0, "Candle"], [1, "40"]]) {
      const [box, page] = await sample(n, cell);
      assert.strictEqual(box, page);
    }

    /* "Try it" brings a sample along, and asks before it replaces the learner's own code */
    await tab.open("courses/web-security/lessons/0002-injection-attacks-sqli-parameterized-queries.html");
    await tab.until("!!document.querySelector('.try-btn')");
    await tab.run("var asked = 0; window.confirm = () => { asked++; return false; }; document.querySelector('.try-btn').click()");
    assert.match(await tab.run(shown + ".querySelector('textarea').value"), /^import sqlite3/);
    await tab.run("document.querySelectorAll('.try-btn')[1].click()");
    assert.strictEqual(await tab.run("asked"), 0, "it asked before replacing an unchanged sample");
    await run("print('mine')");
    await tab.run("document.querySelector('.try-btn').click()");
    assert.strictEqual(await tab.run("asked + " + shown + ".querySelector('textarea').value"), "1print('mine')");
    await tab.run("localStorage.clear()");
  },

  "a SQL lab shows rows, keeps changes until reset and checks a fresh copy": async (tab) => {
    const button = (name) => "[...document.querySelectorAll('#lab1 button')].find(b => b.textContent === '" + name + "')";
    const run = async (sql) => {
      await tab.run("var t = document.querySelector('#lab1 textarea'); t.value = " + JSON.stringify(sql) + "; " + button("Run") + ".click()");
      await tab.until("!!" + button("Run"), 30000);
      return tab.run("document.querySelector('#lab1 .l-out').innerText");
    };
    const cells = () => tab.run("[...document.querySelectorAll('#lab1 .l-out td')].map(c => c.textContent)");

    await tab.open("courses/sql-relational-databases/lessons/0005-inserting-updating-and-deleting-records.html");
    const solution = await tab.run("document.querySelector('#lab1').labConfig.solution");
    await run("SELECT name, email FROM users WHERE id IN (1, 3) ORDER BY id; -- a; b\nSELECT ';<b>' AS x;");
    assert.deepStrictEqual(await cells(), ["Ada", "ada@example.com", "Chen", "NULL", ";<b>"]);
    assert.match(await run("SELECT nme FROM users"), /^no such column: nme$/);
    assert.match(await run("DELETE FROM products WHERE id = 1"), /^FOREIGN KEY constraint failed$/);
    assert.match(await run("WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i + 1 FROM n) SELECT i FROM n"), /Only the first 100 rows/);

    const add = "INSERT INTO products VALUES (9, 'Rug', 'decor', 60)";
    assert.match(await run(add), /1 row changed/);
    assert.match(await run(add), /UNIQUE constraint failed: products.id\nThis comes from changes you made earlier/);
    assert.match(await run("BEGIN; DELETE FROM orders;"), /12 rows changed[\s\S]*undone/);
    await run("DELETE FROM orders; DELETE FROM products");
    await run(solution);
    assert.strictEqual(await tab.run("document.querySelectorAll('#lab1 .l-checks li.no').length"), 0, "earlier changes affected the checks");
    assert(await tab.run("document.querySelectorAll('#lab1 .l-checks li.ok').length") > 0, "no checks ran");
    await tab.run(button("Reset database") + ".click()");
    await run("SELECT COUNT(*) FROM products");
    assert.deepStrictEqual(await cells(), ["6"]);
  }
};

async function main() {
  if (!CHROME) throw new Error("Chrome not found. Set CHROME to its path.");
  const pages = process.argv.length > 2 ? process.argv.slice(2) : execFileSync("git", ["ls-files", "*.html"], { cwd: ROOT, encoding: "utf8" }).trim().split("\n")
    .filter((f) => !fs.readFileSync(path.join(ROOT, f), "utf8").includes('http-equiv="refresh"')); /* a moved page: its own test follows it */
  const failures = [];
  const queue = pages.slice();
  const labs = [];

  async function inBrowser(work) {
    const browser = await openBrowser();
    try { await work(await browser.newTab()); } finally { await browser.close(); }
  }

  /* Every lab: the starting code runs, does not pass its own checks, and the solution does. */
  async function runLabs(tab) {
    await tab.open(labs[0].file);
    await tab.run("for (const f of ['python', 'web']) { const s = document.createElement('script'); s.src = '../../../assets/js/teach/' + f + '-runner.js'; document.head.append(s) }");
    await tab.until("!!window.PythonRunner && !!window.WebRunner");
    const web = (job) => tab.run("document.querySelector('#labHost') || document.body.append(Object.assign(document.createElement('div'), { id: 'labHost' }));" +
      "window.webLab = window.webLab || WebRunner.mount(document.querySelector('#labHost')); webLab.run(" + JSON.stringify(job) + ", { onOutput() {} })");
    const run = (job) => job.web ? web({ ...job, code: { ...job.starter, ...job.code } }) : tab.run("PythonRunner.resetDatabase(" + JSON.stringify(job.db) + "); PythonRunner.run(" + JSON.stringify(job) + ", { onStatus() {}, onOutput() {}, onTable() {} })");
    for (const { file, cfg } of labs) {
      const start = await run({ ...cfg, code: cfg.starter });
      if (start.error) failures.push(file + "\n      the lab's starting code fails: " + start.error);
      if (!cfg.tests) continue;
      const end = await run({ ...cfg, code: cfg.solution });
      const bad = end.error || end.results.filter((r) => !r.ok).map((r) => r.message).join(", ");
      if (bad) failures.push(file + "\n      the lab's solution fails: " + bad);
      if (start.results.every((r) => r.ok)) failures.push(file + "\n      the lab's starting code already passes");
    }
    /* Web labs again as the learner sees them: the size of the real preview decides if a page can scroll. */
    for (const { file, cfg, nth } of labs.filter((l) => l.cfg.web && l.cfg.tests)) {
      await tab.open(file);
      const lab = "document.querySelectorAll('.lab')[" + nth + "]";
      const name = { html: "HTML", css: "CSS", js: "JavaScript" };
      for (const k of Object.keys(cfg.solution)) {
        await tab.run("(t => { t.value = " + JSON.stringify(cfg.solution[k]) + "; t.dispatchEvent(new Event('input')); })(" + lab + ".querySelector('textarea[aria-label=" + name[k] + "]'))");
      }
      await tab.run("[..." + lab + ".querySelectorAll('button')].find(b => b.textContent === 'Run').click()");
      await tab.until(lab + ".querySelectorAll('.l-checks li').length === " + cfg.tests.length, 30000);
      const bad = await tab.run("[..." + lab + ".querySelectorAll('.l-checks .no')].map(li => li.textContent).join(', ')");
      if (bad) failures.push(file + "\n      the lab's solution fails on the page: " + bad);
      await tab.run("localStorage.clear()");
    }
    console.log(labs.length + " labs run");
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
        if (!(await tab.run("!!document.querySelector('#siteNav .topnav a[href$=\\'/index.html\\']')"))) {
          tab.errors.push("there is no site menu with a link home");
        }
        const cfgs = await tab.run("[...document.querySelectorAll('.lab')].map(h => h.labConfig)");
        cfgs.forEach((cfg, nth) => labs.push({ file, cfg, nth }));
        if (tab.errors.length) failures.push(file + "\n      " + tab.errors.join("\n      "));
      } catch (e) {
        failures.push(file + "\n      " + e.message);
      }
    }
  }

  await Promise.all([inBrowser(runTests), ...Array.from({ length: WORKERS }, () => inBrowser(openPages))]);
  if (labs.length) await inBrowser(runLabs);
  failures.forEach((f) => console.log("FAIL  " + f));
  console.log(pages.length + " pages opened, " + failures.length + " failures");
  process.exitCode = failures.length ? 1 : 0;
}

/* Stopping before the end is a failure, until main() says otherwise. */
process.exitCode = 1;
/* Exit explicitly: Node can keep waiting on the closed browser connections. */
main().then(() => process.exit(), (e) => { console.error(e); process.exit(1); });
