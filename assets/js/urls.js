/* Where courses, lessons, reference pages and terms live, as paths from the site root.
   lesson-engine.js keeps its own term anchor; tools/urls-test.js checks the two agree. */
(function (global) {
  "use strict";

  function termSlug(term) { return "term-" + String(term).toLowerCase().replace(/\s+/g, "-"); }

  global.Urls = {
    termSlug: termSlug,
    /* a course from data/courses.js */
    course: function (c) { return c.href || c.id + ".html"; },
    map: function (id) { return "courses/" + id + "/course.html"; },
    lesson: function (id, file) { return "courses/" + id + "/lessons/" + file; },
    reference: function (id, kind) { return "courses/" + id + "/reference/" + id + "-" + kind + ".html"; },
    term: function (course, term) {
      return course && course.glossary ? course.glossary + "#" + encodeURIComponent(termSlug(term)) : "glossary.html";
    }
  };
})(window);
