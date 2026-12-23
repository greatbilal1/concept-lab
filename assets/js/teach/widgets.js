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

     TeachWidgets.trace("#sel", {
       code: ["x = 1", "x = x + 1", "print(x)"],
       steps: [ { line: 0, vars: { x: "1" } }, … ]
     });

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
    h.appendChild(actions);

    btn.addEventListener("click", function () {
      var right = 0;
      inputs.forEach(function (inp) {
        var blank = cfg.blanks[parseInt(inp.dataset.blank, 10)];
        if (!blank) return;
        var ok = (blank.a || []).some(function (ans) {
          return inp.value.trim().toLowerCase() === String(ans).toLowerCase();
        });
        inp.classList.toggle("right", ok);
        inp.classList.toggle("wrong", !ok);
        if (ok) right++;
      });
      score.textContent = right + " / " + inputs.length + " correct";
      score.style.color = right === inputs.length ? "var(--good)" : "var(--muted)";
    });
  }

  /* ---------- runnable lab: real Python, see python-runner.js ---------- */

  var HERE = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, "") : "";
  var runner = null;

  function loadRunner() {
    runner = runner || new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = HERE + "python-runner.js";
      s.onload = function () { resolve(global.PythonRunner); };
      s.onerror = reject;
      document.head.appendChild(s);
    });
    return runner;
  }

  function lab(sel, cfg) {
    var h = host(sel);
    if (!h || !cfg) return;
    h.innerHTML = "";
    h.classList.add("lab");
    h.labConfig = cfg; // read by tools/browser-test.js

    var starter = cfg.starter || "";
    var d = document.body.dataset;
    var key = d.course && d.lesson ? "teachlab:" + d.course + ":lab:" + d.lesson + ":" + h.id : "";

    function saved() {
      try { return key && localStorage.getItem(key); } catch (e) { return null; }
    }
    function save() {
      try {
        if (!key) return;
        if (ta.value === starter) localStorage.removeItem(key);
        else localStorage.setItem(key, ta.value);
      } catch (e) { /* private mode */ }
    }

    h.appendChild(el("span", "l-label", cfg.label || "Try it"));
    if (cfg.task) h.appendChild(el("p", "l-task", cfg.task));

    Object.keys(cfg.files || {}).forEach(function (name) {
      var box = el("details", "l-file");
      box.appendChild(el("summary", null, name));
      box.appendChild(el("pre", null, cfg.files[name]));
      h.appendChild(box);
    });

    var ta = document.createElement("textarea");
    ta.value = saved() || starter;
    ta.rows = Math.min(24, ta.value.split("\n").length + 1);
    ta.spellcheck = false;
    ta.setAttribute("autocapitalize", "off");
    ta.setAttribute("aria-label", "Python code");
    ta.addEventListener("input", save);
    h.appendChild(ta);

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
    var help = el("div", "l-help");
    help.setAttribute("aria-live", "polite");
    h.appendChild(help);

    var running = false;

    var go = button("Run", null, function () {
      if (running) { global.PythonRunner.stop(); return; }
      running = true;
      go.textContent = "Stop";
      go.classList.add("stop");
      out.textContent = "";
      checks.innerHTML = "";
      var status = el("span", "l-status", "");
      out.appendChild(status);

      loadRunner().then(function (py) {
        return py.run({ code: ta.value, files: cfg.files, tests: cfg.tests }, {
          onStatus: function (text) { status.textContent = text; },
          onOutput: function (text) {
            status.textContent = "";
            out.insertBefore(document.createTextNode(text), status);
          }
        });
      }).catch(function () {
        runner = null;
        return { error: "The lab could not start. Reload the page and try again.", results: [] };
      }).then(function (r) {
        running = false;
        go.textContent = "Run";
        go.classList.remove("stop");
        status.remove();
        if (r.error) {
          if (out.textContent && !/\n$/.test(out.textContent)) out.appendChild(document.createTextNode("\n"));
          out.appendChild(el("span", "l-err", r.error.trimEnd()));
        } else if (!out.textContent) {
          out.textContent = "The program ran and printed nothing.";
        }
        r.results.forEach(function (c) {
          checks.appendChild(el("li", c.ok ? "ok" : "no", (c.ok ? "✓ " : "✗ ") + c.message));
        });
      });
    });

    button("Reset", "quiet", function () {
      if (ta.value !== starter && !global.confirm("Replace your code with the starting code?")) return;
      ta.value = starter;
      save();
    });

    /* hints one at a time, then the solution */
    var hints = cfg.hints || [];
    var shown = 0;
    if (hints.length || cfg.solution) {
      var more = button("", "quiet", function () {
        if (shown < hints.length) help.appendChild(el("p", null, "Hint " + (shown + 1) + ": " + hints[shown]));
        else help.appendChild(el("pre", null, cfg.solution));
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
        v.innerHTML = "<b>" + k + "</b> = " + vars[k];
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
    predict: predict, fill: fill, lab: lab, trace: trace,
    diagram: diagram, cards: cards, introCards: introCards
  };
})(window);
