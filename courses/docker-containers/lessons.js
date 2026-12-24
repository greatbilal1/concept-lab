/* ============================================================
   Docker & Containers — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-container-revolution-it-works-on-my-machine", file: "lessons/0001-the-container-revolution-it-works-on-my-machine.html", title: "The Container Revolution: 'It Works on My Machine' No More", topic: "Container Revolution", anim: "Generic" },
  { n: 2, id: "images-union-filesystem-layer-caching", file: "lessons/0002-images-union-filesystem-layer-caching.html", title: "Images and the Union File System: Layer Caching", topic: "Layer Caching", anim: "Generic" },
  { n: 3, id: "production-dockerfiles-multistage-nonroot", file: "lessons/0003-production-dockerfiles-multistage-nonroot.html", title: "Writing Production Dockerfiles: Multi-Stage Builds & Non-Root Users", topic: "Production Dockerfiles", anim: "Generic" },
  { n: 4, id: "container-networking-bridge-dns-ports", file: "lessons/0004-container-networking-bridge-dns-ports.html", title: "Container Networking: Port Mapping, Bridge Networks, and DNS", topic: "Container Networking", anim: "Generic" },
  { n: 5, id: "persistent-storage-bind-mounts-named-volumes", file: "lessons/0005-persistent-storage-bind-mounts-named-volumes.html", title: "Persistent Storage: Bind Mounts vs Named Volumes", topic: "Storage & Volumes", anim: "Generic" },
  { n: 6, id: "multi-container-docker-compose", file: "lessons/0006-multi-container-docker-compose.html", title: "Multi-Container Orchestration with Docker Compose", topic: "Docker Compose", anim: "Generic" },
  { n: 7, id: "container-security-distroless-scanning", file: "lessons/0007-container-security-distroless-scanning.html", title: "Container Security Hardening: Distroless, Capabilities, and Scanning", topic: "Container Hardening", anim: "Generic" },
  { n: 8, id: "packaging-deploying-production-container", file: "lessons/0008-packaging-deploying-production-container.html", title: "Packaging and Deploying a Production Containerized Service", topic: "Container Deployment", anim: "Generic" }
];

/* ============================================================
   Docker & Containers — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "containers-basics", title: "Containers & Layers",
    terms: [
      { term: "Container", def: "A process run from an image, isolated from the rest of the machine.", lesson: 1, tags: ["containers","docker"] },
      { term: "Namespaces", def: "A kernel feature that gives a process its own view of the system.", lesson: 1, tags: ["kernel","isolation"] },
      { term: "Layer", def: "One set of file changes in an image, reused from cache when unchanged.", lesson: 2, tags: ["filesystem","layers"] }
    ]
  },
  {
    id: "dockerfiles", title: "Dockerfiles & Hardening",
    terms: [
      { term: "Multi-Stage Build", def: "A Dockerfile with several FROM lines, where the final stage copies only what it needs from earlier ones.", lesson: 3, tags: ["dockerfile","builds"] },
      { term: "Non-Root Execution", def: "Running the container's process as an ordinary user, set with USER or --user, instead of root.", as: ["root"], lesson: 3, tags: ["security","hardening"] },
      { term: "Distroless", def: "Images holding only an application and its runtime dependencies, with no shell or package manager.", lesson: 7, tags: ["security","distroless"] }
    ]
  },
  {
    id: "networking-storage", title: "Networking & Storage",
    terms: [
      { term: "User-Defined Bridge", def: "A network you create on one host where containers find each other by name, apart from other containers.", lesson: 4, tags: ["networking","dns"] },
      { term: "Named Volume", def: "Docker-managed storage with a name, which is kept when a container that uses it is removed.", lesson: 5, tags: ["storage","volumes"] },
      { term: "Bind Mount", def: "A host directory or file mapped into a container; writable unless marked read-only.", lesson: 5, tags: ["storage","mounts"] }
    ]
  },
  {
    id: "compose-scanning", title: "Compose & Scanning",
    terms: [
      { term: "Docker Compose", def: "A tool that creates the services, networks and volumes described in a compose.yaml file.", lesson: 6, tags: ["orchestration","compose"] },
      { term: "Trivy", def: "An open source scanner; for container images it looks for vulnerabilities and secrets by default.", lesson: 7, tags: ["security","trivy"] },
      { term: "Digest", def: "A hash that identifies exactly one image and never changes.", lesson: 8, tags: ["devops","deploy"] }
    ]
  }
];
