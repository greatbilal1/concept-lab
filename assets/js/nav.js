/* The site menu, the same on every page: sections, search, and where you are.
   Root pages load it with a script tag; lesson-engine.js loads it for course pages. */
(function () {
  "use strict";
  if (document.getElementById("siteNav")) return;

  var ROOT = document.currentScript.src.split("assets/js/nav.js")[0];
  var path = location.pathname;
  var page = path.split("/").pop() || "index.html";
  var inCourse = path.match(/\/courses\/([^/]+)\/(course\.html$|lessons\/|reference\/)/);

  function link(href, label, current) {
    return '<a href="' + ROOT + href + '"' + (current ? ' class="active" aria-current="page"' : "") + ">" + label + "</a>";
  }

  var bar = document.createElement("div");
  bar.className = "topbar";
  bar.id = "siteNav";
  bar.innerHTML =
    '<div class="topbar-inner">' +
      '<a class="logo" href="' + ROOT + 'index.html"><span class="mark">CL</span> Concept&nbsp;Lab</a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="siteMenu">Menu</button>' +
      '<div class="nav-menu" id="siteMenu">' +
        '<nav class="topnav" aria-label="Site">' +
          link("index.html", "Home", !inCourse && page === "index.html") +
          link("courses.html", "Courses", inCourse || page === "courses.html") +
          link("index.html#paths", "Paths") +
          link("glossary.html", "Glossary", !inCourse && page === "glossary.html") +
          link("progress.html", "My progress", page === "progress.html") +
          link("news.html", "AI News", page === "news.html" || page === "article.html") +
          link("index.html#faq", "FAQ") +
        "</nav>" +
        '<div class="search">' +
          '<input id="siteSearch" type="search" placeholder="Search courses, terms…" autocomplete="off" aria-label="Search the site">' +
          '<div id="searchResults" class="search-results" role="listbox"></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  document.body.insertBefore(bar, document.body.firstChild);

  var toggle = bar.querySelector(".nav-toggle");
  function open(state) {
    bar.classList.toggle("open", state);
    toggle.setAttribute("aria-expanded", String(state));
  }
  toggle.addEventListener("click", function () { open(!bar.classList.contains("open")); });
  bar.addEventListener("keydown", function (e) { if (e.key === "Escape") open(false); });
  bar.querySelector(".topnav").addEventListener("click", function () { open(false); });

  function load(file, then) {
    var s = document.createElement("script");
    s.src = ROOT + file;
    s.onload = then || null;
    document.head.appendChild(s);
  }

  /* Home › Courses › this course › this page, with the course's reference pages beside it. */
  function breadcrumb() {
    var id = inCourse[1];
    var course = (window.COURSES || []).filter(function (c) { return c.id === id; })[0];
    if (!course) return;
    var n = document.body.dataset.lesson;
    var here = n ? "Lesson " + n : /-glossary\.html$/.test(page) ? "Glossary" : /-cheatsheet\.html$/.test(page) ? "Cheat sheet" : "";
    var name = document.createElement("span");
    name.textContent = course.title;
    var crumbs = document.createElement("nav");
    crumbs.className = "crumbs";
    crumbs.setAttribute("aria-label", "You are here");
    crumbs.innerHTML = "<div>" + link("index.html", "Home") + " › " + link("courses.html", "Courses") + " › " +
      (here ? link(window.Urls.map(id), name.innerHTML) + " › <span>" + here + "</span>" : "<span>" + name.innerHTML + "</span>") +
      '</div><div class="crumbs-ref">' +
      link(window.Urls.reference(id, "glossary"), "Course glossary", here === "Glossary") +
      link(window.Urls.reference(id, "cheatsheet"), "Cheat sheet", here === "Cheat sheet") + "</div>";
    bar.appendChild(crumbs);
  }

  if (inCourse) {
    var withUrls = function () { if (window.Urls) breadcrumb(); else load("assets/js/urls.js", breadcrumb); };
    if (window.COURSES) withUrls(); else load("data/courses.js", withUrls);
  }

  /* pages that do not load search themselves get it here */
  function search() {
    if (!document.querySelector('script[src$="assets/js/search.js"]')) load("assets/js/search.js");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", search);
  else search();
})();
