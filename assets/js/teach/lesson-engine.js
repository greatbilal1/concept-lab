/* ============================================================
   Concept Lab — lesson engine
   ------------------------------------------------------------
   One shared script every course links. It gives the lessons the
   same behaviour the course pages have, plus the gating that
   turns a pile of pages into a course:

     - syntax highlighting on <pre><code> blocks (assets/js/highlight.js)
     - copy buttons on every code block
     - reading-progress bar + "back to course" pill
     - lesson completion tracking (localStorage)
     - GATING: a lesson is locked until the previous one is done
     - a "Mark lesson complete" control that unlocks the next one
     - the course map (prev / next / locked) in the footer
     - the course page: progress, lesson list and reset

   A lesson opts in with:

     <body class="lesson-body" data-course="oop" data-lesson="3"
           data-lesson-id="self-and-attributes">

   `data-course` namespaces progress, so two courses never collide.
   The lesson number is 1-based and must match the order in the
   course's own manifest (courses/<id>/lessons.js). Progress is
   stored under "teachlab:<course>:progress" as a JSON array of
   completed numbers.

   Nothing is sent anywhere — it is all localStorage.
   ============================================================ */
(function (global) {
  "use strict";

  /* ---------- course identity ----------
     Read from <body data-course="…">. Falls back to "default" so a
     page that forgets the attribute still works (just shares one
     progress bucket). */
  function courseId() {
    var b = global.document && global.document.body;
    return (b && b.dataset && b.dataset.course) || "default";
  }

  var STORE_KEY = "teachlab:" + courseId() + ":progress";

  /* ---------- manifest ----------
     The lesson list can arrive two ways:
       1. injected:  TeachLesson.init({ course: "oop", lessons: [...] })
       2. global:    window.TeachLessons  (a course's lessons.js)
     Injection wins, so a hub can load any course's manifest by name
     without the engine knowing which course it is. */
  var injected = null;

  function lessons() {
    return injected || global.TeachLessons || [];
  }

  /* ---------- path resolution ----------
     Manifest `file` paths are relative to the COURSE folder
     (e.g. "lessons/0002-self-and-attributes.html"). Pages live at
     different depths inside the course folder:

       courses/oop/course.html          -> depth 0 (course root)
       courses/oop/lessons/0001-*.html  -> depth 1 (one level down)
       courses/oop/reference/*.html     -> depth 1

     So a course-relative path needs "../" only from a subfolder.
     Detect the depth from the current page's own path. */
  function rootPrefix() {
    var path = (global.location && global.location.pathname) || "";
    return /\/(lessons|reference)\//.test(path) ? "../" : "";
  }

  function hrefFor(file) {
    return rootPrefix() + file;
  }

  /* ---------- progress store ---------- */

  function readProgress() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function writeProgress(arr) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(arr));
    } catch (e) { /* private mode — gating degrades to "all open" */ }
  }

  function isDone(n) {
    return readProgress().indexOf(n) !== -1;
  }

  function markDone(n) {
    var arr = readProgress();
    if (arr.indexOf(n) === -1) {
      arr.push(n);
      arr.sort(function (a, b) { return a - b; });
      writeProgress(arr);
    }
  }

  function clearProgress() {
    writeProgress([]);
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  /* ---------- copy buttons ---------- */

  function addCopyButtons(root) {
    (root || document).querySelectorAll("pre").forEach(function (pre) {
      if (pre.querySelector(".copy-btn")) return;
      var btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var code = pre.querySelector("code");
        var text = code ? code.textContent : pre.textContent;
        var done = function () {
          btn.textContent = "Copied";
          btn.classList.add("done");
          setTimeout(function () {
            btn.textContent = "Copy";
            btn.classList.remove("done");
          }, 1400);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
      });
      pre.appendChild(btn);
    });
  }

  /* ---------- reading progress ---------- */

  function initProgress() {
    var fill = document.getElementById("readFill");
    var pill = document.getElementById("readPct");
    if (!fill && !pill) return;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
      var pct = Math.round(p * 100) + "%";
      if (fill) fill.style.width = pct;
      if (pill) pill.textContent = pct;
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- gating ---------- */

  /* Master switch. While the course is still being developed, lessons
     should all be open. Flip this to `true` to re-enable sequential
     locking (lesson N unlocks only after N-1 is marked complete). */
  var GATING_ENABLED = false;

  /* A lesson is unlocked when it is the first, or the previous one
     is complete. `force` (from ?unlock=all) opens everything. */
  function isUnlocked(n, lessons) {
    if (!GATING_ENABLED) return true;
    if (n <= 1) return true;
    if (global.TeachLesson && global.TeachLesson.forceUnlock) return true;
    return isDone(n - 1);
  }

  function applyGate() {
    var body = document.body;
    var n = parseInt(body.dataset.lesson, 10);
    if (isNaN(n)) return;
    var list = lessons();
    if (isUnlocked(n, list)) return;

    /* Locked: replace the page with a gate card. */
    var prev = list[n - 2];
    var wrap = document.querySelector(".lesson-wrap");
    if (!wrap) return;
    wrap.innerHTML =
      '<div class="gate">' +
        '<div class="gate-ico">🔒</div>' +
        '<h1 class="gate-title">This lesson is locked</h1>' +
        '<p class="gate-lede">Lessons open in order, so each one builds on the last. ' +
          'Finish the previous lesson to unlock this one.</p>' +
        (prev
          ? '<a class="gate-btn" href="' + hrefFor(prev.file) + '">Go to Lesson ' +
              String(prev.n).padStart(2, "0") + " — " + prev.title + "</a>"
          : "") +
        '<a class="gate-link" href="' + hrefFor("course.html") + '">← Back to the course map</a>' +
      "</div>";
    document.body.classList.add("gated");
  }

  /* ---------- completion control + course map ---------- */

  function renderFooterNav() {
    var host = document.getElementById("lessonNav");
    if (!host) return;
    var list = lessons();
    var n = parseInt(document.body.dataset.lesson, 10);
    if (isNaN(n) || !list.length) return;

    var prev = list[n - 2];
    var next = list[n];
    var done = isDone(n);

    var html = '<div class="lnav">';
    html += prev
      ? '<a class="lnav-prev" href="' + hrefFor(prev.file) + '">← ' + String(prev.n).padStart(2, "0") + " " + prev.title + "</a>"
      : '<span class="lnav-prev disabled">← Start of course</span>';

    html += '<button class="lnav-done' + (done ? " is-done" : "") + '" id="markDone" type="button">' +
      (done ? "✓ Completed" : "Mark lesson complete") + "</button>";

    if (next) {
      var unlocked = !GATING_ENABLED || isDone(n);
      html += unlocked
        ? '<a class="lnav-next" href="' + hrefFor(next.file) + '">' + String(next.n).padStart(2, "0") + " " + next.title + " →</a>"
        : '<span class="lnav-next locked">🔒 ' + String(next.n).padStart(2, "0") + " " + next.title + "</span>";
    } else {
      html += '<span class="lnav-next disabled">End of course →</span>';
    }
    html += "</div>";

    host.innerHTML = html;

    var btn = document.getElementById("markDone");
    if (btn) {
      btn.addEventListener("click", function () {
        if (isDone(n)) {
          /* allow un-completing so the user can re-lock if they want */
          var arr = readProgress().filter(function (x) { return x !== n; });
          writeProgress(arr);
        } else {
          markDone(n);
        }
        renderFooterNav();
        renderCourseMap();
      });
    }
  }

  function renderCourseMap() {
    var host = document.getElementById("courseMap");
    if (!host) return;
    var list = lessons();
    if (!list.length) return;
    var current = parseInt(document.body.dataset.lesson, 10);

    host.innerHTML = list.map(function (l) {
      var done = isDone(l.n);
      var unlocked = isUnlocked(l.n, list);
      var cls = "cm-item";
      if (done) cls += " done";
      if (l.n === current) cls += " current";
      if (!unlocked) cls += " locked";
      var inner = '<span class="cm-n">' + String(l.n).padStart(2, "0") + "</span>" +
        '<span class="cm-t">' + l.title + "</span>" +
        '<span class="cm-s">' + (done ? "✓" : (unlocked ? "→" : "🔒")) + "</span>";
      return unlocked
        ? '<a class="' + cls + '" href="' + hrefFor(l.file) + '">' + inner + "</a>"
        : '<span class="' + cls + '">' + inner + "</span>";
    }).join("");
  }

  /* ---------- course page ----------
     courses/<id>/course.html: progress, the lesson list and reset. */
  function renderCoursePage() {
    var host = document.getElementById("lessonList");
    var list = lessons();
    if (!host || !list.length) return;

    function two(n) { return String(n).padStart(2, "0"); }

    function render() {
      var done = list.filter(function (l) { return isDone(l.n); }).length;
      var pct = Math.round((done / list.length) * 100) + "%";
      document.getElementById("statDone").textContent = done;
      document.getElementById("statTotal").textContent = list.length;
      document.getElementById("hubFill").style.width = pct;
      document.getElementById("miniFill").style.width = pct;
      document.getElementById("miniPct").textContent = pct;

      var next = list.find(function (l) { return !isDone(l.n); });
      document.getElementById("hubLabel").textContent = next
        ? "Next up: Lesson " + two(next.n) + " — " + next.title + "."
        : "All lessons complete. Nice work.";
      var start = document.getElementById("startBtn");
      start.href = hrefFor((next || list[0]).file);
      start.textContent = next ? "Continue Lesson " + two(next.n) + " →" : "Review from the start →";

      var topics = [];
      list.forEach(function (l) {
        var t = topics.find(function (x) { return x.name === l.topic; });
        if (!t) { t = { name: l.topic, items: [] }; topics.push(t); }
        t.items.push(l);
      });

      host.innerHTML = topics.map(function (t) {
        var cards = t.items.map(function (l) {
          var unlocked = isUnlocked(l.n, list);
          var state = isDone(l.n) ? "done" : (unlocked ? "open" : "locked");
          var label = { done: "✓ Done", open: "Start", locked: "🔒 Locked" }[state];
          var inner = '<span class="num">' + two(l.n) + "</span>" +
            "<div><h3>" + l.title + "</h3><p>" + l.topic + "</p></div>" +
            '<span class="state ' + state + '">' + label + "</span>";
          return unlocked
            ? '<a class="lesson-card" href="' + hrefFor(l.file) + '">' + inner + "</a>"
            : '<span class="lesson-card locked">' + inner + "</span>";
        }).join("");
        return '<div class="topic"><div class="topic-head"><h2>' + t.name + '</h2><div class="line"></div>' +
          '<span class="count">' + t.items.length + (t.items.length === 1 ? " lesson" : " lessons") + "</span></div>" + cards + "</div>";
      }).join("");
    }

    document.getElementById("resetBtn").addEventListener("click", function () {
      if (confirm("Reset all lesson progress? This cannot be undone.")) {
        clearProgress();
        render();
      }
    });
    render();
  }

  /* ---------- course glossary ----------
     A course's reference glossary page is a shell: it declares
     <div id="courseGlossary"></div> and this renders the term list
     from the course's own manifest (window.TeachGlossary, defined
     in courses/<id>/lessons.js).

     Each entry is { id, title, terms: [{ term, def, lesson, tags }] }.
     `lesson` is a 1-based lesson number, resolved to a real link via
     the manifest, so a term can never point at a lesson that moved.

     The same data feeds the site-wide glossary (data/glossary.js
     links back here), so the term list is written exactly once. */
  function glossary() {
    return global.TeachGlossary || [];
  }

  function renderCourseGlossary() {
    var host = document.getElementById("courseGlossary");
    if (!host) return;
    var groups = glossary();
    if (!groups.length) return;

    var list = lessons();

    function lessonLink(n) {
      var l = null;
      for (var i = 0; i < list.length; i++) if (list[i].n === n) l = list[i];
      if (!l) return "";
      return '<span class="see">See <a href="' + hrefFor(l.file) + '">Lesson ' +
        String(l.n).padStart(2, "0") + " — " + l.title + "</a></span>";
    }

    /* table of contents, one chip per group */
    var toc = document.getElementById("courseGlossaryToc");
    if (toc) {
      toc.innerHTML = groups.map(function (g) {
        return '<a href="#' + escapeHtml(g.id) + '">' + g.title + "</a>";
      }).join("");
    }

    host.innerHTML = groups.map(function (g) {
      var terms = (g.terms || []).map(function (t) {
        return '<div class="gloss" id="' + escapeHtml(termSlug(plain(t.term))) + '">' +
          "<dt>" + t.term + "</dt>" +
          "<dd>" + t.def + lessonLink(t.lesson) + "</dd>" +
        "</div>";
      }).join("");
      return '<h2 id="' + escapeHtml(g.id) + '">' + g.title + "</h2>" +
        "<dl>" + terms + "</dl>";
    }).join("");

    /* the terms arrive after the page load, so follow the #term-… link ourselves */
    var hit = document.getElementById(decodeURIComponent(global.location.hash.slice(1)));
    if (hit) { hit.classList.add("gloss-hit"); hit.scrollIntoView({ block: "center" }); }
  }

  /* ---------- glossary links in lessons ----------
     The first use of each course term links to its definition; hovering shows it. */
  function plain(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    return d.textContent.trim();
  }

  function termSlug(term) {
    return "term-" + term.toLowerCase().replace(/\s+/g, "-");
  }

  /* Keywords that are also ordinary English link only where they are written as code. */
  var COMMON = /^(and|or|not|if|in|is|for|as|with|from|return)$/;

  /* "Top-P (Nucleus)" and "json.dump / json.load" are found under either name,
     and a term's `as` lists other wordings the lessons use. */
  function termPattern(name, also, inCode) {
    var names = [];
    name.split(" / ").concat(also || []).forEach(function (part) {
      var m = part.match(/^(.+?)\s+\(([^)]+)\)$/);
      if (!m) names.push(part);
      else { names.push(m[1]); if (/^[A-Z][A-Za-z0-9-]{1,8}$/.test(m[2])) names.push(m[2]); }
    });
    names = names.filter(function (n) { return n.length > 1 && (inCode || !COMMON.test(n)); });
    if (!names.length) return null;
    var body = names.map(function (n) { return n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }).join("|");
    /* AND, SET and other all-capitals words must not match the ordinary word */
    var flags = names.some(function (n) { return (n === n.toUpperCase() && /[A-Z]/.test(n)) || n === "None"; }) ? "u" : "iu";
    return new RegExp("(?<![\\p{L}\\p{N}_.-])(?:" + body + ")(?:e?s)?(?![\\p{L}\\p{N}_-])", flags);
  }

  var SKIP = "a, pre, button, summary, label, h1, h2, h3, h4, svg, script, .quiz, .lab, .lesson-foot, .lesson-meta";

  function linkTerms() {
    var root = document.querySelector("body[data-lesson] .lesson-wrap");
    var course = courseId();
    if (!root) return;
    var terms = [];
    glossary().forEach(function (g) {
      (g.terms || []).forEach(function (t) {
        var name = plain(t.term);
        var re = termPattern(name, t.as, true);
        if (!re) return;
        var codeOnly = /^<code>[^<]*<\/code>$/.test(t.term);
        terms.push({ name: name, re: re, def: plain(t.def), prose: codeOnly ? null : termPattern(name, t.as) });
      });
    });
    terms.sort(function (a, b) { return b.name.length - a.name.length; });

    function link(t) {
      var a = document.createElement("a");
      a.className = "gterm";
      a.href = rootPrefix() + "reference/" + course + "-glossary.html#" + encodeURIComponent(termSlug(t.name));
      a.title = t.def;
      terms.splice(terms.indexOf(t), 1);
      return a;
    }

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(function (node) {
      var el = node.parentElement;
      if (!el.closest("p, li, td, dd") || el.closest(SKIP)) return;
      var code = el.closest("code");
      if (code) {
        /* a code word links only when it is the whole term */
        var word = code.textContent.replace(/\(\)$/, "");
        var whole = terms.filter(function (t) { var m = word.match(t.re); return m && m[0] === word; })[0];
        if (whole) { var a = link(whole); code.replaceWith(a); a.appendChild(code); }
        return;
      }
      while (node) {
        var best = null, at = null;
        for (var i = 0; i < terms.length; i++) {
          var m = terms[i].prose && node.data.match(terms[i].prose);
          if (m && (!at || m.index < at.index)) { best = terms[i]; at = m; }
        }
        if (!best) return;
        var found = node.splitText(at.index);
        var rest = found.splitText(at[0].length);
        var anchor = link(best);
        found.replaceWith(anchor);
        anchor.appendChild(found);
        node = rest;
      }
    });
  }

  /* ---------- boot ---------- */

  function boot() {
    /* ?unlock=all is a teacher escape hatch for previewing */
    try {
      var params = new URLSearchParams(location.search);
      if (params.get("unlock") === "all") global.TeachLesson.forceUnlock = true;
    } catch (e) {}

    applyGate();
    if (document.body.classList.contains("gated")) return;

    /* remembered for the "Continue where you left off" card */
    var d = document.body.dataset;
    if (d.course && d.lesson) {
      try {
        localStorage.setItem("teachlab:last", JSON.stringify({ course: d.course, lesson: Number(d.lesson) }));
      } catch (e) { /* private mode */ }
    }

    addCopyButtons();
    initProgress();
    renderFooterNav();
    renderCourseMap();
    renderCoursePage();
    renderCourseGlossary();
    linkTerms();
  }

  global.TeachLesson = {
    isDone: isDone,
    markDone: markDone,
    clearProgress: clearProgress,
    isUnlocked: isUnlocked,
    forceUnlock: false,
    hrefFor: hrefFor,
    lessons: lessons,
    /* Inject a manifest (and optionally a course id) before boot.
       Call this from a hub that loads a course's lessons.js itself. */
    init: function (opts) {
      opts = opts || {};
      if (opts.lessons) injected = opts.lessons;
      if (opts.course) STORE_KEY = "teachlab:" + opts.course + ":progress";
      return global.TeachLesson;
    },
    addCopyButtons: addCopyButtons,
    glossary: glossary,
    renderCourseGlossary: renderCourseGlossary
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window);
(function() {
  var rootPath = "../../";
  var engineScript = document.querySelector('script[src*="lesson-engine.js"]');
  if (engineScript) {
    rootPath = engineScript.src.split('assets/js/teach/lesson-engine.js')[0];
  }
  ["nav.js", "highlight.js", "chat-buddy.js"].forEach(function (file) {
    var s = document.createElement("script");
    s.src = rootPath + "assets/js/" + file;
    document.head.appendChild(s);
  });
})();
