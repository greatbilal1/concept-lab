/* ============================================================
   MCP & Tool-Connected AI Systems — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "the-m-times-n-integration-problem", file: "lessons/0001-the-m-times-n-integration-problem.html", title: "The M*N Integration Problem: Why AI Needed a Standard Protocol", topic: "The Problem", anim: "Generic" },
  { n: 2, id: "mcp-client-server-architecture", file: "lessons/0002-mcp-client-server-architecture.html", title: "Architecture of the Model Context Protocol (MCP)", topic: "MCP Architecture", anim: "Generic" },
  { n: 3, id: "mcp-core-primitives-resources-prompts-tools", file: "lessons/0003-mcp-core-primitives-resources-prompts-tools.html", title: "MCP Core Primitives: Resources, Prompts, and Tools", topic: "Core Primitives", anim: "Generic" },
  { n: 4, id: "building-your-first-mcp-server", file: "lessons/0004-building-your-first-mcp-server.html", title: "Building Your First MCP Server (FastMCP / Node.js)", topic: "Server Development", anim: "Generic" },
  { n: 5, id: "connecting-mcp-clients-configuration", file: "lessons/0005-connecting-mcp-clients-configuration.html", title: "Connecting MCP Clients (Claude Desktop, Cursor, Copilot)", topic: "Client Config", anim: "Generic" },
  { n: 6, id: "transport-layers-stdio-vs-sse", file: "lessons/0006-transport-layers-stdio-vs-sse.html", title: "Transport Layers: stdio vs Server-Sent Events (SSE)", topic: "Transports", anim: "Generic" },
  { n: 7, id: "mcp-security-authentication-permissions", file: "lessons/0007-mcp-security-authentication-permissions.html", title: "Security, Authentication, and Permission Scoping in MCP", topic: "MCP Security", anim: "Generic" },
  { n: 8, id: "composing-modular-ai-infrastructure", file: "lessons/0008-composing-modular-ai-infrastructure.html", title: "The MCP Ecosystem: Composing Modular AI Infrastructures", topic: "Ecosystem & Composition", anim: "Generic" }
];

/* ============================================================
   MCP & Tool-Connected AI Systems — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "problem", title: "The Protocol & Handshake",
    terms: [
      { term: "Model Context Protocol", def: "An open protocol for connecting LLM applications to external data and tools, using JSON-RPC 2.0 messages.", lesson: 1, tags: ["mcp","protocols"] },
      { term: "M*N Problem", def: "Connecting M applications to N systems pair by pair needs M times N adapters. A shared protocol needs about M plus N.", as: ["M × N"], lesson: 1, tags: ["architecture","standards"] },
      { term: "JSON-RPC 2.0", def: "A message format with requests (method, params, id), responses (result or error) and notifications that get no reply.", lesson: 2, tags: ["protocols","json"] }
    ]
  },
  {
    id: "primitives", title: "Core Primitives",
    terms: [
      { term: "Resource", def: "Data identified by a URI that a server exposes. The host application decides how to use it.", lesson: 3, tags: ["mcp","resources"] },
      { term: "Tool", def: "A function a model can call, described by a name, a description and a JSON Schema for its arguments.", lesson: 3, tags: ["mcp","tools"] },
      { term: "Prompt Primitive", def: "A message template a server offers for the user to pick, for example as a slash command.", as: ["prompts"], lesson: 3, tags: ["mcp","prompts"] }
    ]
  },
  {
    id: "transports", title: "Transports & Development",
    terms: [
      { term: "stdio Transport", def: "The client starts the server as a subprocess and they exchange one JSON-RPC message per line on stdin and stdout.", lesson: 4, tags: ["transports","stdio"] },
      { term: "SSE Transport", def: "The old HTTP+SSE transport, deprecated. Streamable HTTP replaced it and may still use Server-Sent Events to stream one request's reply.", lesson: 6, tags: ["transports","http"] },
      { term: "FastMCP", def: "The name of the high-level server class in version 1 of the Python SDK, now MCPServer. A separate FastMCP project also exists.", lesson: 4, tags: ["tools","python"] }
    ]
  },
  {
    id: "governance", title: "Security & Architecture",
    terms: [
      { term: "Root Scoping", def: "Limiting file access to chosen folders. The protocol's Roots feature is deprecated; the server must still enforce the limit itself.", as: ["root"], lesson: 7, tags: ["security","filesystem"] },
      { term: "Client Confirmation", def: "Asking the person to approve a sensitive tool call. The specification says applications should keep a human able to refuse.", as: ["approval","confirm"], lesson: 7, tags: ["security","governance"] },
      { term: "MCP Host", def: "The AI application that runs the model, creates one client per server and handles consent.", as: ["host"], lesson: 2, tags: ["architecture","clients"] }
    ]
  }
];
