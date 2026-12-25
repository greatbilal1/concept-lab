# Explainer standard

An explainer shows one idea happening, step by step. Use `HcwBits`, `DsStacks` and
`AlgBinary` in `assets/js/anim/scenes.js` as the models to copy.

## Rules

| Topic | Rule |
|---|---|
| Idea | One idea per explainer. Use the same example and words as the lesson. |
| Steps | 4 to 7 steps. Each step changes one thing, and the last one states the takeaway. |
| Layout | Scenes are 960 × 540. Keep the picture above 420; the space below is for the caption. Leave 24 at the sides. |
| Text size | At least 34. On a phone the scene shrinks to about a third, so 34 becomes 12 pixels. |
| Captions | One line per step, at most 48 characters, in plain words. Say what just happened and why. |
| Timing | 2.5 to 3 seconds per step. Things move in the first third of a step, then hold still so people can read. |
| Motion | Move only what the caption talks about. No bobbing, glowing or spinning for decoration. |
| Correct | Check every value against the lesson or by running the code. |
| Still picture | People who turn off motion see one frame. Set `still` so that frame shows the result. |

## What the colours mean

| Colour | Meaning |
|---|---|
| Cyan (`T.accent`) | Look here: the thing this step is about |
| Green (`T.good`) | The answer or a success |
| Red (`T.bad`) | An error or something that is not allowed |
| Grey (`T.muted`) | Labels and things at rest |
| Faded to 25% | Ruled out or no longer in play |

Never rely on colour alone. Add a word, such as "found".

## Building one

- `stepAt(t, n)` gives the current step, `during(s, i)` gives a step's movement from 0 to 1, and
  `stepCaption(s, lines)` shows the caption.
- Set `Scene.steps`, `Scene.duration` in milliseconds and `Scene.still` (usually 1, the last frame).
  The Back and Next buttons move by step.
- Add the scene to `ExplainerScenes`, then use `data-anim="Name"` in the lesson.

## Explainers the learner can change

Use one of these when seeing the effect of a value teaches more than watching steps. Copy
`assets/js/teach/explore-flexbox.js`. The shared parts are in `assets/js/teach/explore.js`; the comment
at the top lists every setting.

1. Create `assets/js/teach/explore-<name>.js` and set `Explorers.<name>`. It returns the prediction, the
   start values, the controls, `build(view, api)`, which returns `draw(state)`, and `describe(state)`.
   Keep the picture short enough to see together with the controls; put code below them in `api.foot`.
2. In the lesson, add `<div id="explore1"></div>` and
   `TeachWidgets.explore("#explore1", { kind: "<name>" });`.

What the shared parts do for you: ask for the prediction and hide the rest until it is answered or
skipped, choice buttons and sliders that work by mouse, touch and keyboard, Reset, and gliding
(`moving`) that turns off when the learner asked for less motion.

What you still do:

- **Predict:** ask about the first change the learner will see. Start from the state that shows the answer.
- **Describe:** say what is on the screen now, not which button was pressed. It is all a screen reader gets.
- **Dragging:** use a slider. If something has to be dragged on the picture, give it a slider as well.
- **Real thing:** use real CSS, real code or real numbers where the browser can do it.
- **Test:** add one to `tools/browser-test.js` that predicts, changes a value and checks the result.
