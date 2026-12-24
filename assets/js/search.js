/* ============================================================
   Concept Lab — global search
   ------------------------------------------------------------
   A tiny, dependency-free search over the site's data globals:

     window.COURSES   (data/courses.js)
     window.GLOSSARY  (data/glossary.js)
     window.LESSONS   (data/lessons.js)

   The two larger files load the first time someone uses search.
   It then builds a flat index once and filters it as the user types.
   No libraries, works from file://.

   Usage (markup):
     <input id="siteSearch" ...>
     <div id="searchResults" ...></div>

   The module wires itself up automatically if those elements
   exist. It also exposes window.Search = { index, query, open }.
   ============================================================ */
(function (global) {
  "use strict";

  var INDEX = [];
  var ROOT = document.currentScript.src.split("assets/js/search.js")[0];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* Resolve a course id to its page href, matching render.js. */
  function hrefOf(id) {
    var list = global.COURSES || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i].href || (id + ".html");
    }
    return id + ".html";
  }

  /* ---------- index building ---------- */

  function addEntry(kind, title, sub, href, haystack) {
    INDEX.push({
      kind: kind,
      title: title,
      sub: sub || "",
      href: href,
      hay: (title + " " + (sub || "") + " " + (haystack || "")).toLowerCase()
    });
  }

  function buildIndex() {
    INDEX = [];

    (global.COURSES || []).forEach(function (c) {
      var href = c.status === "live" ? hrefOf(c.id) : "#courses";
      addEntry(
        "Course",
        c.title,
        (c.tag || "") + (c.level ? " · " + c.level : "") + (c.draft ? " · Draft" : ""),
        href,
        [c.desc, (c.chips || []).join(" "), (c.tags || []).join(" "), c.category].join(" ")
      );
    });

    var lessons = global.LESSONS || {};
    (global.COURSES || []).forEach(function (c) {
      (lessons[c.id] || []).forEach(function (l) {
        addEntry(
          "Lesson",
          l[2],
          c.title + " · Lesson " + l[0] + (c.draft ? " · Draft" : ""),
          "courses/" + c.id + "/lessons/" + l[1]
        );
      });
    });

    (global.GLOSSARY || []).forEach(function (g) {
      var href = g.course
        ? (hrefOf(g.course) + (g.section ? "#" + g.section : ""))
        : "glossary.html";
      addEntry("Glossary", g.term, g.short || g.def || "", href, g.def || g.short || "");
    });
  }

  /* ---------- querying ---------- */

  function query(q) {
    var term = String(q || "").trim().toLowerCase();
    if (!term) return [];
    var words = term.split(/\s+/);
    var hits = [];
    for (var i = 0; i < INDEX.length; i++) {
      var e = INDEX[i];
      var ok = true;
      for (var w = 0; w < words.length; w++) {
        if (e.hay.indexOf(words[w]) === -1) { ok = false; break; }
      }
      if (ok) hits.push(e);
    }
    hits.sort(function (a, b) { return rank(a, term) - rank(b, term); });
    return hits;
  }

  /* Lower is better: exact title, title starts with it, title contains it, other text.
     Ties go to courses, then lessons, then glossary terms; an exact lesson title wins. */
  function rank(e, term) {
    var title = e.title.toLowerCase();
    var at = title.indexOf(term);
    var kind = e.kind === "Course" ? 1 : e.kind === "Lesson" ? 2 : 3;
    if (title === term) return e.kind === "Lesson" ? 0 : kind;
    return (at === 0 ? 10 : at > 0 ? 20 : 30) + kind;
  }

  var STOP = (" a an and are as at be can could do does did explain for from give have how i in is it its " +
    "me mean means my of on or please show tell than that the them this to use used vs was what when " +
    "where which who why will with work works would you your about between difference ");

  /** The words of a question that carry meaning. */
  function keywords(q) {
    return (String(q).toLowerCase().match(/[a-z0-9_+#]+/g) || []).filter(function (w) {
      return w.length > 1 && STOP.indexOf(" " + w + " ") === -1;
    });
  }

  /** Best entries for a question in plain words, best first. */
  function ask(q) {
    var words = keywords(q);
    if (!words.length) return [];
    return INDEX.map(function (e) {
      var titleWords = keywords(e.title);
      var inTitle = 0;
      var found = 0;
      words.forEach(function (w) {
        var stem = w.replace(/s$/, "");
        if (titleWords.some(function (t) { return t.replace(/s$/, "") === stem; })) inTitle++;
        if (e.hay.indexOf(stem) !== -1) found++;
      });
      return { e: e, found: found, inTitle: inTitle,
        score: inTitle * 3 + found - (titleWords.length - inTitle) * 0.5 };
    }).filter(function (x) {
      return x.inTitle > 0 && x.found >= Math.ceil(words.length / 2);
    }).sort(function (a, b) { return b.score - a.score; })
      .map(function (x) { return x.e; });
  }

  /* ---------- loading the larger data files ---------- */

  function loadScript(file) {
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = ROOT + file;
      s.onload = s.onerror = resolve;
      document.head.appendChild(s);
    });
  }

  var ready = null;

  /** Load what search needs, once. Resolves when the index is complete. */
  function load() {
    if (!ready) {
      ready = Promise.all([
        global.COURSES || loadScript("data/courses.js"),
        global.GLOSSARY || loadScript("data/glossary.js"),
        global.LESSONS || loadScript("data/lessons.js")
      ]).then(buildIndex);
    }
    return ready;
  }

  /* ---------- rendering ---------- */

  function renderResults(host, hits, term) {
    if (!host) return;
    if (!term) { host.innerHTML = ""; host.classList.remove("open"); return; }
    if (!hits.length) {
      host.innerHTML = '<div class="sr-empty">No matches for “' + esc(term) + '”.</div>';
      host.classList.add("open");
      return;
    }
    host.innerHTML = hits.slice(0, 20).map(function (e) {
      return '<a class="sr-item" href="' + esc(e.href.charAt(0) === "#" ? e.href : ROOT + e.href) + '">' +
        '<span class="sr-kind">' + esc(e.kind) + "</span>" +
        '<span class="sr-title">' + esc(e.title) + "</span>" +
        (e.sub ? '<span class="sr-sub">' + esc(e.sub) + "</span>" : "") +
      "</a>";
    }).join("");
    host.classList.add("open");
  }

  /* ---------- wiring ---------- */

  function wire() {
    var input = document.getElementById("siteSearch");
    var host = document.getElementById("searchResults");
    if (!input || !host) return;

    buildIndex();

    function render() {
      var term = input.value;
      renderResults(host, query(term), term.trim());
    }

    function run() {
      render();
      load().then(render);
    }

    input.addEventListener("input", run);
    input.addEventListener("focus", run);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { input.value = ""; run(); input.blur(); }
      if (e.key === "Enter") {
        var first = host.querySelector(".sr-item");
        if (first) { window.location.href = first.getAttribute("href"); }
      }
    });
    document.addEventListener("click", function (e) {
      if (!host.contains(e.target) && e.target !== input) {
        host.classList.remove("open");
      }
    });
  }

  global.Search = { buildIndex: buildIndex, query: query, wire: wire, load: load, ask: ask, keywords: keywords };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }
})(window);
