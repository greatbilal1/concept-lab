/* ============================================================
   Web Application Security — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "owasp-top-10-common-vulnerabilities", file: "lessons/0001-owasp-top-10-common-vulnerabilities.html", title: "The OWASP Top 10: Understanding Common Vulnerabilities", topic: "OWASP Top 10", anim: "Generic" },
  { n: 2, id: "injection-attacks-sqli-parameterized-queries", file: "lessons/0002-injection-attacks-sqli-parameterized-queries.html", title: "Injection Attacks: SQLi, Command Injection, and Parameterized Queries", topic: "Injection Attacks", anim: "Generic" },
  { n: 3, id: "cross-site-scripting-xss-stored-reflected-dom", file: "lessons/0003-cross-site-scripting-xss-stored-reflected-dom.html", title: "Cross-Site Scripting (XSS): Stored, Reflected, and DOM-Based", topic: "XSS Defenses", anim: "Generic" },
  { n: 4, id: "csrf-and-samesite-cookies", file: "lessons/0004-csrf-and-samesite-cookies.html", title: "Cross-Site Request Forgery (CSRF) and SameSite Cookies", topic: "CSRF Defense", anim: "Generic" },
  { n: 5, id: "broken-access-control-and-idor", file: "lessons/0005-broken-access-control-and-idor.html", title: "Broken Access Control and IDOR (Insecure Direct Object References)", topic: "Access Control", anim: "Generic" },
  { n: 6, id: "security-headers-csp-hsts-cors", file: "lessons/0006-security-headers-csp-hsts-cors.html", title: "Security Headers (CSP, HSTS, CORS) and Modern Browser Defenses", topic: "Security Headers", anim: "Generic" },
  { n: 7, id: "secure-api-design-rate-limiting-jwt", file: "lessons/0007-secure-api-design-rate-limiting-jwt.html", title: "Secure API Design: Rate Limiting, Input Validation, and JWT Security", topic: "API Security", anim: "Generic" },
  { n: 8, id: "penetration-testing-and-hardening", file: "lessons/0008-penetration-testing-and-hardening.html", title: "Penetration Testing and Hardening a Web Application", topic: "Hardening", anim: "Generic" }
];

/* ============================================================
   Web Application Security — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "owasp-injection", title: "OWASP & Injection",
    terms: [
      { term: "OWASP Top 10", def: "OWASP's awareness list of the most critical web application security risks; the current edition is 2025.", lesson: 1, tags: ["owasp","standards"] },
      { term: "SQL Injection", def: "Untrusted text becoming part of a SQL command, so that it changes what the query does.", lesson: 2, tags: ["injection","sqli"] },
      { term: "Parameterized Query", def: "A query written with placeholders, with the values passed separately so they stay values.", lesson: 2, tags: ["defense","database"] }
    ]
  },
  {
    id: "client-attacks", title: "XSS & CSRF",
    terms: [
      { term: "Cross-Site Scripting", def: "An attacker's script running in another person's browser as part of your site (XSS).", lesson: 3, tags: ["xss","client"] },
      { term: "DOMPurify", def: "A JavaScript HTML sanitizer, recommended by OWASP, that removes dangerous markup from user-written HTML.", lesson: 3, tags: ["tools","sanitization"] },
      { term: "Cross-Site Request Forgery", def: "Another site making a logged-in browser send a request the user never meant, with cookies attached (CSRF).", lesson: 4, tags: ["csrf","cookies"] }
    ]
  },
  {
    id: "access-headers", title: "Access & Headers",
    terms: [
      { term: "Insecure Direct Object Reference", def: "Serving an object named by the request without checking that the user may access it (IDOR).", lesson: 5, tags: ["access","idor"] },
      { term: "Content Security Policy", def: "A response header listing what a page may load and run, as a second layer against XSS (CSP).", lesson: 6, tags: ["headers","csp"] },
      { term: "HSTS", def: "HTTP Strict Transport Security: a header telling the browser to use only HTTPS for a host.", lesson: 6, tags: ["headers","hsts"] }
    ]
  },
  {
    id: "testing-apis", title: "API & Penetration Testing",
    terms: [
      { term: "SameSite Cookie", def: "A cookie attribute (Strict, Lax or None) controlling whether the cookie goes with cross-site requests.", lesson: 4, tags: ["cookies","csrf"] },
      { term: "OWASP ZAP", def: "Zed Attack Proxy, a web application scanner with passive and active scanning.", lesson: 8, tags: ["tools","dast"] },
      { term: "DAST", def: "Dynamic Application Security Testing: testing a running application from the outside.", lesson: 8, tags: ["testing","dast"] }
    ]
  }
];
