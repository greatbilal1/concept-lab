/* ============================================================
   Concept Lab — Flexbox and Grid playground
   ------------------------------------------------------------
     TeachWidgets.explore("#sel", { kind: "flexbox" });
     TeachWidgets.explore("#sel", { kind: "flexbox", mode: "grid" });

   The boxes are real elements with the CSS that is shown, so the
   browser does the layout. A challenge is a second frame with the
   wanted CSS, drawn as outlines. It is solved when every box is in
   the same place, whichever properties the learner used.
   ============================================================ */
(function (global) {
  "use strict";

  var el = global.Explore.el;
  var HEIGHT = 240;

  function boxesOf(frame) { return Array.from(frame.children); }
  function count(frame, side) {
    return new Set(boxesOf(frame).map(function (b) { return b[side]; })).size;
  }

  /* ---------- flexbox ---------- */

  var FLEX_START = { direction: "row", justify: "flex-start", align: "stretch", wrap: "nowrap", gap: 8, grow: 0, boxes: 3 };

  var FLEX = {
    label: "Playground — the two axes",
    predict: {
      q: "Three boxes sit in a row. justify-content: center puts them in the middle, from left to right. You change flex-direction to column. What does justify-content: center do now?",
      a: ["Centres them from top to bottom", "Still centres them from left to right", "Nothing, it only works in a row"],
      c: 0,
      why: "justify-content works along the main axis, and in a column the main axis runs down. The boxes below show it. Now change them yourself."
    },
    start: Object.assign({}, FLEX_START, { direction: "column", justify: "center" }),
    controls: [
      { key: "direction", label: "flex-direction", choices: ["row", "row-reverse", "column", "column-reverse"] },
      { key: "justify", label: "justify-content", choices: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"] },
      { key: "align", label: "align-items", choices: ["stretch", "flex-start", "center", "flex-end"] },
      { key: "wrap", label: "flex-wrap", choices: ["nowrap", "wrap"] },
      { key: "gap", label: "gap", min: 0, max: 16, step: 4, unit: "px" },
      { key: "grow", label: "flex-grow of box 2", min: 0, max: 3 },
      { key: "boxes", label: "Number of boxes", choices: ["3", "6"] }
    ],
    css: function (s) {
      return {
        ".frame": { display: "flex", "flex-direction": s.direction, "justify-content": s.justify, "align-items": s.align, "flex-wrap": s.wrap, gap: s.gap + "px", height: HEIGHT + "px" },
        ".box": { "flex-basis": "20%" },
        ".box:nth-child(2)": s.grow ? { "flex-grow": s.grow } : null
      };
    },
    axes: function (s) {
      var row = /^row/.test(s.direction), back = /reverse/.test(s.direction);
      return { top: { name: row ? "Main axis" : "Cross axis", main: row, back: row && back },
        side: { name: row ? "Cross axis" : "Main axis", main: !row, back: !row && back } };
    },
    describe: function (s, frame) {
      var row = /^row/.test(s.direction);
      var ends = row ? ["left", "right"] : ["top", "bottom"];
      if (/reverse/.test(s.direction)) ends.reverse();
      var lines = count(frame, row ? "offsetTop" : "offsetLeft");
      var full = lines === 1 && (s.grow > 0 || Number(s.boxes) === 6);
      var along = full
        ? "fill all the space, so justify-content has nothing to move" + (s.grow > 0 && Number(s.boxes) === 3 ? ". Box 2 grew into the space that was left" : "")
        : { "flex-start": "are packed at the start, at the " + ends[0], "flex-end": "are packed at the end, at the " + ends[1],
          center: "are together in the middle", "space-between": "are spread out, with the first and last at the edges",
          "space-around": "are spread out, with half-size spaces at the ends", "space-evenly": "are spread out, with the same space everywhere" }[s.justify];
      var across = { stretch: "stretch to the full " + (row ? "height" : "width"), "flex-start": "sit at the " + (row ? "top" : "left"),
        center: "sit in the middle", "flex-end": "sit at the " + (row ? "bottom" : "right") }[s.align];
      return "The main axis runs from " + ends.join(" to ") + ". Along it, the " + s.boxes + " boxes " + along +
        ". Across it, they " + across + (lines > 1 ? " of their " + (row ? "row" : "column") + ". They take up " + lines + (row ? " rows" : " columns") + (s.grow > 0 ? ", and box 2 grows to fill its " + (row ? "row" : "column") : "") : "") + ".";
    },
    challenges: [
      { goal: "Put the three boxes side by side, in the order 1, 2, 3, in the exact middle of the frame.",
        start: FLEX_START, target: { justify: "center", align: "center" },
        why: "justify-content moved them along the main axis, and align-items across it." },
      { goal: "Stack the boxes at the right edge. The first touches the top and the last touches the bottom.",
        start: FLEX_START, target: { direction: "column", justify: "space-between", align: "flex-end" },
        why: "In a column the main axis runs down, so align-items is what moves the boxes left and right." },
      { goal: "Let the boxes that do not fit move to a second row. Leave 16px between boxes and centre each row from left to right. The boxes stay as tall as their row.",
        start: Object.assign({}, FLEX_START, { boxes: 6 }), target: { wrap: "wrap", gap: 16, justify: "center" },
        why: "With nowrap the boxes shrink to stay on one line. With wrap they keep their size and move down." }
    ]
  };

  /* ---------- grid ---------- */

  var FIT = "repeat(auto-fit, minmax(90px, 1fr))";
  var GRID_START = { columns: "1fr", rows: "auto", gap: 8, boxes: 4 };

  var GRID = {
    label: "Playground — columns and rows",
    predict: {
      q: "Six boxes fill a grid with the columns 1fr 1fr 1fr, so they take 2 rows. You change the columns to 1fr 2fr. How many rows do they take now?",
      a: ["3 rows", "2 rows", "6 rows"],
      c: 0,
      why: "1fr 2fr is two columns, not three: the numbers are widths. Two boxes fit in each row, so six boxes need three. Now change it yourself."
    },
    start: Object.assign({}, GRID_START, { columns: "1fr 2fr", boxes: 6 }),
    controls: [
      { key: "columns", label: "grid-template-columns", choices: ["1fr", "1fr 1fr 1fr", "1fr 2fr", "100px 1fr", FIT] },
      { key: "rows", label: "grid-template-rows", choices: ["auto", "60px 1fr", "2fr 1fr"] },
      { key: "gap", label: "gap", min: 0, max: 16, step: 4, unit: "px" },
      { key: "boxes", label: "Number of boxes", choices: ["4", "6"] }
    ],
    css: function (s) {
      return { ".frame": { display: "grid", "grid-template-columns": s.columns, "grid-template-rows": s.rows, gap: s.gap + "px", height: HEIGHT + "px" } };
    },
    axes: function () {
      return { top: { name: "Columns", main: true }, side: { name: "Rows", main: false } };
    },
    describe: function (s, frame) {
      var across = count(frame, "offsetLeft"), down = count(frame, "offsetTop");
      function many(n, what) { return n + " " + what + (n === 1 ? "" : "s"); }
      var wide = { "1fr": "The column takes the full width.", "1fr 1fr 1fr": "The columns share the width equally.",
        "1fr 2fr": "The second column is twice as wide as the first.", "100px 1fr": "The first column stays 100px wide and the second takes the rest." };
      wide[FIT] = "The grid makes as many columns as fit, each at least 90px wide.";
      var tall = { auto: "The rows share the height.", "60px 1fr": "The first row is 60px tall and the second takes what is left.",
        "2fr 1fr": "The first row is twice as tall as the second." };
      return "The " + s.boxes + " boxes fill " + many(across, "column") + " and " + many(down, "row") + ", one row at a time. " +
        wide[s.columns] + (down === 2 || (down > 2 && s.rows !== "2fr 1fr") ? " " + tall[s.rows] : "");
    },
    challenges: [
      { goal: "Put the six boxes in three columns of the same width.",
        start: Object.assign({}, GRID_START, { boxes: 6 }), target: { columns: "1fr 1fr 1fr" },
        why: "Each 1fr is one equal share of the width." },
      { goal: "Keep the first column 100px wide and let the second take the rest, with 16px between the boxes.",
        start: GRID_START, target: { columns: "100px 1fr", gap: 16 },
        why: "100px never changes. 1fr is whatever is left after it and the gap." },
      { goal: "Make the second column twice as wide as the first. Make the first row 60px tall and let the second row fill the rest.",
        start: GRID_START, target: { columns: "1fr 2fr", rows: "60px 1fr" },
        why: "Columns and rows take the same kinds of size, and you can set both at once." }
    ]
  };

  /* ---------- shared drawing ---------- */

  function lines(rules) {
    return Object.keys(rules || {}).map(function (p) { return p + ": " + rules[p] + ";"; });
  }

  function lay(frame, css, boxes) {
    while (frame.children.length > boxes) frame.lastChild.remove();
    while (frame.children.length < boxes) frame.appendChild(el("div", "pg-box", frame.children.length + 1));
    frame.style.cssText = lines(css[".frame"]).join("");
    boxesOf(frame).forEach(function (b, i) {
      b.style.cssText = lines(css[".box"]).concat(i === 1 ? lines(css[".box:nth-child(2)"]) : []).join("");
    });
  }

  /* How many boxes of a have the same values as the box with that number in b. */
  function same(a, b, keys) {
    b = boxesOf(b);
    return boxesOf(a).filter(function (x, i) {
      return b[i] && keys.every(function (k) { return Math.abs(x[k] - b[i][k]) <= 1; });
    }).length;
  }

  /* What is not right yet, or "" when every box matches its outline. */
  function missing(frame, wanted) {
    var all = wanted.children.length;
    if (frame.children.length !== all) return "Not yet: this one needs " + all + " boxes.";
    if (same(frame, wanted, ["offsetWidth", "offsetHeight"]) < all) return "Not yet: not every box has the size of its outline.";
    var placed = same(frame, wanted, ["offsetLeft", "offsetTop"]);
    return placed < all ? "Not yet: the sizes are right, and " + placed + " of " + all + " boxes are in their own place." : "";
  }

  global.Explorers.flexbox = function (options) {
    var mode = options.mode === "grid" ? GRID : FLEX;
    var frame = el("div", "pg-frame");

    function build(view, api) {
      var FREE = "Try it freely", current = null;
      var names = [FREE].concat(mode.challenges.map(function (_, i) { return "Challenge " + (i + 1); }));
      var pick = global.Explore.choices("What to do", names, function (name) {
        current = mode.challenges[names.indexOf(name) - 1] || null;
        goal.textContent = current ? "Match the outlines. " + current.goal : "";
        api.begin(current ? current.start : mode.start);
      });
      pick.set(FREE);
      view.appendChild(pick.node);
      var goal = view.appendChild(el("p", "pg-goal"));
      goal.setAttribute("role", "status");

      var stage = view.appendChild(el("div", "pg"));
      var axes = {};
      ["top", "side"].forEach(function (side) {
        var a = stage.appendChild(el("div", "pg-axis " + side));
        a.setAttribute("aria-hidden", "true"); // the description says it in words
        axes[side] = { node: a, name: a.appendChild(el("span")), line: a.appendChild(el("i")) };
      });
      var hold = stage.appendChild(el("div", "pg-hold"));
      hold.setAttribute("aria-hidden", "true");
      hold.appendChild(frame);
      var wanted = hold.appendChild(el("div", "pg-frame pg-wanted"));

      var done = view.appendChild(el("p", "pg-done"));
      done.setAttribute("role", "status");
      var code = el("code");
      api.foot.appendChild(el("pre")).appendChild(code);
      global.TeachLesson.addCopyButtons(api.foot);

      return function draw(s) {
        var css = mode.css(s);
        lay(frame, css, s.boxes);
        code.textContent = Object.keys(css).filter(function (k) { return css[k]; }).map(function (k) {
          return k + " {\n  " + lines(css[k]).join("\n  ") + "\n}";
        }).join("\n\n");

        var a = mode.axes(s);
        Object.keys(axes).forEach(function (side) {
          axes[side].name.textContent = a[side].name;
          axes[side].node.classList.toggle("main", a[side].main);
          axes[side].line.classList.toggle("back", Boolean(a[side].back));
        });

        wanted.hidden = !current;
        var text = "";
        if (current) {
          var goalState = Object.assign({}, current.start, current.target);
          lay(wanted, mode.css(goalState), goalState.boxes);
          text = missing(frame, wanted);
          if (!text) {
            text = "✓ That matches. " + current.why;
            current.solved = true;
          }
        }
        done.classList.toggle("no", !/^✓/.test(text));
        if (done.textContent !== text) done.textContent = text;
        Array.from(pick.node.querySelectorAll("input")).forEach(function (input, i) {
          if (i && mode.challenges[i - 1].solved) input.nextSibling.textContent = names[i] + " ✓";
        });
      };
    }

    return {
      label: mode.label, predict: mode.predict, start: mode.start, controls: mode.controls, moving: ".pg-hold .pg-box",
      build: build,
      describe: function (s) { return mode.describe(s, frame); }
    };
  };
})(window);
