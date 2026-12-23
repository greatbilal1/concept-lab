/* ============================================================
   Concept Lab — code highlighter
   ------------------------------------------------------------
   One highlighter for every page. Knows Python, JavaScript
   (and TypeScript), SQL, CSS, HTML and shell.

   The language comes from data-lang on <code> when it is there.
   Otherwise it is guessed, and a block that fits no language
   (notes, HTTP, YAML, file trees) stays plain.
   ============================================================ */
(function (global) {
  "use strict";

  /* In these courses a block is Python unless it clearly is something else. */
  var PYTHON_COURSES = ("programming-computational-thinking variables-types-memory control-flow-logic " +
    "functions-modular-thinking procedural-programming oop data-structures algorithms-problem-solving " +
    "big-o-complexity python-fundamentals python-modules-packages python-errors-exceptions " +
    "python-files-json-data python-type-hints testing-fundamentals").split(" ");

  function words(s) { return s.split(" "); }

  var LANGS = {
    python: {
      comment: /#.*/y,
      string: /("""|''')(?:\\[\s\S]|(?!\1)[\s\S])*(?:\1|$)|(["'])(?:\\[\s\S]|(?!\2)[^\\\n])*(?:\2|\n|$)/y,
      decorator: /@\w[\w.]*/y,
      kw: words("False None True and as assert async await break class continue def del elif else except " +
        "finally for from global if import in is lambda nonlocal not or pass raise return try while with yield match case"),
      self: ["self", "cls"],
      bi: words("print len range str int float bool list dict set tuple type isinstance issubclass " +
        "super object enumerate zip map filter sum min max abs sorted reversed open input " +
        "ValueError TypeError Exception AttributeError KeyError IndexError")
    },
    js: {
      comment: /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/y,
      string: /`(?:\\[\s\S]|[^\\`])*(?:`|$)|(["'])(?:\\[\s\S]|(?!\1)[^\\\n])*(?:\1|\n|$)/y,
      kw: words("abstract as async await break case catch class const continue default delete do else enum export extends " +
        "false finally for from function if implements import in instanceof interface let new null of private protected public " +
        "readonly return static super switch throw true try type typeof undefined var void while yield"),
      self: ["this"],
      bi: words("console document window Promise Object Array String Number Boolean Math JSON Map Set Error Date fetch " +
        "string number boolean any unknown never")
    },
    sql: {
      comment: /--.*|\/\*[\s\S]*?(?:\*\/|$)/y,
      string: /'(?:''|[^'])*(?:'|$)|"[^"\n]*"?/y,
      ignoreCase: true,
      kw: words("add all alter analyze and as asc begin between by cascade case check column commit constraint create cross " +
        "default delete desc distinct do drop else enable end exists explain extension foreign from full group having if in index " +
        "inner insert into is isolation join key lateral left level like limit matched merge not null offset on or order outer over " +
        "partition policy primary references returning right rollback row security select set table then to transaction union " +
        "unique update using values view when where with"),
      bi: words("bigint boolean date decimal int integer json jsonb numeric serial text timestamp timestamptz uuid varchar")
    },
    css: {
      comment: /\/\*[\s\S]*?(?:\*\/|$)/y,
      string: /(["'])(?:(?!\1)[^\n])*\1?/y,
      decorator: /@[\w-]+/y,
      word: /--[\w-]+|[A-Za-z_][\w-]*/y,
      kw: [], bi: [],
      property: true
    },
    shell: {
      comment: /#.*/y,
      commentAfterSpace: true,
      string: /(["'])(?:\\[\s\S]|(?!\1)[^\\])*(?:\1|$)/y,
      word: /--?[A-Za-z][\w-]*|[A-Za-z_][\w.\/-]*/y,
      kw: words("if then else elif fi for in do done while case esac function export sudo"),
      bi: [],
      command: true
    }
  };

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function span(cls, text) { return '<span class="tok-' + cls + '">' + esc(text) + "</span>"; }

  function take(re, src, i) {
    if (!re) return "";
    re.lastIndex = i;
    var m = re.exec(src);
    return m ? m[0] : "";
  }

  var WORD = /[A-Za-z_]\w*/y;
  var NUMBER = /[0-9][0-9._]*/y;

  function wordClass(L, word, src, i) {
    var end = i + word.length;
    var w = L.ignoreCase ? word.toLowerCase() : word;
    if (L.kw.indexOf(w) !== -1) return "kw";
    if (L.self && L.self.indexOf(w) !== -1) return "self";
    if (L.bi.indexOf(w) !== -1) return "bi";
    if (L.property) return /^\s*:\s/.test(src.slice(end, end + 4)) ? "bi" : null;
    if (L.command) {
      if (word[0] === "-") return "dec";
      return /(^|[\n|;&(]|\$ )[ \t]*$/.test(src.slice(Math.max(0, i - 40), i)) ? "fn" : null;
    }
    if (src[end] === "(") return "fn";
    return !L.ignoreCase && /^[A-Z]/.test(word) ? "cls" : null;
  }

  function code(src, L) {
    var out = "";
    var i = 0;
    while (i < src.length) {
      var t;
      if ((!L.commentAfterSpace || i === 0 || /\s/.test(src[i - 1])) && (t = take(L.comment, src, i))) out += span("com", t);
      else if ((t = take(L.string, src, i))) out += span("str", t);
      else if ((t = take(L.decorator, src, i))) out += span("dec", t);
      else if ((t = take(NUMBER, src, i))) out += span("num", t);
      else if ((t = take(L.word || WORD, src, i))) {
        var cls = wordClass(L, t, src, i);
        out += cls ? span(cls, t) : esc(t);
      } else {
        t = src[i];
        out += /[+\-*/%=<>!&|^~]/.test(t) ? span("op", t) : /[(){}\[\],:.;]/.test(t) ? span("punc", t) : esc(t);
      }
      i += t.length;
    }
    return out;
  }

  function html(src) {
    return src.replace(/(<!--[\s\S]*?(?:-->|$))|(<\/?[A-Za-z][\w-]*|<!\w+)((?:"[^"]*"|'[^']*'|[^"'>])*)(\/?>)|([\s\S])/g,
      function (m, com, open, attrs, close, other) {
        if (com) return span("com", com);
        if (other) return esc(other);
        return span("kw", open) + attrs.replace(/("[^"]*"|'[^']*')|([\w:@.-]+)|([\s\S])/g, function (a, str, name, rest) {
          return str ? span("str", str) : name ? span("bi", name) : esc(rest);
        }) + span("kw", close);
      });
  }

  var SHELL = "git|docker|kubectl|npm|npx|node|pip|pip3|python|python3|pytest|curl|terraform|grep|ls|cd|pwd|mkdir|cat|ps|kill|" +
    "chmod|chown|dig|ping|traceroute|openssl|ssh|export|echo|sudo|brew|uv|cp|mv|rm|touch|source|ollama|tail|head";

  /** The language of a block, or "" when nothing fits well. */
  function detect(src, course) {
    /* the first line of real code says more than a leading comment */
    var body = src.replace(/^\s*(#|\/\/|--(?=\s)).*$/gm, "").trim();
    var all = body || src;
    if (/^\s*(<!--|<!DOCTYPE|<\/?[a-z][\w-]*[\s>])/i.test(all)) return "html";
    if (/^\s*(SELECT\b[\s\S]*\bFROM|INSERT INTO|UPDATE \w+\s+SET|DELETE FROM|MERGE INTO|(CREATE|ALTER|DROP) [A-Z]+|EXPLAIN\b|SET TRANSACTION|BEGIN;|WITH (RECURSIVE )?\w+ AS)/m.test(all)) return "sql";
    if (new RegExp("^\\s*(\\$ )?(" + SHELL + ") +[-\\w./~\"'<$]", "m").test(all) &&
        !/^\s*(def|class|import|from|const|let|function|FROM|RUN)\b/m.test(all) && !/^\s*\w+ = |^\s*[-\w]+:\s/m.test(all)) return "shell";
    if (/^\s*(const|let|var) [\w{\[]|=>\s*[{(\w\[]|\bfunction\b\s*\w*\s*\(|^\s*(export |import .* from ["'])|^\s*(interface|type) \w+[^:\n]*[{=]|^\s*(abstract )?class \w+[^:\n]*\{|\bconsole\.log\(/m.test(all)) return "js";
    if (/^\s*([.#*@:\w-][^{};\n]*)\{\s*(\/\*.*\*\/\s*)?[\w-]+\s*:[^{}]*;/m.test(all) || /^\s*--[\w-]+:\s*[^;\n]+;/m.test(all)) return "css";
    if (/^\s*(def \w+\(|(async )?def |class \w+.*:\s*(#.*)?$|import \w+|from [\w.]+ import |@\w+|print\(|with .+:\s*$|[\w, ]+ = (await )?[\w.]+\([^;]*$|(for|while|if|elif|try|except)\b.*:\s*(#.*)?$)/m.test(all)) return "python";
    return PYTHON_COURSES.indexOf(course) !== -1 ? "python" : "";
  }

  function highlight(src, lang) {
    if (lang === "html") return html(src);
    return LANGS[lang] ? code(src, LANGS[lang]) : esc(src);
  }

  function run(root) {
    (root || document).querySelectorAll("pre code").forEach(function (el) {
      if (el.dataset.hl) return;
      el.dataset.hl = "1";
      var src = el.textContent;
      var lang = el.dataset.lang || detect(src, document.body.dataset.course);
      if (lang) el.innerHTML = highlight(src, lang);
    });
  }

  global.CodeHighlight = { run: run, highlight: highlight, detect: detect };
  if (global.document) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { run(); });
    else run();
  }
})(typeof window === "undefined" ? module.exports : window);
