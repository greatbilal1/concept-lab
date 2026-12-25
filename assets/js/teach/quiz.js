/* ============================================================
   Concept Lab — quiz component
   ------------------------------------------------------------
   A reusable, self-contained quiz component shared by every
   course. Drop a mount point in a lesson and call:

     TeachQuiz.mount("#quiz", [
       { q: "…", a: ["…", "…", "…"], c: 1, why: "…" },
       …
     ]);

   Optional fields, all described in tools/QUIZ_TEMPLATE.md:
     reasons: ["", "…"]   why each wrong option is wrong
     code: ["…", "…"]     code shown under the question
     type: "bug"          `a` is lines of code, `c` the faulty one
     type: "order"        `a` is the steps in the right order, no `c`

   Design rules (from the teach skill):
     - Every question has four options. Keep them plausible and
       parallel, and avoid letting length hint at the right answer.
     - Feedback is immediate and automatic: clicking an option
       grades it on the spot, no "check answers" button.
     - A short `why` explains the answer once it is revealed.
   ============================================================ */
(function (global) {
  "use strict";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Copy of a question with its options (and their reasons) in random order and `c` remapped:
     authored data nearly always lists the correct answer first. */
  function shuffle(item) {
    var order = item.a.map(function (_, i) { return i; });
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
    return Object.assign({}, item, {
      a: order.map(function (i) { return item.a[i]; }),
      c: order.indexOf(item.c),
      reasons: item.reasons && order.map(function (i) { return item.reasons[i]; })
    });
  }

  /* ---------- question types: each calls finish(right, reason) once ---------- */

  /* Pick one option, or for type "bug" one line of code. */
  function choose(card, item, finish) {
    var bug = item.type === "bug";
    var opts = el("div", "tq-opts" + (bug ? " tq-lines" : ""));
    item.a.forEach(function (choice, ci) {
      var btn = el("button", "tq-opt");
      btn.type = "button";
      if (bug) btn.appendChild(el("span", "tq-line-n", String(ci + 1)));
      btn.appendChild(el("span", "", choice));
      btn.addEventListener("click", function () {
        opts.querySelectorAll(".tq-opt").forEach(function (b, bi) {
          b.disabled = true;
          if (bi === item.c) b.classList.add("right");
          else if (bi === ci) b.classList.add("wrong");
        });
        finish(ci === item.c, item.reasons && item.reasons[ci]);
      });
      opts.appendChild(btn);
    });
    card.appendChild(opts);
  }

  /* Put the steps in order with up and down buttons. */
  function arrange(card, item, finish) {
    var order;
    do {
      order = shuffle({ a: item.a.map(function (_, i) { return i; }), c: 0 }).a;
    } while (order.every(function (step, i) { return step === i; }));

    var list = el("ol", "tq-steps");
    var said = el("p", "tq-said");
    said.setAttribute("role", "status");

    order.forEach(function (step) {
      var row = el("li", "tq-step");
      row.dataset.step = step;
      row.appendChild(el("span", "tq-step-text", item.a[step]));
      [["↑", "up"], ["↓", "down"]].forEach(function (dir) {
        var btn = el("button", "tq-move", dir[0]);
        btn.type = "button";
        btn.setAttribute("aria-label", "Move " + dir[1] + ": " + item.a[step]);
        btn.addEventListener("click", function () {
          var up = dir[1] === "up";
          var other = up ? row.previousElementSibling : row.nextElementSibling;
          if (other) list.insertBefore(up ? row : other, up ? other : row);
          btn.focus(); /* moving the row drops the focus */
          said.textContent = "“" + item.a[step] + "” is " + (other ? "now" : "already") + " step " +
            (Array.from(list.children).indexOf(row) + 1) + " of " + item.a.length + ".";
        });
        row.appendChild(btn);
      });
      list.appendChild(row);
    });

    var check = el("button", "tq-again", "Check order");
    check.type = "button";
    check.addEventListener("click", function () {
      var right = true;
      Array.from(list.children).forEach(function (row, i) {
        var step = Number(row.dataset.step);
        if (step !== i) right = false;
        row.classList.add(step === i ? "right" : "wrong");
        row.querySelectorAll("button").forEach(function (b) { b.remove(); });
        row.appendChild(el("span", "tq-mark", step === i ? "✓ Right place" : "✕ Should be step " + (step + 1)));
      });
      said.remove();
      check.remove();
      finish(right);
    });

    card.appendChild(list);
    card.appendChild(said);
    card.appendChild(check);
  }

  /* ---------- best score, kept in this browser ---------- */

  function bestKey() {
    var d = document.body.dataset;
    return d.course && d.lesson ? "teachlab:" + d.course + ":quiz:" + d.lesson : "";
  }

  function readBest(key) {
    try { return Number(key && localStorage.getItem(key)) || 0; } catch (e) { return 0; }
  }

  function saveBest(key, n) {
    try { if (key) localStorage.setItem(key, String(n)); } catch (e) { /* private mode */ }
  }

  function mount(selector, items) {
    var host = typeof selector === "string"
      ? document.querySelector(selector)
      : selector;
    if (!host || !items || !items.length) return;

    host.innerHTML = "";
    host.classList.add("tq");
    host.classList.remove("tq-done");

    var state = { answered: 0, correct: 0 };
    var key = bestKey();

    var head = el("div", "tq-head");
    head.appendChild(el("span", "tq-title", "Retrieval practice"));
    var score = el("span", "tq-score", "0 / " + items.length +
      (readBest(key) ? " · best " + readBest(key) : ""));
    head.appendChild(score);
    host.appendChild(head);

    var bar = el("div", "tq-bar");
    var fill = el("i");
    bar.appendChild(fill);
    host.appendChild(bar);

    items.forEach(function (item, qi) {
      var card = el("div", "tq-card");

      var q = el("p", "tq-q");
      q.appendChild(el("span", "tq-n", String(qi + 1)));
      q.appendChild(document.createTextNode(item.q));
      card.appendChild(q);

      if (item.code) {
        var pre = el("pre");
        pre.appendChild(el("code", "", item.code.join("\n")));
        card.appendChild(pre);
      }

      var why = el("p", "tq-why");
      why.hidden = true;
      why.tabIndex = -1;

      function finish(right, reason) {
        state.answered++;
        if (right) state.correct++;

        why.hidden = false;
        why.className = "tq-why " + (right ? "ok" : "no");
        why.textContent = (right ? "Correct. " : "Not quite. ") + (!right && reason ? reason + " " : "") + (item.why || "");
        /* the pressed button is gone or disabled: keep the reader's place, and have the answer read out */
        why.focus({ preventScroll: true });

        score.textContent = state.correct + " / " + items.length;
        fill.style.width = Math.round((state.answered / items.length) * 100) + "%";
        if (state.answered === items.length) {
          host.classList.add("tq-done");
          var best = Math.max(state.correct, readBest(key));
          saveBest(key, best);
          score.textContent = state.correct + " / " + items.length +
            (state.correct === items.length ? " — perfect" : " · best " + best);
          var note = global.TeachLesson && global.TeachLesson.quizFinished(state.correct, items.length);
          if (note) host.appendChild(el("p", "tq-note", note)).setAttribute("role", "status");
          var again = el("button", "tq-again", "Try again");
          again.type = "button";
          again.addEventListener("click", function () {
            mount(host, items);
            host.querySelector(".tq-card button").focus();
          });
          host.appendChild(again);
        }
      }

      if (item.type === "order") arrange(card, item, finish);
      else choose(card, item.type === "bug" ? item : shuffle(item), finish);

      card.appendChild(why);
      host.appendChild(card);
    });

    /* on "Try again" the page's own highlighting has already run */
    if (global.CodeHighlight) global.CodeHighlight.run(host);
  }

  global.TeachQuiz = { mount: mount, shuffle: shuffle };
})(window);
