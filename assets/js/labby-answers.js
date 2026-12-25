/* ============================================================
   Concept Lab — Labby's answers without an AI model
   ------------------------------------------------------------
   Finds the best definition and lesson text for a question in
   plain words. Everything it says is text from this site:

     window.COURSES, GLOSSARY, LESSONS and PASSAGES (data/)

   Rare words count more than common ones, so "slow" decides
   "why is my code slow?", not "code".
   Checked by tools/labby-test.js.
   ============================================================ */
(function (global) {
  "use strict";

  var STOP = {};
  ("a about after am an and another any are as at bad be because been before best better between by can cause causes could did different " +
    "difference differences do does doing don dont else ever every example examples explain faster fix for from get " +
    "give go going good handle handling happen happens has have help how i if im in into is isnt it its just know learn let like " +
    "lot make me mean means more much my need needs no not of on one or our please problem should show so some " +
    "someone something start stuff tell than thanks that the their them then there these they thing things this those to " +
    "too understand up us use used uses using versus very vs want was way we were what whats when where which who " +
    "why will with work working works would write you your course lesson teach taught compare compared again")
    .split(" ").forEach(function (w) { STOP[w] = true; });

  /* Other ways to say the same thing. Applied to questions and to the site's text alike. */
  var SAME = [
    [/\bbig[ -]o\b/g, "bigo"], [/\b(web ?)?sites?\b/g, "web"], [/\bk8s\b/g, "kubernetes"], [/\bjs\b/g, "javascript"], [/\bts\b/g, "typescript"],
    [/\bdbs?\b/g, "database"], [/\bregex(es|p)?\b/g, "regular expression"], [/\boop\b/g, "object oriented"],
    [/\bllms\b/g, "llm"], [/\bauth\b/g, "authentication"], [/\brepos?\b/g, "repository"], [/\bcoding\b/g, "code"],
    [/\bfloats?\b|\bfloating[ -]point\b|\b0\.\d+\b/g, "floating point"],
    [/\b(forever|endless(ly)?|never (ends?|stops?|finish(es)?))\b/g, "infinite"]
  ];

  function stem(w) {
    if (w.length > 3) w = w.replace(/ies$/, "y").replace(/([^s])s$/, "$1");
    var cut = w.replace(/(ing|ed|ions?|ive|ly)$/, "");
    if (cut.length > 3) w = cut;
    w = w.replace(/ib(le|ility)$/, "ibl");
    if (w.length > 4) w = w.replace(/e$/, "");
    if (w.length > 3) w = w.replace(/([a-z])\1$/, "$1");
    return w;
  }

  /** The words that carry meaning, once each, as {raw, stem}. In a name, single letters count: "A/B test" is not "test". */
  function wordsOf(text, isName) {
    var seen = {};
    // GET is a word here, get is not.
    var capitals = String(text).match(/\b[A-Z]{3,}\b/g) || [];
    text = String(text).toLowerCase().replace(/['’]/g, "");
    SAME.forEach(function (s) { text = text.replace(s[0], s[1]); });
    return (text.match(/[a-z0-9_+#]+/g) || []).map(function (raw) { return { raw: raw, stem: stem(raw) }; })
      .filter(function (w) {
        var skip = w.raw.length < 2 ? !isName || w.raw === "a" : STOP[w.raw] && capitals.indexOf(w.raw.toUpperCase()) === -1;
        if (skip || seen[w.stem]) return false;
        return (seen[w.stem] = true);
      });
  }

  /* ---------- index ---------- */

  var DOCS = null;
  var COUNT = {};      // stem -> how many entries use it
  var TITLE_WORDS = {}; // stem -> a readable word, for spelling

  function setOf(words) {
    var o = {};
    words.forEach(function (w) { o[w.stem] = true; });
    return o;
  }

  function build() {
    DOCS = [];
    function add(doc, titleText, bodyText, topic) {
      var title = wordsOf(titleText, true);
      // "Cross-Site Request Forgery (CSRF)" goes by either name.
      var alias = doc.kind === "Term" && /^(.+?) \((.+)\)$/.exec(titleText);
      doc.names = alias ? [title, wordsOf(alias[1], true), wordsOf(alias[2], true)] : [title];
      doc.phrase = titleText.toLowerCase();
      // "Errors in Python" should find the errors lesson of the Python course.
      doc.inTitle = setOf(title.concat(wordsOf(topic || "")));
      doc.inBody = setOf(wordsOf(bodyText));
      var all = Object.assign({}, doc.inTitle, doc.inBody);
      Object.keys(all).forEach(function (s) { COUNT[s] = (COUNT[s] || 0) + 1; });
      title.forEach(function (w) { TITLE_WORDS[w.stem] = TITLE_WORDS[w.stem] || w.raw; });
      DOCS.push(doc);
    }
    var hrefs = {};
    var courseWords = {};
    (global.COURSES || []).forEach(function (c) {
      hrefs[c.id] = c.glossary;
      courseWords[c.id] = setOf(wordsOf(c.title));
      if (c.status !== "live") return;
      add({ kind: "Course", title: c.title, text: c.desc, sub: "Course · " + c.level, href: c.href, course: c.id }, c.title,
        [c.desc, (c.chips || []).join(" "), (c.tags || []).join(" ")].join(" "));
      ((global.LESSONS || {})[c.id] || []).forEach(function (l) {
        var href = "courses/" + c.id + "/lessons/" + l[1];
        var parts = ((global.PASSAGES || {})[c.id] || {})[l[0]] || [];
        add({ kind: "Lesson", title: l[2], sub: c.title + " · Lesson " + l[0], href: href, course: c.id }, l[2],
          parts.map(function (p) { return p.join(" "); }).join(" "), c.title);
        var lesson = DOCS[DOCS.length - 1];
        parts.forEach(function (p, i) {
          add({ kind: "Passage", within: lesson, first: i === 0, title: p[0], text: p.slice(1).join(" "), point: p[2] || p[1], lesson: l[2], sub: c.title + " · Lesson " + l[0],
            href: href, course: c.id }, p[0] + " " + l[2], p.slice(1).join(" "), c.title);
        });
      });
    });
    (global.GLOSSARY || []).forEach(function (g) {
      add({ kind: "Term", title: g.term, text: g.def, course: g.course, courseWords: courseWords[g.course] || {},
        href: hrefs[g.course] ? hrefs[g.course] + "#" + encodeURIComponent("term-" + g.term.toLowerCase().replace(/\s+/g, "-")) : "glossary.html" }, g.term, g.def);
    });
  }

  function weight(s) {
    return Math.log(1 + DOCS.length / (COUNT[s] || 1));
  }

  /* ---------- spelling ---------- */

  /** Edits between two words (a swap of neighbours is one), or 9 when clearly more than `max`. */
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return 9;
    var rows = [[]];
    for (var j = 0; j <= b.length; j++) rows[0][j] = j;
    for (var i = 1; i <= a.length; i++) {
      rows[i] = [i];
      for (j = 1; j <= b.length; j++) {
        var same = a[i - 1] === b[j - 1] ? 0 : 1;
        rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + same);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
        }
      }
    }
    return rows[a.length][b.length];
  }

  /** Replace words the site never uses by the closest word from a title. */
  function fixSpelling(words, corrected) {
    return words.map(function (w) {
      if (COUNT[w.stem] || w.raw.length < 6) return w;
      var max = w.raw.length > 7 ? 2 : 1;
      var best = null;
      Object.keys(TITLE_WORDS).forEach(function (s) {
        var raw = TITLE_WORDS[s];
        if (raw[0] !== w.raw[0]) return;
        var d = Math.min(distance(w.raw, raw, max), distance(w.stem, s, max));
        if (d <= max && (!best || d < best.d || (d === best.d && COUNT[s] > COUNT[best.stem]))) best = { raw: raw, stem: s, d: d };
      });
      if (!best) return w;
      corrected.push(best.raw);
      return { raw: best.raw, stem: best.stem };
    });
  }

  /* ---------- scoring ---------- */

  function total(words) {
    return words.reduce(function (n, w) { return n + weight(w.stem); }, 0);
  }

  /** How well an entry fits: `asked` is the share of the question it covers, `named` the share of its title that was asked for. */
  function fit(doc, words, context) {
    var titleHit = 0, hit = 0;
    words.forEach(function (w) {
      if (doc.inTitle[w.stem]) { titleHit += weight(w.stem); hit += weight(w.stem); }
      else if (doc.inBody[w.stem]) hit += weight(w.stem);
    });
    var all = total(words);
    var asked = hit / all;
    var asks = setOf(words);
    var named = Math.max.apply(null, doc.names.map(function (name) {
      return total(name.filter(function (w) { return asks[w.stem]; })) / (total(name) || 1);
    }));
    var extra = 0;
    context.words.forEach(function (w) { if (doc.inTitle[w.stem] || doc.inBody[w.stem]) extra += 0.15; });
    if (context.course && doc.course === context.course) extra += 0.15;
    if (context.taught && doc.course === context.taught) extra += 0.5;
    // Of two terms with one name, prefer the one from the course about it.
    if (doc.courseWords && words.some(function (w) { return doc.courseWords[w.stem]; })) extra += 0.3;
    // A passage is as relevant as the lesson around it, and a lesson starts with its main point.
    if (doc.within) extra += fit(doc.within, words, context).score * 0.5 + (doc.first ? 0.15 : 0);
    return { doc: doc, asked: asked, askedTitle: titleHit / all, named: named,
      score: asked + titleHit / all + named * 0.5 + extra };
  }

  function best(kinds, words, context) {
    if (!words.length) return [];
    return DOCS.filter(function (d) { return kinds.indexOf(d.kind) !== -1; })
      .map(function (d) { return fit(d, words, context); })
      .filter(function (f) { return f.asked > 0; })
      .sort(function (a, b) { return b.score - a.score; });
  }

  /** Glossary terms the question names in full. "Docker" is not "Docker Compose". */
  function termsFor(text, words, context) {
    // Terms made of small words, such as "for loop" or "and", match by their exact name.
    var bare = text.toLowerCase().replace(/[?!.,"]+/g, " ").replace(/\s+/g, " ").trim()
      .replace(/^(what is|what are|whats|what's|explain|define) /, "").replace(/^(an?|the) /, "");
    var exact = DOCS.filter(function (d) {
      return d.kind === "Term" && (d.phrase === bare || (d.phrase.indexOf(" ") > 0 && (" " + bare + " ").indexOf(" " + d.phrase + " ") !== -1));
    }).map(function (d) {
      var f = words.length ? fit(d, words, context) : { doc: d, score: 0 };
      f.score += d.phrase === bare ? 2 : 1;
      return f;
    }).sort(function (a, b) { return b.score - a.score; });
    return exact.concat(best(["Term"], words, context).filter(function (f) {
      return f.named > 0.99 && f.askedTitle >= 0.45 && exact.every(function (e) { return e.doc !== f.doc; });
    }));
  }

  /* ---------- comparisons ---------- */

  var COMPARE = [
    /differences? between (.+?) (?:and|vs\.?|or) (.+)/i,
    /(.+?) (?:vs\.?|versus|compared (?:to|with)) (.+)/i,
    /compare (.+?) (?:and|to|with) (.+)/i,
    /(.+?) (?:differ|different|differs) (?:from|to|than) (.+)/i,
    /(.+?) (?:better|faster|slower|safer) than (.+)/i,
    /(.+?) or (.+)/i
  ];

  /** Both terms of "X vs Y", in the sense they share. */
  function comparison(question, context, corrected) {
    for (var i = 0; i < COMPARE.length; i++) {
      var m = COMPARE[i].exec(question);
      if (!m) continue;
      var sides = [m[1], m[2]].map(function (t) {
        var words = fixSpelling(wordsOf(t), corrected);
        return words.length ? words : context.words;
      });
      var near = { words: [], course: context.course };
      var found = sides.map(function (words, n) { return termsFor(m[n + 1], words, near).slice(0, 8); });
      // "supervised vs unsupervised learning" shares its last word.
      if (!found[0].length) found[0] = termsFor("", sides[0].concat(sides[1].slice(-1)), near).slice(0, 8);
      var pick = null;
      found[0].forEach(function (a) {
        found[1].forEach(function (b) {
          if (a.doc.title.toLowerCase() === b.doc.title.toLowerCase()) return;
          var s = a.score + b.score + (a.doc.course === b.doc.course ? 1 : 0);
          if (!pick || s > pick.score) pick = { score: s, terms: [a.doc, b.doc] };
        });
      });
      if (pick) return { terms: pick.terms, words: sides[0].concat(sides[1]) };
      if (i < COMPARE.length - 1) return { terms: [] }; // defining one side only would mislead
    }
    return null;
  }

  /* ---------- the answer ---------- */

  function key(p) { return p.href + "|" + p.title; }

  /**
   * Answer a question.
   * options.previous: the answer before this one, for "and why is that?"
   * options.course:   the open course, preferred when entries fit equally well
   * Returns { kind: compare | term | passage | close | none, terms, passage, related, pages, words, corrected, shown }.
   * related: the passages that fit best, for an AI model to read.
   */
  function answer(question, options) {
    if (!DOCS) build();
    var previous = options.previous && options.previous.words.length ? options.previous : null;
    var corrected = [];
    var words = fixSpelling(wordsOf(question), corrected);
    var refersBack = /\b(it|its|that|this|they|them|these|those)\b/i.test(question);
    var context = { course: options.course, words: previous && refersBack ? previous.words : [] };
    var shown = [];
    var result = { kind: "none", terms: [], passage: null, related: [], pages: [], words: words, corrected: corrected, shown: shown };

    var compared = comparison(question, context, corrected = []);
    var pair = compared && compared.terms.length > 0;
    if (pair) {
      result.kind = "compare";
      result.terms = compared.terms;
      result.words = words = compared.words;
      result.corrected = corrected;
    }
    var terms = compared ? [] : termsFor(question, words, context);
    if (!words.length && !terms.length) {
      if (!previous) return result;
      result.words = words = previous.words;
      shown = result.shown = previous.shown.slice();
    }

    if (terms.length) context.taught = terms[0].doc.course; // read on where the term is taught
    var passages = best(["Passage"], words, context).filter(function (f) { return shown.indexOf(key(f.doc)) === -1; });
    if (passages.length && passages[0].asked >= (pair ? 0.99 : 0.6) && passages[0].askedTitle >= (pair ? 0.3 : 0.55)) result.passage = passages[0].doc;
    result.related = passages.filter(function (f) { return f.asked >= 0.45 && f.askedTitle >= 0.3; })
      .slice(0, 5).map(function (f) { return f.doc; });
    if (terms.length) result.terms = [terms[0].doc];

    var pages = best(["Course", "Lesson"], words, context).filter(function (f, i, all) {
      return f.asked >= 0.45 && f.askedTitle >= 0.3 && f.score >= all[0].score * 0.6;
    });
    // "What is Docker?" names a whole course: its description is the answer.
    var course = pages.filter(function (f) { return f.doc.kind === "Course" && f.askedTitle > 0.99; })[0];
    if (course && !compared && !terms.length && !shown.length) result.passage = course.doc;

    if (!pair) result.kind = result.terms.length ? "term" : result.passage ? "passage" : pages.length ? "close" : "none";
    result.pages = pages.map(function (f) { return f.doc; })
      .filter(function (d) { return !result.passage || d.href !== result.passage.href; }).slice(0, 3);
    if (result.passage) shown.push(key(result.passage));
    return result;
  }

  global.LabbyAnswers = { answer: answer };
})(window);
