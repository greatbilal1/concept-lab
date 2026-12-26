/* ============================================================
   Concept Lab — code box
   ------------------------------------------------------------
   A place to run code beside any lesson. It is a lab without a
   task or checks (TeachWidgets.lab), so it never counts towards
   mastery. lesson-engine.js loads this file; it adds:
     - a "Code" button that stays on screen
     - a button under "Do this next"
     - "Try it" on Python samples, and on SQL ones marked data-run="shop"
       (other SQL samples are PostgreSQL, and CSS needs a page)
   Each lesson keeps its own code, like its labs do.
   ============================================================ */
(function (global) {
  "use strict";

  var course = document.body.dataset.course;
  if (!course || !document.body.dataset.lesson) return;

  var KINDS = {
    python: { name: "Python", cfg: { starter: 'print("Hello")' } },
    sql: {
      name: "SQL, empty database",
      cfg: { sql: true, db: "-- no tables yet", starter: "-- An empty database. Make your own tables here.\nSELECT sqlite_version() AS version;" }
    },
    shop: { name: "SQL, sample shop", cfg: { sql: true, starter: "SELECT * FROM products;" } },
    web: {
      name: "HTML, CSS and JavaScript",
      cfg: {
        web: true,
        starter: {
          html: "<h1>Hello</h1>\n<button>Press me</button>",
          css: "h1 { color: teal; }",
          js: 'document.querySelector("button").onclick = () => {\n  console.log("Pressed");\n};'
        }
      }
    }
  };
  /* what the box opens with; other courses start with Python */
  var FIRST = {
    sql: "sql-relational-databases sql-joins database-design database-indexes-performance transactions-data-integrity postgresql",
    web: "html-dom css-layout javascript-fundamentals browser-events-async typescript-fundamentals react-architecture web-accessibility ui-ux-for-engineers"
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    if (tag === "button") n.type = "button";
    return n;
  }

  var panel = null;
  var select = null;
  var labs = {};
  var opener = null;

  function build() {
    panel = el("section", "code-box");
    panel.setAttribute("aria-label", "Code box");
    var head = panel.appendChild(el("div", "cb-head"));
    select = head.appendChild(el("select"));
    select.setAttribute("aria-label", "What to run");
    Object.keys(KINDS).forEach(function (k) { select.appendChild(new Option(KINDS[k].name, k)); });
    select.value = Object.keys(FIRST).filter(function (k) { return FIRST[k].split(" ").indexOf(course) !== -1; })[0] || "python";
    select.addEventListener("change", show);
    head.appendChild(el("button", null, "Close")).addEventListener("click", close);
    panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
    panel.appendChild(el("p", "cb-note", "Your own space: nothing here is checked or counted. It runs in your browser, so a terminal, Docker, " +
      "servers and extra Python packages do not work. SQL is SQLite, which lacks some PostgreSQL features."));
    document.body.appendChild(panel);
  }

  /* Show the chosen language. Each one is made once, so its code and output stay. */
  function show() {
    var kind = select.value;
    if (!labs[kind]) {
      labs[kind] = panel.appendChild(el("div"));
      labs[kind].id = "code-box-" + kind; // part of the key its code is saved under
      global.TeachWidgets.lab(labs[kind], Object.assign({ label: KINDS[kind].name }, KINDS[kind].cfg));
    }
    Object.keys(labs).forEach(function (k) { labs[k].hidden = k !== kind; });
  }

  function open(from, kind, code) {
    if (!panel) build();
    if (kind) select.value = kind;
    opener = from;
    panel.hidden = false;
    document.body.classList.add("code-open");
    show();
    var box = labs[select.value].querySelector("textarea");
    if (code != null && box.value !== code) {
      var own = box.value !== KINDS[kind].cfg.starter && box.value !== box.sample;
      if (!own || global.confirm("Replace the code in the code box with this sample?")) {
        box.value = box.sample = code;
        box.rows = Math.min(24, code.split("\n").length + 1);
        box.dispatchEvent(new Event("input")); // saves it
      } else code = null;
    }
    /* a sample's result is for the untouched shop */
    if (code != null && kind === "shop" && global.PythonRunner) global.PythonRunner.resetDatabase(labs.shop.labConfig.db);
    panel.scrollTop = 0;
    box.focus({ preventScroll: true });
  }

  function close() {
    panel.hidden = true;
    document.body.classList.remove("code-open");
    if (opener) opener.focus({ preventScroll: true });
  }

  /* ---------- the ways in ---------- */

  var launch = document.body.appendChild(el("button", "code-launch", "</> Code"));
  launch.setAttribute("aria-label", "Open the code box");
  launch.addEventListener("click", function () { open(launch); });

  var next = Array.prototype.filter.call(document.querySelectorAll("h2"), function (h) { return /Do this next$/.test(h.textContent); })[0];
  var tasks = next && next.nextElementSibling;
  if (tasks) {
    var p = el("p", "cb-tasks", "Need a place to run code? ");
    var here = p.appendChild(el("button", null, "Open the code box"));
    here.addEventListener("click", function () { open(here); });
    tasks.after(p);
  }

  document.querySelectorAll(".lesson-wrap pre code").forEach(function (code) {
    var text = code.textContent;
    var kind = code.dataset.run || (code.dataset.lang || global.CodeHighlight.detect(text));
    if (kind !== "python" && kind !== "shop") return;
    if (code.closest(".lab, .tq, .fill, .predict, .trace")) return;
    var b = code.parentNode.appendChild(el("button", "copy-btn try-btn", "Try it"));
    b.addEventListener("click", function () { open(b, kind, text); });
  });
})(window);
