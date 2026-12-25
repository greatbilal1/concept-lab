/* ============================================================
   Concept Lab — explainers the learner can change
   ------------------------------------------------------------
   The parts every one of them shares: a prediction first, choice
   buttons, sliders, Reset, a description of the current state in
   words, and movement that stops when the learner turned it off.

   A lesson mounts one with TeachWidgets.explore("#sel", { kind: "flexbox" }),
   which loads this file and explore-<kind>.js. That second file adds
   Explorers.<kind> = function (options) { return {
     label: "…",
     predict: { q, a, c, why },   // the rest stays hidden until it is answered or skipped
     start: { gap: 8, … },        // the state shown after the prediction, and after Reset
     controls: [
       { key: "gap", label: "gap", min: 0, max: 16, step: 4, unit: "px" },     a slider
       { key: "wrap", label: "flex-wrap", choices: ["nowrap", "wrap"] }        choice buttons
     ],
     build: function (view, api) { …; return function draw(state) { … }; },
     describe: function (state) { return "The same thing in words."; },
     moving: ".pg-box"            // optional: glide these to their new place
   }; };
   `view` is above the controls. Put long things, such as code, in `api.foot`, below them,
   so the learner sees the picture and the controls together.
   `api.begin(state)` starts again from another state, and Reset then returns to it.

   Controls are native radio buttons and sliders, so touch, keyboard and
   screen readers work without extra code.
   ============================================================ */
(function (global) {
  "use strict";

  var ids = 0;
  var still = global.matchMedia("(prefers-reduced-motion: reduce)");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* A row of choice buttons. Returns { node, set(value) }. */
  function choices(label, values, act) {
    var name = "explore" + (++ids);
    var box = el("fieldset", "x-choices" + (values.length > 2 ? " wide" : ""));
    box.appendChild(el("legend", null, label));
    var inputs = values.map(function (value) {
      var wrap = el("label"), input = el("input");
      input.type = "radio";
      input.name = name;
      input.value = value;
      input.addEventListener("change", function () { act(value); });
      wrap.appendChild(input);
      wrap.appendChild(el("span", null, value));
      box.appendChild(wrap);
      return input;
    });
    return {
      node: box,
      set: function (value) { inputs.forEach(function (i) { i.checked = i.value === String(value); }); }
    };
  }

  function slider(c, act) {
    var box = el("label", "x-slider");
    var input = el("input"), value = el("output");
    input.type = "range";
    input.min = c.min; input.max = c.max; input.step = c.step || 1;
    function show() {
      value.textContent = input.value + (c.unit || "");
      input.setAttribute("aria-valuetext", value.textContent);
    }
    input.addEventListener("input", function () { show(); act(Number(input.value)); });
    box.appendChild(el("span", null, c.label));
    box.appendChild(input);
    box.appendChild(value);
    return { node: box, set: function (v) { input.value = v; show(); } };
  }

  /* Let `change` move the nodes, then glide each from its old place to its new one. */
  function glide(nodes, change) {
    var old = still.matches ? [] : Array.from(nodes, function (n) { return [n, n.getBoundingClientRect()]; });
    change();
    old.forEach(function (pair) {
      var n = pair[0], a = pair[1];
      n.getAnimations().forEach(function (x) { x.cancel(); });
      var b = n.getBoundingClientRect();
      if (!a.width || !b.width) return;
      n.animate([{
        transformOrigin: "0 0",
        transform: "translate(" + (a.left - b.left) + "px," + (a.top - b.top) + "px) scale(" + a.width / b.width + "," + a.height / b.height + ")"
      }, { transformOrigin: "0 0", transform: "none" }], { duration: 260, easing: "ease-out" });
    });
  }

  function mount(h, spec) {
    var base = spec.start;
    var state = Object.assign({}, base);
    var fields = {}, draw = null, timer = 0;

    h.innerHTML = "";
    h.classList.add("explore");
    h.appendChild(el("span", "x-label", spec.label));
    var body = el("div", "x-body");
    body.hidden = true;

    if (spec.predict) {
      var question = h.appendChild(el("div"));
      global.TeachWidgets.predict(question, Object.assign({ done: open }, spec.predict));
      var skip = h.appendChild(el("button", "x-quiet", "Skip and try it"));
      skip.type = "button";
      skip.addEventListener("click", function () {
        question.remove();
        open();
        body.querySelector("input").focus();
      });
    }
    h.appendChild(body);

    var view = body.appendChild(el("div", "x-view"));
    var controls = body.appendChild(el("div", "x-controls"));
    spec.controls.forEach(function (c) {
      var act = function (value) { state[c.key] = value; update(); };
      fields[c.key] = c.choices ? choices(c.label, c.choices, act) : slider(c, act);
      controls.appendChild(fields[c.key].node);
    });
    var reset = body.appendChild(el("button", "x-quiet", "Reset"));
    reset.type = "button";
    reset.addEventListener("click", function () { begin(base); });
    var words = body.appendChild(el("p", "x-words"));
    words.setAttribute("role", "status");
    var foot = body.appendChild(el("div"));

    function update() {
      glide(spec.moving ? view.querySelectorAll(spec.moving) : [], function () { draw(state); });
      /* wait for the slider to rest, so a screen reader is not flooded */
      clearTimeout(timer);
      timer = setTimeout(function () { words.textContent = spec.describe(state); }, words.textContent ? 300 : 0);
    }

    function begin(next) {
      base = next;
      state = Object.assign({}, next);
      Object.keys(fields).forEach(function (k) { fields[k].set(state[k]); });
      update();
    }

    function open() {
      if (skip) skip.remove();
      body.hidden = false;
      draw = spec.build(view, { begin: begin, foot: foot });
      begin(base);
      if (global.ResizeObserver) new ResizeObserver(function () { draw(state); }).observe(view);
    }
    if (!spec.predict) open();
  }

  global.Explorers = {};
  global.Explore = { mount: mount, el: el, choices: choices };
})(window);
