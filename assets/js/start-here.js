/* ============================================================
   Concept Lab — "find your first lesson" on the home page
   ------------------------------------------------------------
   Shown only when this browser has no saved progress. Each goal
   in index.html is a path id from data/paths.js; the first lesson
   comes from the course data, so a draft is never suggested.
   Saved key: "teachlab:start-here" = "skipped".
   ============================================================ */
(function (global) {
  "use strict";

  var KEY = "teachlab:start-here";
  var host = document.getElementById("startHere");
  if (!host || global.Progress.hasSaved()) return;

  var form = document.getElementById("startForm");
  var result = document.getElementById("startResult");
  var closed = document.getElementById("startClosed");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function finished(id) {
    return global.COURSES.filter(function (c) { return c.id === id && c.status === "live" && !c.draft; })[0];
  }

  function pathOf(id) {
    return global.PATHS.filter(function (p) { return p.id === id; })[0];
  }

  function finishedIn(path) { return path ? path.steps.map(finished).filter(Boolean) : []; }

  /** Courses to take in order, ending with the path's first finished one.
      Newcomers also get the finished courses that one builds on. */
  function route(path, isNew) {
    var list = finishedIn(path).slice(0, 1);
    function before(c) {
      return (c.prereq || []).map(finished).filter(function (p) { return p && list.indexOf(p) === -1; })[0];
    }
    for (var c = isNew && before(list[0]); c; c = before(c)) list.unshift(c);
    return list;
  }

  function show(part) {
    [form, result, closed].forEach(function (el) { el.hidden = el !== part; });
  }

  function save(skipped) {
    try {
      if (skipped) localStorage.setItem(KEY, "skipped"); else localStorage.removeItem(KEY);
    } catch (e) { /* storage is off: the choice lasts until the page closes */ }
  }

  function renderResult(path, isNew) {
    var courses = route(path, isNew);
    var first = courses[0];
    var target = courses[courses.length - 1];
    var lesson = ((global.LESSONS || {})[first.id] || [])[0];
    var ready = finishedIn(path).length;
    var total = path.steps.length;

    var note = ready === total ? "All " + total + " courses in this path are ready."
      : ready * 2 < total ? "Most of this path is being rebuilt. " + ready + " of its " + total + " courses are ready, and you can begin with those."
      : ready + " of the " + total + " courses in this path are ready. The rest are being rebuilt.";
    /* A draft is not suggested, but a learner must know what the first course expects. */
    var needed = global.COURSES.filter(function (c) {
      return c.draft && courses.some(function (s) { return (s.prereq || []).indexOf(c.id) !== -1; });
    }).map(function (c) { return '<a href="' + esc(c.href) + '">' + esc(c.title) + "</a>"; }).join(" and ");
    var order = courses.length > 1
      ? "<p>This path opens with " + esc(target.title) + ", which builds on earlier basics. Take these first, in order: " +
        courses.slice(0, -1).map(function (c) { return esc(c.title); }).join(" → ") + "</p>"
      : "";
    if (needed) order += "<p>New to " + needed + "? Look at that first. It is short and is being rebuilt, but this path expects you to know the basics.</p>";

    result.innerHTML = '<h2 tabindex="-1">Your path: ' + esc(path.title) + "</h2><p>" + note + "</p>" + order +
      '<a class="pg-next" href="' + esc(lesson ? global.Urls.lesson(first.id, lesson[1]) : first.href) + '">' +
      "<small>Start here</small><b>" + esc(lesson ? lesson[2] : first.title) + "</b><span>" +
      esc(first.title) + (lesson ? " · Lesson " + lesson[0] : "") + "</span></a>" +
      '<div class="start-actions"><button class="btn" type="button">Start over</button></div>';
    result.querySelector("button").addEventListener("click", ask);
    show(result);
    result.querySelector("h2").focus();
  }

  function ask() {
    save(false);
    form.reset();
    show(form);
    form.querySelector("input").focus();
  }

  form.querySelectorAll('[name="goal"]').forEach(function (input) {
    if (!finishedIn(pathOf(input.value)).length) input.parentNode.remove();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var path = pathOf(form.elements.goal.value);
    var isNew = form.elements.level.value === "new";
    function done() { renderResult(path, isNew); }
    if (global.LESSONS) { done(); return; }
    /* the lesson list is large, so it loads only once the questions are answered */
    var s = document.createElement("script");
    s.src = "data/lessons.js";
    s.onload = s.onerror = done; /* without the list, the link opens the course page */
    document.head.appendChild(s);
  });

  document.getElementById("startSkip").addEventListener("click", function () {
    save(true);
    show(closed);
    closed.querySelector("button").focus();
  });
  closed.querySelector("button").addEventListener("click", ask);

  var skipped = false;
  try { skipped = !!localStorage.getItem(KEY); } catch (e) { /* storage is off */ }
  show(skipped ? closed : form);
  host.hidden = false;
})(window);
