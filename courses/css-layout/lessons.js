/* ============================================================
   CSS & Layout Systems — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-box-model-content-padding-border-margin", file: "lessons/0001-the-box-model-content-padding-border-margin.html", title: "The box model: content, padding, border, margin", topic: "The Box Model", anim: "PulseNodes" },
  { n: 2, id: "box-sizing-border-box-versus-content-box", file: "lessons/0002-box-sizing-border-box-versus-content-box.html", title: "Box-sizing: border-box versus content-box", topic: "The Box Model", anim: "PulseNodes" },
  { n: 3, id: "display-inline-block-and-flow", file: "lessons/0003-display-inline-block-and-flow.html", title: "Display: inline, block, and normal flow", topic: "Normal Flow & Positioning", anim: "PulseNodes" },
  { n: 4, id: "positioning-relative-absolute-fixed-sticky", file: "lessons/0004-positioning-relative-absolute-fixed-sticky.html", title: "Positioning: relative, absolute, fixed, sticky", topic: "Normal Flow & Positioning", anim: "PulseNodes" },
  { n: 5, id: "flexbox-one-dimensional-layout", file: "lessons/0005-flexbox-one-dimensional-layout.html", title: "Flexbox: one-dimensional layout", topic: "Modern Layout (Flex/Grid)", anim: "PulseNodes" },
  { n: 6, id: "css-grid-two-dimensional-layout", file: "lessons/0006-css-grid-two-dimensional-layout.html", title: "CSS Grid: two-dimensional layout", topic: "Modern Layout (Flex/Grid)", anim: "PulseNodes" },
  { n: 7, id: "media-queries-and-responsive-units", file: "lessons/0007-media-queries-and-responsive-units.html", title: "Media queries and responsive units", topic: "Responsive Design & Debugging", anim: "PulseNodes" },
  { n: 8, id: "debugging-css-layout-bugs", file: "lessons/0008-debugging-css-layout-bugs.html", title: "Debugging CSS layout bugs", topic: "Responsive Design & Debugging", anim: "PulseNodes" }
];

/* ============================================================
   CSS & Layout Systems — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "box-model", title: "The Box Model",
    terms: [
      { term: "Box model", def: "How the browser draws every element: content in the middle, then padding, border and margin around it.", lesson: 1, tags: ["box-model"] },
      { term: "Margin collapsing", def: "When a bottom margin meets a top margin, you get the larger of the two, not the sum.", lesson: 1, tags: ["layout"] },
      { term: "border-box", def: "A value of box-sizing. The width you write then includes the padding and the border.", lesson: 2, tags: ["sizing"] }
    ]
  },
  {
    id: "flow-position", title: "Normal Flow & Positioning",
    terms: [
      { term: "Normal flow", def: "How the browser places elements without layout CSS: blocks under each other, inline elements in the line of text.", lesson: 3, tags: ["flow"] },
      { term: "Inline-block", def: "A display value for a box that sits in the line of text like a word, but obeys width, height and padding.", lesson: 3, tags: ["display"] },
      { term: "Containing block", def: "The box that an element's position and percentage sizes are measured from. For position: absolute it is the nearest positioned ancestor.", lesson: 4, tags: ["positioning"] },
      { term: "Sticky positioning", def: "The element scrolls with the page until it reaches the edge you name, such as top: 0, and then stays there.", as: ["sticky"], lesson: 4, tags: ["positioning"] },
      { term: "Stacking context", def: "A group of elements that are in front of or behind the rest of the page together. z-index is compared only inside the group.", lesson: 4, tags: ["z-index"] }
    ]
  },
  {
    id: "modern-layout", title: "Flexbox & CSS Grid",
    terms: [
      { term: "Flexbox", def: "A way to lay out the children of one element in a line, and to share out the space between them. Switched on with display: flex.", lesson: 5, tags: ["flexbox"] },
      { term: "Main axis", def: "The direction flex items run in, set by flex-direction. justify-content places items along it.", lesson: 5, tags: ["flexbox"] },
      { term: "Cross axis", def: "The direction across the main axis. align-items places items along it.", lesson: 5, tags: ["flexbox"] },
      { term: "CSS Grid", def: "A way to lay out the children of one element in rows and columns that you define. Switched on with display: grid.", lesson: 6, tags: ["grid"] },
      { term: "Fractional unit (fr)", def: "One share of the space left in a grid after the gaps and any fixed sizes.", as: ["fr"], lesson: 6, tags: ["grid"] }
    ]
  },
  {
    id: "responsive-design", title: "Responsive Design & Debugging",
    terms: [
      { term: "Media query", def: "CSS rules that count only when something is true, such as the window being at least 600px wide.", lesson: 7, tags: ["responsive"] },
      { term: "Breakpoint", def: "The window width at which the layout changes.", lesson: 7, tags: ["responsive"] },
      { term: "Fluid typography", def: "Text that grows with the window between a smallest and a largest size, usually written with clamp().", as: ["clamp"], lesson: 7, tags: ["typography"] },
      { term: "Horizontal overflow", def: "Something is wider than the window, so the page scrolls sideways.", lesson: 8, tags: ["debugging"] },
      { term: "Styles pane", def: "The part of Chrome's tools that lists the CSS rules an element gets, and marks the ones that do not work.", lesson: 8, tags: ["tools"] }
    ]
  }
];
