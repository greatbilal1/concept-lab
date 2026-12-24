/* ============================================================
   Function Calling & Tool Use — lesson manifest
   ------------------------------------------------------------
   The single source of truth for this course's order. Every
   lesson page, the course map, the gating logic and the lesson
   hub all read from this list.
   ============================================================ */
window.TeachLessons = [
  { n: 1, id: "what-is-function-calling-dispatcher", file: "lessons/0001-what-is-function-calling-dispatcher.html", title: "What Is Function Calling? The Model as a Dispatcher", topic: "Function Calling", anim: "Generic" },
  { n: 2, id: "defining-tool-schemas", file: "lessons/0002-defining-tool-schemas.html", title: "Defining Tool Schemas: Names, Descriptions, and Parameters", topic: "Tool Schemas", anim: "Generic" },
  { n: 3, id: "inspecting-tool-call-response", file: "lessons/0003-inspecting-tool-call-response.html", title: "Inspecting the Tool Call Response from the Model", topic: "Tool Response", anim: "Generic" },
  { n: 4, id: "executing-tool-and-formatting-result", file: "lessons/0004-executing-tool-and-formatting-result.html", title: "Executing the Tool and Formatting the Tool Result", topic: "Tool Results", anim: "Generic" },
  { n: 5, id: "execution-loop-multi-turn", file: "lessons/0005-execution-loop-multi-turn.html", title: "The Execution Loop: Multi-Turn Tool Interactions", topic: "Agent Loops", anim: "Generic" },
  { n: 6, id: "parallel-tool-calling", file: "lessons/0006-parallel-tool-calling.html", title: "Multiple Tool Calls in a Single Turn (Parallel Calling)", topic: "Parallel Tools", anim: "Generic" },
  { n: 7, id: "tool-error-handling-self-correction", file: "lessons/0007-tool-error-handling-self-correction.html", title: "Tool Error Handling: Passing Errors Back to the Model", topic: "Error Feedback", anim: "Generic" },
  { n: 8, id: "security-guardrails-confirmations-boundaries", file: "lessons/0008-security-guardrails-confirmations-boundaries.html", title: "Security: Guardrails, Confirmations, and Read-Only Boundaries", topic: "Tool Security", anim: "Generic" }
];

/* ============================================================
   Function Calling & Tool Use — glossary
   ------------------------------------------------------------
   The vocabulary of this course, grouped into sections.
   ============================================================ */
window.TeachGlossary = [
  {
    id: "dispatch", title: "Dispatch & Schemas",
    terms: [
      { term: "Function Calling", def: "The model replies with a tool name and arguments; your application runs the function and sends the result back. Also called tool use.", lesson: 1, tags: ["tools","architecture"] },
      { term: "Tool Schema", def: "The JSON Schema for a tool's input. In Claude's API it is input_schema, alongside the tool's name and description.", lesson: 2, tags: ["schemas","tools"] },
      { term: "Tool Call ID", def: "The id of a tool_use block. Your result quotes it as tool_use_id so the two can be matched.", as: ["tool_use_id","call ID"], lesson: 3, tags: ["api","protocols"] }
    ]
  },
  {
    id: "execution", title: "Execution & Concurrency",
    terms: [
      { term: "Tool Message Role", def: "A role='tool' message, used by some APIs to return results. Claude's API instead puts tool_result blocks in a user message.", as: ["tool result"], lesson: 4, tags: ["api","roles"] },
      { term: "Parallel Tool Calling", def: "Several tool calls in one model reply. Your code chooses whether to run them together or in order.", lesson: 6, tags: ["performance","concurrency"] },
      { term: "Agent Execution Loop", def: "Run the requested tools, send the results, and repeat while stop_reason is tool_use.", as: ["loop"], lesson: 5, tags: ["agents","loops"] }
    ]
  },
  {
    id: "resilience", title: "Resilience & Recovery",
    terms: [
      { term: "Circuit Breaker", def: "Here, a maximum number of turns that stops a loop which keeps asking for tools.", lesson: 5, tags: ["safety","limits"] },
      { term: "Autonomous Self-Correction", def: "The model reads an error result and tries a corrected call. It is possible, not guaranteed.", as: ["try again","retry"], lesson: 7, tags: ["agents","resilience"] },
      { term: "Actionable Error", def: "An error message that says what went wrong and what to try next.", as: ["error message"], lesson: 7, tags: ["debugging","tools"] }
    ]
  },
  {
    id: "security", title: "Security & Boundaries",
    terms: [
      { term: "Confirmation Gate", def: "A check in code that waits for a person's approval before a high-impact tool runs.", as: ["confirm"], lesson: 8, tags: ["security","governance"] },
      { term: "Excessive agency", def: "Giving a model more tools or rights than its task needs.", lesson: 8, tags: ["security","architecture"] },
      { term: "Read-Only Boundary", def: "The line between tools that only read and tools that change something.", as: ["read-only"], lesson: 8, tags: ["architecture","security"] }
    ]
  }
];
