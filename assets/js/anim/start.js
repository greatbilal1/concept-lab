/* ============================================================
   Concept Lab — animation bootstrap
   ------------------------------------------------------------
   One place that starts every explainer animation on any page.

   Any element with a `data-anim` attribute is a stage. The scene
   is looked up in `window.ExplainerScenes` using the namespace
   from `data-anim-scope` (falling back to <body data-course>,
   then "hub"). So:

     <div class="sec-stage" data-anim="OopInheritance"></div>
     <div class="stage"     data-anim="Composition"></div>

   both work, on any page, with no per-page code.

   Optional attributes
     data-anim-scope="oop"   force a namespace
     data-anim-duration=8000 scene duration in ms (default: the scene's own, else 6000)
     data-anim-once          play a single pass instead of looping

   The module is idempotent: a stage is only ever started once,
   and it re-scans whenever the renderer emits
   "conceptlab:rendered", so dynamically built stages are picked
   up automatically.
   ============================================================ */
(function (global) {
  "use strict";

  var DEFAULT_DURATION = 6000;

  /** Which scene namespace does this stage belong to? */
  function scopeFor(stage) {
    if (stage.dataset.animScope) return stage.dataset.animScope;
    if (document.body && document.body.dataset.course) {
      return document.body.dataset.course;
    }
    return "hub";
  }

  /** Play, step and speed controls under an explainer. Plain buttons, so they work by keyboard. */
  function addControls(stage) {
    var bar = document.createElement("div");
    bar.className = "xc";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Explainer controls");

    function button(label, name, act) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.setAttribute("aria-label", name);
      b.addEventListener("click", act);
      bar.appendChild(b);
      return b;
    }

    var ctl = null;
    var playing = true;
    button("↺ Replay", "Replay from the start", function () { ctl.replay(); });
    button("← Back", "Previous step", function () { ctl.step(-1); });
    var play = button("Pause", "Pause", function () { if (playing) ctl.pause(); else ctl.play(); });
    button("Next →", "Next step", function () { ctl.step(1); });

    var speed = document.createElement("select");
    speed.setAttribute("aria-label", "Speed");
    [["0.5", "0.5×"], ["1", "1×"], ["1.5", "1.5×"]].forEach(function (o) {
      speed.add(new Option(o[1], o[0], o[0] === "1", o[0] === "1"));
    });
    speed.addEventListener("change", function () { ctl.setSpeed(Number(speed.value)); });
    bar.appendChild(speed);

    var where = document.createElement("span");
    where.className = "xc-step";
    bar.appendChild(where);
    stage.insertAdjacentElement("afterend", bar);

    return {
      use: function (handle) { ctl = handle; },
      update: function (s) {
        playing = s.playing;
        play.textContent = playing ? "Pause" : "Play";
        play.setAttribute("aria-label", play.textContent);
        where.textContent = (s.step + 1) + " / " + s.steps;
      }
    };
  }

  /** Start every not-yet-started stage inside `root`. */
  function start(root) {
    if (!global.Explainer || !global.ExplainerScenes) return 0;
    var host = root || document;
    var stages = host.querySelectorAll("[data-anim]");
    var started = 0;

    for (var i = 0; i < stages.length; i++) {
      var stage = stages[i];
      if (stage.dataset.started) continue;

      var scenes = global.ExplainerScenes[scopeFor(stage)];
      if (!scenes) continue;

      var scene = scenes[stage.dataset.anim];
      if (!scene) continue;

      var duration = parseInt(stage.dataset.animDuration, 10);
      if (isNaN(duration) || duration <= 0) duration = scene.duration || DEFAULT_DURATION;

      stage.dataset.started = "1";
      var controls = stage.closest(".explainer") ? addControls(stage) : null;
      var handle = global.Explainer.createStage(stage, [scene], {
        duration: duration,
        once: stage.hasAttribute("data-anim-once"),
        onChange: controls && controls.update,
      });
      if (controls) controls.use(handle);
      started++;
    }
    return started;
  }

  /** Stop and clear every stage inside `root`. */
  function stop(root) {
    var host = root || document;
    var stages = host.querySelectorAll("[data-anim]");
    for (var i = 0; i < stages.length; i++) {
      var stage = stages[i];
      if (stage.__xaStage && stage.__xaStage.destroy) {
        stage.__xaStage.destroy();
      }
      var bar = stage.nextElementSibling;
      if (bar && bar.className === "xc") bar.remove();
      delete stage.dataset.started;
      delete stage.__xaStage;
    }
  }

  /* Re-scan whenever the renderer rebuilds part of the page. */
  document.addEventListener("conceptlab:rendered", function () {
    start(document);
  });

  global.Animations = { start: start, stop: stop, scopeFor: scopeFor };
})(window);
