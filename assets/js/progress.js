/* ============================================================
   Concept Lab — progress page and "continue" card
   ------------------------------------------------------------
   Reads what lessons save in this browser and shows it:
     #continueCard   the next lesson (home page and progress page)
     #progressPage   finished lessons per course and path, and the
                     backup, restore and reset buttons

   Saved keys (all start with "teachlab:"):
     <course>:progress       finished lesson numbers, e.g. [1,2]
     <course>:quiz:<lesson>  best quiz score
     <course>:mastery        what counts towards mastery, per lesson (see teach/lesson-engine.js)
     last                    the lesson opened most recently
     start-here              the starting questions were skipped (not progress)
   Labby's settings use other keys and are never read here.
   ============================================================ */
(function (global) {
  "use strict";

  var QUIZ_MAX = 4;
  var COURSES = global.COURSES || [];
  var MOVED = global.MOVED || {}; // merged and retired courses; only the progress page loads them
  /* every course that can have saved progress */
  var IDS = COURSES.map(function (c) { return c.id; }).concat(Object.keys(MOVED));

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function read(key) {
    try { return JSON.parse(localStorage.getItem("teachlab:" + key)); } catch (e) { return null; }
  }

  function write(key, value) {
    localStorage.setItem("teachlab:" + key, JSON.stringify(value));
  }

  function lessonsOf(id) {
    if (MOVED[id]) return Object.keys(MOVED[id].lessons).map(function (file) { return [parseInt(file, 10), file]; });
    return (global.LESSONS || {})[id] || [];
  }

  function hasLesson(id, n) {
    return lessonsOf(id).some(function (l) { return l[0] === n; });
  }

  function doneIn(id) {
    var saved = read(id + ":progress");
    return Array.isArray(saved) ? saved.filter(function (n) { return hasLesson(id, n); }) : [];
  }

  /* { lesson number: record } of the opened lessons that still exist */
  function masteryOf(id) {
    var saved = read(id + ":mastery") || {};
    var out = {};
    lessonsOf(id).forEach(function (l) { if (saved[l[0]]) out[l[0]] = saved[l[0]]; });
    return out;
  }

  function masteredIn(id) {
    var all = masteryOf(id);
    return Object.keys(all).filter(function (n) { return all[n].mastered; }).map(Number);
  }

  /** What two records of the same lesson add up to. Only known, valid fields are kept. */
  function mergeRecords(a, b) {
    var out = {};
    ["quiz", "mastered"].forEach(function (k) { if (a[k] === 1 || b[k] === 1) out[k] = 1; });
    if (a.lab === 1 || b.lab === 1) out.lab = 1;
    else if (a.lab === 0 || b.lab === 0) out.lab = 0;
    ["tried", "solved"].forEach(function (k) {
      var days = [a[k], b[k]].filter(function (d) { return /^\d{4}-\d\d-\d\d$/.test(d); }).sort();
      if (days.length) out[k] = days.pop();
    });
    if (out.quiz && out.lab !== 0) out.mastered = 1;
    return out;
  }

  function courseById(id) {
    return COURSES.filter(function (c) { return c.id === id; })[0];
  }

  function hrefOf(id, lesson) { return global.Urls.lesson(id, lesson[1]); }

  /** The lesson to open next: the next unfinished one in the last opened course,
      or in another started course when that one is finished. */
  function nextLesson() {
    var last = read("last");
    var id = last && courseById(last.course) && doneIn(last.course).length < lessonsOf(last.course).length ? last.course : null;
    if (!id) {
      var started = COURSES.filter(function (c) {
        var d = doneIn(c.id).length;
        return d && d < lessonsOf(c.id).length;
      })[0];
      if (!started) return null;
      id = started.id;
    }
    var done = doneIn(id);
    var open = lessonsOf(id).filter(function (l) { return done.indexOf(l[0]) === -1; });
    var from = last && last.course === id ? last.lesson : 0;
    var lesson = open.filter(function (l) { return l[0] >= from; })[0] || open[0];
    return { course: courseById(id), lesson: lesson };
  }

  function bar(x) {
    return '<span class="pg-bar" aria-hidden="true"><i style="width:' + Math.round((x.done / x.total) * 100) + '%"></i></span>' +
      '<span class="pg-num">' + x.done + " of " + x.total + " read<br>" + x.mastered + " mastered</span>";
  }

  /* The finished lessons that are not mastered yet, and what each one needs. */
  function leftToMaster(id) {
    var all = masteryOf(id);
    var done = doneIn(id);
    var left = lessonsOf(id).filter(function (l) { return done.indexOf(l[0]) !== -1 && !(all[l[0]] || {}).mastered; });
    if (!left.length) return "";
    return '<details class="pg-left"><summary>' + left.length + (left.length === 1 ? " lesson" : " lessons") + " left to master</summary><ul>" +
      left.map(function (l) {
        var r = all[l[0]];
        /* a lesson read before mastery was saved has no record */
        var what = r ? [!r.quiz && "the quiz", r.lab === 0 && "the lab"].filter(Boolean).join(" and ") : "the quiz, and the lab if it has one";
        return '<li><a href="' + esc(hrefOf(id, l)) + '">Lesson ' + l[0] + ": " + esc(l[2]) + "</a> · " + what + "</li>";
      }).join("") + "</ul></details>";
  }

  function renderContinue(host) {
    var next = nextLesson();
    host.hidden = !next;
    if (!next) return;
    host.innerHTML = '<a class="pg-next" href="' + esc(hrefOf(next.course.id, next.lesson)) + '">' +
      "<small>Continue where you left off</small><b>" + esc(next.lesson[2]) + "</b><span>" +
      esc(next.course.title) + " · Lesson " + next.lesson[0] + "</span></a>";
  }

  /* Lessons finished in courses that were merged or retired since. They never count for the new course. */
  function beforeRebuild() {
    var rows = Object.keys(MOVED).filter(function (id) { return doneIn(id).length; }).map(function (id) {
      var done = doneIn(id).length;
      var total = lessonsOf(id).length;
      var to = courseById(MOVED[id].to);
      return "<li><span>" + esc(MOVED[id].title) + (to ? ' · now part of <a href="' + esc(global.Urls.map(to.id)) + '">' + esc(to.title) + "</a>" : " · retired") +
        '</span><span class="pg-num">' + (done === total ? "✓ All " + total + " lessons" : done + " of " + total + " lessons") + "</span></li>";
    });
    return rows.length ? '<h2>Done before the rebuild</h2><p class="pg-note">We rebuilt these courses with new lessons. What you finished stays here, ' +
      'and does not count towards the new course.</p><ul class="pg-list pg-before">' + rows.join("") + "</ul>" : "";
  }

  function renderPage(host) {
    var started = COURSES.map(function (c) {
      return { c: c, done: doneIn(c.id).length, mastered: masteredIn(c.id).length, total: lessonsOf(c.id).length };
    }).filter(function (x) { return x.done; });

    var before = beforeRebuild();

    if (!started.length) {
      host.innerHTML = before || '<p class="pg-empty">Nothing finished yet. Press "Mark lesson complete" at the end of a lesson and it shows up here. ' +
        'New to this? <a href="courses/how-computers-work/course.html">Start with How Computers Work</a> or ' +
        '<a href="index.html#paths">pick a learning path</a>.</p>';
      return;
    }

    var lessons = started.reduce(function (s, x) { return s + x.done; }, 0);
    var mastered = started.reduce(function (s, x) { return s + x.mastered; }, 0);
    var finished = started.filter(function (x) { return x.done === x.total; }).length;
    var html = '<p class="pg-sum"><b>' + lessons + "</b> " + (lessons === 1 ? "lesson" : "lessons") + " read · <b>" +
      mastered + "</b> mastered · <b>" + finished + "</b> " + (finished === 1 ? "course" : "courses") + " finished</p>" +
      '<p class="pg-note">Mastered means at least 3 of 4 on the quiz, and a passed lab if the lesson has one. ' +
      "Once you have seen the answers, a new try counts from the next day.</p><h2>Courses</h2><ul class=\"pg-list\">" +
      started.map(function (x) {
        return '<li><a href="' + esc(global.Urls.map(x.c.id)) + '">' + esc(x.c.title) + "</a>" + bar(x) + leftToMaster(x.c.id) + "</li>";
      }).join("") + "</ul>";

    var paths = (global.PATHS || []).map(function (p) {
      var done = 0;
      var total = 0;
      var mastered = 0;
      p.steps.forEach(function (id) { done += doneIn(id).length; mastered += masteredIn(id).length; total += lessonsOf(id).length; });
      return { p: p, done: done, mastered: mastered, total: total };
    }).filter(function (x) { return x.done; });
    if (paths.length) {
      html += '<h2>Learning paths</h2><p class="pg-note">Lessons read and mastered in each path. A course can be part of several.</p><ul class="pg-list">' +
        paths.map(function (x) {
          return '<li><a href="index.html#paths">' + esc(x.p.title) + "</a>" + bar(x) + "</li>";
        }).join("") + "</ul>";
    }
    host.innerHTML = html + before;
  }

  /* ---------- backup and restore ---------- */

  function exportData() {
    var out = { app: "concept-lab", version: 1, progress: {}, quiz: {}, mastery: {} };
    IDS.forEach(function (id) {
      var done = doneIn(id);
      if (done.length) out.progress[id] = done;
      var records = masteryOf(id);
      if (Object.keys(records).length) out.mastery[id] = records;
      lessonsOf(id).forEach(function (l) {
        var best = read(id + ":quiz:" + l[0]);
        if (best) (out.quiz[id] = out.quiz[id] || {})[l[0]] = best;
      });
    });
    return out;
  }

  /** Merge a backup into this browser. Unknown courses, lessons and scores are ignored.
      Returns how many lessons the backup held, or throws if it is not a backup. */
  function importData(text) {
    var data = null;
    try { data = JSON.parse(text); } catch (e) { /* reported below */ }
    if (!data || data.app !== "concept-lab" || data.version !== 1 || !data.progress || typeof data.progress !== "object") {
      throw new Error("That file is not a Concept Lab backup.");
    }
    var count = 0;
    IDS.forEach(function (id) {
      var incoming = Array.isArray(data.progress[id]) ? data.progress[id] : [];
      var done = doneIn(id);
      incoming.forEach(function (n) {
        if (!hasLesson(id, n)) return;
        count++;
        if (done.indexOf(n) === -1) done.push(n);
      });

      var records = (data.mastery && data.mastery[id]) || {};
      var mine = masteryOf(id);
      lessonsOf(id).forEach(function (l) {
        if (!records[l[0]]) return;
        var r = mine[l[0]] = mergeRecords(records[l[0]], mine[l[0]] || {});
        if (r.mastered && done.indexOf(l[0]) === -1) done.push(l[0]);
      });
      if (Object.keys(mine).length) write(id + ":mastery", mine);
      if (done.length) write(id + ":progress", done.sort(function (a, b) { return a - b; }));

      var scores = (data.quiz && data.quiz[id]) || {};
      lessonsOf(id).forEach(function (l) {
        var score = scores[l[0]];
        if (Number.isInteger(score) && score > 0 && score <= QUIZ_MAX) {
          write(id + ":quiz:" + l[0], Math.max(score, read(id + ":quiz:" + l[0]) || 0));
        }
      });
    });
    return count;
  }

  function wireBackup(refresh) {
    var save = document.getElementById("backupSave");
    var file = document.getElementById("backupFile");
    var msg = document.getElementById("backupMsg");
    if (!save) return;
    save.addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([JSON.stringify(exportData(), null, 1)], { type: "application/json" }));
      a.download = "concept-lab-progress.json";
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      msg.textContent = "Backup saved to your downloads.";
    });
    file.addEventListener("change", function () {
      if (!file.files[0]) return;
      file.files[0].text().then(function (text) {
        var n = importData(text);
        refresh();
        msg.textContent = "Restored " + n + (n === 1 ? " lesson." : " lessons.") + " Anything already finished here was kept.";
      }).catch(function (e) {
        msg.textContent = e.message;
      }).then(function () { file.value = ""; });
    });
  }

  /* everything under "teachlab:" is the learner's; Labby's settings are not */
  function wireReset(refresh) {
    var btn = document.getElementById("resetAll");
    var msg = document.getElementById("resetMsg");
    if (!btn) return;
    btn.addEventListener("click", function () {
      if (!global.confirm("Erase all your progress in this browser? This cannot be undone.")) return;
      Object.keys(localStorage).forEach(function (k) {
        if (k.indexOf("teachlab:") === 0) localStorage.removeItem(k);
      });
      refresh();
      document.getElementById("backupMsg").textContent = "";
      msg.textContent = "Your progress is erased. You are starting fresh.";
    });
  }

  /** Has this browser saved anything from a lesson? */
  function hasSaved() {
    try {
      return Object.keys(localStorage).some(function (k) { return k.indexOf("teachlab:") === 0 && k !== "teachlab:start-here"; });
    } catch (e) { return false; }
  }

  function boot() {
    var card = document.getElementById("continueCard");
    var page = document.getElementById("progressPage");

    function refresh() {
      if (card) renderContinue(card);
      if (page) renderPage(page);
    }

    if (global.LESSONS) {
      refresh();
      wireBackup(refresh);
      wireReset(refresh);
    } else if (card && hasSaved()) {
      /* the home page loads the lesson list only for returning learners */
      var s = document.createElement("script");
      s.src = "data/lessons.js";
      s.onload = refresh;
      document.head.appendChild(s);
    }
  }

  global.Progress = { exportData: exportData, importData: importData, nextLesson: nextLesson, hasSaved: hasSaved };
  boot();
})(window);
