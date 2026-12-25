/* ============================================================
   Unit Testing & Integration Testing — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "defining-the-unit", file: "lessons/0001-defining-the-unit.html", title: "What Is a Unit? Defining Boundaries", topic: "Unit Boundaries", anim: "Generic" },
  { n: 2, id: "fast-in-memory-unit-tests", file: "lessons/0002-fast-in-memory-unit-tests.html", title: "Fast In-Memory Unit Tests", topic: "Test Performance", anim: "Generic" },
  { n: 3, id: "mocking-external-boundaries", file: "lessons/0003-mocking-external-boundaries.html", title: "Mocking External I/O and Network Boundaries", topic: "Mocking Boundaries", anim: "Generic" },
  { n: 4, id: "what-integration-tests-verify", file: "lessons/0004-what-integration-tests-verify.html", title: "What Integration Tests Actually Verify", topic: "Integration Testing", anim: "Generic" },
  { n: 5, id: "ephemeral-databases-testcontainers", file: "lessons/0005-ephemeral-databases-testcontainers.html", title: "Testing with Ephemeral Databases and Testcontainers", topic: "Database Testing", anim: "Generic" },
  { n: 6, id: "testing-http-apis-pipelines", file: "lessons/0006-testing-http-apis-pipelines.html", title: "Testing HTTP APIs and Request Pipelines", topic: "API Testing", anim: "Generic" },
  { n: 7, id: "pyramid-vs-trophy", file: "lessons/0007-pyramid-vs-trophy.html", title: "The Testing Pyramid vs The Testing Trophy", topic: "Methodology", anim: "Generic" },
  { n: 8, id: "balancing-speed-isolation-realism", file: "lessons/0008-balancing-speed-isolation-realism.html", title: "Balancing Speed, Isolation, and Realism", topic: "Engineering Practice", anim: "Generic" }
];

/* ============================================================
   Unit Testing & Integration Testing — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "boundaries", title: "Unit Boundaries & Performance",
    terms: [
      { term: "Test double", def: "A stand-in that replaces a real collaborator in a test.", lesson: 1, tags: ["testing","units"] },
      { term: "Sociable Unit Test", def: "A unit test that lets the code call its real collaborators.", lesson: 1, tags: ["testing","architecture"] },
      { term: "Dependency injection", def: "Passing a collaborator in from outside, so that a test can pass a different one.", lesson: 2, tags: ["testing","performance"] }
    ]
  },
  {
    id: "doubles", title: "Mocks & Network Seams",
    terms: [
      { term: "Mock", def: "A test double that records the calls made to it, so the test can check them.", lesson: 3, tags: ["testing","http"] },
      { term: "Seam", def: "A place where two parts meet and one side can be swapped. Michael Feathers defines it as a place where behaviour can be changed without editing the code there.", lesson: 4, tags: ["testing","patterns"] },
      { term: "Fake", def: "A simple working stand-in for a dependency, such as a dictionary in place of a table.", lesson: 2, tags: ["testing","mocks"] }
    ]
  },
  {
    id: "containers", title: "Databases & Testcontainers",
    terms: [
      { term: "Testcontainers", def: "A library that starts real services in Docker containers for tests and removes them afterwards.", lesson: 5, tags: ["testing","docker"] },
      { term: "Ephemeral Database", def: "A database created for a test and discarded afterwards, so nothing carries over.", lesson: 5, tags: ["testing","databases"] },
      { term: "WSGI", def: "The standard Python interface between a web server and an application, which a test can call directly.", lesson: 6, tags: ["testing","api"] }
    ]
  },
  {
    id: "philosophy", title: "Testing Philosophy",
    terms: [
      { term: "Testing Trophy", def: "Kent C. Dodds's shape for a test suite: static, unit, integration and end-to-end, with integration largest.", lesson: 7, tags: ["testing","strategy"] },
      { term: "Test pyramid", def: "A guide that asks for many small, fast tests and fewer broad, slow ones.", lesson: 7, tags: ["testing","tooling"] },
      { term: "Quarantine", def: "Moving an unreliable test out of the blocking run until it is fixed.", lesson: 8, tags: ["testing","determinism"] }
    ]
  }
];
