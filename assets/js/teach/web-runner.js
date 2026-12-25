/* ============================================================
   Concept Lab — web runner for labs
   ------------------------------------------------------------
   Shows the learner's HTML, CSS and JavaScript in a preview.

     var web = WebRunner.mount(box);        // one per lab
     web.run({ code: { html, css, js }, tests }, {
       onOutput: function (text) {}         // console.log, and errors after loading
     }).then(function (r) {
       r.error    // the JavaScript errors, or ""
       r.results  // [{ ok, message }], one per test
     });
     web.stop();
     web.resize(900);                       // show the page as in a window 900px wide

   The preview is a sandboxed frame with an address of its own, so its code
   cannot read this site's saved progress, change the lesson or open pages.
   Never add allow-same-origin to it.

   Tests run in a second, hidden frame, so they start from a fresh page and
   what they click does not show. Each one is a JavaScript expression that
   must be true. It sees the learner's names, plus:
     $("sel")  $$("sel")     the first match, and a list of all of them
     box("sel")              left, top, right, bottom, width, height in pixels
     style("sel", "color")   the computed style
     near(a, b)              equal to within a pixel
   A test with `at: 900` runs in a frame 900px wide.
     output, source          what was printed; the text of source.html, .css, .js

   Some browsers run the frame in the same process as the page, where an
   endless loop would freeze both. So every loop also checks a time limit.
   ============================================================ */
(function (global) {
  "use strict";

  var LOOP_LIMIT = 2000;   // milliseconds one piece of code may keep the page busy
  var TIME_LIMIT = 10000;  // milliseconds for the page to load and be checked

  /* ---------- time limit in loops ----------
     while (x)          ->  while (__tick(1),x)        1 is the line number
     for (a; b; c)      ->  for (a;__tick(1), b; c)
     for (x of list) {  ->  for (x of list) {__tick(1);
     shortcut: `for…of` without braces and endless regular expressions are not
     covered; use a real parser if a lesson needs them. */

  var TOKEN = /\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'|[\w$\u0080-\uffff]+|[\s\S]/y;
  var REGEX = /\/(?![\/*])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^\/\\\n\[])+\/\w*/y;
  var TEMPLATE = /(?:\\[\s\S]|\$(?!\{)|[^`\\$])*(?:`|\$\{|$)/y; // up to the end or the next ${
  var BEFORE_REGEX = /^(?:[(,=:\[!&|?{};+\-*%~^<>]|return|typeof|case|in|of|delete|void|throw|new|else|do|)$/;

  function tokenize(code) {
    var tokens = [], braces = [], pos = 0, last = "", line = 1;
    function take(re) {
      re.lastIndex = pos;
      var m = re.exec(code);
      if (m) pos = re.lastIndex;
      return m && m[0];
    }
    while (pos < code.length) {
      var t = (code[pos] === "/" && BEFORE_REGEX.test(last) && take(REGEX)) || take(TOKEN);
      if (t === "{") braces.push(false);
      if (t === "`" || (t === "}" && braces.pop())) {
        t += take(TEMPLATE);
        if (/\$\{$/.test(t)) braces.push(true);
      }
      var blank = /^(?:\s|\/\/|\/\*)/.test(t);
      tokens.push({ text: t, blank: blank, line: line });
      line += t.split("\n").length - 1;
      if (!blank) last = t;
    }
    return tokens;
  }

  function guard(code) {
    var tokens = tokenize(code);
    var real = tokens.filter(function (t) { return !t.blank; });
    real.forEach(function (t, i) {
      if (!/^(?:while|for)$/.test(t.text) || (i && real[i - 1].text === ".")) return;
      var open = i + 1;
      if (t.text === "for" && real[open] && real[open].text === "await") open++;
      if (!real[open] || real[open].text !== "(") return;
      var tick = "__tick(" + t.line + ")";
      if (t.text === "while") { real[open].after = tick + ","; return; }
      for (var j = open, depth = 0; j < real.length; j++) {
        var x = real[j].text, next = (real[j + 1] || {}).text;
        if (/^[(\[{]$/.test(x)) depth++;
        if (/^[)\]}]$/.test(x)) depth--;
        if (x === ";" && depth === 1) { real[j].after = tick + (next === ";" ? ",true" : ","); return; }
        if (!depth) { if (next === "{") real[j + 1].after = tick + ";"; return; }
      }
    });
    var safe = tokens.map(function (t) { return t.text + (t.after || ""); }).join("");
    /* never break code that was fine */
    return compiles(code) && !compiles(safe) ? code : safe;
  }

  /* Only reads the code to see if it is valid. The function is never called, so nothing runs here. */
  function compiles(code) {
    try { return !!new Function(code); } catch (e) { return false; }
  }

  /* ---------- inside the frame ----------
     Sent as text, so it can use nothing from outside this function. */

  function inside(job) {
    var send = parent.postMessage.bind(parent);
    var later = setTimeout, now = performance.now.bind(performance);
    var AsyncFunction = (async function () {}).constructor;
    var output = "", errors = [], lines = 0, done = false, began = 0, stuck = false;

    function print(text) {
      if (++lines > 500) return;
      text = (lines === 500 ? "(output cut: too long)" : text) + "\n";
      output += text;
      send({ type: "out", text: text }, "*");
    }
    function problem(text) {
      if (done) print(text);
      else if (errors.length < 5 && errors.indexOf(text) < 0) errors.push(text);
    }

    function show(v, within) {
      if (typeof v === "string") return within ? JSON.stringify(v) : v;
      if (typeof v === "function") return within ? "[function " + v.name + "]" : String(v);
      if (typeof v !== "object" || v === null) return String(v);
      if (v instanceof Error) return String(v);
      if (v instanceof Element) return v.cloneNode(false).outerHTML;
      within = within || [];
      if (within.indexOf(v) >= 0) return "[circular]";
      if (within.length > 4) return "…";
      within = within.concat([v]);
      var item = function (x) { return show(x, within); };
      if (Array.isArray(v)) return "[" + Array.from(v, item).join(", ") + "]";
      if (v instanceof Date) return String(v);
      if (typeof v[Symbol.iterator] === "function") return v.constructor.name + " [" + Array.from(v, item).join(", ") + "]";
      var keys = Object.keys(v);
      return keys.length ? "{ " + keys.map(function (k) { return k + ": " + item(v[k]); }).join(", ") + " }" : "{}";
    }

    ["log", "info", "warn", "error", "debug"].forEach(function (name) {
      console[name] = function () {
        print(Array.from(arguments, function (v) { return show(v); }).join(" "));
      };
    });
    window.alert = function (text) { print("alert: " + text); };

    window.__tick = function (line) {
      if (!began) {
        began = now();
        later(function () { began = 0; });
      } else if (now() - began > job.limit) {
        stuck = true;
        throw new Error("Stopped: the loop on line " + line + " was still going after " + job.limit / 1000 + " seconds. Does it ever end?");
      }
    };

    /* Browsers give the frame its size a moment after it starts. Until then every
       measurement is 0, so the learner's page waits for it (at most a second, in
       case the lab itself is hidden). */
    var asked = now();
    later(function wait() {
      if (!innerWidth && now() - asked < 1000) return later(wait, 10);
      document.open(); // also removes all listeners, so ours are added after it
      document.write('<!doctype html><meta charset="utf-8">');
      listen();
      var style = document.createElement("style");
      style.textContent = job.css;
      document.head.appendChild(style);
      /* `defer` runs it once the HTML is read. It is a file because Safari hides the
         message of every error in inline code here. */
      if (job.js) document.write('<script nonce="lab" defer src="' +
        URL.createObjectURL(new Blob([job.js], { type: "text/javascript" })) + '"><\/script>');
      document.write(job.source.html || "");
      document.close();
    });

    function listen() {
      addEventListener("error", function (e) {
        if (!e.message) return;
        var text = e.message.replace(/^(?:Uncaught )?(?:Error: (?=Stopped))?/, "");
        problem(text + (e.lineno && !/^Stopped/.test(text) ? " (JavaScript line " + e.lineno + ")" : ""));
      });
      addEventListener("unhandledrejection", function (e) { problem(show(e.reason).replace(/^Error: (?=Stopped)/, "")); });
      addEventListener("securitypolicyviolation", function (e) {
        if (/^script-src/.test(e.effectiveDirective)) problem("JavaScript written inside the HTML does not run in this lab.");
      });
      addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("a[href]");
        if (!a || a.getAttribute("href")[0] === "#") return;
        e.preventDefault();
        print("This link goes to " + a.getAttribute("href") + ". Links do not open in the preview.");
      });

      addEventListener("load", function () {
        /* Chrome can report every position as 0 for a moment after loading. */
        var loaded = now();
        later(async function check() {
          if (!document.documentElement.getBoundingClientRect().width && now() - loaded < 1000) return later(check, 10);
          var results = [];
          for (var i = 0; i < job.tests.length; i++) {
            results.push({ ok: await passes(job.tests[i]), message: job.tests[i].message });
          }
          done = true;
          send({ type: "done", error: errors.join("\n"), stopped: stuck, results: results }, "*");
        });
      });
    }

    function all(sel) { return Array.from(document.querySelectorAll(sel)); }
    function one(sel) {
      var e = document.querySelector(sel);
      if (!e) throw new Error("There is no " + sel);
      return e;
    }
    var helpers = {
      $: one, $$: all,
      box: function (sel) { return one(sel).getBoundingClientRect(); },
      style: function (sel, name) { return getComputedStyle(one(sel))[name]; },
      near: function (a, b) { return Math.abs(a - b) <= 1; },
      source: job.source
    };

    async function passes(test) {
      try {
        var names = Object.keys(helpers);
        var check = AsyncFunction.apply(null, names.concat("output", "return (" + test.code + "\n)"));
        return !!(await Promise.race([
          check.apply(null, names.map(function (n) { return helpers[n]; }).concat(output)),
          new Promise(function (r) { later(r, job.limit); })
        ]));
      } catch (e) { return false; }
    }
  }

  /* Only our own scripts run, so every loop has its limit. Forms can fire their
     submit event but not send anything. */
  var POLICY = "default-src 'none'; script-src 'nonce-lab' 'unsafe-eval'; style-src 'unsafe-inline'; " +
    "img-src https: data: blob:; media-src https: data: blob:; font-src https: data:; form-action 'none'";

  function page(code, tests) {
    var job = { css: code.css || "", js: guard(code.js || ""), source: code, tests: tests, limit: LOOP_LIMIT };
    return '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' + POLICY + '">' +
      '<script nonce="lab">(' + inside + ")(" + JSON.stringify(job).replace(/</g, "\\u003c") + ")</script>";
  }

  /* ---------- one lab ---------- */

  function mount(box) {
    var close = function () {};
    var preview = null, width = 0;

    /* The page gets its full width; the frame is drawn smaller to fit the box. */
    function fit() {
      if (!preview || !width) return;
      var scale = Math.min(1, box.clientWidth / (width + 2));
      preview.style.boxSizing = "content-box";
      preview.style.width = width + "px";
      preview.style.height = (box.clientHeight - 24) / scale + "px";
      preview.style.transform = "scale(" + scale + ")";
    }
    if (global.ResizeObserver) new ResizeObserver(fit).observe(box);

    function open(job, tests, on, at) {
      return new Promise(function (resolve) {
        var frame = document.createElement("iframe");
        frame.title = "Preview";
        frame.setAttribute("sandbox", "allow-scripts allow-forms");
        if (tests.length) {
          frame.className = "checking";
          frame.tabIndex = -1;
          frame.setAttribute("aria-hidden", "true");
          if (at) frame.style.cssText = "box-sizing:content-box;width:" + at + "px"; // so the border does not make the window narrower
        } else {
          preview = frame;
        }
        frame.srcdoc = page(job.code, tests);

        var end = function (r) {
          clearTimeout(timer);
          if (tests.length || r.stopped === "now") shut();
          resolve(r);
        };
        function shut() {
          global.removeEventListener("message", hear);
          frame.remove();
        }
        function hear(e) {
          if (e.source !== frame.contentWindow || !e.data) return;
          if (e.data.type === "out" && !tests.length) on.onOutput(String(e.data.text));
          if (e.data.type === "done") end({ error: e.data.error, stopped: e.data.stopped, results: e.data.results });
        }
        var timer = setTimeout(function () {
          end({ error: "Stopped after " + TIME_LIMIT / 1000 + " seconds. Is there code that never ends?", stopped: "now", results: [] });
        }, TIME_LIMIT);

        global.addEventListener("message", hear);
        close = function () { end({ error: "Stopped.", stopped: "now", results: [] }); shut(); };
        box.appendChild(frame);
        fit();
      });
    }

    /* Each width the tests ask for gets its own fresh page. */
    function run(job, on) {
      close();
      var tests = job.tests || [];
      var widths = Array.from(new Set(tests.map(function (t) { return t.at; })));
      return open(job, [], on).then(function (r) {
        var closePreview = close;
        var results = [];
        return widths.reduce(function (before, at) {
          return before.then(function () {
            if (r.stopped) return;
            var these = tests.filter(function (t) { return t.at === at; });
            return open(job, these, on, at).then(function (c) {
              close = closePreview;
              these.forEach(function (t, i) { results[tests.indexOf(t)] = c.results[i]; });
              if (c.stopped) r = { error: r.error || c.error, stopped: c.stopped };
            });
          });
        }, Promise.resolve()).then(function () {
          return { error: r.error, stopped: r.stopped, results: results.filter(Boolean) };
        });
      });
    }

    return { run: run, stop: function () { close(); }, resize: function (px) { width = px; fit(); } };
  }

  global.WebRunner = { mount: mount, guard: guard };
})(window);
