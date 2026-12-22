/* ============================================================
   Concept Lab — course widget data
   ------------------------------------------------------------
   Interactive widget content for each course page, keyed by
   course id. The generic runtime (assets/js/course-runtime.js)
   reads this global and renders the widgets; it contains no
   course content of its own.

   Shape:
     window.COURSE_WIDGETS = {
       <courseId>: {
         quiz: [ { q: "question", a: ["opt", ...], c: <correctIndex> }, ... ],
         risk: { highRiskCountries: ["XX","YY"], bump: 20 },
         lab:  { starter: "..." }   // optional
       }
     };

   Only courses that are LIVE (status: "live" in data/courses.js)
   need an entry here. Planned courses have no page yet.
   ============================================================ */
window.COURSE_WIDGETS = {
  oop: {
    quiz: [
      { q: "What is a class?", a: ["A blueprint for creating objects", "A running program", "A variable", "A function"], c: 0 },
      { q: "What does self refer to?", a: ["The class itself", "A global variable", "The parent class", "The current object instance"], c: 3 },
      { q: "Which method initializes a new object?", a: ["__new__", "__init__", "__start__", "__create__"], c: 1 },
      { q: "Inheritance models which relationship?", a: ["has-a", "uses-a", "is-a", "makes-a"], c: 2 },
      { q: "Composition models which relationship?", a: ["is-a", "has-a", "equals", "inherits"], c: 1 },
      { q: "What does @property do?", a: ["Makes a method private", "Creates a class", "Deletes an attribute", "Exposes a method as an attribute"], c: 3 },
      { q: "Which decorator creates an alternate constructor?", a: ["@classmethod", "@staticmethod", "@property", "@abstractmethod"], c: 0 },
      { q: "What does @dataclass generate?", a: ["Only a docstring", "A database table", "Boilerplate like __init__ and __repr__", "A test suite"], c: 2 }
    ],
    risk: { highRiskCountries: ["XX", "YY"], bump: 20 }
  }
};
