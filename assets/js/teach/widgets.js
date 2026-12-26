/* ============================================================
   Concept Lab — interactive widgets
   ------------------------------------------------------------
   Small, self-contained learning widgets a lesson can mount,
   shared by every course. Each one is a tight feedback loop:
   the learner acts, and gets an answer immediately.

     TeachWidgets.predict("#sel", {
       q: "What does this print?",
       a: ["2", "3", "error"],
       c: 1,
       why: "…"
     });

     TeachWidgets.fill("#sel", {
       lines: ["class Book:", "    def __init__(self, title):", "        <0>.title = title"],
       blanks: [{ a: ["self"], why: "…" }]
     });

     TeachWidgets.lab("#sel", {
       label: "Run it — …",
       starter: "…",
       // all optional:
       task: "What to change",
       files: { "prices.py": "…" },            // the program can import these
       tests: [{ code: "assert add(1, 2) == 3", message: "add(1, 2) gives 3" }],
       hints: ["…", "…"], solution: "…"
     });
     Tests run after the program and see its names, plus `output` (what it
     printed) and `source` (its text).

     For SQL on the sample shop database, add sql: true. Tests are still Python:
       tests: [{ code: "assert same(rows, [('Ada', 5)])", message: "…" }]
     `rows` and `columns` are the last result, same() ignores the row order,
     query("SELECT …") reads the database after the learner's changes.
     refused("INSERT …") is true when a constraint stops the statement, and undoes it.
     With `db` (the SQL that builds it) the lab gets a database of its own.

     For a web page with a live preview, add web: true. `starter` and `solution`
     have the boxes to show: { html, css, js }, or only some of them. Tests are
     JavaScript expressions that must be true, see web-runner.js:
       tests: [{ code: "box('.card').width === 200", message: "…" }]
     Leave out `tests` for an example to play with. With widths: [320, 900] the
     learner can drag the preview between those widths, and a test can have `at: 900`.

     TeachWidgets.trace("#sel", {
       code: ["x = 1", "x = x + 1", "print(x)"],
       steps: [ { line: 0, vars: { x: "1" } }, … ]
     });

     An explainer the learner can change. `kind` names its file, explore-<kind>.js:
     TeachWidgets.explore("#sel", { kind: "flexbox", mode: "grid" });

   All widgets are idempotent and safe to mount on any page.
   ============================================================ */
(function (global) {
  "use strict";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function host(sel) {
    return typeof sel === "string" ? document.querySelector(sel) : sel;
  }

  /* ---------- predict-then-reveal ---------- */

  function predict(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg) return;
    h.innerHTML = "";
    h.classList.add("predict");
    cfg = global.TeachQuiz.shuffle(cfg);

    h.appendChild(el("span", "p-label", cfg.label || "Predict first"));
    h.appendChild(el("p", "p-q", cfg.q));

    var opts = el("div", "p-opts");
    var why = el("p", "p-why");
    var answered = false;

    cfg.a.forEach(function (choice, i) {
      var b = el("button", "p-opt", choice);
      b.type = "button";
      b.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var right = i === cfg.c;
        opts.querySelectorAll(".p-opt").forEach(function (x, xi) {
          x.disabled = true;
          if (xi === cfg.c) x.classList.add("right");
          else if (xi === i) x.classList.add("wrong");
        });
        why.className = "p-why show " + (right ? "ok" : "no");
        why.textContent = (right ? "Correct. " : "Not quite. ") + (cfg.why || "");
        if (cfg.done) cfg.done(right);
      });
      opts.appendChild(b);
    });

    h.appendChild(opts);
    h.appendChild(why);
  }

  /* ---------- fill-in-the-blank ---------- */

  function fill(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg) return;
    h.innerHTML = "";
    h.classList.add("fill");

    h.appendChild(el("span", "f-label", cfg.label || "Fill in the blank"));

    var line = el("div", "f-line");
    var inputs = [];

    cfg.lines.forEach(function (raw, li) {
      var frag = document.createDocumentFragment();
      var parts = String(raw).split(/(<\d+>)/);
      parts.forEach(function (p) {
        var m = p.match(/^<(\d+)>$/);
        if (m) {
          var idx = parseInt(m[1], 10);
          var inp = document.createElement("input");
          inp.type = "text";
          inp.autocomplete = "off";
          inp.spellcheck = false;
          inp.dataset.blank = String(idx);
          inputs.push(inp);
          inp.setAttribute("aria-label", "Blank " + inputs.length);
          frag.appendChild(inp);
        } else if (p) {
          frag.appendChild(document.createTextNode(p));
        }
      });
      var row = el("div");
      row.appendChild(frag);
      line.appendChild(row);
    });

    h.appendChild(line);

    var actions = el("div", "f-actions");
    var btn = el("button", null, "Check");
    btn.type = "button";
    var score = el("span", "f-score", "");
    actions.appendChild(btn);
    actions.appendChild(score);
    score.setAttribute("role", "status");
    h.appendChild(actions);
    var whys = el("ol", "f-whys");
    whys.setAttribute("aria-live", "polite");
    h.appendChild(whys);

    btn.addEventListener("click", function () {
      var right = 0;
      whys.innerHTML = "";
      inputs.forEach(function (inp) {
        var blank = cfg.blanks[parseInt(inp.dataset.blank, 10)];
        if (!blank) return;
        var ok = (blank.a || []).some(function (ans) {
          return inp.value.trim().toLowerCase() === String(ans).toLowerCase();
        });
        inp.classList.toggle("right", ok);
        inp.classList.toggle("wrong", !ok);
        whys.appendChild(el("li", ok ? "ok" : "no", (ok ? "Correct. " : "Not quite. ") + (blank.why || "")));
        if (ok) right++;
      });
      score.textContent = right + " / " + inputs.length + " correct";
      score.style.color = right === inputs.length ? "var(--good)" : "var(--muted)";
    });
  }

  /* ---------- runnable lab: see python-runner.js and web-runner.js ---------- */

  var HERE = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, "") : "";
  var runners = {};

  function loadRunner(file, name) {
    runners[file] = runners[file] || new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = HERE + file;
      s.onload = function () { resolve(global[name]); };
      s.onerror = function (e) { delete runners[file]; reject(e); };
      document.head.appendChild(s);
    });
    return runners[file];
  }

  /* The sample database of every SQL lab. Lessons' checks depend on these rows. */
  var SHOP_TABLES = [
    "CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT, country TEXT NOT NULL);",
    "CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL, price INTEGER NOT NULL);",
    "CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), " +
      "product_id INTEGER NOT NULL REFERENCES products(id), quantity INTEGER NOT NULL, amount INTEGER NOT NULL, order_date TEXT NOT NULL);"
  ].join("\n");
  var SHOP_ROWS = [
    "INSERT INTO users VALUES (1, 'Ada', 'ada@example.com', 'UK'), (2, 'Bob', 'bob@example.com', 'US'),",
    "  (3, 'Chen', NULL, 'US'), (4, 'Dina', 'dina@example.com', 'DE'), (5, 'Eli', 'eli@example.com', 'UK'), (6, 'Fay', NULL, 'DE');",
    "INSERT INTO products VALUES (1, 'Desk', 'furniture', 200), (2, 'Chair', 'furniture', 120), (3, 'Lamp', 'lighting', 40),",
    "  (4, 'Notebook', 'stationery', 5), (5, 'Pen', 'stationery', 2), (6, 'Candle', 'lighting', 10);",
    "INSERT INTO orders VALUES",
    "  (101, 1, 1, 1, 200, '2025-11-03'), (102, 1, 5, 10, 20, '2025-12-10'), (103, 2, 2, 2, 240, '2025-12-15'),",
    "  (104, 1, 3, 1, 40, '2026-01-08'), (105, 2, 4, 4, 20, '2026-01-12'), (106, 3, 1, 2, 400, '2026-01-20'),",
    "  (107, 1, 4, 2, 10, '2026-02-02'), (108, 4, 2, 1, 120, '2026-02-14'), (109, 2, 3, 3, 120, '2026-02-20'),",
    "  (110, 1, 2, 1, 120, '2026-03-05'), (111, 2, 5, 10, 20, '2026-03-09'), (112, 3, 3, 1, 40, '2026-03-11');"
  ].join("\n");

  function resultTable(t) {
    var box = el("div", "l-table");
    var table = el("table");
    function row(cells, tag, parent) {
      var tr = el("tr");
      cells.forEach(function (c) { tr.appendChild(el(tag, c === null ? "l-null" : null, c === null ? "NULL" : c)); });
      parent.appendChild(tr);
    }
    row(t.columns, "th", table.appendChild(el("thead")));
    var body = table.appendChild(el("tbody"));
    t.rows.forEach(function (r) { row(r, "td", body); });
    box.appendChild(table);
    box.appendChild(el("span", "l-status", t.more ? "Only the first " + t.rows.length + " rows are shown.\n"
      : t.rows.length + (t.rows.length === 1 ? " row\n" : " rows\n")));
    return box;
  }

  function lab(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg) return;
    h.innerHTML = "";
    h.classList.add("lab");
    var shop = cfg.sql && !cfg.db;
    if (shop) cfg.db = SHOP_TABLES + "\n" + SHOP_ROWS;
    h.labConfig = cfg; // read by tools/browser-test.js
    var lesson = cfg.tests && cfg.tests.length && global.TeachLesson; // a lab with checks counts towards mastery
    if (lesson) lesson.hasLab();

    var starter = cfg.starter || "";
    var d = document.body.dataset;
    var key = d.course && d.lesson ? "teachlab:" + d.course + ":lab:" + d.lesson + ":" + h.id : "";

    /* A web lab has a box for each language and is saved as JSON; other labs have one box. */
    var LANGUAGES = cfg.web ? { html: "HTML", css: "CSS", js: "JavaScript" } : { code: cfg.sql ? "SQL code" : "Python code" };
    var boxes = {};

    function read() {
      if (!cfg.web) return boxes.code.value;
      var code = {};
      Object.keys(boxes).forEach(function (k) { code[k] = boxes[k].value; });
      return code;
    }
    function write(code) {
      Object.keys(boxes).forEach(function (k) { boxes[k].value = cfg.web ? code[k] : code; });
    }
    function changed() {
      return Object.keys(boxes).some(function (k) { return boxes[k].value !== (cfg.web ? starter[k] : starter); });
    }
    function saved() {
      try {
        var text = key && localStorage.getItem(key);
        return text && cfg.web ? Object.assign({}, starter, JSON.parse(text)) : text;
      } catch (e) { return null; }
    }
    function save() {
      try {
        if (!key) return;
        if (!changed()) localStorage.removeItem(key);
        else localStorage.setItem(key, cfg.web ? JSON.stringify(read()) : read());
      } catch (e) { /* private mode */ }
    }

    h.appendChild(el("span", "l-label", cfg.label || "Try it"));
    if (cfg.task) h.appendChild(el("p", "l-task", cfg.task));

    function fileBox(name, text) {
      var box = el("details", "l-file");
      box.appendChild(el("summary", null, name));
      box.appendChild(el("pre", null, text));
      h.appendChild(box);
      return box;
    }
    Object.keys(cfg.files || {}).forEach(function (name) { fileBox(name, cfg.files[name]); });
    if (shop) {
      /* only the names: users (id, name, …), orders (id, user_id → users.id, …) */
      fileBox("Tables and columns", SHOP_TABLES.replace(/CREATE TABLE | INTEGER| TEXT| PRIMARY KEY| NOT NULL|;/g, "")
        .replace(/ REFERENCES (\w+)\((\w+)\)/g, " → $1.$2")).open = true;
    }
    if (cfg.sql) {
      h.appendChild(el("p", "l-note", "This is SQLite. Changes you make stay until you press Reset database, press Stop or leave the page." +
        (cfg.tests ? " The checks run your SQL on a fresh copy, so earlier changes do not affect them." : "")));
    }

    var view = el("div", "l-view");
    var editor = cfg.web ? el("div", "l-code") : h;
    var first = saved() || starter;
    Object.keys(LANGUAGES).forEach(function (k) {
      if (cfg.web && !(k in starter)) return;
      var ta = document.createElement("textarea");
      ta.value = cfg.web ? first[k] : first;
      ta.rows = Math.min(cfg.widths && k === "html" ? 6 : 24, ta.value.split("\n").length + 1);
      ta.spellcheck = false;
      ta.setAttribute("autocapitalize", "off");
      ta.setAttribute("aria-label", LANGUAGES[k]);
      ta.addEventListener("input", function () {
        save();
        if (cfg.web && k !== "js") refreshSoon();
      });
      boxes[k] = ta;
      if (cfg.web) editor.appendChild(el("span", "l-lang", LANGUAGES[k])).setAttribute("aria-hidden", "true");
      editor.appendChild(ta);
    });
    if (cfg.web) {
      var sides = el("div", "l-web" + (cfg.widths ? " sized" : ""));
      if (cfg.widths) { // the preview goes on top, so the code below it stays close
        var size = el("label", "l-size", "Window width ");
        var drag = size.appendChild(el("input"));
        var px = size.appendChild(el("output"));
        drag.type = "range";
        drag.min = cfg.widths[0]; drag.max = cfg.widths[1]; drag.step = 20;
        drag.value = cfg.widths[0];
        var resize = function () {
          px.textContent = drag.value + "px";
          drag.setAttribute("aria-valuetext", px.textContent);
          if (web) web.resize(Number(drag.value));
        };
        drag.addEventListener("input", resize);
        sides.appendChild(size);
        sides.appendChild(view);
        sides.appendChild(editor);
      } else {
        sides.appendChild(editor);
        sides.appendChild(view);
      }
      h.appendChild(sides);
      h.appendChild(el("p", "l-note", starter.js == null
        ? "The preview changes as you type." + (cfg.tests ? " Press Run to check your work." : "")
        : "The preview changes as you type HTML and CSS. Press Run to run the JavaScript" + (cfg.tests ? " and check your work." : ".")));
    }

    var actions = el("div", "l-actions");
    function button(text, cls, act) {
      var b = el("button", cls, text);
      b.type = "button";
      b.addEventListener("click", act);
      actions.appendChild(b);
      return b;
    }
    h.appendChild(actions);

    var out = el("div", "l-out", "Press Run.");
    out.setAttribute("role", "status");
    h.appendChild(out);
    var checks = el("ul", "l-checks");
    checks.setAttribute("aria-live", "polite");
    h.appendChild(checks);
    var counts = h.appendChild(el("p", "l-note")); // says whether a pass counts towards mastery
    counts.setAttribute("role", "status");
    var help = el("div", "l-help");
    help.setAttribute("aria-live", "polite");
    h.appendChild(help);

    var running = false;
    var turn = 0;    // so a run that was replaced cannot write over the new one
    var web = null;
    var ranJs = first === starter ? starter.js : ""; // half-typed JavaScript never runs by itself

    function engine() {
      if (!cfg.web) return loadRunner("python-runner.js", "PythonRunner");
      return loadRunner("web-runner.js", "WebRunner").then(function (runner) {
        if (!web) {
          web = runner.mount(view);
          if (cfg.widths) resize();
        }
        return web;
      });
    }

    function start(tests) {
      var mine = ++turn;
      var code = read();
      if (cfg.web) code.js = ranJs;
      out.textContent = "";
      out.hidden = Boolean(cfg.web); // a web lab shows it only when there is text
      var status = el("span", "l-status", "");
      out.appendChild(status);
      function show(node) {
        if (mine !== turn) return;
        status.textContent = "";
        out.hidden = false;
        out.insertBefore(node, status.parentNode ? status : null);
      }

      return engine().then(function (e) {
        return e.run({ code: code, files: cfg.files, tests: tests, db: cfg.db }, {
          onStatus: function (text) { status.textContent = text; },
          onOutput: function (text) { show(document.createTextNode(text)); },
          onTable: function (t) { show(resultTable(t)); }
        });
      }).catch(function () {
        return { error: "The lab could not start. Reload the page and try again.", results: [] };
      }).then(function (r) {
        if (mine !== turn) return r;
        status.remove();
        if (r.error) {
          if (out.textContent && !/\n$/.test(out.textContent)) show(document.createTextNode("\n"));
          show(el("span", "l-err", r.error.trimEnd() + (cfg.web ? "\n" : "")));
        } else if (!out.textContent && !cfg.web) {
          out.textContent = cfg.sql ? "Done. There are no rows to show." : "The program ran and printed nothing.";
        }
        return r;
      });
    }

    var failed = []; // numbers of the checks that failed in the last run
    var go = button("Run", null, function () {
      if (running) {
        var e = web || global.PythonRunner;
        if (e) e.stop();
        return;
      }
      running = true;
      go.textContent = "Stop";
      go.classList.add("stop");
      checks.innerHTML = "";
      counts.textContent = "";
      if (cfg.web) ranJs = read().js;
      clearTimeout(timer);
      start(cfg.tests).then(function (r) {
        running = false;
        failed = r.results.map(function (c, i) { return c.ok ? -1 : i; });
        go.textContent = "Run";
        go.classList.remove("stop");
        r.results.forEach(function (c) {
          checks.appendChild(el("li", c.ok ? "ok" : "no", (c.ok ? "✓ " : "✗ ") + c.message));
        });
        var passed = lesson && !r.error && r.results.length === cfg.tests.length && r.results.every(function (c) { return c.ok; });
        if (passed) counts.textContent = lesson.labPassed();
      });
    });

    go.hidden = Boolean(cfg.web && !cfg.tests && starter.js == null); // nothing to run or check

    var timer = 0;
    function refreshSoon() {
      clearTimeout(timer);
      timer = setTimeout(function () { if (!running) start(); }, 400);
    }
    if (cfg.web) start();

    button(cfg.sql ? "Reset code" : "Reset", "quiet", function () {
      if (changed() && !global.confirm("Replace your code with the starting code?")) return;
      write(starter);
      save();
      if (cfg.web) { ranJs = starter.js; refreshSoon(); }
    });

    if (cfg.sql) button("Reset database", "quiet", function () {
      if (running) { go.click(); return; } // stopping also drops the database
      if (global.PythonRunner) global.PythonRunner.resetDatabase(cfg.db);
      checks.innerHTML = "";
      counts.textContent = "";
      out.textContent = shop ? "The database is back to its starting rows." : "The database is empty again.";
    });

    /* hints one at a time, then the solution */
    var hints = cfg.hints || [];
    var shown = 0;
    var waiting = hints.slice();
    /* A hint for a check that just failed goes first. */
    function nextHint() {
      var i = waiting.findIndex(function (h) { return failed.indexOf(h.test) >= 0; });
      var h = waiting.splice(Math.max(i, 0), 1)[0];
      return h.text || h;
    }
    if (hints.length || cfg.solution) {
      var more = button("", "quiet", function () {
        if (shown < hints.length) help.appendChild(el("p", null, "Hint " + (shown + 1) + ": " + nextHint()));
        else {
          Object.keys(boxes).forEach(function (k) {
            if (!cfg.web) help.appendChild(el("pre", null, cfg.solution));
            else if (cfg.solution[k] != null) help.appendChild(el("pre", null, LANGUAGES[k] + "\n\n" + cfg.solution[k]));
          });
          var note = lesson && lesson.solutionOpened();
          if (note) help.appendChild(el("p", null, note));
        }
        shown++;
        name();
      });
      var name = function () {
        more.textContent = shown < hints.length ? "Hint" : "Show solution";
        more.hidden = shown >= hints.length + (cfg.solution ? 1 : 0);
      };
      name();
    }
  }

  /* ---------- explainers the learner can change: see explore.js ---------- */

  function explore(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg) return;
    loadRunner("explore.js", "Explore").then(function (parts) {
      return loadRunner("explore-" + cfg.kind + ".js", "Explorers").then(function (kinds) {
        parts.mount(h, kinds[cfg.kind](cfg));
      });
    }).catch(function () {
      h.textContent = "This part could not start. Reload the page and try again.";
    });
  }

  /* ---------- step-through trace ---------- */

  function trace(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg) return;
    h.innerHTML = "";
    h.classList.add("trace");

    h.appendChild(el("span", "t-label", cfg.label || "Step through it"));

    var code = el("div", "t-code");
    var lineEls = cfg.code.map(function (src) {
      var ln = el("span", "ln", src);
      code.appendChild(ln);
      return ln;
    });
    h.appendChild(code);

    var state = el("div", "t-state");
    h.appendChild(state);

    var actions = el("div", "t-actions");
    var prev = el("button", null, "← Back");
    var next = el("button", null, "Step →");
    var step = el("span", "t-step", "");
    prev.type = next.type = "button";
    actions.appendChild(prev);
    actions.appendChild(next);
    actions.appendChild(step);
    h.appendChild(actions);

    var i = -1;

    function render() {
      lineEls.forEach(function (ln, li) {
        ln.classList.toggle("active", li === (cfg.steps[i] || {}).line);
      });
      state.innerHTML = "";
      var vars = (cfg.steps[i] || {}).vars || {};
      Object.keys(vars).forEach(function (k) {
        var v = el("span", "t-var");
        v.appendChild(el("b", null, k));
        v.appendChild(document.createTextNode(" = " + vars[k]));
        state.appendChild(v);
      });
      step.textContent = i < 0 ? "not started" : "step " + (i + 1) + " / " + cfg.steps.length;
      prev.disabled = i < 0;
      next.disabled = i >= cfg.steps.length - 1;
    }

    prev.addEventListener("click", function () { if (i >= 0) { i--; render(); } });
    next.addEventListener("click", function () { if (i < cfg.steps.length - 1) { i++; render(); } });
    render();
  }

  /* ---------- static visual builders ----------
     These render the shared visual vocabulary (see components.css).
     They are pure markup helpers — no state, no interaction — so a
     lesson can describe structure declaratively instead of hand-writing
     divs. All text is escaped.

       TeachWidgets.diagram("#sel", {
         boxes: [{ title: "Customer", lines: ["name", "country"] }, …],
         vertical: false
       });

       TeachWidgets.cards("#sel", {
         cards: [{ title: "State", body: "…" }, …]
       });

       TeachWidgets.introCards("#sel", {
         cards: [{ ico: "📦", title: "State", body: "…" }, …]
       });
  */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function diagram(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg || !cfg.boxes || !cfg.boxes.length) return;
    var arrow = cfg.vertical ? "↓" : "→";
    var arrowCls = cfg.vertical ? "arrow vert" : "arrow";
    var parts = [];
    cfg.boxes.forEach(function (b, i) {
      if (i) parts.push('<span class="' + arrowCls + '">' + arrow + "</span>");
      var lines = (b.lines || []).map(function (l) {
        return '<span class="small">' + esc(l) + "</span>";
      }).join("");
      parts.push('<div class="box"><b>' + esc(b.title) + "</b>" + lines + "</div>");
    });
    h.innerHTML = '<div class="diagram">' + parts.join("") + "</div>";
  }

  function cards(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg || !cfg.cards || !cfg.cards.length) return;
    h.innerHTML = '<div class="grid">' + cfg.cards.map(function (c) {
      return '<div class="card"><h3>' + esc(c.title) + "</h3><p>" + esc(c.body) + "</p></div>";
    }).join("") + "</div>";
  }

  function introCards(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg || !cfg.cards || !cfg.cards.length) return;
    h.innerHTML = '<div class="intro-grid">' + cfg.cards.map(function (c) {
      return '<div class="intro-card"><div class="ico">' + esc(c.ico) + "</div>" +
        "<h4>" + esc(c.title) + "</h4><p>" + esc(c.body) + "</p></div>";
    }).join("") + "</div>";
  }

  global.TeachWidgets = {
    predict: predict, fill: fill, lab: lab, trace: trace, explore: explore,
    diagram: diagram, cards: cards, introCards: introCards
  };
})(window);
