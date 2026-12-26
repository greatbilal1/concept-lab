/* ============================================================
   Concept Lab — glossary
   ------------------------------------------------------------
   One entry per term. `course` + `section` point back at the
   place the term is taught, so every definition links to its
   source.
   ============================================================ */

window.GLOSSARY = [
  {
    "term": "Bit",
    "def": "The smallest unit of information — a single position that is either 0 or 1. Short for binary digit.",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "fundamentals"
    ]
  },
  {
    "term": "Byte",
    "def": "Eight bits grouped together. One byte can hold 256 distinct values, which is why it is the standard unit of addressable memory.",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "fundamentals"
    ]
  },
  {
    "term": "Binary",
    "def": "Base-2 counting: each position is worth twice the one to its right. 1011 means 8 + 0 + 2 + 1 = 11.",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "fundamentals"
    ]
  },
  {
    "term": "Place value",
    "def": "The weight of a digit's position. In base 2 the weights are 1, 2, 4, 8, 16, …; in base 10 they are 1, 10, 100, …",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "fundamentals"
    ]
  },
  {
    "term": "Hexadecimal",
    "def": "Base-16 counting, using 0–9 and A–F. One hex digit is exactly four bits, so it is a compact way to write binary.",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "notation"
    ]
  },
  {
    "term": "Nibble",
    "def": "Four bits — exactly one hexadecimal digit. Two nibbles make a byte.",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "notation"
    ]
  },
  {
    "term": "Unsigned integer",
    "def": "A whole number stored with no sign bit, so all n bits are magnitude. An 8-bit unsigned value runs from 0 to 255.",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "numbers"
    ]
  },
  {
    "term": "Two's complement",
    "def": "The standard way to store negative integers: flip every bit, then add one. It makes subtraction the same operation as addition.",
    "course": "how-computers-work",
    "section": "numbers",
    "tags": [
      "binary",
      "numbers"
    ]
  },
  {
    "term": "Transistor",
    "def": "A tiny electrically-controlled switch. Modern chips contain billions of them, and each one is either conducting or not.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "hardware",
      "logic"
    ]
  },
  {
    "term": "Logic gate",
    "def": "A circuit that takes one or more binary inputs and produces one binary output according to a fixed rule — AND, OR, NOT, XOR.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "hardware",
      "logic"
    ]
  },
  {
    "term": "Truth table",
    "def": "A complete list of a gate's output for every possible combination of its inputs. Two inputs means four rows.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "logic",
      "method"
    ]
  },
  {
    "term": "NAND gate",
    "def": "An AND gate followed by a NOT. It is functionally complete: every other gate can be built from NANDs alone.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "hardware",
      "logic"
    ]
  },
  {
    "term": "Half adder",
    "def": "A circuit that adds two single bits and produces a sum bit and a carry bit. Built from one XOR and one AND.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "hardware",
      "arithmetic"
    ]
  },
  {
    "term": "Full adder",
    "def": "A half adder that also accepts a carry-in, so adders can be chained to add multi-bit numbers.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "hardware",
      "arithmetic"
    ]
  },
  {
    "term": "Flip-flop",
    "def": "A circuit that remembers one bit by feeding its own output back into its input. Registers and SRAM are built from such circuits.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "hardware",
      "memory"
    ]
  },
  {
    "term": "Clock",
    "def": "A steady electrical pulse that tells every part of the machine when to update. Its rate is the chip's clock speed, measured in hertz.",
    "course": "how-computers-work",
    "section": "logic",
    "tags": [
      "hardware",
      "timing"
    ]
  },
  {
    "term": "CPU",
    "def": "The central processing unit — the part that fetches instructions, decodes them, and executes them. Also called the processor.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "cpu"
    ]
  },
  {
    "term": "Register",
    "def": "A tiny, extremely fast storage slot inside the CPU. Programs see a few dozen of them, typically, each holding one machine word.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "cpu"
    ]
  },
  {
    "term": "Program counter",
    "def": "The register that holds the memory address of the next instruction to fetch. It is what makes a program a sequence.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "cpu"
    ]
  },
  {
    "term": "Fetch–decode–execute",
    "def": "The three-step cycle the CPU repeats forever: read the next instruction, work out what it means, then do it.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "cpu"
    ]
  },
  {
    "term": "Instruction set",
    "def": "The fixed vocabulary of operations a particular CPU understands — its machine language. Also called an ISA.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "cpu"
    ]
  },
  {
    "term": "Machine code",
    "def": "A program written as the raw numbers the CPU executes. Every instruction is encoded as a pattern of bits.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "software"
    ]
  },
  {
    "term": "Assembly language",
    "def": "A human-readable spelling of machine code, one line per instruction, translated by an assembler.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "software",
      "notation"
    ]
  },
  {
    "term": "Cache",
    "def": "A small, fast memory that sits between the CPU and RAM and holds recently used data, because most programs reuse the same data.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "memory"
    ]
  },
  {
    "term": "RAM",
    "def": "Random-access memory — the main working memory. Large and fast, but loses everything when power is removed.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "memory"
    ]
  },
  {
    "term": "Memory address",
    "def": "The number that identifies one byte of memory. Addresses are just integers, which is why hex is used to write them.",
    "course": "how-computers-work",
    "section": "machine",
    "tags": [
      "hardware",
      "memory"
    ]
  },
  {
    "term": "Character encoding",
    "def": "The agreed mapping from a number to a character. ASCII covers 128 characters; UTF-8 encodes all of Unicode, which aims to cover every script.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "data",
      "text"
    ]
  },
  {
    "term": "ASCII",
    "def": "A 7-bit encoding for English text. 65 is A, 97 is a — the difference of 32 is deliberate.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "data",
      "text"
    ]
  },
  {
    "term": "UTF-8",
    "def": "A variable-width encoding that stores ASCII in one byte and everything else in two to four, so it is backwards-compatible.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "data",
      "text"
    ]
  },
  {
    "term": "Floating point",
    "def": "A way of storing real numbers as a sign, an exponent and a fraction — like scientific notation in binary. It cannot represent most decimals exactly.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "data",
      "numbers"
    ]
  },
  {
    "term": "IEEE 754",
    "def": "The standard that defines how floating-point numbers are stored: 1 sign bit, 8 exponent bits, 23 fraction bits for a 32-bit float.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "data",
      "numbers"
    ]
  },
  {
    "term": "Rounding error",
    "def": "The small difference between a real number and its nearest representable float. It is why 0.1 + 0.2 is not exactly 0.3.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "data",
      "numbers"
    ]
  },
  {
    "term": "Compiler",
    "def": "A program that translates source code into machine code ahead of time, producing a file you can run later.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "software",
      "tools"
    ]
  },
  {
    "term": "Interpreter",
    "def": "A program that reads and executes source code as it goes, rather than translating the whole thing up front.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "software",
      "tools"
    ]
  },
  {
    "term": "Bytecode",
    "def": "An intermediate instruction format — simpler than machine code, more compact than source — that a virtual machine executes.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "software",
      "tools"
    ]
  },
  {
    "term": "Bottleneck",
    "def": "The single slowest part of a system, which therefore sets the speed of the whole. Optimising anything else gains little.",
    "course": "how-computers-work",
    "section": "data",
    "tags": [
      "performance",
      "method"
    ]
  },
  {
    "term": "Computational thinking",
    "def": "Formulating a problem and its solution so that the solution can be carried out by a computer — the thinking, not the coding.",
    "course": "programming-computational-thinking",
    "section": "thinking",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Problem statement",
    "def": "A one-sentence description of what must be true when you are finished, written before you start solving.",
    "course": "programming-computational-thinking",
    "section": "thinking",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Input",
    "def": "What the solution is given to work with — the information that arrives from outside.",
    "course": "programming-computational-thinking",
    "section": "thinking",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Output",
    "def": "What the solution must produce — the result that can be checked against the problem statement.",
    "course": "programming-computational-thinking",
    "section": "thinking",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "The loop",
    "def": "The repeating cycle of decompose → find patterns → abstract → write an algorithm → evaluate → generalise, going round again when the check fails.",
    "course": "programming-computational-thinking",
    "section": "thinking",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Ambiguity",
    "def": "A step that could be understood in more than one way. A computer cannot resolve ambiguity; a human can.",
    "course": "programming-computational-thinking",
    "section": "thinking",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Decomposition",
    "def": "Breaking one large problem into smaller problems that can each be understood and solved on their own.",
    "course": "programming-computational-thinking",
    "section": "decomposition",
    "tags": [
      "decomposition"
    ]
  },
  {
    "term": "Sub-problem",
    "def": "One of the smaller problems produced by decomposition. It should be small enough to solve without thinking about the rest.",
    "course": "programming-computational-thinking",
    "section": "decomposition",
    "tags": [
      "decomposition"
    ]
  },
  {
    "term": "Partition",
    "def": "A split of a problem into parts that do not overlap and together cover the whole problem.",
    "course": "programming-computational-thinking",
    "section": "decomposition",
    "tags": [
      "decomposition"
    ]
  },
  {
    "term": "Dependency",
    "def": "A case where one sub-problem cannot be solved until another one is finished first.",
    "course": "programming-computational-thinking",
    "section": "decomposition",
    "tags": [
      "decomposition"
    ]
  },
  {
    "term": "Order of work",
    "def": "The sequence in which sub-problems must be tackled, determined by their dependencies.",
    "course": "programming-computational-thinking",
    "section": "decomposition",
    "tags": [
      "decomposition"
    ]
  },
  {
    "term": "Granularity",
    "def": "How finely a problem is split. Too coarse and the parts are still hard; too fine and you drown in detail.",
    "course": "programming-computational-thinking",
    "section": "decomposition",
    "tags": [
      "decomposition"
    ]
  },
  {
    "term": "Pattern recognition",
    "def": "Noticing that two parts of a problem are the same shape, so one solution can serve both.",
    "course": "programming-computational-thinking",
    "section": "patterns",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Repetition",
    "def": "The same step happening more than once. Repetition is the most common pattern and the easiest to exploit.",
    "course": "programming-computational-thinking",
    "section": "patterns",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Similarity",
    "def": "Two things that are not identical but differ only in a detail you can supply as a value.",
    "course": "programming-computational-thinking",
    "section": "patterns",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Pattern generalisation",
    "def": "Replacing several specific cases with one rule that covers all of them.",
    "course": "programming-computational-thinking",
    "section": "patterns",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Reuse",
    "def": "Solving a problem once and using that solution again instead of solving it a second time.",
    "course": "programming-computational-thinking",
    "section": "patterns",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Counter-example",
    "def": "A case that looks like it fits the pattern but does not. Finding one tells you the pattern is too broad.",
    "course": "programming-computational-thinking",
    "section": "patterns",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Abstraction",
    "def": "Keeping only the details that matter for the problem at hand and hiding the rest behind a simple name.",
    "course": "programming-computational-thinking",
    "section": "abstraction",
    "tags": [
      "abstraction"
    ]
  },
  {
    "term": "Interface",
    "def": "What an abstraction promises to do — its name, its inputs and its output — as seen from the outside.",
    "course": "programming-computational-thinking",
    "section": "abstraction",
    "tags": [
      "abstraction"
    ]
  },
  {
    "term": "Implementation",
    "def": "How an abstraction actually does it. The implementation can change without the interface changing.",
    "course": "programming-computational-thinking",
    "section": "abstraction",
    "tags": [
      "abstraction"
    ]
  },
  {
    "term": "Level of detail",
    "def": "How much of the inside you choose to show. The right level depends on who is reading.",
    "course": "programming-computational-thinking",
    "section": "abstraction",
    "tags": [
      "abstraction"
    ]
  },
  {
    "term": "Leaky abstraction",
    "def": "An abstraction that forces you to know about its insides anyway — usually a sign it was drawn in the wrong place.",
    "course": "programming-computational-thinking",
    "section": "abstraction",
    "tags": [
      "abstraction"
    ]
  },
  {
    "term": "Algorithm",
    "def": "A finite, ordered set of unambiguous steps that turns an input into the required output.",
    "course": "programming-computational-thinking",
    "section": "algorithms",
    "tags": [
      "algorithms"
    ]
  },
  {
    "term": "Step",
    "def": "One instruction in an algorithm. It must be something the executor can carry out without asking questions.",
    "course": "programming-computational-thinking",
    "section": "algorithms",
    "tags": [
      "algorithms"
    ]
  },
  {
    "term": "Sequence",
    "def": "Steps carried out one after another, in the order written. Changing the order changes the result.",
    "course": "programming-computational-thinking",
    "section": "algorithms",
    "tags": [
      "algorithms"
    ]
  },
  {
    "term": "Selection",
    "def": "Choosing between two paths based on a condition — the 'if' shape of an algorithm.",
    "course": "programming-computational-thinking",
    "section": "algorithms",
    "tags": [
      "algorithms"
    ]
  },
  {
    "term": "Iteration",
    "def": "Repeating a group of steps until a condition is met — the 'repeat' shape of an algorithm.",
    "course": "programming-computational-thinking",
    "section": "algorithms",
    "tags": [
      "algorithms"
    ]
  },
  {
    "term": "Trace",
    "def": "Following an algorithm by hand, step by step, writing down the state after each step to check it is correct.",
    "course": "programming-computational-thinking",
    "section": "algorithms",
    "tags": [
      "algorithms"
    ]
  },
  {
    "term": "Evaluation",
    "def": "Judging how good a solution is against named criteria, rather than only checking that it works.",
    "course": "programming-computational-thinking",
    "section": "evaluation",
    "tags": [
      "evaluation"
    ]
  },
  {
    "term": "Criterion",
    "def": "A named quality you judge a solution against — speed, clarity, simplicity. Without one, evaluation is just opinion.",
    "course": "programming-computational-thinking",
    "section": "evaluation",
    "tags": [
      "evaluation"
    ]
  },
  {
    "term": "Efficiency",
    "def": "How much work a solution does to reach its answer. Two correct solutions can differ enormously here.",
    "course": "programming-computational-thinking",
    "section": "evaluation",
    "tags": [
      "evaluation"
    ]
  },
  {
    "term": "Clarity",
    "def": "How easily another person can follow the steps. A solution nobody can read is a solution nobody can fix.",
    "course": "programming-computational-thinking",
    "section": "evaluation",
    "tags": [
      "evaluation"
    ]
  },
  {
    "term": "Simplicity",
    "def": "Having the fewest parts and the fewest special cases. Simpler solutions are easier to check and to change.",
    "course": "programming-computational-thinking",
    "section": "evaluation",
    "tags": [
      "evaluation"
    ]
  },
  {
    "term": "Trade-off",
    "def": "A gain on one criterion paid for by a loss on another. Most real solutions involve choosing which trade-off is right.",
    "course": "programming-computational-thinking",
    "section": "evaluation",
    "tags": [
      "evaluation"
    ]
  },
  {
    "term": "Comparison",
    "def": "Judging two solutions against each other on a criterion — turning \"is this good?\" into a question with a defensible answer.",
    "course": "programming-computational-thinking",
    "section": "evaluation",
    "tags": [
      "evaluation"
    ]
  },
  {
    "term": "Generalisation",
    "def": "Widening a solution that works for one case so that it covers a whole family of cases of the same shape.",
    "course": "programming-computational-thinking",
    "section": "generalisation",
    "tags": [
      "generalisation"
    ]
  },
  {
    "term": "Family",
    "def": "The set of cases a general solution covers — every problem of the same shape as the one you solved.",
    "course": "programming-computational-thinking",
    "section": "generalisation",
    "tags": [
      "generalisation"
    ]
  },
  {
    "term": "Parameter",
    "def": "The part of a solution that varies between cases, lifted out so it can be supplied as a value.",
    "course": "programming-computational-thinking",
    "section": "generalisation",
    "tags": [
      "generalisation"
    ]
  },
  {
    "term": "Boundary",
    "def": "The point where a solution's family ends and a different solution is needed. Finding it is not a failure.",
    "course": "programming-computational-thinking",
    "section": "generalisation",
    "tags": [
      "generalisation"
    ]
  },
  {
    "term": "Reusable method",
    "def": "The moves themselves, generalised into a procedure that works on problems nobody has shown you yet.",
    "course": "programming-computational-thinking",
    "section": "generalisation",
    "tags": [
      "generalisation"
    ]
  },
  {
    "term": "Design",
    "def": "Deciding what the parts are, how they fit and in what order they run, before writing any of them.",
    "course": "programming-computational-thinking",
    "section": "together",
    "tags": [
      "together"
    ]
  },
  {
    "term": "Test case",
    "def": "A specific input with the output you expect, used to check that a solution actually works.",
    "course": "programming-computational-thinking",
    "section": "together",
    "tags": [
      "together"
    ]
  },
  {
    "term": "Edge case",
    "def": "An input at the boundary of what is allowed — empty, zero, the largest value — where solutions most often break.",
    "course": "programming-computational-thinking",
    "section": "together",
    "tags": [
      "together"
    ]
  },
  {
    "term": "Refinement",
    "def": "Going round the loop again with a better understanding, replacing a rough part with a sharper one.",
    "course": "programming-computational-thinking",
    "section": "together",
    "tags": [
      "together"
    ]
  },
  {
    "term": "Correctness",
    "def": "The property that a solution produces the required output for every allowed input, not just the ones you tried.",
    "course": "programming-computational-thinking",
    "section": "together",
    "tags": [
      "together"
    ]
  },
  {
    "term": "Decomposition in practice",
    "def": "Using the six moves together: split, spot the pattern, hide the detail, write the steps, judge the result, then generalise it.",
    "course": "programming-computational-thinking",
    "section": "together",
    "tags": [
      "together"
    ]
  },
  {
    "term": "Variable",
    "def": "A name that refers to a value. The name is not the value — it is a label pointing at one.",
    "course": "variables-types-memory",
    "section": "names",
    "tags": [
      "fundamentals",
      "naming"
    ]
  },
  {
    "term": "Value",
    "def": "The actual data a program works with — the number, the text, the object. Values live in memory; names point at them.",
    "course": "variables-types-memory",
    "section": "names",
    "tags": [
      "fundamentals",
      "memory"
    ]
  },
  {
    "term": "Binding",
    "def": "The association between a name and the value it currently refers to. Assignment creates or replaces a binding.",
    "course": "variables-types-memory",
    "section": "names",
    "tags": [
      "fundamentals",
      "assignment"
    ]
  },
  {
    "term": "Assignment",
    "def": "The statement that binds a name to a value, written name = value. It points the name at the value; it does not copy it.",
    "course": "variables-types-memory",
    "section": "names",
    "tags": [
      "fundamentals",
      "assignment"
    ]
  },
  {
    "term": "Rebinding",
    "def": "Pointing an existing name at a different value. The old value is untouched — only the name moves.",
    "course": "variables-types-memory",
    "section": "names",
    "tags": [
      "fundamentals",
      "assignment"
    ]
  },
  {
    "term": "Expression",
    "def": "A piece of code that produces a value, such as 2 + 3 or name.upper(). Assignment stores the result.",
    "course": "variables-types-memory",
    "section": "names",
    "tags": [
      "fundamentals",
      "syntax"
    ]
  },
  {
    "term": "Type",
    "def": "The kind of value something is — a number, a string, a list — which decides what operations are allowed on it.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "fundamentals"
    ]
  },
  {
    "term": "Type error",
    "def": "The error raised when an operation is applied to a value whose type does not support it, such as adding a number to text.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "errors"
    ]
  },
  {
    "term": "Integer",
    "def": "A whole number with no fractional part, such as 7 or -3. Exact, with no rounding.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "numbers"
    ]
  },
  {
    "term": "Float",
    "def": "A number with a fractional part, stored in binary, so most decimals are only approximated.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "numbers"
    ]
  },
  {
    "term": "String",
    "def": "A sequence of characters — text. Strings are immutable: you can build new ones but never change one in place.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "text"
    ]
  },
  {
    "term": "Boolean",
    "def": "A value that is either True or False, produced by comparisons and used by conditions.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "logic"
    ]
  },
  {
    "term": "Mutable",
    "def": "A value that can be changed in place after it is created, such as a list or a dictionary.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "memory"
    ]
  },
  {
    "term": "Immutable",
    "def": "A value that can never be changed after it is created, such as a number, a string or a tuple.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "memory"
    ]
  },
  {
    "term": "Identity",
    "def": "Which particular object a name refers to, distinct from whether it equals another. Tested with is.",
    "course": "variables-types-memory",
    "section": "types",
    "tags": [
      "types",
      "memory"
    ]
  },
  {
    "term": "Reference",
    "def": "A pointer to where a value lives in memory. A variable holds a reference, not the value itself.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "fundamentals"
    ]
  },
  {
    "term": "Aliasing",
    "def": "Two names referring to the same object, so a change through one is visible through the other.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "bugs"
    ]
  },
  {
    "term": "Object",
    "def": "A distinct thing in memory with its own identity, type and value. Two equal objects can still be two objects.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "fundamentals"
    ]
  },
  {
    "term": "Stack",
    "def": "The part of the memory model that holds a frame for each function call in progress, freed when the call returns.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "runtime"
    ]
  },
  {
    "term": "Heap",
    "def": "The private region of memory where Python objects live, managed by the interpreter.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "runtime"
    ]
  },
  {
    "term": "Frame",
    "def": "The block of stack memory belonging to one function call, holding its local names until the call returns.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "runtime"
    ]
  },
  {
    "term": "Garbage collection",
    "def": "The runtime reclaiming memory from objects no longer reachable by any name, so you do not free them by hand.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "runtime"
    ]
  },
  {
    "term": "Reference count",
    "def": "The number of references pointing at an object. When it drops to zero, the object can be reclaimed.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "runtime"
    ]
  },
  {
    "term": "Memory leak",
    "def": "Memory that stays reachable but is never used again, so the runtime cannot reclaim it.",
    "course": "variables-types-memory",
    "section": "memory",
    "tags": [
      "memory",
      "bugs"
    ]
  },
  {
    "term": "Shallow copy",
    "def": "A new container holding references to the same inner objects, so nested changes still show through.",
    "course": "variables-types-memory",
    "section": "together",
    "tags": [
      "memory",
      "copying"
    ]
  },
  {
    "term": "Deep copy",
    "def": "A copy that recursively copies what is inside, so changing nested containers in one does not affect the other.",
    "course": "variables-types-memory",
    "section": "together",
    "tags": [
      "memory",
      "copying"
    ]
  },
  {
    "term": "Pass by reference",
    "def": "A loose name for how Python passes arguments, which its docs call passing by assignment: the function can change a mutable object the caller sees, but cannot rebind the caller's name.",
    "course": "variables-types-memory",
    "section": "together",
    "tags": [
      "memory",
      "functions"
    ]
  },
  {
    "term": "Naming convention",
    "def": "An agreed style for names — snake_case for variables, UPPER_CASE for constants — that makes code readable.",
    "course": "variables-types-memory",
    "section": "together",
    "tags": [
      "craft",
      "naming"
    ]
  },
  {
    "term": "Constant",
    "def": "A name whose value is not meant to change, written in UPPER_CASE to signal that intent to readers.",
    "course": "variables-types-memory",
    "section": "together",
    "tags": [
      "craft",
      "naming"
    ]
  },
  {
    "term": "Shadowing",
    "def": "Reusing a name that already exists in an outer scope, hiding the original and inviting confusion.",
    "course": "variables-types-memory",
    "section": "together",
    "tags": [
      "craft",
      "bugs"
    ]
  },
  {
    "term": "Boolean",
    "def": "A value with exactly two possibilities, True and False. Named after the mathematician George Boole.",
    "course": "control-flow-logic",
    "section": "booleans",
    "tags": [
      "logic",
      "types"
    ]
  },
  {
    "term": "Truthiness",
    "def": "The rule that decides whether a non-boolean value counts as true or false when used in a condition. Empty things are falsy.",
    "course": "control-flow-logic",
    "section": "booleans",
    "tags": [
      "logic",
      "types"
    ]
  },
  {
    "term": "Falsy",
    "def": "A value that behaves like False in a condition: 0, 0.0, \"\", [], {}, None and other empty or zero values.",
    "course": "control-flow-logic",
    "section": "booleans",
    "tags": [
      "logic",
      "types"
    ]
  },
  {
    "term": "Comparison operator",
    "def": "An operator that compares two values and produces a boolean: ==, !=, <, <=, >, >=.",
    "course": "control-flow-logic",
    "section": "booleans",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "Equality",
    "def": "The == test: do two values have the same content? It is not the same question as identity (is).",
    "course": "control-flow-logic",
    "section": "booleans",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "Chained comparison",
    "def": "Writing 0 <= x < 10 in Python, which means both comparisons at once — not the same as in most languages.",
    "course": "control-flow-logic",
    "section": "booleans",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "Logical operator",
    "def": "An operator that combines booleans: and, or, not.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "and",
    "def": "True only when both sides are true. If either side is false, the whole expression is false.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "or",
    "def": "True when at least one side is true. It is false only when both sides are false.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "not",
    "def": "Flips a boolean: not True is False. It takes one value, not two.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "Truth table",
    "def": "A table listing the result of a logical operator for every combination of its inputs. Two inputs means four rows.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "method"
    ]
  },
  {
    "term": "De Morgan's laws",
    "def": "Two rules for pushing not inward: not (a and b) equals not a or not b, and not (a or b) equals not a and not b.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "method"
    ]
  },
  {
    "term": "Short-circuit evaluation",
    "def": "Python stops evaluating a logical expression as soon as the answer is certain, so the right side may never run.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "evaluation"
    ]
  },
  {
    "term": "Guard clause",
    "def": "A condition placed first specifically to prevent the rest of an expression from running — for example checking a list is non-empty before indexing it.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "patterns"
    ]
  },
  {
    "term": "Operator precedence",
    "def": "The fixed order in which operators are applied: comparisons bind tighter than not, which binds tighter than and, which binds tighter than or.",
    "course": "control-flow-logic",
    "section": "logic",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "Condition",
    "def": "Any expression used where a true/false decision is needed. Python evaluates it for its truthiness.",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "branching"
    ]
  },
  {
    "term": "if statement",
    "def": "Runs a block of code only when its condition is true. Otherwise the block is skipped entirely.",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "branching"
    ]
  },
  {
    "term": "Block",
    "def": "A group of statements that run together, marked in Python by indentation rather than braces.",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "syntax"
    ]
  },
  {
    "term": "Indentation",
    "def": "Leading whitespace that defines block structure in Python. It is part of the syntax, not decoration.",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "syntax"
    ]
  },
  {
    "term": "else clause",
    "def": "The block that runs when the if condition is false — the fallback path.",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "branching"
    ]
  },
  {
    "term": "elif clause",
    "def": "An extra condition tested only when every earlier condition was false. Short for \"else if\".",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "branching"
    ]
  },
  {
    "term": "Branch",
    "def": "One of the possible paths through a decision. A chain of if/elif/else has one branch per clause.",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "branching"
    ]
  },
  {
    "term": "Nested condition",
    "def": "A decision placed inside the block of another decision, used when the second question only makes sense after the first.",
    "course": "control-flow-logic",
    "section": "branching",
    "tags": [
      "control-flow",
      "branching"
    ]
  },
  {
    "term": "Loop",
    "def": "A construct that repeats a block of code. Python has two: while and for.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "while loop",
    "def": "Repeats while a condition stays true. The condition is re-checked before every pass, so it can run zero times.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "Infinite loop",
    "def": "A loop whose condition never becomes false, so it never stops. Usually a bug; sometimes deliberate.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "Loop variable",
    "def": "The name that holds the current item on each pass of a for loop.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "Iterable",
    "def": "Any value a for loop can walk through: a list, string, tuple, dict, set, or range.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "range",
    "def": "A built-in that produces a sequence of integers. range(5) gives 0, 1, 2, 3, 4 — the stop value is excluded.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "Accumulator",
    "def": "A variable that collects a result across loop passes — a running total, a count, or a growing list.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "patterns"
    ]
  },
  {
    "term": "break",
    "def": "Ends the nearest enclosing loop immediately, skipping any remaining passes.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "continue",
    "def": "Skips the rest of the current pass and jumps straight to the next one. The loop itself keeps going.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "Loop else",
    "def": "An else block on a loop that runs only if the loop finished without hitting break.",
    "course": "control-flow-logic",
    "section": "loops",
    "tags": [
      "control-flow",
      "loops"
    ]
  },
  {
    "term": "Control flow",
    "def": "The order in which a program's statements run. Conditions and loops are what make it more than a straight line.",
    "course": "control-flow-logic",
    "section": "together",
    "tags": [
      "control-flow",
      "fundamentals"
    ]
  },
  {
    "term": "Nesting depth",
    "def": "How many blocks deep a statement sits. Deep nesting is hard to read, so early exits are preferred.",
    "course": "control-flow-logic",
    "section": "together",
    "tags": [
      "control-flow",
      "patterns"
    ]
  },
  {
    "term": "Early exit",
    "def": "Returning or breaking as soon as the answer is known, instead of wrapping the rest of the work in another condition.",
    "course": "control-flow-logic",
    "section": "together",
    "tags": [
      "control-flow",
      "patterns"
    ]
  },
  {
    "term": "Sentinel value",
    "def": "A special value that marks the end of a sequence of input, such as None or an empty string.",
    "course": "control-flow-logic",
    "section": "together",
    "tags": [
      "control-flow",
      "patterns"
    ]
  },
  {
    "term": "State machine",
    "def": "A program shaped as a set of named states plus the conditions that move between them — control flow made explicit.",
    "course": "control-flow-logic",
    "section": "together",
    "tags": [
      "control-flow",
      "patterns"
    ]
  },
  {
    "term": "Function",
    "def": "A named block of code you define once and can run as many times as you like by calling its name.",
    "course": "functions-modular-thinking",
    "section": "defining",
    "tags": [
      "functions",
      "fundamentals"
    ]
  },
  {
    "term": "def",
    "def": "The keyword that starts a function definition: def, a name, parentheses, a colon, then an indented body.",
    "course": "functions-modular-thinking",
    "section": "defining",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Function body",
    "def": "The indented block under a def line — the work that runs each time the function is called.",
    "course": "functions-modular-thinking",
    "section": "defining",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Function name",
    "def": "The identifier bound to a function. Calling it means writing the name followed by parentheses.",
    "course": "functions-modular-thinking",
    "section": "defining",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Call",
    "def": "Running a function by writing its name and a pair of parentheses, optionally with arguments inside.",
    "course": "functions-modular-thinking",
    "section": "defining",
    "tags": [
      "functions",
      "calls"
    ]
  },
  {
    "term": "Call site",
    "def": "The exact place in the code where a function is called — the line the program returns to when the call finishes.",
    "course": "functions-modular-thinking",
    "section": "defining",
    "tags": [
      "functions",
      "calls"
    ]
  },
  {
    "term": "Definition vs call",
    "def": "A definition says what the work is; a call does the work. Defining a function does not run its body.",
    "course": "functions-modular-thinking",
    "section": "defining",
    "tags": [
      "functions",
      "calls"
    ]
  },
  {
    "term": "Parameter",
    "def": "A name in the function definition that receives a value when the function is called.",
    "course": "functions-modular-thinking",
    "section": "passing",
    "tags": [
      "functions",
      "parameters"
    ]
  },
  {
    "term": "Argument",
    "def": "The actual value supplied at the call site, which the matching parameter is bound to.",
    "course": "functions-modular-thinking",
    "section": "passing",
    "tags": [
      "functions",
      "parameters"
    ]
  },
  {
    "term": "Positional argument",
    "def": "An argument matched to a parameter by its position in the call, left to right.",
    "course": "functions-modular-thinking",
    "section": "passing",
    "tags": [
      "functions",
      "parameters"
    ]
  },
  {
    "term": "Keyword argument",
    "def": "An argument written as name=value, matched to the parameter by name rather than position.",
    "course": "functions-modular-thinking",
    "section": "passing",
    "tags": [
      "functions",
      "parameters"
    ]
  },
  {
    "term": "Default value",
    "def": "A value given to a parameter in the definition, used when the caller does not supply that argument.",
    "course": "functions-modular-thinking",
    "section": "passing",
    "tags": [
      "functions",
      "parameters"
    ]
  },
  {
    "term": "Optional parameter",
    "def": "A parameter with a default value, so the caller may leave it out entirely.",
    "course": "functions-modular-thinking",
    "section": "passing",
    "tags": [
      "functions",
      "parameters"
    ]
  },
  {
    "term": "Mutable default trap",
    "def": "The bug where a default list or dict is created once and shared across every call, so it accumulates.",
    "course": "functions-modular-thinking",
    "section": "passing",
    "tags": [
      "functions",
      "pitfalls"
    ]
  },
  {
    "term": "return",
    "def": "The statement that ends a function immediately and hands a value back to the call site.",
    "course": "functions-modular-thinking",
    "section": "returning",
    "tags": [
      "functions",
      "return"
    ]
  },
  {
    "term": "Return value",
    "def": "The value a call evaluates to — what the call site receives in place of the call expression.",
    "course": "functions-modular-thinking",
    "section": "returning",
    "tags": [
      "functions",
      "return"
    ]
  },
  {
    "term": "print vs return",
    "def": "Printing shows a value on screen; returning hands it back to the program. Only a return can be used in further work.",
    "course": "functions-modular-thinking",
    "section": "returning",
    "tags": [
      "functions",
      "return"
    ]
  },
  {
    "term": "Early return",
    "def": "A return placed before the end of the body to leave as soon as the answer is known.",
    "course": "functions-modular-thinking",
    "section": "returning",
    "tags": [
      "functions",
      "return"
    ]
  },
  {
    "term": "None",
    "def": "Python's value for \"no value\". A function with no return hands back None.",
    "course": "functions-modular-thinking",
    "section": "returning",
    "tags": [
      "functions",
      "return"
    ]
  },
  {
    "term": "Implicit None",
    "def": "The None a function returns when its body finishes without reaching a return.",
    "course": "functions-modular-thinking",
    "section": "returning",
    "tags": [
      "functions",
      "return"
    ]
  },
  {
    "term": "Call stack",
    "def": "The stack of active calls, newest on top. Each call adds a frame and each return removes one.",
    "course": "functions-modular-thinking",
    "section": "scope",
    "tags": [
      "functions",
      "stack"
    ]
  },
  {
    "term": "Frame",
    "def": "The record of one active call: its parameters, its local names, and the line it is currently on.",
    "course": "functions-modular-thinking",
    "section": "scope",
    "tags": [
      "functions",
      "stack"
    ]
  },
  {
    "term": "Traceback",
    "def": "The report Python prints when an error escapes, listing the frames from the outermost call to the failing line.",
    "course": "functions-modular-thinking",
    "section": "scope",
    "tags": [
      "functions",
      "errors"
    ]
  },
  {
    "term": "Scope",
    "def": "The region of a program where a name can be seen and used.",
    "course": "functions-modular-thinking",
    "section": "scope",
    "tags": [
      "functions",
      "scope"
    ]
  },
  {
    "term": "Local variable",
    "def": "A name created inside a function body. It exists only while that call is running.",
    "course": "functions-modular-thinking",
    "section": "scope",
    "tags": [
      "functions",
      "scope"
    ]
  },
  {
    "term": "Global variable",
    "def": "A name created at the top level of a module, visible to every function in that module.",
    "course": "functions-modular-thinking",
    "section": "scope",
    "tags": [
      "functions",
      "scope"
    ]
  },
  {
    "term": "Shadowing",
    "def": "When a local name hides a global name with the same spelling inside a function.",
    "course": "functions-modular-thinking",
    "section": "scope",
    "tags": [
      "functions",
      "scope"
    ]
  },
  {
    "term": "Contract",
    "def": "What a function promises: what it takes in, what it gives back, and what it does not do.",
    "course": "functions-modular-thinking",
    "section": "modular",
    "tags": [
      "functions",
      "design"
    ]
  },
  {
    "term": "Docstring",
    "def": "A string literal as the first line of a function body, describing what the function does.",
    "course": "functions-modular-thinking",
    "section": "modular",
    "tags": [
      "functions",
      "documentation"
    ]
  },
  {
    "term": "Type hint",
    "def": "An annotation such as def f(x: int) -> str that records the intended types without enforcing them.",
    "course": "functions-modular-thinking",
    "section": "modular",
    "tags": [
      "functions",
      "types"
    ]
  },
  {
    "term": "Side effect",
    "def": "Any change a function makes beyond returning a value — printing, writing a file, mutating an argument.",
    "course": "functions-modular-thinking",
    "section": "modular",
    "tags": [
      "functions",
      "design"
    ]
  },
  {
    "term": "Single responsibility",
    "def": "The rule that a function should do one thing, so its name can describe it without the word \"and\".",
    "course": "functions-modular-thinking",
    "section": "modular",
    "tags": [
      "functions",
      "design"
    ]
  },
  {
    "term": "Decomposition",
    "def": "Breaking a long program into named functions, each with one clear job.",
    "course": "functions-modular-thinking",
    "section": "modular",
    "tags": [
      "functions",
      "design"
    ]
  },
  {
    "term": "Refactoring",
    "def": "Changing the shape of code without changing what it does — for example, extracting a function.",
    "course": "functions-modular-thinking",
    "section": "modular",
    "tags": [
      "functions",
      "design"
    ]
  },
  {
    "term": "Procedural programming",
    "def": "A style that organises a program as a sequence of named steps that operate on shared data.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "procedural",
      "design"
    ]
  },
  {
    "term": "Procedure",
    "def": "A named block of code that performs one step. In Python it is written with def.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "procedural",
      "functions"
    ]
  },
  {
    "term": "Sequence",
    "def": "The order in which a program's steps run. In procedural code, that order is the program's structure.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "procedural",
      "control-flow"
    ]
  },
  {
    "term": "Top-level code",
    "def": "Statements that sit outside any procedure and run when the file is loaded, top to bottom.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "procedural",
      "structure"
    ]
  },
  {
    "term": "Function definition",
    "def": "The def statement that names a step and gives it a body. Defining it does not run it.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Function call",
    "def": "The expression that runs a procedure, written as its name followed by parentheses.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Body",
    "def": "The indented block of statements that a procedure runs when it is called.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Docstring",
    "def": "A string on the first line of a procedure that says what the step does, in one sentence.",
    "course": "procedural-programming",
    "section": "steps",
    "tags": [
      "functions",
      "craft"
    ]
  },
  {
    "term": "Parameter",
    "def": "A name in a procedure's definition that receives a value when the procedure is called.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "data"
    ]
  },
  {
    "term": "Argument",
    "def": "The actual value passed to a procedure at the call site, which fills one of its parameters.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "data"
    ]
  },
  {
    "term": "Default value",
    "def": "A value a parameter falls back to when the caller does not supply an argument for it.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "data"
    ]
  },
  {
    "term": "Keyword argument",
    "def": "An argument passed by name, as f(x=1), so its position does not matter.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "data"
    ]
  },
  {
    "term": "Return value",
    "def": "The value a procedure hands back to its caller with return. Without one, it returns None.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "data"
    ]
  },
  {
    "term": "return statement",
    "def": "The statement that ends a procedure immediately and sends a value back to the caller.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "None",
    "def": "Python's value for \"nothing\" — what a procedure returns when it has no return value.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "types"
    ]
  },
  {
    "term": "Side effect",
    "def": "Anything a procedure does besides returning a value — printing, writing a file, changing shared data.",
    "course": "procedural-programming",
    "section": "data",
    "tags": [
      "functions",
      "design"
    ]
  },
  {
    "term": "Single responsibility",
    "def": "The rule that a procedure should do one job, so its name can describe it completely.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "design",
      "craft"
    ]
  },
  {
    "term": "Refactoring",
    "def": "Changing the structure of code without changing what it does — for example, extracting a step.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "design",
      "craft"
    ]
  },
  {
    "term": "Extract function",
    "def": "The refactoring that pulls a block of statements out into a named procedure.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "design",
      "craft"
    ]
  },
  {
    "term": "Cohesion",
    "def": "How closely the statements inside a procedure belong together. High cohesion means one clear job.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "design",
      "craft"
    ]
  },
  {
    "term": "Global variable",
    "def": "A name defined at the top level of a file, visible to every procedure in it.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "state",
      "scope"
    ]
  },
  {
    "term": "Global state",
    "def": "Data that many procedures read and write, so any of them can change it at any time.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "state",
      "design"
    ]
  },
  {
    "term": "global statement",
    "def": "The keyword that lets a procedure rebind a module-level name instead of creating a local one.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "state",
      "syntax"
    ]
  },
  {
    "term": "Hidden dependency",
    "def": "A procedure that relies on global data, so its behaviour depends on something its signature does not show.",
    "course": "procedural-programming",
    "section": "structure",
    "tags": [
      "state",
      "design"
    ]
  },
  {
    "term": "Module",
    "def": "A single .py file whose procedures can be imported and reused by other files.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "structure"
    ]
  },
  {
    "term": "Namespace",
    "def": "The set of names a module owns. Importing a module keeps its names separate from yours.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "scope"
    ]
  },
  {
    "term": "import statement",
    "def": "The statement that loads another module and makes its names available to the current file.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "syntax"
    ]
  },
  {
    "term": "Main guard",
    "def": "The if __name__ == \"__main__\": check that runs a file's top-level code only when it is run directly.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "patterns"
    ]
  },
  {
    "term": "from ... import",
    "def": "An import form that copies specific names out of a module into the current namespace.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "syntax"
    ]
  },
  {
    "term": "Alias",
    "def": "A second name for an imported module, written with as, such as import math as m.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "syntax"
    ]
  },
  {
    "term": "Circular import",
    "def": "When two modules import each other, so one can be used before it has finished loading. Usually a sign of tangled structure.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "pitfalls"
    ]
  },
  {
    "term": "Reusability",
    "def": "The property that a procedure or module can be used in a new program without being rewritten.",
    "course": "procedural-programming",
    "section": "modules",
    "tags": [
      "modules",
      "design"
    ]
  },
  {
    "term": "Coupling",
    "def": "How much one part of a program depends on another. Loose coupling makes change easier.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "craft"
    ]
  },
  {
    "term": "Data clump",
    "def": "The same group of values passed to procedure after procedure — a sign they belong together.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "patterns"
    ]
  },
  {
    "term": "Passing the same data around",
    "def": "The smell where every procedure takes the same dictionary, because the data has no home of its own.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "patterns"
    ]
  },
  {
    "term": "Procedural limit",
    "def": "The point where a program's shared data outgrows the procedures that operate on it.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "patterns"
    ]
  },
  {
    "term": "Program shape",
    "def": "The overall arrangement of a program's steps — its entry point, its helpers, and the order they run in.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "structure"
    ]
  },
  {
    "term": "Entry point",
    "def": "The step a program starts from, usually the top-level code or the main guard.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "structure"
    ]
  },
  {
    "term": "Helper function",
    "def": "A small procedure that exists only to support a larger step, and is not meant to be called alone.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "structure"
    ]
  },
  {
    "term": "Pipeline",
    "def": "A program shaped as a chain of steps, where each one's output is the next one's input.",
    "course": "procedural-programming",
    "section": "together",
    "tags": [
      "design",
      "patterns"
    ]
  },
  {
    "term": "Object",
    "def": "A bundle of state (data it remembers) and behaviour (operations it can perform). The fundamental unit of OOP.",
    "course": "oop",
    "section": "class",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Class",
    "def": "The blueprint that describes what every object of a kind will have. Written with class Name:. One class can build many objects.",
    "course": "oop",
    "section": "class",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Instance",
    "def": "Another word for an object built from a class. \"Instance of Book\" means \"an object created by Book(...)\".",
    "course": "oop",
    "section": "class",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "State",
    "def": "The data an object remembers — its attributes. A book's title, author, copies.",
    "course": "oop",
    "section": "mental",
    "tags": [
      "oop",
      "fundamentals"
    ],
    "concept": "state-behavior"
  },
  {
    "term": "Behaviour",
    "def": "The operations an object can perform — its methods. A book's borrow(), restock().",
    "course": "oop",
    "section": "mental",
    "tags": [
      "oop",
      "fundamentals"
    ],
    "concept": "state-behavior"
  },
  {
    "term": "Attribute",
    "def": "A piece of data stored on an object, reached with dot syntax: book.title. Set inside methods as self.title = ….",
    "course": "oop",
    "section": "self",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "self",
    "def": "The particular object a method was called on. Always the first parameter of an instance method. It is how a method reaches its own data.",
    "course": "oop",
    "section": "self",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Constructor / initializer",
    "def": "__init__ — runs automatically when an object is created, and fills in its starting state. It initializes an already-created object; it is not the creation mechanism itself.",
    "course": "oop",
    "section": "init",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Instance method",
    "def": "Receives self first. Works with one particular object's state. def borrow(self):",
    "course": "oop",
    "section": "classmethods",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Class method",
    "def": "Decorated @classmethod, receives the class as cls. Used for alternate constructors, e.g. Book.from_json(data).",
    "course": "oop",
    "section": "classmethods",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Static method",
    "def": "Decorated @staticmethod. Needs neither the object nor the class — a utility logically grouped with the class.",
    "course": "oop",
    "section": "classmethods",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Property",
    "def": "Decorated @property. Exposes method-backed logic as if it were a plain attribute, so you get clean syntax with validation underneath.",
    "course": "oop",
    "section": "property",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Dunder method",
    "def": "A method with double underscores on both sides (__str__, __len__, __eq__). Lets your objects plug into Python's built-in syntax.",
    "course": "oop",
    "section": "special",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Inheritance",
    "def": "A child class gets everything the parent has, then adds or overrides its own parts. Models an is-a relationship: class BusinessCustomer(Customer):",
    "course": "oop",
    "section": "inherit",
    "tags": [
      "oop",
      "design"
    ]
  },
  {
    "term": "Composition",
    "def": "An object contains another object. Models a has-a relationship: a Customer has an Address. Often more flexible than inheritance.",
    "course": "oop",
    "section": "composition",
    "tags": [
      "oop",
      "design"
    ],
    "concept": "composition"
  },
  {
    "term": "Polymorphism",
    "def": "One call, many behaviours — each object decides how it responds to the same message. for c in customers: c.risk_type()",
    "course": "oop",
    "section": "poly",
    "tags": [
      "oop",
      "design"
    ]
  },
  {
    "term": "Encapsulation",
    "def": "Keeping state and the rules that change it together, so callers cannot bypass the rules. In Python this is a convention, not enforcement.",
    "course": "oop",
    "section": "encap",
    "tags": [
      "oop",
      "design"
    ]
  },
  {
    "term": "Abstraction",
    "def": "Exposing a simple interface while hiding the messy details behind it. Callers depend on what it does, not how.",
    "course": "oop",
    "section": "abstract",
    "tags": [
      "oop",
      "design"
    ],
    "concept": "abstraction"
  },
  {
    "term": "Duck typing",
    "def": "Python often cares less about an object's class and more about whether it supports the operation you need. \"If it walks like a duck…\"",
    "course": "oop",
    "section": "inherit",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "super()",
    "def": "Calls behaviour from the parent class — most often super().__init__(…) inside a child's initializer.",
    "course": "oop",
    "section": "core",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "@dataclass",
    "def": "Writes the boring __init__, __repr__ and equality methods for a data-focused class, so you only declare the fields.",
    "course": "oop",
    "section": "core",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "ABC / @abstractmethod",
    "def": "Defines an interface that cannot be instantiated directly and forces subclasses to implement the marked methods.",
    "course": "oop",
    "section": "core",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "_name (single underscore)",
    "def": "A convention meaning \"internal — do not touch from outside\". Python does not enforce it.",
    "course": "oop",
    "section": "core",
    "tags": [
      "oop",
      "convention"
    ]
  },
  {
    "term": "__name (double underscore)",
    "def": "Triggers name mangling: __balance becomes _ClassName__balance. Used to avoid accidental clashes in subclasses.",
    "course": "oop",
    "section": "core",
    "tags": [
      "oop",
      "convention"
    ]
  },
  {
    "term": "Method",
    "def": "A function that belongs to a class and operates on an instance.",
    "course": "oop",
    "section": "methods",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "__str__",
    "def": "The dunder that returns the human-friendly string used by print().",
    "course": "oop",
    "section": "special",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "__repr__",
    "def": "The dunder that returns the developer-oriented representation of an object.",
    "course": "oop",
    "section": "special",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "__len__",
    "def": "The dunder that lets len(obj) work on your object.",
    "course": "oop",
    "section": "special",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "__eq__",
    "def": "The dunder that customises what == means for your objects.",
    "course": "oop",
    "section": "special",
    "tags": [
      "oop",
      "python"
    ]
  },
  {
    "term": "Single responsibility",
    "def": "Giving each class one clear job, so state and behaviour stay together and change stays local.",
    "course": "oop",
    "section": "kyc",
    "tags": [
      "oop",
      "design"
    ]
  },
  {
    "term": "Interface",
    "def": "The set of operations a caller may use, separated from how they are implemented.",
    "course": "oop",
    "section": "abstract",
    "tags": [
      "design",
      "fundamentals"
    ],
    "concept": "abstraction"
  },
  {
    "term": "Data structure",
    "def": "A way of arranging data in memory so that certain operations become cheap. The arrangement is the point, not the data.",
    "course": "data-structures",
    "section": "layout",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Array",
    "def": "A block of contiguous memory holding items of the same size, so any item can be reached instantly by index.",
    "course": "data-structures",
    "section": "layout",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Index",
    "def": "The position of an item in an array, counted from 0. Because items are contiguous, the address is start + index × size.",
    "course": "data-structures",
    "section": "layout",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Linked list",
    "def": "A chain of nodes, each holding a value and a pointer to the next node — no contiguity required.",
    "course": "data-structures",
    "section": "layout",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Node",
    "def": "One link in a linked list: a value plus a reference to the next node (and, in a doubly linked list, the previous one).",
    "course": "data-structures",
    "section": "layout",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Pointer",
    "def": "A reference to another place in memory. In Python it is the object reference stored in a variable or attribute.",
    "course": "data-structures",
    "section": "layout",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Stack",
    "def": "A structure where the last item in is the first item out (LIFO). You only ever touch the top.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "LIFO",
    "def": "Last In, First Out — the rule a stack obeys. The most recent addition is the next one removed.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Push",
    "def": "Add an item to the top of a stack.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Pop",
    "def": "Remove and return the item on top of a stack.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Queue",
    "def": "A structure where the first item in is the first item out (FIFO). You add at the back and remove from the front.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "FIFO",
    "def": "First In, First Out — the rule a queue obeys. Items leave in the order they arrived.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Enqueue",
    "def": "Add an item to the back of a queue.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Dequeue",
    "def": "Remove and return the item at the front of a queue.",
    "course": "data-structures",
    "section": "ordered",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Hash table",
    "def": "A structure that maps a key to a value by hashing the key to an array slot, giving near-instant lookup on average.",
    "course": "data-structures",
    "section": "keyed",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Hash function",
    "def": "A function that turns a key into an array index. The same key always produces the same index while the program runs.",
    "course": "data-structures",
    "section": "keyed",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Collision",
    "def": "When two different keys hash to the same slot. Handled by chaining (a list per slot) or probing (look for the next free slot).",
    "course": "data-structures",
    "section": "keyed",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Load factor",
    "def": "The ratio of stored items to slots. When it grows too high, the table is resized to keep lookups fast.",
    "course": "data-structures",
    "section": "keyed",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Dictionary",
    "def": "Python's built-in hash table, written {key: value}. Lookup, insert and delete are all near-constant time on average.",
    "course": "data-structures",
    "section": "keyed",
    "tags": [
      "cs",
      "python"
    ]
  },
  {
    "term": "Tree",
    "def": "A structure of nodes connected by edges with no cycles, where each node except the root has one parent, and any node has zero or more children.",
    "course": "data-structures",
    "section": "hierarchy",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Root",
    "def": "The single top node of a tree — the only node with no parent.",
    "course": "data-structures",
    "section": "hierarchy",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Leaf",
    "def": "A node with no children.",
    "course": "data-structures",
    "section": "hierarchy",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Binary tree",
    "def": "A tree where every node has at most two children, usually called left and right.",
    "course": "data-structures",
    "section": "hierarchy",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Binary search tree",
    "def": "A binary tree kept in order: everything left of a node is smaller, everything right is larger, so in a balanced tree search can halve the space each step.",
    "course": "data-structures",
    "section": "hierarchy",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Traversal",
    "def": "Visiting every node of a tree in a defined order — depth-first (in/pre/post-order) or breadth-first.",
    "course": "data-structures",
    "section": "hierarchy",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Big-O",
    "def": "A notation for how an operation's cost grows as the data grows — O(1) constant, O(n) linear, O(log n) logarithmic.",
    "course": "data-structures",
    "section": "cost",
    "tags": [
      "cs",
      "complexity"
    ]
  },
  {
    "term": "Amortised cost",
    "def": "The average cost of an operation over many calls, even if a single call is occasionally expensive (like a list resize).",
    "course": "data-structures",
    "section": "cost",
    "tags": [
      "cs",
      "complexity"
    ]
  },
  {
    "term": "Trade-off",
    "def": "Every structure makes some operations cheap by making others expensive. Choosing a structure means choosing which costs you accept.",
    "course": "data-structures",
    "section": "cost",
    "tags": [
      "cs",
      "data-structures"
    ]
  },
  {
    "term": "Sorting",
    "def": "Rearranging a collection so its items are in a defined order — usually smallest to largest. It is the setup step that makes fast searching possible.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "sorting",
      "fundamentals"
    ]
  },
  {
    "term": "Selection sort",
    "def": "Repeatedly scan the unsorted part for the smallest remaining item and swap it into place. Simple, but it always does about $n^2/2$ comparisons.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "sorting",
      "algorithm"
    ]
  },
  {
    "term": "Insertion sort",
    "def": "Take the next item and slide it left until it sits in the right place, like sorting a hand of playing cards. Fast on nearly-sorted data.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "sorting",
      "algorithm"
    ]
  },
  {
    "term": "In-place sort",
    "def": "A sort that rearranges the items inside the original array, using only a constant amount of extra memory.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "sorting",
      "memory"
    ]
  },
  {
    "term": "Stable sort",
    "def": "A sort that keeps items with equal keys in their original relative order — important when you sort by one field after another.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "sorting",
      "property"
    ]
  },
  {
    "term": "Merge sort",
    "def": "Split the list in half, sort each half the same way, then merge the two sorted halves. Guaranteed $O(n \\log n)$ and the classic divide-and-conquer example.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "sorting",
      "algorithm"
    ]
  },
  {
    "term": "Merge",
    "def": "The combine step of merge sort: walk two sorted lists in parallel, always taking the smaller front item, until both are empty.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "sorting",
      "algorithm"
    ]
  },
  {
    "term": "Divide and conquer",
    "def": "A strategy that splits a problem into smaller copies of itself, solves those, then combines the results. Merge sort and binary search are both examples.",
    "course": "algorithms-problem-solving",
    "section": "sorting",
    "tags": [
      "method",
      "strategy"
    ]
  },
  {
    "term": "Searching",
    "def": "Looking through a collection for a particular item, or for the position where it belongs.",
    "course": "algorithms-problem-solving",
    "section": "searching",
    "tags": [
      "searching",
      "fundamentals"
    ]
  },
  {
    "term": "Linear search",
    "def": "Check every item from the start until you find the target or run out. Works on any list, sorted or not, but takes $O(n)$ time.",
    "course": "algorithms-problem-solving",
    "section": "searching",
    "tags": [
      "searching",
      "algorithm"
    ]
  },
  {
    "term": "Sentinel",
    "def": "A special value that marks an end or signals a result, such as -1 for not found, or a copy of the target placed at the end of a list so the search loop can skip the bounds check.",
    "course": "algorithms-problem-solving",
    "section": "searching",
    "tags": [
      "searching",
      "technique"
    ]
  },
  {
    "term": "Binary search",
    "def": "Repeatedly halve a sorted range by comparing the target with the middle item. Finds any item in about $\\log_2 n$ steps.",
    "course": "algorithms-problem-solving",
    "section": "searching",
    "tags": [
      "searching",
      "algorithm"
    ]
  },
  {
    "term": "Sorted precondition",
    "def": "The requirement that the data is already in order. Binary search is meaningless without it — this is the most common bug in the algorithm.",
    "course": "algorithms-problem-solving",
    "section": "searching",
    "tags": [
      "searching",
      "correctness"
    ]
  },
  {
    "term": "Midpoint",
    "def": "The index halfway between the low and high ends of the current range, computed as low + (high - low) / 2 to avoid overflow.",
    "course": "algorithms-problem-solving",
    "section": "searching",
    "tags": [
      "searching",
      "technique"
    ]
  },
  {
    "term": "Search space",
    "def": "The set of positions that could still contain the answer. Every good search algorithm shrinks it as fast as it can.",
    "course": "algorithms-problem-solving",
    "section": "searching",
    "tags": [
      "searching",
      "method"
    ]
  },
  {
    "term": "Recursion",
    "def": "A function that solves a problem by calling itself on a smaller version of the same problem.",
    "course": "algorithms-problem-solving",
    "section": "recursion",
    "tags": [
      "recursion",
      "fundamentals"
    ]
  },
  {
    "term": "Base case",
    "def": "The input small enough that the answer is known directly, with no further calls. Without one, recursion never stops.",
    "course": "algorithms-problem-solving",
    "section": "recursion",
    "tags": [
      "recursion",
      "correctness"
    ]
  },
  {
    "term": "Recursive case",
    "def": "The branch that reduces the problem and calls the function again — the step that makes progress toward the base case.",
    "course": "algorithms-problem-solving",
    "section": "recursion",
    "tags": [
      "recursion",
      "structure"
    ]
  },
  {
    "term": "Call stack",
    "def": "The structure that records every function call still in progress, so the machine knows where to return when one finishes.",
    "course": "algorithms-problem-solving",
    "section": "recursion",
    "tags": [
      "recursion",
      "runtime"
    ]
  },
  {
    "term": "Stack frame",
    "def": "The block of memory holding one call's parameters, local variables and return address. Each recursive call adds a frame.",
    "course": "algorithms-problem-solving",
    "section": "recursion",
    "tags": [
      "recursion",
      "runtime"
    ]
  },
  {
    "term": "Stack overflow",
    "def": "The error you get when recursion goes too deep and the call stack runs out of room — usually a missing or unreachable base case.",
    "course": "algorithms-problem-solving",
    "section": "recursion",
    "tags": [
      "recursion",
      "errors"
    ]
  },
  {
    "term": "Tail recursion",
    "def": "A recursive call that is the very last thing the function does, which some languages can turn into a loop to save stack space.",
    "course": "algorithms-problem-solving",
    "section": "recursion",
    "tags": [
      "recursion",
      "optimisation"
    ]
  },
  {
    "term": "Algorithm",
    "def": "A finite, unambiguous sequence of steps that turns an input into an output. It must terminate, and every step must be doable.",
    "course": "algorithms-problem-solving",
    "section": "habits",
    "tags": [
      "fundamentals",
      "method"
    ]
  },
  {
    "term": "Pseudocode",
    "def": "A precise description of an algorithm written in plain language and indentation, with no language syntax to argue about.",
    "course": "algorithms-problem-solving",
    "section": "habits",
    "tags": [
      "method",
      "notation"
    ]
  },
  {
    "term": "Decomposition",
    "def": "Breaking a hard problem into smaller problems you already know how to solve, then solving those.",
    "course": "algorithms-problem-solving",
    "section": "habits",
    "tags": [
      "method",
      "strategy"
    ]
  },
  {
    "term": "Invariant",
    "def": "A statement that is true before and after every step of a loop. It is how you convince yourself an algorithm is correct.",
    "course": "algorithms-problem-solving",
    "section": "habits",
    "tags": [
      "method",
      "correctness"
    ]
  },
  {
    "term": "Trace",
    "def": "Running an algorithm by hand on a small input, writing down the state after each step, to see exactly where it goes wrong.",
    "course": "algorithms-problem-solving",
    "section": "habits",
    "tags": [
      "method",
      "debugging"
    ]
  },
  {
    "term": "Edge case",
    "def": "An input at the boundary of what the algorithm must handle — empty, one item, all equal, already sorted — where bugs hide.",
    "course": "algorithms-problem-solving",
    "section": "habits",
    "tags": [
      "method",
      "testing"
    ]
  },
  {
    "term": "Complexity",
    "def": "How an algorithm's cost grows as the input grows, written with big-O notation such as $O(n)$ or $O(n \\log n)$.",
    "course": "algorithms-problem-solving",
    "section": "together",
    "tags": [
      "analysis",
      "performance"
    ]
  },
  {
    "term": "Big-O notation",
    "def": "A way of describing an algorithm's growth rate while ignoring constants and small inputs — the shape of the curve, not its height.",
    "course": "algorithms-problem-solving",
    "section": "together",
    "tags": [
      "analysis",
      "performance"
    ]
  },
  {
    "term": "Trade-off",
    "def": "The cost you accept to get a benefit — sorting once to make every later search fast is the classic example.",
    "course": "algorithms-problem-solving",
    "section": "together",
    "tags": [
      "method",
      "strategy"
    ]
  },
  {
    "term": "Precomputation",
    "def": "Doing work up front so later queries are cheap. Sorting a list before searching it is precomputation.",
    "course": "algorithms-problem-solving",
    "section": "together",
    "tags": [
      "method",
      "performance"
    ]
  },
  {
    "term": "Time Complexity",
    "def": "How the runtime of an algorithm scales as the size of the input N grows.",
    "course": "big-o-complexity",
    "section": "growth",
    "tags": [
      "complexity",
      "cs"
    ]
  },
  {
    "term": "Step Count",
    "def": "The number of fundamental primitive operations executed by an algorithm as a function of input size.",
    "course": "big-o-complexity",
    "section": "growth",
    "tags": [
      "complexity",
      "algorithms"
    ]
  },
  {
    "term": "Asymptotic Analysis",
    "def": "Evaluating algorithm performance in the limit as input size N approaches infinity.",
    "course": "big-o-complexity",
    "section": "growth",
    "tags": [
      "math",
      "complexity"
    ]
  },
  {
    "term": "Order of Growth",
    "def": "The mathematical rate at which resource consumption increases as input size scales.",
    "course": "big-o-complexity",
    "section": "growth",
    "tags": [
      "complexity",
      "math"
    ]
  },
  {
    "term": "Big O Notation",
    "def": "A mathematical notation for an upper bound on how a function grows, most often applied to an algorithm's worst case.",
    "course": "big-o-complexity",
    "section": "notation",
    "tags": [
      "complexity",
      "math"
    ]
  },
  {
    "term": "Dominant Term",
    "def": "The highest-order mathematical term in a complexity polynomial that outgrows all other terms as N scales.",
    "course": "big-o-complexity",
    "section": "notation",
    "tags": [
      "complexity",
      "math"
    ]
  },
  {
    "term": "Constant Factors",
    "def": "Multiplicative or additive constants dropped in Big O because they do not change the rate of growth.",
    "course": "big-o-complexity",
    "section": "notation",
    "tags": [
      "complexity",
      "algorithms"
    ]
  },
  {
    "term": "O(1) Constant Time",
    "def": "An algorithm whose running time does not grow with input size N.",
    "course": "big-o-complexity",
    "section": "classes",
    "tags": [
      "complexity",
      "classes"
    ]
  },
  {
    "term": "O(log N) Logarithmic Time",
    "def": "An algorithm whose steps scale with the logarithm of N, typically halving the search space each step.",
    "course": "big-o-complexity",
    "section": "classes",
    "tags": [
      "complexity",
      "classes"
    ]
  },
  {
    "term": "O(N) Linear Time",
    "def": "An algorithm whose steps grow in direct proportion to input size N.",
    "course": "big-o-complexity",
    "section": "classes",
    "tags": [
      "complexity",
      "classes"
    ]
  },
  {
    "term": "O(N log N) Linearithmic Time",
    "def": "The best possible worst case for comparison sorting, achieved by merge sort (quicksort reaches it on average).",
    "course": "big-o-complexity",
    "section": "classes",
    "tags": [
      "complexity",
      "classes"
    ]
  },
  {
    "term": "O(N²) Quadratic Time",
    "def": "An algorithm whose work grows with the square of the input size, typically caused by nested loops.",
    "course": "big-o-complexity",
    "section": "classes",
    "tags": [
      "complexity",
      "classes"
    ]
  },
  {
    "term": "O(2^N) Exponential Time",
    "def": "An algorithm whose operations double with each added element, common in naive recursive search.",
    "course": "big-o-complexity",
    "section": "classes",
    "tags": [
      "complexity",
      "classes"
    ]
  },
  {
    "term": "Space Complexity",
    "def": "The amount of working memory an algorithm allocates as a function of input size N.",
    "course": "big-o-complexity",
    "section": "tradeoffs",
    "tags": [
      "complexity",
      "memory"
    ]
  },
  {
    "term": "Time-Space Trade-off",
    "def": "Sacrificing memory (e.g. hash table caches) to achieve faster execution speed, or vice versa.",
    "course": "big-o-complexity",
    "section": "tradeoffs",
    "tags": [
      "architecture",
      "complexity"
    ]
  },
  {
    "term": "Worst-Case Complexity",
    "def": "The maximum number of steps an algorithm can take across any possible input of size N.",
    "course": "big-o-complexity",
    "section": "tradeoffs",
    "tags": [
      "complexity",
      "analysis"
    ]
  },
  {
    "term": "Average-Case Complexity",
    "def": "The expected number of steps executed by an algorithm over an assumed distribution of inputs.",
    "course": "big-o-complexity",
    "section": "tradeoffs",
    "tags": [
      "complexity",
      "probability"
    ]
  },
  {
    "term": "Interpreter",
    "def": "The program that reads your .py file and executes it line by line, top to bottom. Python ships with one called python3.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "tools",
      "fundamentals"
    ]
  },
  {
    "term": "REPL",
    "def": "Read–Eval–Print Loop — the interactive prompt you get by running python3 with no file. It evaluates one expression at a time and shows the result.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "tools",
      "fundamentals"
    ]
  },
  {
    "term": "Expression",
    "def": "Any piece of code that produces a value, like 2 + 3 or len(\"cat\"). The interpreter evaluates it and hands back a result.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "syntax",
      "fundamentals"
    ]
  },
  {
    "term": "Statement",
    "def": "A complete instruction the interpreter carries out, such as an assignment or a print call. Statements do things; expressions produce values.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "syntax",
      "fundamentals"
    ]
  },
  {
    "term": "print()",
    "def": "The built-in function that writes its arguments to standard output. It is how a program shows you what it computed.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "syntax",
      "output"
    ]
  },
  {
    "term": "Comment",
    "def": "Text after a # that Python ignores. Comments explain intent to humans; they are not executed.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "syntax",
      "style"
    ]
  },
  {
    "term": "Variable",
    "def": "A name bound to a value. score = 10 makes score refer to the integer 10 until you rebind it.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "names",
      "fundamentals"
    ]
  },
  {
    "term": "Assignment",
    "def": "The = statement that binds a name to a value. It is not a comparison — it stores the right-hand value under the left-hand name.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "names",
      "syntax"
    ]
  },
  {
    "term": "Identifier",
    "def": "A legal name for a variable, function or module: letters, digits and underscores, not starting with a digit, and case-sensitive.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "names",
      "syntax"
    ]
  },
  {
    "term": "Rebinding",
    "def": "Pointing an existing name at a different value. x = 1 then x = 2 leaves one name and two values, the second now current.",
    "course": "python-fundamentals",
    "section": "syntax",
    "tags": [
      "names",
      "fundamentals"
    ]
  },
  {
    "term": "Type",
    "def": "The kind of value something is — int, float, str, bool, list. The type decides what operations are legal.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "fundamentals"
    ]
  },
  {
    "term": "int",
    "def": "An arbitrary-precision whole number. Python integers never overflow; they grow as large as memory allows.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "numbers"
    ]
  },
  {
    "term": "float",
    "def": "A double-precision floating-point number, stored as IEEE-754 binary. It cannot represent most decimal fractions exactly.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "numbers"
    ]
  },
  {
    "term": "bool",
    "def": "The type with exactly two values, True and False. It is a subtype of int, where True == 1.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "logic"
    ]
  },
  {
    "term": "None",
    "def": "The single value of type NoneType, meaning \"no value here\". Functions that return nothing return None.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "fundamentals"
    ]
  },
  {
    "term": "type()",
    "def": "The built-in that reports a value's type, e.g. type(3.0) is <class 'float'>. Your first debugging tool.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "tools"
    ]
  },
  {
    "term": "Type conversion",
    "def": "Turning a value of one type into another with int(), float() or str(). It copies and reinterprets, it does not mutate.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "conversion"
    ]
  },
  {
    "term": "String",
    "def": "An immutable sequence of Unicode characters, written between quotes. \"cat\" and 'cat' are the same value.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "text"
    ]
  },
  {
    "term": "f-string",
    "def": "A string prefixed with f whose {…} holes are replaced by the values of the expressions inside them.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "text"
    ]
  },
  {
    "term": "Index",
    "def": "The position of an item in a sequence, counted from 0. Negative indices count back from the end, so -1 is the last item.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "sequences",
      "fundamentals"
    ]
  },
  {
    "term": "Slice",
    "def": "A sub-sequence taken with [start:stop]. The start is included and the stop is excluded, so s[0:2] gives two items.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "sequences",
      "syntax"
    ]
  },
  {
    "term": "List",
    "def": "An ordered, mutable sequence written with square brackets. You can change, add and remove items after creating it.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "types",
      "sequences"
    ]
  },
  {
    "term": "Mutation",
    "def": "Changing an object in place, as items.append(4) does. The object keeps its identity; only its contents change.",
    "course": "python-fundamentals",
    "section": "types",
    "tags": [
      "sequences",
      "fundamentals"
    ]
  },
  {
    "term": "Condition",
    "def": "An expression the interpreter evaluates to decide which branch to take. Any value works; truthiness decides the outcome.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "logic",
      "control"
    ]
  },
  {
    "term": "if statement",
    "def": "The construct that runs a block only when its condition is true: if x > 0: followed by an indented block.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "syntax"
    ]
  },
  {
    "term": "elif",
    "def": "A follow-up branch tested only when every earlier condition was false. It lets one chain express several mutually exclusive cases.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "syntax"
    ]
  },
  {
    "term": "else",
    "def": "The final branch of an if chain, run when no earlier condition matched. It takes no condition of its own.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "syntax"
    ]
  },
  {
    "term": "Truthiness",
    "def": "How non-boolean values behave in a condition: 0, 0.0, \"\", [] and None are falsy; almost everything else is truthy.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "logic",
      "control"
    ]
  },
  {
    "term": "Comparison operator",
    "def": "An operator that produces a boolean: ==, !=, <, <=, >, >=. Note == compares, = assigns.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "Boolean operator",
    "def": "and, or and not. They combine conditions and short-circuit: and stops at the first falsy value.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "logic",
      "operators"
    ]
  },
  {
    "term": "for loop",
    "def": "The loop that walks a sequence, binding the loop variable to each item in turn: for item in items:.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "loops"
    ]
  },
  {
    "term": "while loop",
    "def": "The loop that repeats as long as its condition stays true. Use it when you do not know the number of repetitions in advance.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "loops"
    ]
  },
  {
    "term": "range()",
    "def": "The built-in that produces a lazy sequence of integers, commonly used to repeat a block a fixed number of times.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "loops"
    ]
  },
  {
    "term": "Iteration",
    "def": "One pass through the body of a loop. A loop that runs five times performs five iterations.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "loops"
    ]
  },
  {
    "term": "break",
    "def": "The statement that leaves the innermost loop immediately, skipping any remaining iterations and the loop's else clause.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "loops"
    ]
  },
  {
    "term": "continue",
    "def": "The statement that skips the rest of the current iteration and jumps straight to the next one.",
    "course": "python-fundamentals",
    "section": "control",
    "tags": [
      "control",
      "loops"
    ]
  },
  {
    "term": "Function",
    "def": "A named block of code you can call by name, optionally passing values in and getting a value back out.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "fundamentals"
    ]
  },
  {
    "term": "def",
    "def": "The keyword that defines a function: def greet(name): followed by an indented body. Defining does not run the body.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Parameter",
    "def": "A name in a function's definition that receives an argument when the function is called. name in def greet(name) is a parameter.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Argument",
    "def": "The actual value you pass at the call site. In greet(\"Ada\"), the string \"Ada\" is the argument.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "return",
    "def": "The statement that ends a function and hands a value back to the caller. A function with no return gives back None.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Docstring",
    "def": "A string literal as the first line of a function body, describing what the function does. Tools and help() read it.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "style"
    ]
  },
  {
    "term": "Default argument",
    "def": "A parameter value used when the caller omits it: def greet(name=\"world\"). Defaults are evaluated once, at definition time.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Keyword argument",
    "def": "An argument passed by parameter name, as in greet(name=\"Ada\"). It makes call sites readable and order-independent.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "functions",
      "syntax"
    ]
  },
  {
    "term": "Scope",
    "def": "The region of a program where a name is visible. Python resolves names with the LEGB rule: Local, Enclosing, Global, Built-in.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "scope",
      "fundamentals"
    ]
  },
  {
    "term": "Local variable",
    "def": "A name assigned inside a function. It exists only while that call runs and disappears when the function returns.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "scope",
      "functions"
    ]
  },
  {
    "term": "Global variable",
    "def": "A name assigned at the top level of a module. Functions can read it freely but must declare global to rebind it.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "scope",
      "functions"
    ]
  },
  {
    "term": "Mutable default",
    "def": "A default argument that is a list or dict — a classic bug, because the same object is reused across every call that omits it.",
    "course": "python-fundamentals",
    "section": "functions",
    "tags": [
      "scope",
      "pitfalls"
    ]
  },
  {
    "term": "Module",
    "def": "A single .py file whose top-level names other files can import. Every Python file is already a module.",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "fundamentals"
    ]
  },
  {
    "term": "import",
    "def": "The statement that loads a module and binds its name in the current file: import math then math.sqrt(2).",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "syntax"
    ]
  },
  {
    "term": "from … import",
    "def": "A form that binds selected names directly: from math import sqrt lets you call sqrt(2) without the prefix.",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "syntax"
    ]
  },
  {
    "term": "Standard library",
    "def": "The large set of modules that ships with Python — math, random, json, pathlib and hundreds more. No install needed.",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "tools"
    ]
  },
  {
    "term": "Package",
    "def": "A directory of modules, usually with an __init__.py, imported with dotted names like email.message. Packages group related modules.",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "structure"
    ]
  },
  {
    "term": "Namespace",
    "def": "The mapping from names to objects that a module provides. Importing keeps each module's names separate, which prevents collisions.",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "scope"
    ]
  },
  {
    "term": "__name__",
    "def": "A module-level variable holding the module's name. It equals \"__main__\" only when the file is run directly, not imported.",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "idioms"
    ]
  },
  {
    "term": "if __name__ == \"__main__\"",
    "def": "The idiom that guards code so it runs only when the file is executed directly, not when it is imported as a module.",
    "course": "python-fundamentals",
    "section": "modules",
    "tags": [
      "modules",
      "idioms"
    ]
  },
  {
    "term": "PEP 8",
    "def": "The official style guide for Python code: four-space indents, snake_case names, two blank lines around top-level functions and classes.",
    "course": "python-fundamentals",
    "section": "together",
    "tags": [
      "style",
      "conventions"
    ]
  },
  {
    "term": "Indentation",
    "def": "The leading whitespace that defines a block in Python. It is syntax, not decoration — inconsistent indentation is an error.",
    "course": "python-fundamentals",
    "section": "together",
    "tags": [
      "syntax",
      "style"
    ]
  },
  {
    "term": "Traceback",
    "def": "The error report Python prints when a program fails: the exception type, message, and the call stack that led to it.",
    "course": "python-fundamentals",
    "section": "together",
    "tags": [
      "errors",
      "tools"
    ]
  },
  {
    "term": "Exception",
    "def": "An error signalled at runtime, like ValueError or TypeError. Unhandled, it stops the program and prints a traceback.",
    "course": "python-fundamentals",
    "section": "together",
    "tags": [
      "errors",
      "fundamentals"
    ]
  },
  {
    "term": "Immutability",
    "def": "The property of values that cannot change after creation — numbers, strings and tuples. Rebinding a name is not mutation.",
    "course": "python-fundamentals",
    "section": "together",
    "tags": [
      "types",
      "fundamentals"
    ]
  },
  {
    "term": "Module",
    "def": "A single .py file. Its top-level names become attributes of the module object once imported.",
    "course": "python-modules-packages",
    "section": "imports",
    "tags": [
      "imports",
      "basics"
    ]
  },
  {
    "term": "Import statement",
    "def": "The syntax that loads a module, runs its top-level code once, and binds a name in your namespace.",
    "course": "python-modules-packages",
    "section": "imports",
    "tags": [
      "imports",
      "syntax"
    ]
  },
  {
    "term": "from ... import ...",
    "def": "An import form that binds selected names directly instead of the whole module object.",
    "course": "python-modules-packages",
    "section": "imports",
    "tags": [
      "imports",
      "syntax"
    ]
  },
  {
    "term": "Alias (as)",
    "def": "A local rename applied to an imported module or name, usually to shorten or disambiguate it.",
    "course": "python-modules-packages",
    "section": "imports",
    "tags": [
      "imports",
      "syntax"
    ]
  },
  {
    "term": "sys.path",
    "def": "The ordered list of directories Python searches, left to right, when resolving an import.",
    "course": "python-modules-packages",
    "section": "imports",
    "tags": [
      "imports",
      "resolution"
    ]
  },
  {
    "term": "Module cache (sys.modules)",
    "def": "The dictionary of already-imported modules. A second import returns the cached object instead of re-running the file.",
    "course": "python-modules-packages",
    "section": "imports",
    "tags": [
      "imports",
      "resolution"
    ]
  },
  {
    "term": "Package",
    "def": "A directory of modules that Python treats as one importable unit, addressed with dotted names.",
    "course": "python-modules-packages",
    "section": "packages",
    "tags": [
      "packages",
      "structure"
    ]
  },
  {
    "term": "__init__.py",
    "def": "The file that marks a directory as a regular package and runs when the package is first imported.",
    "course": "python-modules-packages",
    "section": "packages",
    "tags": [
      "packages",
      "structure"
    ]
  },
  {
    "term": "Dotted path",
    "def": "The a.b.c notation that walks from a top-level package down to a submodule.",
    "course": "python-modules-packages",
    "section": "packages",
    "tags": [
      "packages",
      "syntax"
    ]
  },
  {
    "term": "Absolute import",
    "def": "An import written from the project root, e.g. from myapp.utils import clean. Unambiguous and preferred.",
    "course": "python-modules-packages",
    "section": "packages",
    "tags": [
      "packages",
      "imports"
    ]
  },
  {
    "term": "Relative import",
    "def": "An import written with leading dots to mean 'sibling or parent inside this package', e.g. from .utils import clean.",
    "course": "python-modules-packages",
    "section": "packages",
    "tags": [
      "packages",
      "imports"
    ]
  },
  {
    "term": "__name__",
    "def": "The string holding the name a module was imported under: its dotted path, or \"__main__\" when run as a script.",
    "course": "python-modules-packages",
    "section": "packages",
    "tags": [
      "packages",
      "runtime"
    ]
  },
  {
    "term": "__main__ guard",
    "def": "The if __name__ == \"__main__\": block that runs code only when the file is executed directly, not when imported.",
    "course": "python-modules-packages",
    "section": "packages",
    "tags": [
      "packages",
      "runtime"
    ]
  },
  {
    "term": "Virtual environment",
    "def": "An isolated directory holding its own interpreter link and site-packages, so projects do not share dependencies.",
    "course": "python-modules-packages",
    "section": "environments",
    "tags": [
      "environments",
      "tooling"
    ]
  },
  {
    "term": "site-packages",
    "def": "The directory inside an environment where installed third-party packages are placed and found.",
    "course": "python-modules-packages",
    "section": "environments",
    "tags": [
      "environments",
      "tooling"
    ]
  },
  {
    "term": "pip",
    "def": "The installer that fetches distributions from an index and unpacks them into the active environment.",
    "course": "python-modules-packages",
    "section": "environments",
    "tags": [
      "environments",
      "tooling"
    ]
  },
  {
    "term": "requirements.txt",
    "def": "A plain list of dependencies, optionally pinned with ==, used to reproduce an environment.",
    "course": "python-modules-packages",
    "section": "environments",
    "tags": [
      "environments",
      "tooling"
    ]
  },
  {
    "term": "Version pin",
    "def": "An exact version constraint such as requests==2.32.3 that makes installs reproducible.",
    "course": "python-modules-packages",
    "section": "environments",
    "tags": [
      "environments",
      "tooling"
    ]
  },
  {
    "term": "Circular import",
    "def": "Two modules importing each other, so one sees a partially initialised module and raises ImportError or AttributeError.",
    "course": "python-modules-packages",
    "section": "together",
    "tags": [
      "together",
      "errors"
    ]
  },
  {
    "term": "Shadowing",
    "def": "A local file whose name matches a standard-library or installed module, silently replacing it on the import path.",
    "course": "python-modules-packages",
    "section": "together",
    "tags": [
      "together",
      "errors"
    ]
  },
  {
    "term": "Star import",
    "def": "from module import *, which dumps every public name into your namespace and hides where names came from.",
    "course": "python-modules-packages",
    "section": "together",
    "tags": [
      "together",
      "errors"
    ]
  },
  {
    "term": "pyproject.toml",
    "def": "The modern project metadata file declaring name, version, dependencies and build backend for a distributable package.",
    "course": "python-modules-packages",
    "section": "together",
    "tags": [
      "together",
      "packaging"
    ]
  },
  {
    "term": "Distribution",
    "def": "A packaged archive (a built wheel or a source sdist) that pip installs, as opposed to the source tree you develop in.",
    "course": "python-modules-packages",
    "section": "together",
    "tags": [
      "together",
      "packaging"
    ]
  },
  {
    "term": "Exception",
    "def": "An object Python creates when something goes wrong at runtime. It carries a type, a message, and a traceback.",
    "course": "python-errors-exceptions",
    "section": "tracebacks",
    "tags": [
      "errors",
      "runtime"
    ]
  },
  {
    "term": "Syntax error",
    "def": "A failure before the program runs at all: Python cannot parse the file, so nothing executes.",
    "course": "python-errors-exceptions",
    "section": "tracebacks",
    "tags": [
      "errors",
      "parsing"
    ]
  },
  {
    "term": "Runtime error",
    "def": "A failure while the program is running, raised as an exception at the exact line that could not complete.",
    "course": "python-errors-exceptions",
    "section": "tracebacks",
    "tags": [
      "errors",
      "runtime"
    ]
  },
  {
    "term": "Traceback",
    "def": "The report Python prints when an exception escapes: the call stack from the entry point down to the failing line.",
    "course": "python-errors-exceptions",
    "section": "tracebacks",
    "tags": [
      "traceback",
      "debugging"
    ]
  },
  {
    "term": "Call stack",
    "def": "The chain of function calls currently in progress. Each frame is one function waiting for the one it called.",
    "course": "python-errors-exceptions",
    "section": "tracebacks",
    "tags": [
      "traceback",
      "runtime"
    ]
  },
  {
    "term": "Frame",
    "def": "One entry in a traceback: a file, a line number, the function name, and the source line that was executing.",
    "course": "python-errors-exceptions",
    "section": "tracebacks",
    "tags": [
      "traceback",
      "runtime"
    ]
  },
  {
    "term": "Exception message",
    "def": "The human-readable text after the exception type on the last line of a traceback, describing what specifically went wrong.",
    "course": "python-errors-exceptions",
    "section": "tracebacks",
    "tags": [
      "traceback",
      "debugging"
    ]
  },
  {
    "term": "try",
    "def": "The block that holds code which might raise. Python watches it and hands control to a matching except if it does.",
    "course": "python-errors-exceptions",
    "section": "catching",
    "tags": [
      "try",
      "syntax"
    ]
  },
  {
    "term": "except",
    "def": "The block that handles a specific exception type. Only the first matching clause runs.",
    "course": "python-errors-exceptions",
    "section": "catching",
    "tags": [
      "except",
      "syntax"
    ]
  },
  {
    "term": "else",
    "def": "An optional block after except that runs only when the try block ran to its end with no exception.",
    "course": "python-errors-exceptions",
    "section": "catching",
    "tags": [
      "else",
      "syntax"
    ]
  },
  {
    "term": "finally",
    "def": "A block that always runs — whether the try succeeded, raised, or returned. Used for cleanup.",
    "course": "python-errors-exceptions",
    "section": "catching",
    "tags": [
      "finally",
      "cleanup"
    ]
  },
  {
    "term": "Bare except",
    "def": "An except: with no type. It catches everything, including KeyboardInterrupt, and hides real bugs.",
    "course": "python-errors-exceptions",
    "section": "catching",
    "tags": [
      "except",
      "antipattern"
    ]
  },
  {
    "term": "Exception chaining",
    "def": "Linking a new exception to the one that caused it with raise ... from ..., so the original cause is not lost.",
    "course": "python-errors-exceptions",
    "section": "catching",
    "tags": [
      "raise",
      "debugging"
    ]
  },
  {
    "term": "Re-raise",
    "def": "Catching an exception, doing something useful, then raising it again with a bare raise so it keeps propagating.",
    "course": "python-errors-exceptions",
    "section": "catching",
    "tags": [
      "raise",
      "except"
    ]
  },
  {
    "term": "raise",
    "def": "The statement that creates an exception and starts it propagating up the call stack.",
    "course": "python-errors-exceptions",
    "section": "raising",
    "tags": [
      "raise",
      "syntax"
    ]
  },
  {
    "term": "Fail fast",
    "def": "Detecting a bad state at the moment it appears and raising immediately, rather than letting it corrupt later work.",
    "course": "python-errors-exceptions",
    "section": "raising",
    "tags": [
      "design",
      "raising"
    ]
  },
  {
    "term": "Guard clause",
    "def": "An early check at the top of a function that raises when its inputs are invalid, keeping the main body clean.",
    "course": "python-errors-exceptions",
    "section": "raising",
    "tags": [
      "design",
      "raising"
    ]
  },
  {
    "term": "Built-in exception",
    "def": "One of Python's ready-made exception types — ValueError, TypeError, KeyError, FileNotFoundError and friends.",
    "course": "python-errors-exceptions",
    "section": "raising",
    "tags": [
      "raise",
      "types"
    ]
  },
  {
    "term": "Custom exception",
    "def": "A class you define, usually subclassing Exception, so callers can catch your failure by name.",
    "course": "python-errors-exceptions",
    "section": "raising",
    "tags": [
      "types",
      "design"
    ]
  },
  {
    "term": "Exception hierarchy",
    "def": "The tree of exception classes rooted at BaseException. Catching a parent catches every descendant.",
    "course": "python-errors-exceptions",
    "section": "raising",
    "tags": [
      "types",
      "design"
    ]
  },
  {
    "term": "Error message",
    "def": "The text a human reads when something fails. A good one names the value, the expectation, and the fix.",
    "course": "python-errors-exceptions",
    "section": "design",
    "tags": [
      "design",
      "messages"
    ]
  },
  {
    "term": "Look before you leap",
    "def": "Checking conditions before acting (if key in d). The alternative is asking forgiveness afterwards.",
    "course": "python-errors-exceptions",
    "section": "design",
    "tags": [
      "design",
      "style"
    ]
  },
  {
    "term": "Easier to ask forgiveness",
    "def": "The EAFP style: just try the operation and catch the exception if it fails. Often shorter, and leaves no gap between the check and the use.",
    "course": "python-errors-exceptions",
    "section": "design",
    "tags": [
      "design",
      "style"
    ]
  },
  {
    "term": "Silent failure",
    "def": "Swallowing an exception with pass so the program continues with wrong data and no warning. Almost always a bug.",
    "course": "python-errors-exceptions",
    "section": "design",
    "tags": [
      "design",
      "antipattern"
    ]
  },
  {
    "term": "Logging",
    "def": "Recording what happened, including the traceback, so a failure can be diagnosed after the fact without a debugger.",
    "course": "python-errors-exceptions",
    "section": "design",
    "tags": [
      "design",
      "observability"
    ]
  },
  {
    "term": "assert",
    "def": "A statement that raises AssertionError if a condition is false. For internal invariants, not user input.",
    "course": "python-errors-exceptions",
    "section": "design",
    "tags": [
      "design",
      "checks"
    ]
  },
  {
    "term": "Error boundary",
    "def": "A single place in a program where exceptions are caught and turned into a clean outcome, so the rest of the code stays simple.",
    "course": "python-errors-exceptions",
    "section": "together",
    "tags": [
      "design",
      "architecture"
    ]
  },
  {
    "term": "Retry",
    "def": "Catching a transient failure and attempting the operation again, usually with a delay and a maximum attempt count.",
    "course": "python-errors-exceptions",
    "section": "together",
    "tags": [
      "design",
      "resilience"
    ]
  },
  {
    "term": "Cleanup",
    "def": "Releasing resources — files, connections, locks — whether the work succeeded or failed. finally and with do this.",
    "course": "python-errors-exceptions",
    "section": "together",
    "tags": [
      "design",
      "resources"
    ]
  },
  {
    "term": "Context manager",
    "def": "An object used with with that guarantees setup and teardown, running cleanup even when an exception escapes.",
    "course": "python-errors-exceptions",
    "section": "together",
    "tags": [
      "design",
      "resources"
    ]
  },
  {
    "term": "File",
    "def": "A named sequence of bytes on disk that a program can open, read and write.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "File handle",
    "def": "The object returned by open() that represents an open connection to a file.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "Mode",
    "def": "The string passed to open() — such as r, w, a, x or b — that decides how the file is used.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "Encoding",
    "def": "The mapping between bytes and characters, such as UTF-8, used when reading text.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "with statement",
    "def": "The block form that closes a file automatically, even if an error occurs.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "Context manager",
    "def": "An object that defines setup and teardown for a with block.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "Path",
    "def": "The address of a file or directory, either absolute or relative to the current directory.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "pathlib",
    "def": "The standard-library module whose Path objects represent filesystem paths.",
    "course": "python-files-json-data",
    "section": "files",
    "tags": [
      "python",
      "files"
    ]
  },
  {
    "term": "JSON",
    "def": "A text format for structured data built from objects, arrays, strings, numbers, booleans and null.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Serialisation",
    "def": "Turning an in-memory object into a storable or transmittable representation.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Deserialisation",
    "def": "Turning stored or transmitted data back into in-memory objects.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "json.dumps / json.loads",
    "def": "The functions that convert between Python objects and JSON strings.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "json.dump / json.load",
    "def": "The functions that read and write JSON directly to a file object.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "CSV",
    "def": "A plain-text format of comma-separated values, one record per row.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "csv module",
    "def": "The standard-library module with reader and writer objects for CSV data.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "DictReader",
    "def": "A csv reader that yields each row as a dictionary keyed by the header row.",
    "course": "python-files-json-data",
    "section": "formats",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Format conversion",
    "def": "Reading data in one format and writing it out in another without losing meaning.",
    "course": "python-files-json-data",
    "section": "together",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Round-trip",
    "def": "Writing data out and reading it back to confirm nothing changed.",
    "course": "python-files-json-data",
    "section": "together",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Malformed data",
    "def": "Input that does not match the expected format, such as a broken JSON file.",
    "course": "python-files-json-data",
    "section": "together",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Validation",
    "def": "Checking that data has the shape and types the program expects before using it.",
    "course": "python-files-json-data",
    "section": "together",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Pipeline",
    "def": "A sequence of steps that reads, transforms and writes data in order.",
    "course": "python-files-json-data",
    "section": "together",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Idempotent",
    "def": "A step that produces the same result whether it runs once or many times.",
    "course": "python-files-json-data",
    "section": "together",
    "tags": [
      "python",
      "data"
    ]
  },
  {
    "term": "Type hint",
    "def": "An annotation that records the intended type of a variable, parameter or return value.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Annotation",
    "def": "The syntax that attaches a type expression to a name, written after a colon.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Static checking",
    "def": "Analysing code for type errors without running it, using the annotations as evidence.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Gradual typing",
    "def": "The property that lets annotated and unannotated code coexist in one program.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Parameter annotation",
    "def": "A type written after a parameter name, describing what the function accepts.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Return annotation",
    "def": "A type written after the arrow, describing what the function returns.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Variable annotation",
    "def": "A type written after a variable name, describing what it will hold.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "None return",
    "def": "The annotation for a function that returns nothing useful, written as -> None.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "int / float / str / bool",
    "def": "The four built-in scalar types used most often in annotations.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Any",
    "def": "The escape hatch type that disables checking for a value.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "object",
    "def": "The type that accepts every value, useful when you truly mean anything.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "NoneType",
    "def": "The type of None, written as None in annotations.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Optional",
    "def": "A shorthand meaning a value of this type or None.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Union",
    "def": "A type meaning any one of several listed types.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Pipe syntax",
    "def": "The modern X | Y form of a union, available from Python 3.10.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Narrowing",
    "def": "The checker's ability to refine a union to one member after a runtime check.",
    "course": "python-type-hints",
    "section": "annotations",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Generic",
    "def": "A type that takes other types as parameters, such as list[int].",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Type parameter",
    "def": "A placeholder that a generic is written over, filled by a type argument such as the int in list[int].",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "list / dict / set / tuple",
    "def": "The built-in collections, each annotated with the type of what it holds.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "TypeVar",
    "def": "A placeholder type used to express that two positions must share the same type.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Type alias",
    "def": "A name given to a type expression so it can be reused and read clearly.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "NewType",
    "def": "A distinct type built from an existing one, so the checker will not confuse them.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Literal",
    "def": "A type restricted to a fixed set of exact values.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "TypedDict",
    "def": "A dictionary type with a fixed set of named keys and value types.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Protocol",
    "def": "A structural type describing the methods an object must have, without inheritance.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Callable",
    "def": "The type of a function value, written with its parameter and return types.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Structural typing",
    "def": "Matching types by the shape of their interface rather than by inheritance.",
    "course": "python-type-hints",
    "section": "generics",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "mypy",
    "def": "A long-established static type checker for Python.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "tooling"
    ]
  },
  {
    "term": "Type error",
    "def": "A mismatch between an annotation and how a value is actually used.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "tooling"
    ]
  },
  {
    "term": "Strict mode",
    "def": "A checker configuration that refuses to silently ignore unannotated code.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "tooling"
    ]
  },
  {
    "term": "Type stub",
    "def": "A .pyi file that declares types for code without changing the code itself.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "tooling"
    ]
  },
  {
    "term": "__annotations__",
    "def": "The dictionary holding a module or function's annotations at runtime.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "get_type_hints",
    "def": "The helper that resolves annotations, including forward references, at runtime.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Forward reference",
    "def": "A reference in an annotation to a name not defined yet; before Python 3.14 it had to be quoted.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "from __future__ import annotations",
    "def": "The import that stores all annotations as strings instead of evaluating them.",
    "course": "python-type-hints",
    "section": "checking",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Runtime validation",
    "def": "Checking types while the program runs, using the annotations as data.",
    "course": "python-type-hints",
    "section": "together",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Type coverage",
    "def": "The proportion of a codebase that carries useful annotations.",
    "course": "python-type-hints",
    "section": "together",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Incremental adoption",
    "def": "Adding annotations to an existing codebase gradually, file by file.",
    "course": "python-type-hints",
    "section": "together",
    "tags": [
      "python",
      "types"
    ]
  },
  {
    "term": "Scientific debugging",
    "def": "A structured process of observing a defect, proposing a falsifiable hypothesis, and testing it with experiments.",
    "course": "debugging-code",
    "section": "mindset",
    "tags": [
      "method",
      "mindset"
    ]
  },
  {
    "term": "Defect",
    "def": "An error in source code logic or data representation that can lead to incorrect state.",
    "course": "debugging-code",
    "section": "mindset",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Infection",
    "def": "Corrupted program state resulting from a defect during program execution.",
    "course": "debugging-code",
    "section": "mindset",
    "tags": [
      "state"
    ]
  },
  {
    "term": "Failure",
    "def": "The visible incorrect behavior or crash that occurs when an infection reaches output.",
    "course": "debugging-code",
    "section": "mindset",
    "tags": [
      "runtime"
    ]
  },
  {
    "term": "Minimal reproduction",
    "def": "The smallest script and simplest input guaranteed to trigger a software failure.",
    "course": "debugging-code",
    "section": "isolation",
    "tags": [
      "testing",
      "technique"
    ]
  },
  {
    "term": "Delta debugging",
    "def": "Systematically halving inputs or configurations to find the minimal difference causing a failure.",
    "course": "debugging-code",
    "section": "isolation",
    "tags": [
      "strategy"
    ]
  },
  {
    "term": "Git bisect",
    "def": "A tool using binary search across commit history to pinpoint which change introduced a bug.",
    "course": "debugging-code",
    "section": "isolation",
    "tags": [
      "tools",
      "git"
    ]
  },
  {
    "term": "Flaky bug",
    "def": "A defect whose symptoms appear intermittently due to timing, concurrency, or uninitialised state.",
    "course": "debugging-code",
    "section": "isolation",
    "tags": [
      "defects"
    ]
  },
  {
    "term": "Traceback",
    "def": "A stack report showing active function calls at the moment an unhandled exception occurred.",
    "course": "debugging-code",
    "section": "inspection",
    "tags": [
      "errors",
      "runtime"
    ]
  },
  {
    "term": "Call stack frame",
    "def": "A memory record holding the local variables and instruction pointer of one function invocation.",
    "course": "debugging-code",
    "section": "inspection",
    "tags": [
      "runtime"
    ]
  },
  {
    "term": "Breakpoint",
    "def": "An intentional pause marker placed in code that halts execution to allow state inspection.",
    "course": "debugging-code",
    "section": "inspection",
    "tags": [
      "debugger",
      "tools"
    ]
  },
  {
    "term": "Watchpoint",
    "def": "A debugger trigger that halts execution whenever a specific memory address or variable changes value.",
    "course": "debugging-code",
    "section": "inspection",
    "tags": [
      "debugger"
    ]
  },
  {
    "term": "Root cause",
    "def": "The underlying fundamental flaw in design or logic that originated the faulty behavior.",
    "course": "debugging-code",
    "section": "resolution",
    "tags": [
      "analysis"
    ]
  },
  {
    "term": "Symptom masking",
    "def": "Modifying code to hide visible errors without addressing the faulty internal condition.",
    "course": "debugging-code",
    "section": "resolution",
    "tags": [
      "anti-pattern"
    ]
  },
  {
    "term": "Regression test",
    "def": "An automated test asserting that an identified defect remains fixed in future releases.",
    "course": "debugging-code",
    "section": "resolution",
    "tags": [
      "testing",
      "prevention"
    ]
  },
  {
    "term": "Post-mortem",
    "def": "A blameless engineering review documenting how a defect happened and how to prevent similar issues.",
    "course": "debugging-code",
    "section": "resolution",
    "tags": [
      "process"
    ]
  },
  {
    "term": "Entry point",
    "def": "The initial function or file where an operating system or server passes control to user code.",
    "course": "reading-code",
    "section": "orientation",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Manifest file",
    "def": "A metadata file (like package.json or pyproject.toml) listing project dependencies, scripts, and configuration.",
    "course": "reading-code",
    "section": "orientation",
    "tags": [
      "project"
    ]
  },
  {
    "term": "Cognitive load",
    "def": "The amount of working memory used while trying to parse and understand complex syntax.",
    "course": "reading-code",
    "section": "orientation",
    "tags": [
      "theory"
    ]
  },
  {
    "term": "Top-down reading",
    "def": "Beginning at high-level architecture before examining granular line-by-line mechanics.",
    "course": "reading-code",
    "section": "orientation",
    "tags": [
      "technique"
    ]
  },
  {
    "term": "Data lifecycle",
    "def": "The sequence of transformations a payload undergoes from ingress, to business logic, to storage.",
    "course": "reading-code",
    "section": "data-flow",
    "tags": [
      "data"
    ]
  },
  {
    "term": "Call hierarchy",
    "def": "The tree structure of caller functions and their downstream callees across files.",
    "course": "reading-code",
    "section": "data-flow",
    "tags": [
      "navigation"
    ]
  },
  {
    "term": "Call site",
    "def": "The exact line of code where a function or method invocation occurs.",
    "course": "reading-code",
    "section": "data-flow",
    "tags": [
      "code"
    ]
  },
  {
    "term": "Seam",
    "def": "A place where you can alter a program's behavior without editing the code in that place.",
    "course": "reading-code",
    "section": "data-flow",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Mental model",
    "def": "An internal conceptual simulation of how software subsystems behave and interact.",
    "course": "reading-code",
    "section": "mental-models",
    "tags": [
      "cognition"
    ]
  },
  {
    "term": "Executable specification",
    "def": "An automated test suite that demonstrates precisely what behavior code is expected to produce.",
    "course": "reading-code",
    "section": "mental-models",
    "tags": [
      "testing"
    ]
  },
  {
    "term": "Skimming",
    "def": "Rapidly scanning code structure, types, and comments to gain broad context without reading every statement.",
    "course": "reading-code",
    "section": "mental-models",
    "tags": [
      "reading"
    ]
  },
  {
    "term": "Deep reading",
    "def": "Meticulous line-by-line analysis of a specific critical function or security algorithm.",
    "course": "reading-code",
    "section": "mental-models",
    "tags": [
      "reading"
    ]
  },
  {
    "term": "Domain model",
    "def": "The collection of classes, entities, and business rules reflecting the real-world problem being solved.",
    "course": "reading-code",
    "section": "conventions",
    "tags": [
      "domain"
    ]
  },
  {
    "term": "Naming convention",
    "def": "A standardized pattern for naming variables, files, and classes that communicates their purpose.",
    "course": "reading-code",
    "section": "conventions",
    "tags": [
      "clean-code"
    ]
  },
  {
    "term": "Spaghetti code",
    "def": "Software with tangled, highly-coupled control flow that resists straightforward linear tracing.",
    "course": "reading-code",
    "section": "conventions",
    "tags": [
      "anti-pattern"
    ]
  },
  {
    "term": "Architecture diagram",
    "def": "A visual schematic depicting services, database connections, and primary communication flows.",
    "course": "reading-code",
    "section": "conventions",
    "tags": [
      "documentation"
    ]
  },
  {
    "term": "Version control",
    "def": "A system that records changes to files over time so you can read, compare, and restore any earlier state.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Commit",
    "def": "A recorded snapshot of the whole project at one moment, together with its metadata and message.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Snapshot",
    "def": "Git's model of a commit: a complete picture of all tracked files, not a list of changes.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Commit message",
    "def": "The human-readable line explaining what a commit changed and why, written in the imperative mood.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "Repository",
    "def": "A folder that Git tracks, identified by the hidden .git directory inside it.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "fundamentals"
    ]
  },
  {
    "term": "git init",
    "def": "The command that turns an ordinary folder into a repository by creating the .git directory.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git add",
    "def": "The command that moves changes from the working tree into the staging area.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git commit",
    "def": "The command that records the staged changes as a new snapshot in the repository.",
    "course": "git-version-control",
    "section": "basics",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "Working tree",
    "def": "The set of files on disk that you actually edit in your editor.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "model"
    ]
  },
  {
    "term": "Staging area",
    "def": "The holding pen of changes chosen for the next commit; also called the index.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "model"
    ]
  },
  {
    "term": "Index",
    "def": "Another name for the staging area — the middle tree between your files and the history.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "model"
    ]
  },
  {
    "term": "Three trees",
    "def": "The working tree, the staging area, and the repository: the three places a change can live.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "model"
    ]
  },
  {
    "term": "git status",
    "def": "The command that reports which tree each of your changes currently lives in.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git diff",
    "def": "The command that compares two states; by default the working tree against the index.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git log",
    "def": "The command that prints the commit history, newest first.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git show",
    "def": "The command that expands a single commit, printing its metadata and its exact changes.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "Commit id",
    "def": "The unique hash derived from a commit's files and metadata, used to refer to that snapshot.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "model"
    ]
  },
  {
    "term": "HEAD",
    "def": "A name for the commit you are currently on — normally the tip of your current branch.",
    "course": "git-version-control",
    "section": "history",
    "tags": [
      "model"
    ]
  },
  {
    "term": "Branch",
    "def": "A movable pointer to a commit; creating one copies no files.",
    "course": "git-version-control",
    "section": "branching",
    "tags": [
      "branching"
    ]
  },
  {
    "term": "git switch",
    "def": "The command that moves you onto another branch; -c creates one first.",
    "course": "git-version-control",
    "section": "branching",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git branch",
    "def": "The command that lists your branches and marks the one you are on.",
    "course": "git-version-control",
    "section": "branching",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "Merge",
    "def": "The act of combining the commits of one branch into another.",
    "course": "git-version-control",
    "section": "branching",
    "tags": [
      "branching"
    ]
  },
  {
    "term": "Fast-forward",
    "def": "A merge that only slides the branch pointer forward because the target had not moved.",
    "course": "git-version-control",
    "section": "branching",
    "tags": [
      "branching"
    ]
  },
  {
    "term": "Merge commit",
    "def": "A commit with two parents that joins two lines of history together.",
    "course": "git-version-control",
    "section": "branching",
    "tags": [
      "branching"
    ]
  },
  {
    "term": "Merge conflict",
    "def": "The state Git enters when both branches changed the same part of a file differently and a human must choose.",
    "course": "git-version-control",
    "section": "branching",
    "tags": [
      "branching"
    ]
  },
  {
    "term": "git restore",
    "def": "The command that discards working-tree edits, or with --staged unstages a file.",
    "course": "git-version-control",
    "section": "recovery",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git revert",
    "def": "The command that undoes an earlier commit by adding a new commit, preserving history.",
    "course": "git-version-control",
    "section": "recovery",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git reset",
    "def": "The command that moves the branch pointer backwards, rewriting history.",
    "course": "git-version-control",
    "section": "recovery",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "Reflog",
    "def": "Git's local record of where HEAD has recently been, used to recover commits you reset away.",
    "course": "git-version-control",
    "section": "recovery",
    "tags": [
      "recovery"
    ]
  },
  {
    "term": "Feature branch",
    "def": "A short-lived branch created to develop one change in isolation from the main line.",
    "course": "git-version-control",
    "section": "together",
    "tags": [
      "workflow"
    ]
  },
  {
    "term": "Remote",
    "def": "Another copy of the same repository, hosted somewhere your team can reach.",
    "course": "git-version-control",
    "section": "together",
    "tags": [
      "workflow"
    ]
  },
  {
    "term": "git push",
    "def": "The command that sends your local commits to a remote repository.",
    "course": "git-version-control",
    "section": "together",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "git pull",
    "def": "The command that fetches commits from a remote and integrates them into your branch.",
    "course": "git-version-control",
    "section": "together",
    "tags": [
      "commands"
    ]
  },
  {
    "term": "Pull request",
    "def": "A request to merge one branch into another, wrapped in a place to review and discuss it.",
    "course": "git-version-control",
    "section": "together",
    "tags": [
      "workflow"
    ]
  },
  {
    "term": "Working directory",
    "def": "The current folder context in which a shell session resolves relative file paths.",
    "course": "command-line-shell",
    "section": "filesystem",
    "tags": [
      "filesystem"
    ]
  },
  {
    "term": "Absolute path",
    "def": "A complete path specification starting from the filesystem root slash.",
    "course": "command-line-shell",
    "section": "filesystem",
    "tags": [
      "filesystem"
    ]
  },
  {
    "term": "Globbing",
    "def": "Shell wildcard expansion patterns such as asterisk or question mark used to match filenames.",
    "course": "command-line-shell",
    "section": "filesystem",
    "tags": [
      "shell"
    ]
  },
  {
    "term": "Symlink",
    "def": "A symbolic link file that acts as a pointer or alias to another filesystem path.",
    "course": "command-line-shell",
    "section": "filesystem",
    "tags": [
      "filesystem"
    ]
  },
  {
    "term": "Standard input",
    "def": "File descriptor 0 (stdin), the default input byte stream received by a process.",
    "course": "command-line-shell",
    "section": "streams",
    "tags": [
      "streams"
    ]
  },
  {
    "term": "Standard output",
    "def": "File descriptor 1 (stdout), the default output byte stream produced by a process.",
    "course": "command-line-shell",
    "section": "streams",
    "tags": [
      "streams"
    ]
  },
  {
    "term": "Standard error",
    "def": "File descriptor 2 (stderr), the diagnostic error stream of a process.",
    "course": "command-line-shell",
    "section": "streams",
    "tags": [
      "streams"
    ]
  },
  {
    "term": "Pipe",
    "def": "A kernel buffer connecting the stdout of one process directly to the stdin of another.",
    "course": "command-line-shell",
    "section": "streams",
    "tags": [
      "pipes"
    ]
  },
  {
    "term": "Process ID",
    "def": "A unique integer (PID) assigned by the operating system kernel to a running program.",
    "course": "command-line-shell",
    "section": "processes",
    "tags": [
      "kernel"
    ]
  },
  {
    "term": "Signal",
    "def": "An asynchronous operating system notification sent to a process to request an action like termination.",
    "course": "command-line-shell",
    "section": "processes",
    "tags": [
      "signals"
    ]
  },
  {
    "term": "File mode",
    "def": "A bitmask specifying read, write, and execute permissions for user, group, and others.",
    "course": "command-line-shell",
    "section": "processes",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Executable bit",
    "def": "The permission flag that grants permission for a file to be executed as a program.",
    "course": "command-line-shell",
    "section": "processes",
    "tags": [
      "permissions"
    ]
  },
  {
    "term": "Environment variable",
    "def": "A key-value pair inherited by child processes that configures runtime behavior.",
    "course": "command-line-shell",
    "section": "environment",
    "tags": [
      "environment"
    ]
  },
  {
    "term": "PATH variable",
    "def": "A colon-separated list of directories searched by the shell to find executable binaries.",
    "course": "command-line-shell",
    "section": "environment",
    "tags": [
      "environment"
    ]
  },
  {
    "term": "Exit code",
    "def": "An integer between 0 and 255 returned by a process upon termination where 0 denotes success.",
    "course": "command-line-shell",
    "section": "environment",
    "tags": [
      "shell"
    ]
  },
  {
    "term": "Shebang",
    "def": "The initial characters #! in a script specifying the interpreter to execute the file.",
    "course": "command-line-shell",
    "section": "environment",
    "tags": [
      "scripting"
    ]
  },
  {
    "term": "Root directory",
    "def": "The top-level folder of a repository containing project metadata, configuration, and source directories.",
    "course": "software-project-structure",
    "section": "anatomy",
    "tags": [
      "structure"
    ]
  },
  {
    "term": "Src layout",
    "def": "A directory structure where application code is nested inside a dedicated src/ folder to avoid import pollution.",
    "course": "software-project-structure",
    "section": "anatomy",
    "tags": [
      "packaging"
    ]
  },
  {
    "term": "Package",
    "def": "A directory of Python modules that can be imported, usually marked by an __init__.py file (namespace packages have none).",
    "course": "software-project-structure",
    "section": "anatomy",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Manifest",
    "def": "A metadata file defining project name, author, dependencies, and build requirements.",
    "course": "software-project-structure",
    "section": "anatomy",
    "tags": [
      "config"
    ]
  },
  {
    "term": "Twelve-Factor App",
    "def": "A methodology for building modern cloud applications that emphasizes strict separation of config from code.",
    "course": "software-project-structure",
    "section": "configuration",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Environment file",
    "def": "A plain-text file (.env) containing key-value pairs loaded into environment variables during local development.",
    "course": "software-project-structure",
    "section": "configuration",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Lockfile",
    "def": "A machine-generated file recording exact dependency versions and cryptographic hashes for reproducible builds.",
    "course": "software-project-structure",
    "section": "configuration",
    "tags": [
      "dependencies"
    ]
  },
  {
    "term": "Virtual environment",
    "def": "An isolated directory tree containing a specific interpreter and independent package dependencies.",
    "course": "software-project-structure",
    "section": "configuration",
    "tags": [
      "environment"
    ]
  },
  {
    "term": "Entry point",
    "def": "The script or callable function configured as the starting execution point of an application or CLI.",
    "course": "software-project-structure",
    "section": "entry-points",
    "tags": [
      "runtime"
    ]
  },
  {
    "term": "Test fixture",
    "def": "A fixed baseline of data or mock objects used to execute automated tests consistently.",
    "course": "software-project-structure",
    "section": "entry-points",
    "tags": [
      "testing"
    ]
  },
  {
    "term": "Integration test",
    "def": "A test verifying that multiple modules, database queries, or external services interact correctly together.",
    "course": "software-project-structure",
    "section": "entry-points",
    "tags": [
      "testing"
    ]
  },
  {
    "term": "Mock",
    "def": "A simulated object that mimics the behavior of a real external dependency in controlled ways.",
    "course": "software-project-structure",
    "section": "entry-points",
    "tags": [
      "testing"
    ]
  },
  {
    "term": "Build artifact",
    "def": "Compiled binaries, bundled assets, or distribution archives generated by build processes.",
    "course": "software-project-structure",
    "section": "hygiene",
    "tags": [
      "build"
    ]
  },
  {
    "term": "Gitignore",
    "def": "A file listing untracked paths git should ignore, such as build artifacts, caches and secrets. It does not untrack files already committed.",
    "course": "software-project-structure",
    "section": "hygiene",
    "tags": [
      "git"
    ]
  },
  {
    "term": "Changelog",
    "def": "A curated, chronologically ordered record of notable changes made in each release of a project.",
    "course": "software-project-structure",
    "section": "hygiene",
    "tags": [
      "documentation"
    ]
  },
  {
    "term": "Onboarding doc",
    "def": "A guide (typically README.md) providing exact prerequisites and commands to run the project from scratch.",
    "course": "software-project-structure",
    "section": "hygiene",
    "tags": [
      "documentation"
    ]
  },
  {
    "term": "Internet Protocol",
    "def": "The foundational layer-3 protocol defining addressing and packet routing across network boundaries.",
    "course": "how-the-internet-works",
    "section": "network-layer",
    "tags": [
      "protocols"
    ]
  },
  {
    "term": "IPv4",
    "def": "A 32-bit numerical IP address format expressed as four dot-separated octets (e.g. 192.168.1.1).",
    "course": "how-the-internet-works",
    "section": "network-layer",
    "tags": [
      "networking"
    ]
  },
  {
    "term": "CIDR notation",
    "def": "A compact notation (e.g. /24) indicating the count of leading bits used for the subnet network prefix.",
    "course": "how-the-internet-works",
    "section": "network-layer",
    "tags": [
      "addressing"
    ]
  },
  {
    "term": "Packet",
    "def": "A formatted unit of network data containing a header with routing metadata and a data payload.",
    "course": "how-the-internet-works",
    "section": "network-layer",
    "tags": [
      "packets"
    ]
  },
  {
    "term": "Packet switching",
    "def": "A communications method grouping data into independent packets routed dynamically across network links.",
    "course": "how-the-internet-works",
    "section": "packet-switching",
    "tags": [
      "networking"
    ]
  },
  {
    "term": "Router",
    "def": "A specialized network device that forwards packets between networks using its routing table.",
    "course": "how-the-internet-works",
    "section": "packet-switching",
    "tags": [
      "hardware"
    ]
  },
  {
    "term": "Latency",
    "def": "The time elapsed for a data packet to travel from origin to destination across network hops.",
    "course": "how-the-internet-works",
    "section": "packet-switching",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Traceroute",
    "def": "A diagnostic tool reporting the list of intermediate router hops traversed by packets to reach a host.",
    "course": "how-the-internet-works",
    "section": "packet-switching",
    "tags": [
      "tools"
    ]
  },
  {
    "term": "Transmission Control Protocol",
    "def": "A connection-oriented transport protocol (TCP) providing reliable, in-order, error-checked delivery.",
    "course": "how-the-internet-works",
    "section": "transport-layer",
    "tags": [
      "protocols"
    ]
  },
  {
    "term": "User Datagram Protocol",
    "def": "A lightweight, connectionless transport protocol (UDP) prioritizing speed over guaranteed delivery.",
    "course": "how-the-internet-works",
    "section": "transport-layer",
    "tags": [
      "protocols"
    ]
  },
  {
    "term": "Three-way handshake",
    "def": "The SYN, SYN-ACK, ACK sequence used to establish a synchronized TCP connection.",
    "course": "how-the-internet-works",
    "section": "transport-layer",
    "tags": [
      "tcp"
    ]
  },
  {
    "term": "Port",
    "def": "A 16-bit numerical identifier (0–65535) multiplexing multiple network services on a single IP address.",
    "course": "how-the-internet-works",
    "section": "transport-layer",
    "tags": [
      "transport"
    ]
  },
  {
    "term": "Socket",
    "def": "The programmatic endpoint of a bidirectional communication channel defined by an IP and port pair.",
    "course": "how-the-internet-works",
    "section": "global-mesh",
    "tags": [
      "sockets"
    ]
  },
  {
    "term": "NAT",
    "def": "Network Address Translation: mapping multiple private local IP addresses to a single public IP address.",
    "course": "how-the-internet-works",
    "section": "global-mesh",
    "tags": [
      "networking"
    ]
  },
  {
    "term": "Submarine cable",
    "def": "Undersea fiber optic cables laid across ocean floors carrying global internet data between continents.",
    "course": "how-the-internet-works",
    "section": "global-mesh",
    "tags": [
      "infrastructure"
    ]
  },
  {
    "term": "Internet Exchange Point",
    "def": "A physical data center (IXP) where autonomous ISPs connect to exchange routing traffic directly.",
    "course": "how-the-internet-works",
    "section": "global-mesh",
    "tags": [
      "infrastructure"
    ]
  },
  {
    "term": "HTTP",
    "def": "Hypertext Transfer Protocol: the application-level protocol powering data communication across the World Wide Web.",
    "course": "http",
    "section": "request-response",
    "tags": [
      "protocols"
    ]
  },
  {
    "term": "Statelessness",
    "def": "A protocol property where each request is processed independently without the server retaining client state between requests.",
    "course": "http",
    "section": "request-response",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Request line",
    "def": "The first line of an HTTP request, containing the method, path, and protocol version (e.g. GET / HTTP/1.1).",
    "course": "http",
    "section": "request-response",
    "tags": [
      "format"
    ]
  },
  {
    "term": "Status line",
    "def": "The first line of an HTTP response, containing the protocol version, numeric status code, and reason phrase.",
    "course": "http",
    "section": "request-response",
    "tags": [
      "format"
    ]
  },
  {
    "term": "Idempotent method",
    "def": "An HTTP method where multiple identical requests have the same intended effect on the server as a single request.",
    "course": "http",
    "section": "methods-status",
    "tags": [
      "methods"
    ]
  },
  {
    "term": "Safe method",
    "def": "An HTTP method (like GET or HEAD) that is read-only by definition: the client does not ask for any change on the server.",
    "course": "http",
    "section": "methods-status",
    "tags": [
      "methods"
    ]
  },
  {
    "term": "2xx Success",
    "def": "HTTP status code family indicating that the client request was successfully received, understood, and accepted.",
    "course": "http",
    "section": "methods-status",
    "tags": [
      "status"
    ]
  },
  {
    "term": "4xx Client Error",
    "def": "HTTP status code family indicating an error caused by the client, such as invalid syntax or missing authentication.",
    "course": "http",
    "section": "methods-status",
    "tags": [
      "status"
    ]
  },
  {
    "term": "HTTP header",
    "def": "A colon-separated key-value metadata field passed before the message body in HTTP requests and responses.",
    "course": "http",
    "section": "headers-payloads",
    "tags": [
      "headers"
    ]
  },
  {
    "term": "MIME type",
    "def": "A standardized two-part identifier (e.g. application/json, text/html) declaring the media format of payload data.",
    "course": "http",
    "section": "headers-payloads",
    "tags": [
      "content"
    ]
  },
  {
    "term": "Content-Length",
    "def": "A header specifying the decimal number of octets (bytes) contained in the message body.",
    "course": "http",
    "section": "headers-payloads",
    "tags": [
      "headers"
    ]
  },
  {
    "term": "Cache-Control",
    "def": "The primary HTTP header defining caching policies, expiration times, and revalidation rules.",
    "course": "http",
    "section": "state-caching",
    "tags": [
      "caching"
    ]
  },
  {
    "term": "ETag",
    "def": "An entity tag identifying a specific version of a resource, used for conditional cache validation.",
    "course": "http",
    "section": "state-caching",
    "tags": [
      "caching"
    ]
  },
  {
    "term": "HTTP cookie",
    "def": "A small piece of data sent by a server via Set-Cookie and stored in the browser to maintain stateful sessions.",
    "course": "http",
    "section": "state-caching",
    "tags": [
      "state"
    ]
  },
  {
    "term": "HttpOnly",
    "def": "A cookie security attribute that blocks JavaScript access, so injected scripts (XSS) cannot read the cookie.",
    "course": "http",
    "section": "state-caching",
    "tags": [
      "security"
    ]
  },
  {
    "term": "DNS",
    "def": "Domain Name System: a globally distributed hierarchical database translating names into IP addresses.",
    "course": "dns-domains-tls",
    "section": "domain-system",
    "tags": [
      "dns"
    ]
  },
  {
    "term": "FQDN",
    "def": "Fully Qualified Domain Name: an absolute domain name specifying its exact location in the DNS tree (e.g. www.example.com.).",
    "course": "dns-domains-tls",
    "section": "domain-system",
    "tags": [
      "dns"
    ]
  },
  {
    "term": "Recursive resolver",
    "def": "A DNS server that performs iterative queries across root, TLD, and authoritative servers on behalf of a client.",
    "course": "dns-domains-tls",
    "section": "domain-system",
    "tags": [
      "dns"
    ]
  },
  {
    "term": "Authoritative nameserver",
    "def": "The designated DNS server holding the original definitive records for a specific domain zone.",
    "course": "dns-domains-tls",
    "section": "domain-system",
    "tags": [
      "dns"
    ]
  },
  {
    "term": "A record",
    "def": "An Address record mapping a domain name directly to an IPv4 32-bit address.",
    "course": "dns-domains-tls",
    "section": "dns-records",
    "tags": [
      "records"
    ]
  },
  {
    "term": "CNAME record",
    "def": "Canonical Name record: an alias mapping one domain name to another domain name.",
    "course": "dns-domains-tls",
    "section": "dns-records",
    "tags": [
      "records"
    ]
  },
  {
    "term": "Time to Live",
    "def": "The duration in seconds (TTL) that a DNS record may be cached before re-querying authoritative servers.",
    "course": "dns-domains-tls",
    "section": "dns-records",
    "tags": [
      "caching"
    ]
  },
  {
    "term": "Zone file",
    "def": "A text file containing the mappings of domain names to IP addresses and resource records for a zone.",
    "course": "dns-domains-tls",
    "section": "dns-records",
    "tags": [
      "dns"
    ]
  },
  {
    "term": "Asymmetric encryption",
    "def": "Cryptography using a mathematically linked public and private key pair for key exchange and digital signatures.",
    "course": "dns-domains-tls",
    "section": "cryptography",
    "tags": [
      "crypto"
    ]
  },
  {
    "term": "Symmetric encryption",
    "def": "High-performance cryptography using a single shared secret key for encrypting and decrypting data.",
    "course": "dns-domains-tls",
    "section": "cryptography",
    "tags": [
      "crypto"
    ]
  },
  {
    "term": "Certificate Authority",
    "def": "A trusted entity (CA) that cryptographically signs and issues digital certificates verifying domain ownership.",
    "course": "dns-domains-tls",
    "section": "cryptography",
    "tags": [
      "security"
    ]
  },
  {
    "term": "X.509 Certificate",
    "def": "The international standard format for public key certificates binding public keys to identities.",
    "course": "dns-domains-tls",
    "section": "cryptography",
    "tags": [
      "certificates"
    ]
  },
  {
    "term": "TLS",
    "def": "Transport Layer Security: cryptographic protocol providing confidentiality, integrity, and authentication over TCP.",
    "course": "dns-domains-tls",
    "section": "tls-handshake",
    "tags": [
      "security"
    ]
  },
  {
    "term": "TLS Handshake",
    "def": "The initial negotiation where client and server verify identity and establish symmetric encryption keys.",
    "course": "dns-domains-tls",
    "section": "tls-handshake",
    "tags": [
      "tls"
    ]
  },
  {
    "term": "HSTS",
    "def": "HTTP Strict Transport Security: a header instructing browsers to automatically upgrade all requests to HTTPS.",
    "course": "dns-domains-tls",
    "section": "tls-handshake",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Mixed content",
    "def": "A security warning occurring when an HTTPS web page loads subresources (images, scripts) over insecure HTTP.",
    "course": "dns-domains-tls",
    "section": "tls-handshake",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Semantic HTML",
    "def": "The practice of using HTML tags that reinforce the structural meaning of content rather than merely its presentation.",
    "course": "html-dom",
    "section": "markup",
    "tags": [
      "semantics"
    ]
  },
  {
    "term": "Landmark element",
    "def": "Major structural HTML5 tags (main, nav, header, footer, aside) recognized by screen readers for navigation.",
    "course": "html-dom",
    "section": "markup",
    "tags": [
      "a11y"
    ]
  },
  {
    "term": "Void element",
    "def": "An element (like img, input, br, hr) that cannot have children and never uses a closing tag.",
    "course": "html-dom",
    "section": "markup",
    "tags": [
      "syntax"
    ]
  },
  {
    "term": "Attribute",
    "def": "A key-value pair placed inside an opening tag providing metadata or configuration to the element.",
    "course": "html-dom",
    "section": "markup",
    "tags": [
      "syntax"
    ]
  },
  {
    "term": "DOM",
    "def": "Document Object Model: a live in-memory tree representation of an HTML document created by the browser.",
    "course": "html-dom",
    "section": "dom-tree",
    "tags": [
      "dom"
    ]
  },
  {
    "term": "Node",
    "def": "The generic base interface for all objects in the DOM tree, including elements, text chunks, and comments.",
    "course": "html-dom",
    "section": "dom-tree",
    "tags": [
      "dom"
    ]
  },
  {
    "term": "Element",
    "def": "A specific node type corresponding to an HTML tag, possessing attributes, tag names, and child elements.",
    "course": "html-dom",
    "section": "dom-tree",
    "tags": [
      "dom"
    ]
  },
  {
    "term": "DOM parsing",
    "def": "The process where a browser tokenizes raw HTML markup bytes into tokens and constructs tree nodes.",
    "course": "html-dom",
    "section": "dom-tree",
    "tags": [
      "browser"
    ]
  },
  {
    "term": "Form element",
    "def": "An interactive document section (<form>) collecting user inputs and submitting them to a server.",
    "course": "html-dom",
    "section": "forms-inputs",
    "tags": [
      "forms"
    ]
  },
  {
    "term": "Label association",
    "def": "Linking an input to a <label> using matching for and id attributes for accessibility and touch targets.",
    "course": "html-dom",
    "section": "forms-inputs",
    "tags": [
      "a11y",
      "forms"
    ]
  },
  {
    "term": "Client validation",
    "def": "Browser-enforced constraints (required, type=email, pattern) checked before form submission.",
    "course": "html-dom",
    "section": "forms-inputs",
    "tags": [
      "forms"
    ]
  },
  {
    "term": "Responsive image",
    "def": "An image implementation (<picture> or srcset) serving image files suited to the screen size, pixel density or layout.",
    "course": "html-dom",
    "section": "forms-inputs",
    "tags": [
      "media"
    ]
  },
  {
    "term": "Accessibility tree",
    "def": "A specialized tree generated by browsers from the DOM exposing names, roles, and states to screen readers.",
    "course": "html-dom",
    "section": "accessibility",
    "tags": [
      "a11y"
    ]
  },
  {
    "term": "ARIA",
    "def": "Accessible Rich Internet Applications: a W3C specification of attributes that enhance accessibility semantics.",
    "course": "html-dom",
    "section": "accessibility",
    "tags": [
      "aria"
    ]
  },
  {
    "term": "Keyboard focus",
    "def": "The active state indicating which interactive element currently receives keyboard input events.",
    "course": "html-dom",
    "section": "accessibility",
    "tags": [
      "a11y"
    ]
  },
  {
    "term": "DevTools Elements panel",
    "def": "An interactive browser tool for inspecting, modifying, and debugging live DOM nodes and styles.",
    "course": "html-dom",
    "section": "accessibility",
    "tags": [
      "tools"
    ]
  },
  {
    "term": "Box model",
    "def": "How the browser draws every element: content in the middle, then padding, border and margin around it.",
    "course": "css-layout",
    "section": "box-model",
    "tags": [
      "box-model"
    ]
  },
  {
    "term": "Margin collapsing",
    "def": "When a bottom margin meets a top margin, you get the larger of the two, not the sum.",
    "course": "css-layout",
    "section": "box-model",
    "tags": [
      "layout"
    ]
  },
  {
    "term": "border-box",
    "def": "A value of box-sizing. The width you write then includes the padding and the border.",
    "course": "css-layout",
    "section": "box-model",
    "tags": [
      "sizing"
    ]
  },
  {
    "term": "Normal flow",
    "def": "How the browser places elements without layout CSS: blocks under each other, inline elements in the line of text.",
    "course": "css-layout",
    "section": "box-model",
    "tags": [
      "flow"
    ]
  },
  {
    "term": "Inline-block",
    "def": "A display value for a box that sits in the line of text like a word, but obeys width, height and padding.",
    "course": "css-layout",
    "section": "flow-position",
    "tags": [
      "display"
    ]
  },
  {
    "term": "Containing block",
    "def": "The box that an element's position and percentage sizes are measured from. For position: absolute it is the nearest positioned ancestor.",
    "course": "css-layout",
    "section": "flow-position",
    "tags": [
      "positioning"
    ]
  },
  {
    "term": "Sticky positioning",
    "def": "The element scrolls with the page until it reaches the edge you name, such as top: 0, and then stays there.",
    "course": "css-layout",
    "section": "flow-position",
    "tags": [
      "positioning"
    ]
  },
  {
    "term": "Stacking context",
    "def": "A group of elements that are in front of or behind the rest of the page together. z-index is compared only inside the group.",
    "course": "css-layout",
    "section": "flow-position",
    "tags": [
      "z-index"
    ]
  },
  {
    "term": "Flexbox",
    "def": "A way to lay out the children of one element in a line, and to share out the space between them. Switched on with display: flex.",
    "course": "css-layout",
    "section": "modern-layout",
    "tags": [
      "flexbox"
    ]
  },
  {
    "term": "Main axis",
    "def": "The direction flex items run in, set by flex-direction. justify-content places items along it.",
    "course": "css-layout",
    "section": "modern-layout",
    "tags": [
      "flexbox"
    ]
  },
  {
    "term": "Cross axis",
    "def": "The direction across the main axis. align-items places items along it.",
    "course": "css-layout",
    "section": "modern-layout",
    "tags": [
      "flexbox"
    ]
  },
  {
    "term": "CSS Grid",
    "def": "A way to lay out the children of one element in rows and columns that you define. Switched on with display: grid.",
    "course": "css-layout",
    "section": "modern-layout",
    "tags": [
      "grid"
    ]
  },
  {
    "term": "Fractional unit (fr)",
    "def": "One share of the space left in a grid after the gaps and any fixed sizes.",
    "course": "css-layout",
    "section": "modern-layout",
    "tags": [
      "grid"
    ]
  },
  {
    "term": "Media query",
    "def": "CSS rules that count only when something is true, such as the window being at least 600px wide.",
    "course": "css-layout",
    "section": "responsive-design",
    "tags": [
      "responsive"
    ]
  },
  {
    "term": "Breakpoint",
    "def": "The window width at which the layout changes.",
    "course": "css-layout",
    "section": "responsive-design",
    "tags": [
      "responsive"
    ]
  },
  {
    "term": "Fluid typography",
    "def": "Text that grows with the window between a smallest and a largest size, usually written with clamp().",
    "course": "css-layout",
    "section": "responsive-design",
    "tags": [
      "typography"
    ]
  },
  {
    "term": "Horizontal overflow",
    "def": "Something is wider than the window, so the page scrolls sideways.",
    "course": "css-layout",
    "section": "responsive-design",
    "tags": [
      "debugging"
    ]
  },
  {
    "term": "Styles pane",
    "def": "The part of Chrome's tools that lists the CSS rules an element gets, and marks the ones that do not work.",
    "course": "css-layout",
    "section": "responsive-design",
    "tags": [
      "tools"
    ]
  },
  {
    "term": "Primitive value",
    "def": "An immutable data value represented directly at the lowest level of the language (e.g. number, string, boolean).",
    "course": "javascript-fundamentals",
    "section": "types-vars",
    "tags": [
      "types"
    ]
  },
  {
    "term": "Temporal Dead Zone",
    "def": "The state between entering scope and variable declaration where let and const variables cannot be accessed.",
    "course": "javascript-fundamentals",
    "section": "types-vars",
    "tags": [
      "scope"
    ]
  },
  {
    "term": "Strict equality",
    "def": "The === operator, comparing both type and value without performing implicit type coercion.",
    "course": "javascript-fundamentals",
    "section": "types-vars",
    "tags": [
      "operators"
    ]
  },
  {
    "term": "Type coercion",
    "def": "The automatic or implicit conversion of values from one data type to another during operations.",
    "course": "javascript-fundamentals",
    "section": "types-vars",
    "tags": [
      "types"
    ]
  },
  {
    "term": "Lexical scope",
    "def": "Scope resolution determined by the physical location of variable declarations in the source code.",
    "course": "javascript-fundamentals",
    "section": "functions-scope",
    "tags": [
      "scope"
    ]
  },
  {
    "term": "Closure",
    "def": "The combination of a function bundled together with references to its surrounding lexical environment.",
    "course": "javascript-fundamentals",
    "section": "functions-scope",
    "tags": [
      "closures"
    ]
  },
  {
    "term": "Arrow function",
    "def": "A compact function syntax (=>) that does not bind its own this, arguments, or super.",
    "course": "javascript-fundamentals",
    "section": "functions-scope",
    "tags": [
      "functions"
    ]
  },
  {
    "term": "Higher-order function",
    "def": "A function that accepts another function as an argument, returns a function, or both.",
    "course": "javascript-fundamentals",
    "section": "functions-scope",
    "tags": [
      "functions"
    ]
  },
  {
    "term": "Reference type",
    "def": "Objects, arrays and functions: variables hold a reference, so assigning or passing one shares the same object.",
    "course": "javascript-fundamentals",
    "section": "objects-arrays",
    "tags": [
      "objects"
    ]
  },
  {
    "term": "Shallow copy",
    "def": "A copy of an object where top-level properties are duplicated, but nested objects remain shared references.",
    "course": "javascript-fundamentals",
    "section": "objects-arrays",
    "tags": [
      "memory"
    ]
  },
  {
    "term": "Pure function",
    "def": "A function that always produces the same output for the same input and causes zero observable side effects.",
    "course": "javascript-fundamentals",
    "section": "objects-arrays",
    "tags": [
      "functional"
    ]
  },
  {
    "term": "Reduce method",
    "def": "An array method executing a reducer callback over all items to accumulate them into a single result value.",
    "course": "javascript-fundamentals",
    "section": "objects-arrays",
    "tags": [
      "arrays"
    ]
  },
  {
    "term": "Destructuring",
    "def": "A syntax enabling the unpacking of values from arrays or properties from objects into distinct variables.",
    "course": "javascript-fundamentals",
    "section": "modern-js",
    "tags": [
      "syntax"
    ]
  },
  {
    "term": "Spread operator",
    "def": "The syntax (...) that expands an iterable (such as an array) into elements, or an object's own properties into another object.",
    "course": "javascript-fundamentals",
    "section": "modern-js",
    "tags": [
      "syntax"
    ]
  },
  {
    "term": "ES Module",
    "def": "The official standard JavaScript module system using import and export statements.",
    "course": "javascript-fundamentals",
    "section": "modern-js",
    "tags": [
      "modules"
    ]
  },
  {
    "term": "Default export",
    "def": "The primary export of a module imported without curly braces (e.g. import App from './App.js').",
    "course": "javascript-fundamentals",
    "section": "modern-js",
    "tags": [
      "modules"
    ]
  },
  {
    "term": "Call stack",
    "def": "The LIFO execution stack in JavaScript tracking the active function frames.",
    "course": "browser-events-async",
    "section": "event-loop",
    "tags": [
      "runtime"
    ]
  },
  {
    "term": "Event loop",
    "def": "The coordination loop monitoring the call stack and dispatching tasks from queues.",
    "course": "browser-events-async",
    "section": "event-loop",
    "tags": [
      "async"
    ]
  },
  {
    "term": "Macrotask",
    "def": "A task scheduled by setTimeout, setInterval, or I/O queued in the task queue.",
    "course": "browser-events-async",
    "section": "event-loop",
    "tags": [
      "async"
    ]
  },
  {
    "term": "Microtask",
    "def": "A high-priority asynchronous job (Promise callback) executed immediately when the call stack clears.",
    "course": "browser-events-async",
    "section": "event-loop",
    "tags": [
      "async"
    ]
  },
  {
    "term": "Event bubbling",
    "def": "The event propagation phase where an event triggers handlers on target and ascends ancestor nodes.",
    "course": "browser-events-async",
    "section": "dom-events",
    "tags": [
      "events"
    ]
  },
  {
    "term": "Event capturing",
    "def": "The initial event propagation phase descending from window down to the target node.",
    "course": "browser-events-async",
    "section": "dom-events",
    "tags": [
      "events"
    ]
  },
  {
    "term": "Event delegation",
    "def": "A pattern attaching a single listener to a parent element to handle events for all children.",
    "course": "browser-events-async",
    "section": "dom-events",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "preventDefault",
    "def": "A method canceling the default browser action associated with an event.",
    "course": "browser-events-async",
    "section": "dom-events",
    "tags": [
      "events"
    ]
  },
  {
    "term": "Promise",
    "def": "An object representing the eventual completion or failure of an asynchronous operation.",
    "course": "browser-events-async",
    "section": "promises",
    "tags": [
      "promises"
    ]
  },
  {
    "term": "Pending state",
    "def": "The initial state of a promise before it is either fulfilled or rejected.",
    "course": "browser-events-async",
    "section": "promises",
    "tags": [
      "promises"
    ]
  },
  {
    "term": "Fulfilled state",
    "def": "The state of a promise whose asynchronous operation succeeded.",
    "course": "browser-events-async",
    "section": "promises",
    "tags": [
      "promises"
    ]
  },
  {
    "term": "Rejected state",
    "def": "The failure state of a promise of an asynchronous operation that did not succeed.",
    "course": "browser-events-async",
    "section": "promises",
    "tags": [
      "promises"
    ]
  },
  {
    "term": "async function",
    "def": "The keyword that declares a function which can use await and always returns a Promise.",
    "course": "browser-events-async",
    "section": "async-await",
    "tags": [
      "async"
    ]
  },
  {
    "term": "await keyword",
    "def": "An operator pausing async function execution until a Promise resolves or rejects.",
    "course": "browser-events-async",
    "section": "async-await",
    "tags": [
      "async"
    ]
  },
  {
    "term": "Promise.all",
    "def": "A combinator resolving when all input promises fulfill, or rejecting as soon as one rejects.",
    "course": "browser-events-async",
    "section": "async-await",
    "tags": [
      "promises"
    ]
  },
  {
    "term": "AbortController",
    "def": "A standard web API controller allowing cancellation of fetch calls and other asynchronous work.",
    "course": "browser-events-async",
    "section": "async-await",
    "tags": [
      "cancellation"
    ]
  },
  {
    "term": "REST",
    "def": "Representational State Transfer: an architectural style for distributed hypermedia systems based on resource abstractions.",
    "course": "rest-apis-json",
    "section": "rest-foundations",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Resource",
    "def": "Any named concept that can be identified, addressed, and manipulated via a URI (e.g. user, order, invoice).",
    "course": "rest-apis-json",
    "section": "rest-foundations",
    "tags": [
      "resources"
    ]
  },
  {
    "term": "Uniform interface",
    "def": "The core REST constraint mandating standardized resource identification, representations, and self-descriptive messages.",
    "course": "rest-apis-json",
    "section": "rest-foundations",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Collection URI",
    "def": "A pluralized endpoint representing a set of resources (e.g. /api/users).",
    "course": "rest-apis-json",
    "section": "rest-foundations",
    "tags": [
      "uri"
    ]
  },
  {
    "term": "JSON",
    "def": "JavaScript Object Notation: a lightweight, text-based, language-independent data interchange format.",
    "course": "rest-apis-json",
    "section": "json-data",
    "tags": [
      "json"
    ]
  },
  {
    "term": "Serialization",
    "def": "The process of converting in-memory data structures into a string format (like JSON) for storage or transmission.",
    "course": "rest-apis-json",
    "section": "json-data",
    "tags": [
      "data"
    ]
  },
  {
    "term": "application/json",
    "def": "The standard IANA MIME media type declaring that an HTTP payload contains JSON formatted text.",
    "course": "rest-apis-json",
    "section": "json-data",
    "tags": [
      "mime"
    ]
  },
  {
    "term": "Idempotency key",
    "def": "A unique client-generated token attached to POST requests allowing safe deduplication and retries.",
    "course": "rest-apis-json",
    "section": "json-data",
    "tags": [
      "api"
    ]
  },
  {
    "term": "Problem Details",
    "def": "RFC 9457 (which replaced RFC 7807) JSON format providing structured machine-readable error details.",
    "course": "rest-apis-json",
    "section": "api-patterns",
    "tags": [
      "errors"
    ]
  },
  {
    "term": "Cursor pagination",
    "def": "A pagination technique using an opaque pointer to a record rather than an offset index for stable querying.",
    "course": "rest-apis-json",
    "section": "api-patterns",
    "tags": [
      "pagination"
    ]
  },
  {
    "term": "Rate limiting",
    "def": "A server policy restricting the number of API requests a client can make within a specified time window.",
    "course": "rest-apis-json",
    "section": "api-patterns",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Sub-resource",
    "def": "A resource existing only within the context of a parent resource (e.g. /users/1/orders).",
    "course": "rest-apis-json",
    "section": "api-patterns",
    "tags": [
      "uri"
    ]
  },
  {
    "term": "API versioning",
    "def": "The practice of managing non-backwards-compatible changes to an API contract across service updates.",
    "course": "rest-apis-json",
    "section": "versioning-docs",
    "tags": [
      "evolution"
    ]
  },
  {
    "term": "Breaking change",
    "def": "A modification to an API endpoint, field, or behavior that breaks existing client integrations.",
    "course": "rest-apis-json",
    "section": "versioning-docs",
    "tags": [
      "design"
    ]
  },
  {
    "term": "OpenAPI",
    "def": "A standardized, vendor-neutral specification format for describing and documenting RESTful APIs.",
    "course": "rest-apis-json",
    "section": "versioning-docs",
    "tags": [
      "docs"
    ]
  },
  {
    "term": "Authentication",
    "def": "The process of verifying that an entity is who they claim to be (AuthN: 'Who are you?').",
    "course": "authentication-sessions",
    "section": "identity-passwords",
    "tags": [
      "auth"
    ]
  },
  {
    "term": "Authorization",
    "def": "The process of verifying whether an authenticated entity has permission to perform an action (AuthZ).",
    "course": "authentication-sessions",
    "section": "identity-passwords",
    "tags": [
      "auth"
    ]
  },
  {
    "term": "Salt",
    "def": "A unique random value added to passwords before hashing to defeat precomputed rainbow table attacks.",
    "course": "authentication-sessions",
    "section": "identity-passwords",
    "tags": [
      "crypto"
    ]
  },
  {
    "term": "bcrypt",
    "def": "A slow, adaptive password hashing function designed to resist brute-force cracking. It is not memory-hard in the way Argon2id is.",
    "course": "authentication-sessions",
    "section": "identity-passwords",
    "tags": [
      "crypto"
    ]
  },
  {
    "term": "Session identifier",
    "def": "A high-entropy random token stored in an HTTP cookie matching a session record in a server database.",
    "course": "authentication-sessions",
    "section": "stateful-sessions",
    "tags": [
      "sessions"
    ]
  },
  {
    "term": "Session store",
    "def": "A high-speed fast-access database (often Redis or Memcached) storing active session states.",
    "course": "authentication-sessions",
    "section": "stateful-sessions",
    "tags": [
      "sessions"
    ]
  },
  {
    "term": "Session hijacking",
    "def": "An attack where an adversary steals a valid session ID to impersonate an authenticated user.",
    "course": "authentication-sessions",
    "section": "stateful-sessions",
    "tags": [
      "security"
    ]
  },
  {
    "term": "CSRF",
    "def": "Cross-Site Request Forgery: an attack forcing an authenticated browser to submit unwanted actions to a trusted site.",
    "course": "authentication-sessions",
    "section": "stateful-sessions",
    "tags": [
      "security"
    ]
  },
  {
    "term": "JSON Web Token",
    "def": "A compact, URL-safe means of representing claims (JWT) between two parties, usually signed (and sometimes encrypted).",
    "course": "authentication-sessions",
    "section": "stateless-tokens",
    "tags": [
      "jwt"
    ]
  },
  {
    "term": "Claims",
    "def": "Key-value assertions (like sub, exp, role) encoded in the JSON payload of a JWT.",
    "course": "authentication-sessions",
    "section": "stateless-tokens",
    "tags": [
      "jwt"
    ]
  },
  {
    "term": "Access token",
    "def": "A short-lived credential used by an application to access an API on behalf of a user.",
    "course": "authentication-sessions",
    "section": "stateless-tokens",
    "tags": [
      "tokens"
    ]
  },
  {
    "term": "Refresh token",
    "def": "A long-lived credential used to obtain a new access token when the current access token expires.",
    "course": "authentication-sessions",
    "section": "stateless-tokens",
    "tags": [
      "tokens"
    ]
  },
  {
    "term": "OAuth 2.0",
    "def": "An open standard authorization framework enabling third-party applications to access user data without passwords.",
    "course": "authentication-sessions",
    "section": "federated-auth",
    "tags": [
      "oauth"
    ]
  },
  {
    "term": "PKCE",
    "def": "Proof Key for Code Exchange: an extension preventing authorization code interception attacks on public clients.",
    "course": "authentication-sessions",
    "section": "federated-auth",
    "tags": [
      "oauth"
    ]
  },
  {
    "term": "OpenID Connect",
    "def": "An identity layer (OIDC) on top of OAuth 2.0 providing standardized user identity tokens (ID tokens).",
    "course": "authentication-sessions",
    "section": "federated-auth",
    "tags": [
      "auth"
    ]
  },
  {
    "term": "MFA",
    "def": "Multi-Factor Authentication: requiring two or more distinct verification factors before granting access.",
    "course": "authentication-sessions",
    "section": "federated-auth",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Same-origin policy",
    "def": "A critical browser security model restricting scripts on one origin from accessing data from another origin.",
    "course": "frontend-backend",
    "section": "network-boundary",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Origin",
    "def": "The combination of URI scheme (protocol), host domain, and port number (e.g. https://example.com:443).",
    "course": "frontend-backend",
    "section": "network-boundary",
    "tags": [
      "web"
    ]
  },
  {
    "term": "CORS preflight",
    "def": "An automatic HTTP OPTIONS request sent by the browser to verify cross-origin permissions before the main request.",
    "course": "frontend-backend",
    "section": "network-boundary",
    "tags": [
      "cors"
    ]
  },
  {
    "term": "Access-Control-Allow-Origin",
    "def": "The server response header designating which client origins are permitted to read the response.",
    "course": "frontend-backend",
    "section": "network-boundary",
    "tags": [
      "cors"
    ]
  },
  {
    "term": "UI state machine",
    "def": "A pattern modeling component states explicitly as idle, loading, success, or error without boolean flags.",
    "course": "frontend-backend",
    "section": "ui-states",
    "tags": [
      "ui"
    ]
  },
  {
    "term": "Empty state",
    "def": "The visual design presented to a user when a successful query returns zero items.",
    "course": "frontend-backend",
    "section": "ui-states",
    "tags": [
      "ux"
    ]
  },
  {
    "term": "Optimistic update",
    "def": "Updating the user interface immediately before the server network confirmation arrives.",
    "course": "frontend-backend",
    "section": "ui-states",
    "tags": [
      "ux"
    ]
  },
  {
    "term": "Rollback",
    "def": "Reverting an optimistic UI change back to its prior state when the underlying network call fails.",
    "course": "frontend-backend",
    "section": "ui-states",
    "tags": [
      "resilience"
    ]
  },
  {
    "term": "Network race condition",
    "def": "A bug where responses to multiple requests arrive out of order, displaying stale data.",
    "course": "frontend-backend",
    "section": "race-conditions",
    "tags": [
      "concurrency"
    ]
  },
  {
    "term": "Debounce",
    "def": "A rate-limiting technique delaying function execution until a specified idle duration has passed without new events.",
    "course": "frontend-backend",
    "section": "race-conditions",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Throttle",
    "def": "Enforcing a maximum execution frequency on a function over time, regardless of event frequency.",
    "course": "frontend-backend",
    "section": "race-conditions",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Stale-While-Revalidate",
    "def": "A caching strategy serving cached data immediately while fetching fresh data in the background.",
    "course": "frontend-backend",
    "section": "race-conditions",
    "tags": [
      "caching"
    ]
  },
  {
    "term": "Server-Sent Events",
    "def": "A standard browser protocol (SSE) enabling a server to stream unilateral text events to clients over HTTP.",
    "course": "frontend-backend",
    "section": "real-time",
    "tags": [
      "real-time"
    ]
  },
  {
    "term": "WebSocket",
    "def": "A bidirectional, full-duplex persistent communication channel established over a single TCP socket.",
    "course": "frontend-backend",
    "section": "real-time",
    "tags": [
      "websockets"
    ]
  },
  {
    "term": "Long polling",
    "def": "A technique where a server holds an HTTP request open until new data is ready before responding.",
    "course": "frontend-backend",
    "section": "real-time",
    "tags": [
      "real-time"
    ]
  },
  {
    "term": "Offline queue",
    "def": "A client storage buffer holding user actions locally to sync when internet connectivity restores.",
    "course": "frontend-backend",
    "section": "real-time",
    "tags": [
      "offline"
    ]
  },
  {
    "term": "Relational model",
    "def": "The idea of keeping data in tables that store each fact once and point to each other with keys. The software that does this is called an RDBMS, a relational database management system.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "rdbms"
    ]
  },
  {
    "term": "Table",
    "def": "A set of rows about one kind of thing, such as users. Every row has the same columns.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "database"
    ]
  },
  {
    "term": "Row",
    "def": "One of the things a table holds, such as one user or one order.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "database"
    ]
  },
  {
    "term": "Column",
    "def": "One fact that a table keeps about each of its rows, such as the country of a user.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "database"
    ]
  },
  {
    "term": "Primary key",
    "def": "The column that says which row you mean. No two rows have the same value in it. It can also be several columns together.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "keys"
    ]
  },
  {
    "term": "Query",
    "def": "A question you ask a database, written in SQL.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "sql"
    ]
  },
  {
    "term": "Declarative",
    "def": "Saying what result you want, and leaving the steps to the computer. SQL works this way.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "sql"
    ]
  },
  {
    "term": "Query planner",
    "def": "The part of a database that chooses how to find the rows a query asks for.",
    "course": "sql-relational-databases",
    "section": "aggregations",
    "tags": [
      "engine"
    ]
  },
  {
    "term": "Constraint",
    "def": "A rule in the table that the database checks on every write, such as NOT NULL or UNIQUE.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "constraints"
    ]
  },
  {
    "term": "CHECK constraint",
    "def": "A rule that refuses a value for which its test is false. It lets NULL through.",
    "course": "sql-relational-databases",
    "section": "dml-mutations",
    "tags": [
      "constraints"
    ]
  },
  {
    "term": "SQL",
    "def": "The language for asking questions of a relational database and changing its data.",
    "course": "sql-relational-databases",
    "section": "sql-queries",
    "tags": [
      "sql"
    ]
  },
  {
    "term": "WHERE clause",
    "def": "The part of a query that keeps only the rows for which a condition is true.",
    "course": "sql-relational-databases",
    "section": "sql-queries",
    "tags": [
      "sql"
    ]
  },
  {
    "term": "NULL",
    "def": "The sign that no value is known. It is not zero and not an empty text.",
    "course": "sql-relational-databases",
    "section": "sql-queries",
    "tags": [
      "data"
    ]
  },
  {
    "term": "Three-valued logic",
    "def": "The logic SQL uses: a test is true, false or unknown. Comparing with NULL gives unknown.",
    "course": "sql-relational-databases",
    "section": "sql-queries",
    "tags": [
      "logic"
    ]
  },
  {
    "term": "COALESCE",
    "def": "A function that returns the first of its values that is not NULL.",
    "course": "sql-relational-databases",
    "section": "sql-queries",
    "tags": [
      "data"
    ]
  },
  {
    "term": "RETURNING",
    "def": "The end of an INSERT, UPDATE or DELETE that shows the rows it touched. It is an extension in SQLite and PostgreSQL.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "dml"
    ]
  },
  {
    "term": "Transaction",
    "def": "A group of changes that you keep together with COMMIT or undo together with ROLLBACK.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "dml"
    ]
  },
  {
    "term": "Foreign key",
    "def": "A column that holds a key of another table, or of its own table. The database refuses a value that does not exist there.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "keys"
    ]
  },
  {
    "term": "Referential integrity",
    "def": "The promise that every foreign key points to a row that exists, or is NULL.",
    "course": "sql-relational-databases",
    "section": "dml-mutations",
    "tags": [
      "integrity"
    ]
  },
  {
    "term": "Parent row",
    "def": "The row that a foreign key points to, such as the user of an order.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "keys"
    ]
  },
  {
    "term": "Child row",
    "def": "A row whose foreign key points to another row, such as an order that points to its user.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "keys"
    ]
  },
  {
    "term": "Orphan",
    "def": "A row that points to a row that does not exist.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "integrity"
    ]
  },
  {
    "term": "Index",
    "def": "A sorted list that lets a database find rows quickly, without reading the whole table.",
    "course": "sql-relational-databases",
    "section": "relational-foundations",
    "tags": [
      "engine"
    ]
  },
  {
    "term": "Cascade delete",
    "def": "A rule on a foreign key: when a row is deleted, the rows that point to it are deleted too.",
    "course": "sql-relational-databases",
    "section": "dml-mutations",
    "tags": [
      "integrity"
    ]
  },
  {
    "term": "Aggregate function",
    "def": "A function that takes many rows and returns one value, such as COUNT, SUM or AVG.",
    "course": "sql-relational-databases",
    "section": "aggregations",
    "tags": [
      "aggregations"
    ]
  },
  {
    "term": "GROUP BY",
    "def": "The part of a query that puts rows with the same value in one group. The result has one row for each group.",
    "course": "sql-relational-databases",
    "section": "aggregations",
    "tags": [
      "sql"
    ]
  },
  {
    "term": "HAVING clause",
    "def": "The part of a query that keeps only the groups for which a condition is true.",
    "course": "sql-relational-databases",
    "section": "aggregations",
    "tags": [
      "sql"
    ]
  },
  {
    "term": "Cardinality",
    "def": "The numerical relationship between occurrences in two entities (1:1, 1:N, or N:M).",
    "course": "database-design",
    "section": "modeling-cardinality",
    "tags": [
      "modeling"
    ]
  },
  {
    "term": "Entity",
    "def": "A distinct real-world thing, concept, or event represented as a relational table.",
    "course": "database-design",
    "section": "modeling-cardinality",
    "tags": [
      "modeling"
    ]
  },
  {
    "term": "One-to-many",
    "def": "A relationship where one parent record can be associated with multiple child records.",
    "course": "database-design",
    "section": "modeling-cardinality",
    "tags": [
      "relationships"
    ]
  },
  {
    "term": "One-to-one",
    "def": "A relationship where each record in table A corresponds to at most one record in table B.",
    "course": "database-design",
    "section": "modeling-cardinality",
    "tags": [
      "relationships"
    ]
  },
  {
    "term": "Many-to-many",
    "def": "A relationship where multiple records in table A associate with multiple records in table B.",
    "course": "database-design",
    "section": "junction-tables",
    "tags": [
      "relationships"
    ]
  },
  {
    "term": "Junction table",
    "def": "An intermediary table containing foreign keys linking two tables in a many-to-many relationship.",
    "course": "database-design",
    "section": "junction-tables",
    "tags": [
      "tables"
    ]
  },
  {
    "term": "Composite key",
    "def": "A primary key formed by combining two or more columns to guarantee unique identity.",
    "course": "database-design",
    "section": "junction-tables",
    "tags": [
      "keys"
    ]
  },
  {
    "term": "Surrogate key",
    "def": "An artificial, system-generated primary key (like an auto-incrementing ID or UUID).",
    "course": "database-design",
    "section": "junction-tables",
    "tags": [
      "keys"
    ]
  },
  {
    "term": "Normalization",
    "def": "The systematic process of organizing database schema to reduce data redundancy and anomalies.",
    "course": "database-design",
    "section": "normalization",
    "tags": [
      "normalization"
    ]
  },
  {
    "term": "First Normal Form",
    "def": "1NF: every column contains atomic values, with no repeating groups or arrays.",
    "course": "database-design",
    "section": "normalization",
    "tags": [
      "normalization"
    ]
  },
  {
    "term": "Second Normal Form",
    "def": "2NF: in 1NF and all non-key columns depend on the entire primary key, not a part of it.",
    "course": "database-design",
    "section": "normalization",
    "tags": [
      "normalization"
    ]
  },
  {
    "term": "Third Normal Form",
    "def": "3NF: in 2NF and no non-key column depends on another non-key column (no transitive dependencies).",
    "course": "database-design",
    "section": "normalization",
    "tags": [
      "normalization"
    ]
  },
  {
    "term": "Update anomaly",
    "def": "Data inconsistency occurring when duplicate copies of data are not updated simultaneously.",
    "course": "database-design",
    "section": "anomalies-denorm",
    "tags": [
      "anomalies"
    ]
  },
  {
    "term": "Deletion anomaly",
    "def": "Accidental loss of valid data when deleting a record that also held unrelated information.",
    "course": "database-design",
    "section": "anomalies-denorm",
    "tags": [
      "anomalies"
    ]
  },
  {
    "term": "Denormalization",
    "def": "The deliberate reintroduction of redundancy into a schema to optimize read query performance.",
    "course": "database-design",
    "section": "anomalies-denorm",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Natural key",
    "def": "A unique attribute that exists in the real world (such as an email or ISBN) used as an identifier.",
    "course": "database-design",
    "section": "anomalies-denorm",
    "tags": [
      "keys"
    ]
  },
  {
    "term": "INNER JOIN",
    "def": "A join returning only rows where the join predicate evaluates to true in both participating tables.",
    "course": "sql-joins",
    "section": "join-mechanics",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "Cross join",
    "def": "A cartesian product (CROSS JOIN) pairing every row in table A with every row in table B.",
    "course": "sql-joins",
    "section": "join-mechanics",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "Join predicate",
    "def": "The ON condition specifying the matching criteria between columns of joined tables.",
    "course": "sql-joins",
    "section": "join-mechanics",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "Equi-join",
    "def": "A join using an equality comparison (=) in its join predicate.",
    "course": "sql-joins",
    "section": "join-mechanics",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "LEFT JOIN",
    "def": "An outer join returning all rows from the left table, populated with NULLs if the right table has no match.",
    "course": "sql-joins",
    "section": "outer-joins",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "RIGHT JOIN",
    "def": "An outer join returning all rows from the right table, populated with NULLs for unmatched left records.",
    "course": "sql-joins",
    "section": "outer-joins",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "FULL OUTER JOIN",
    "def": "A join returning all rows from both tables, matching where possible and inserting NULLs where no match exists.",
    "course": "sql-joins",
    "section": "outer-joins",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "Anti-join",
    "def": "A query pattern (LEFT JOIN ... WHERE right.id IS NULL) finding records that have NO matching relation.",
    "course": "sql-joins",
    "section": "outer-joins",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "CTE",
    "def": "Common Table Expression (WITH clause): a named temporary result set defined within the scope of a single query.",
    "course": "sql-joins",
    "section": "subqueries-ctes",
    "tags": [
      "cte"
    ]
  },
  {
    "term": "Correlated subquery",
    "def": "A subquery referencing columns from the outer query, logically evaluated again for each row of the outer query.",
    "course": "sql-joins",
    "section": "subqueries-ctes",
    "tags": [
      "subqueries"
    ]
  },
  {
    "term": "Self-join",
    "def": "A join where a table is joined with itself using distinct table aliases to model parent-child links.",
    "course": "sql-joins",
    "section": "subqueries-ctes",
    "tags": [
      "joins"
    ]
  },
  {
    "term": "Recursive CTE",
    "def": "A CTE that references its own output to traverse hierarchical or tree-structured data of arbitrary depth.",
    "course": "sql-joins",
    "section": "subqueries-ctes",
    "tags": [
      "cte"
    ]
  },
  {
    "term": "Window function",
    "def": "A calculation function performing operations across a set of rows related to the current row without collapsing rows.",
    "course": "sql-joins",
    "section": "window-functions",
    "tags": [
      "window"
    ]
  },
  {
    "term": "PARTITION BY",
    "def": "The clause dividing rows into distinct groups for window function evaluation.",
    "course": "sql-joins",
    "section": "window-functions",
    "tags": [
      "window"
    ]
  },
  {
    "term": "OVER clause",
    "def": "The clause defining the window partitioning and ordering for an analytical window function.",
    "course": "sql-joins",
    "section": "window-functions",
    "tags": [
      "window"
    ]
  },
  {
    "term": "ROW_NUMBER",
    "def": "A window function assigning a unique sequential integer to each row within a partition.",
    "course": "sql-joins",
    "section": "window-functions",
    "tags": [
      "window"
    ]
  },
  {
    "term": "Index",
    "def": "A separate physical data structure (usually a B-tree) enabling fast lookup of rows.",
    "course": "database-indexes-performance",
    "section": "index-foundations",
    "tags": [
      "indexing"
    ]
  },
  {
    "term": "B-tree",
    "def": "A balanced search tree data structure maintaining sorted data for logarithmic seeks.",
    "course": "database-indexes-performance",
    "section": "index-foundations",
    "tags": [
      "b-tree"
    ]
  },
  {
    "term": "Sequential scan",
    "def": "A scan operation reading every database page and row in table storage from start to finish.",
    "course": "database-indexes-performance",
    "section": "index-foundations",
    "tags": [
      "scans"
    ]
  },
  {
    "term": "Index scan",
    "def": "A two-phase scan traversing a B-tree to find pointers, then fetching corresponding rows from the table heap.",
    "course": "database-indexes-performance",
    "section": "index-foundations",
    "tags": [
      "scans"
    ]
  },
  {
    "term": "EXPLAIN",
    "def": "An SQL command displaying the physical execution plan chosen by the query optimizer without executing it.",
    "course": "database-indexes-performance",
    "section": "query-plans",
    "tags": [
      "explain"
    ]
  },
  {
    "term": "EXPLAIN ANALYZE",
    "def": "An SQL command that actually executes the query and reports true runtime measurements alongside estimates.",
    "course": "database-indexes-performance",
    "section": "query-plans",
    "tags": [
      "explain"
    ]
  },
  {
    "term": "Cost estimate",
    "def": "The query planner's arbitrary unit calculating anticipated disk I/O and CPU work for a plan node.",
    "course": "database-indexes-performance",
    "section": "query-plans",
    "tags": [
      "optimizer"
    ]
  },
  {
    "term": "Index-only scan",
    "def": "A scan satisfying a query entirely from index leaf nodes skipping table heap pages that are marked all-visible.",
    "course": "database-indexes-performance",
    "section": "query-plans",
    "tags": [
      "scans"
    ]
  },
  {
    "term": "Composite index",
    "def": "An index created across multiple columns in a specified left-to-right order.",
    "course": "database-indexes-performance",
    "section": "composite-indexes",
    "tags": [
      "indexing"
    ]
  },
  {
    "term": "Leftmost prefix rule",
    "def": "The rule that queries should filter by leading composite index columns to use the index efficiently.",
    "course": "database-indexes-performance",
    "section": "composite-indexes",
    "tags": [
      "b-tree"
    ]
  },
  {
    "term": "Covering index",
    "def": "An index containing all columns requested by a query (often using INCLUDE), enabling index-only scans.",
    "course": "database-indexes-performance",
    "section": "composite-indexes",
    "tags": [
      "indexing"
    ]
  },
  {
    "term": "Partial index",
    "def": "An index built over a subset of rows filtered by a WHERE clause (e.g. WHERE status = 'pending').",
    "course": "database-indexes-performance",
    "section": "composite-indexes",
    "tags": [
      "indexing"
    ]
  },
  {
    "term": "GIN index",
    "def": "Generalized Inverted Index: an index format optimized for arrays, full-text search, and JSONB documents.",
    "course": "database-indexes-performance",
    "section": "maintenance-costs",
    "tags": [
      "postgres"
    ]
  },
  {
    "term": "Write penalty",
    "def": "The CPU and disk I/O overhead imposed on INSERT, UPDATE, and DELETE operations to update indexes.",
    "course": "database-indexes-performance",
    "section": "maintenance-costs",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Index bloat",
    "def": "Poorly used space in index pages, left after most of their entries are deleted or replaced.",
    "course": "database-indexes-performance",
    "section": "maintenance-costs",
    "tags": [
      "maintenance"
    ]
  },
  {
    "term": "Transaction",
    "def": "A logical unit of work comprising one or more database operations executed with ACID guarantees.",
    "course": "transactions-data-integrity",
    "section": "acid-foundations",
    "tags": [
      "transactions"
    ]
  },
  {
    "term": "Atomicity",
    "def": "The guarantee that all operations in a transaction either complete entirely or are completely rolled back (all-or-nothing).",
    "course": "transactions-data-integrity",
    "section": "acid-foundations",
    "tags": [
      "acid"
    ]
  },
  {
    "term": "Consistency",
    "def": "The guarantee that a transaction transitions the database from one valid state to another, obeying all constraints.",
    "course": "transactions-data-integrity",
    "section": "acid-foundations",
    "tags": [
      "acid"
    ]
  },
  {
    "term": "Durability",
    "def": "The guarantee that committed data changes survive server crashes, power losses, and reboots.",
    "course": "transactions-data-integrity",
    "section": "acid-foundations",
    "tags": [
      "acid"
    ]
  },
  {
    "term": "Isolation",
    "def": "The guarantee that concurrently executing transactions do not interfere with each other's intermediate state.",
    "course": "transactions-data-integrity",
    "section": "isolation-anomalies",
    "tags": [
      "acid"
    ]
  },
  {
    "term": "Dirty read",
    "def": "A concurrency anomaly where a transaction reads uncommitted, temporary data written by another active transaction.",
    "course": "transactions-data-integrity",
    "section": "isolation-anomalies",
    "tags": [
      "anomalies"
    ]
  },
  {
    "term": "Non-repeatable read",
    "def": "An anomaly where reading the same row twice within a transaction yields different values because another committed an update.",
    "course": "transactions-data-integrity",
    "section": "isolation-anomalies",
    "tags": [
      "anomalies"
    ]
  },
  {
    "term": "Phantom read",
    "def": "An anomaly where re-running a range query yields new 'phantom' rows inserted and committed by another transaction.",
    "course": "transactions-data-integrity",
    "section": "isolation-anomalies",
    "tags": [
      "anomalies"
    ]
  },
  {
    "term": "MVCC",
    "def": "Multi-Version Concurrency Control: a technique allowing readers to not block writers, and writers to not block readers.",
    "course": "transactions-data-integrity",
    "section": "locking-concurrency",
    "tags": [
      "mvcc"
    ]
  },
  {
    "term": "Pessimistic locking",
    "def": "A strategy that locks rows explicitly (SELECT FOR UPDATE) to prevent concurrent modifications.",
    "course": "transactions-data-integrity",
    "section": "locking-concurrency",
    "tags": [
      "locking"
    ]
  },
  {
    "term": "Optimistic locking",
    "def": "A strategy that detects concurrent collisions at write time using a version or timestamp column, holding no lock between read and write.",
    "course": "transactions-data-integrity",
    "section": "locking-concurrency",
    "tags": [
      "locking"
    ]
  },
  {
    "term": "Deadlock",
    "def": "A circular wait where two transactions each hold a lock the other needs; neither can proceed until one is aborted.",
    "course": "transactions-data-integrity",
    "section": "locking-concurrency",
    "tags": [
      "deadlocks"
    ]
  },
  {
    "term": "WAL",
    "def": "Write-Ahead Logging: a durability mechanism writing changes sequentially to an append-only log before the changed data pages are written to disk.",
    "course": "transactions-data-integrity",
    "section": "durability-wal",
    "tags": [
      "durability"
    ]
  },
  {
    "term": "fsync",
    "def": "An operating system call that asks for written data to be pushed from caches to non-volatile storage.",
    "course": "transactions-data-integrity",
    "section": "durability-wal",
    "tags": [
      "storage"
    ]
  },
  {
    "term": "Two-Phase Commit",
    "def": "A distributed protocol (2PC) coordinating atomic transaction commits across multiple independent databases.",
    "course": "transactions-data-integrity",
    "section": "durability-wal",
    "tags": [
      "distributed"
    ]
  },
  {
    "term": "Saga pattern",
    "def": "An architectural pattern managing distributed transactions through a sequence of local transactions and compensations.",
    "course": "transactions-data-integrity",
    "section": "durability-wal",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "JSONB",
    "def": "PostgreSQL's binary parsed JSON format: slightly slower to write than plain JSON, but significantly faster to process, and indexable.",
    "course": "postgresql",
    "section": "types-jsonb",
    "tags": [
      "jsonb"
    ]
  },
  {
    "term": "Array type",
    "def": "A native PostgreSQL column type (e.g. integer[] or text[]) storing ordered collections of scalar values.",
    "course": "postgresql",
    "section": "types-jsonb",
    "tags": [
      "types"
    ]
  },
  {
    "term": "Range type",
    "def": "A native type representing a continuous range of values (e.g. daterange or int4range) supporting overlap checks.",
    "course": "postgresql",
    "section": "types-jsonb",
    "tags": [
      "types"
    ]
  },
  {
    "term": "Extension",
    "def": "A packaged bundle of functions, data types, and operators adding specialized capabilities to PostgreSQL.",
    "course": "postgresql",
    "section": "extensions-search",
    "tags": [
      "extensions"
    ]
  },
  {
    "term": "pg_trgm",
    "def": "A popular extension providing trigram matching for fast fuzzy string searches and regex indexes.",
    "course": "postgresql",
    "section": "extensions-search",
    "tags": [
      "search"
    ]
  },
  {
    "term": "tsvector",
    "def": "A native full-text search data type storing normalized, sorted, pre-stemmed lexemes with word positions.",
    "course": "postgresql",
    "section": "extensions-search",
    "tags": [
      "search"
    ]
  },
  {
    "term": "tsquery",
    "def": "A full-text search query type containing Boolean search terms (e.g. 'cat & dog') evaluated against tsvectors.",
    "course": "postgresql",
    "section": "extensions-search",
    "tags": [
      "search"
    ]
  },
  {
    "term": "Role",
    "def": "A PostgreSQL database user or group possessing specific login rights and resource permissions.",
    "course": "postgresql",
    "section": "security-rls",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Row-Level Security",
    "def": "A database security feature (RLS) restricting which table rows a user query can read or modify via security policies.",
    "course": "postgresql",
    "section": "security-rls",
    "tags": [
      "security"
    ]
  },
  {
    "term": "GRANT",
    "def": "An SQL command conferring specific privileges (SELECT, INSERT, UPDATE) on database objects to roles.",
    "course": "postgresql",
    "section": "security-rls",
    "tags": [
      "permissions"
    ]
  },
  {
    "term": "REVOKE",
    "def": "An SQL command withdrawing previously granted privileges from a database role.",
    "course": "postgresql",
    "section": "security-rls",
    "tags": [
      "permissions"
    ]
  },
  {
    "term": "pg_dump",
    "def": "The standard PostgreSQL command-line utility for exporting database schemas and data into backup files.",
    "course": "postgresql",
    "section": "operations-backups",
    "tags": [
      "backups"
    ]
  },
  {
    "term": "PITR",
    "def": "Point-in-Time Recovery: restoring a database to a chosen point in time using a base backup and archived WAL.",
    "course": "postgresql",
    "section": "operations-backups",
    "tags": [
      "recovery"
    ]
  },
  {
    "term": "Connection pooler",
    "def": "An intermediary service (like PgBouncer) multiplexing thousands of client connections onto a small set of backend processes.",
    "course": "postgresql",
    "section": "operations-backups",
    "tags": [
      "scaling"
    ]
  },
  {
    "term": "Autovacuum",
    "def": "A background daemon in PostgreSQL that automatically removes dead row versions and updates statistical tables.",
    "course": "postgresql",
    "section": "operations-backups",
    "tags": [
      "maintenance"
    ]
  },
  {
    "term": "ORM",
    "def": "Object-Relational Mapping: software library converting data between relational tables and object-oriented models.",
    "course": "orms",
    "section": "orm-foundations",
    "tags": [
      "orm"
    ]
  },
  {
    "term": "Impedance mismatch",
    "def": "The fundamental conceptual mismatch between object-oriented models (graphs, inheritance) and relational sets.",
    "course": "orms",
    "section": "orm-foundations",
    "tags": [
      "theory"
    ]
  },
  {
    "term": "Active Record",
    "def": "An architectural pattern where an entity class encapsulates both database access and domain business logic.",
    "course": "orms",
    "section": "orm-foundations",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Data Mapper",
    "def": "An architectural pattern isolating pure domain models from database persistence mechanics via a separate mapper.",
    "course": "orms",
    "section": "orm-foundations",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "N+1 query problem",
    "def": "A severe performance antipattern where fetching a collection of N items triggers N additional queries for child data.",
    "course": "orms",
    "section": "query-performance",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Lazy loading",
    "def": "An ORM pattern deferring the database loading of related child entities until the property is first accessed.",
    "course": "orms",
    "section": "query-performance",
    "tags": [
      "orm"
    ]
  },
  {
    "term": "Eager loading",
    "def": "A pattern fetching parent and child entities together upfront using a JOIN or prefetch to avoid N+1 queries.",
    "course": "orms",
    "section": "query-performance",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Query logging",
    "def": "A configuration mode in ORMs printing the exact underlying SQL statements emitted to the database.",
    "course": "orms",
    "section": "query-performance",
    "tags": [
      "debugging"
    ]
  },
  {
    "term": "Unit of Work",
    "def": "A pattern maintaining a list of objects affected by a business transaction and writing them out together in one transaction.",
    "course": "orms",
    "section": "unit-of-work",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Identity Map",
    "def": "An in-memory registry ensuring each database record is represented by only one object instance per session.",
    "course": "orms",
    "section": "unit-of-work",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Dirty checking",
    "def": "The automatic detection of modified object attributes by comparing current state against original loaded state.",
    "course": "orms",
    "section": "unit-of-work",
    "tags": [
      "orm"
    ]
  },
  {
    "term": "Session flush",
    "def": "The step where an ORM sends pending in-memory changes to the database as SQL INSERT, UPDATE, and DELETE statements, before commit.",
    "course": "orms",
    "section": "unit-of-work",
    "tags": [
      "orm"
    ]
  },
  {
    "term": "Automated migration",
    "def": "Tool-assisted generation of schema migration files by comparing ORM model code against the database or earlier migrations.",
    "course": "orms",
    "section": "migrations-tradeoffs",
    "tags": [
      "migrations"
    ]
  },
  {
    "term": "Query builder",
    "def": "A programmatic, chainable interface (like Knex or Kysely) constructing SQL queries without full ORM overhead.",
    "course": "orms",
    "section": "migrations-tradeoffs",
    "tags": [
      "tooling"
    ]
  },
  {
    "term": "Object inflation",
    "def": "The CPU and memory overhead of instantiating hundreds of heavy class instances from raw database rows.",
    "course": "orms",
    "section": "migrations-tradeoffs",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Bulk update",
    "def": "An SQL operation updating thousands of rows in a single query without inflating each row into an in-memory object.",
    "course": "orms",
    "section": "migrations-tradeoffs",
    "tags": [
      "sql"
    ]
  },
  {
    "term": "Layered architecture",
    "def": "An architectural pattern organizing code into horizontal layers where each layer has a specific responsibility.",
    "course": "backend-architecture",
    "section": "layers-boundaries",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Separation of concerns",
    "def": "A design principle separating a program into distinct sections where each addresses a separate concern.",
    "course": "backend-architecture",
    "section": "layers-boundaries",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Dependency rule",
    "def": "The rule stating that source code dependencies must only point inward toward higher-level business policies.",
    "course": "backend-architecture",
    "section": "layers-boundaries",
    "tags": [
      "clean-arch"
    ]
  },
  {
    "term": "Domain model",
    "def": "The representation of real-world business concepts, rules, and logic isolated from delivery frameworks.",
    "course": "backend-architecture",
    "section": "layers-boundaries",
    "tags": [
      "domain"
    ]
  },
  {
    "term": "Hexagonal Architecture",
    "def": "An architecture (Ports and Adapters) isolating application core logic from external tools and delivery mechanisms.",
    "course": "backend-architecture",
    "section": "hexagonal-ports",
    "tags": [
      "hexagonal"
    ]
  },
  {
    "term": "Port",
    "def": "An interface defined by the application core specifying how it interacts with external components.",
    "course": "backend-architecture",
    "section": "hexagonal-ports",
    "tags": [
      "hexagonal"
    ]
  },
  {
    "term": "Adapter",
    "def": "A concrete implementation translating between an external technology (like HTTP or SQL) and an application port.",
    "course": "backend-architecture",
    "section": "hexagonal-ports",
    "tags": [
      "hexagonal"
    ]
  },
  {
    "term": "Dependency Inversion",
    "def": "A design principle stating high-level modules should not depend on low-level modules; both depend on abstractions.",
    "course": "backend-architecture",
    "section": "hexagonal-ports",
    "tags": [
      "solid"
    ]
  },
  {
    "term": "Service Layer",
    "def": "A boundary layer establishing available operations and coordinating application business logic.",
    "course": "backend-architecture",
    "section": "services-repositories",
    "tags": [
      "services"
    ]
  },
  {
    "term": "Repository pattern",
    "def": "An abstraction layer mediating between domain logic and data storage, mimicking an in-memory collection.",
    "course": "backend-architecture",
    "section": "services-repositories",
    "tags": [
      "repositories"
    ]
  },
  {
    "term": "DTO",
    "def": "Data Transfer Object: a simple object carrying data between processes or layers with zero business logic.",
    "course": "backend-architecture",
    "section": "services-repositories",
    "tags": [
      "dto"
    ]
  },
  {
    "term": "Domain Service",
    "def": "A service holding domain logic that does not naturally belong to a single entity or value object.",
    "course": "backend-architecture",
    "section": "services-repositories",
    "tags": [
      "services"
    ]
  },
  {
    "term": "Structured logging",
    "def": "Emitting log messages as machine-readable JSON key-value pairs rather than unstructured plain text lines.",
    "course": "backend-architecture",
    "section": "config-observability",
    "tags": [
      "observability"
    ]
  },
  {
    "term": "Health check",
    "def": "A dedicated endpoint (often /healthz) used by load balancers and orchestrators to check that a service is alive or ready.",
    "course": "backend-architecture",
    "section": "config-observability",
    "tags": [
      "operations"
    ]
  },
  {
    "term": "Graceful shutdown",
    "def": "The orderly process of stopping a server: refusing new requests, completing in-flight requests, and closing pools.",
    "course": "backend-architecture",
    "section": "config-observability",
    "tags": [
      "operations"
    ]
  },
  {
    "term": "Circuit breaker",
    "def": "A stability pattern halting calls to a failing remote service to prevent cascading outages.",
    "course": "backend-architecture",
    "section": "config-observability",
    "tags": [
      "resilience"
    ]
  },
  {
    "term": "FastAPI",
    "def": "A modern, high-performance web framework for building APIs with Python based on standard type hints.",
    "course": "fastapi",
    "section": "fastapi-basics",
    "tags": [
      "framework"
    ]
  },
  {
    "term": "Pydantic",
    "def": "A data validation library that uses Python type annotations to enforce schemas.",
    "course": "fastapi",
    "section": "fastapi-basics",
    "tags": [
      "pydantic"
    ]
  },
  {
    "term": "ASGI",
    "def": "Asynchronous Server Gateway Interface: the standard interface between async Python web servers and applications.",
    "course": "fastapi",
    "section": "fastapi-basics",
    "tags": [
      "asgi"
    ]
  },
  {
    "term": "Uvicorn",
    "def": "An ASGI web server for Python. It uses uvloop and httptools when they are installed.",
    "course": "fastapi",
    "section": "fastapi-basics",
    "tags": [
      "servers"
    ]
  },
  {
    "term": "Depends",
    "def": "FastAPI's dependency injection function declaring that a route parameter requires a dependency helper.",
    "course": "fastapi",
    "section": "dependency-injection",
    "tags": [
      "di"
    ]
  },
  {
    "term": "Yield dependency",
    "def": "A dependency using 'yield' to execute setup code before the route and cleanup code after the response (the default scope).",
    "course": "fastapi",
    "section": "dependency-injection",
    "tags": [
      "di"
    ]
  },
  {
    "term": "APIRouter",
    "def": "A class allowing modular decomposition of route definitions across multiple files and packages.",
    "course": "fastapi",
    "section": "dependency-injection",
    "tags": [
      "routing"
    ]
  },
  {
    "term": "Path parameter",
    "def": "A variable part of a URL path (e.g. /items/{item_id}) captured directly by a route function.",
    "course": "fastapi",
    "section": "dependency-injection",
    "tags": [
      "routing"
    ]
  },
  {
    "term": "OAuth2PasswordBearer",
    "def": "A security utility class declaring an OAuth2 password flow and extracting bearer tokens from headers.",
    "course": "fastapi",
    "section": "security-fastapi",
    "tags": [
      "security"
    ]
  },
  {
    "term": "HTTPException",
    "def": "FastAPI's standard exception class for returning HTTP error status codes and detail messages.",
    "course": "fastapi",
    "section": "security-fastapi",
    "tags": [
      "errors"
    ]
  },
  {
    "term": "Response model",
    "def": "The Pydantic model declared on a route (response_model=UserOut) filtering and serializing output data.",
    "course": "fastapi",
    "section": "security-fastapi",
    "tags": [
      "serialization"
    ]
  },
  {
    "term": "Field validator",
    "def": "A Pydantic method decorator (@field_validator) defining custom validation logic on model fields.",
    "course": "fastapi",
    "section": "security-fastapi",
    "tags": [
      "pydantic"
    ]
  },
  {
    "term": "BackgroundTasks",
    "def": "A FastAPI utility class queueing functions to execute in the background after the response is sent.",
    "course": "fastapi",
    "section": "async-lifecycle",
    "tags": [
      "tasks"
    ]
  },
  {
    "term": "Lifespan",
    "def": "An async context manager managing application startup and shutdown events (replacing the deprecated on_event).",
    "course": "fastapi",
    "section": "async-lifecycle",
    "tags": [
      "lifecycle"
    ]
  },
  {
    "term": "Middleware",
    "def": "A function processing every request before it reaches a route and every response before it is returned.",
    "course": "fastapi",
    "section": "async-lifecycle",
    "tags": [
      "middleware"
    ]
  },
  {
    "term": "Swagger UI",
    "def": "The interactive OpenAPI documentation playground rendered automatically at /docs by FastAPI.",
    "course": "fastapi",
    "section": "async-lifecycle",
    "tags": [
      "docs"
    ]
  },
  {
    "term": "Component",
    "def": "A pure JavaScript function accepting props and returning JSX markup describing a UI tree.",
    "course": "react-architecture",
    "section": "components-props",
    "tags": [
      "components"
    ]
  },
  {
    "term": "Props",
    "def": "Read-only input properties passed down from a parent component to configure child components.",
    "course": "react-architecture",
    "section": "components-props",
    "tags": [
      "props"
    ]
  },
  {
    "term": "Unidirectional data flow",
    "def": "The architecture where state flows strictly downward via props, and events flow upward via callbacks.",
    "course": "react-architecture",
    "section": "components-props",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Pure component",
    "def": "A component function that always returns the exact same JSX output for the same props, state and context.",
    "course": "react-architecture",
    "section": "components-props",
    "tags": [
      "react"
    ]
  },
  {
    "term": "State",
    "def": "Internal component memory that persists across renders and triggers re-rendering when updated.",
    "course": "react-architecture",
    "section": "state-rendering",
    "tags": [
      "state"
    ]
  },
  {
    "term": "State co-location",
    "def": "The practice of keeping state as close as possible to the component that actually renders or consumes it.",
    "course": "react-architecture",
    "section": "state-rendering",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Reconciliation",
    "def": "The algorithm React uses to diff virtual DOM trees and determine minimal real DOM updates.",
    "course": "react-architecture",
    "section": "state-rendering",
    "tags": [
      "reconciliation"
    ]
  },
  {
    "term": "Derived state",
    "def": "Values computed on-the-fly during render from existing props or state rather than stored in separate state.",
    "course": "react-architecture",
    "section": "state-rendering",
    "tags": [
      "state"
    ]
  },
  {
    "term": "Hook",
    "def": "A special function (prefixed with 'use') allowing functional components to hook into React state and lifecycles.",
    "course": "react-architecture",
    "section": "hooks-effects",
    "tags": [
      "hooks"
    ]
  },
  {
    "term": "useEffect",
    "def": "A hook that synchronizes a component with an external system (network, DOM, timer) after rendering.",
    "course": "react-architecture",
    "section": "hooks-effects",
    "tags": [
      "hooks"
    ]
  },
  {
    "term": "Custom hook",
    "def": "A reusable function encapsulating stateful logic and other hooks, returning data and actions.",
    "course": "react-architecture",
    "section": "hooks-effects",
    "tags": [
      "hooks"
    ]
  },
  {
    "term": "Dependency array",
    "def": "The array passed to useEffect, useMemo, or useCallback specifying which values trigger re-execution when changed.",
    "course": "react-architecture",
    "section": "hooks-effects",
    "tags": [
      "hooks"
    ]
  },
  {
    "term": "Context API",
    "def": "A React feature providing dependency injection of data across component subtrees without prop drilling.",
    "course": "react-architecture",
    "section": "architecture-patterns",
    "tags": [
      "context"
    ]
  },
  {
    "term": "Prop drilling",
    "def": "Passing props down through multiple layers of intermediate components that don't need them.",
    "course": "react-architecture",
    "section": "architecture-patterns",
    "tags": [
      "antipattern"
    ]
  },
  {
    "term": "Error boundary",
    "def": "A special component that catches errors thrown while rendering its child tree, preventing full app crashes.",
    "course": "react-architecture",
    "section": "architecture-patterns",
    "tags": [
      "errors"
    ]
  },
  {
    "term": "Code splitting",
    "def": "Splitting application JavaScript bundles into smaller chunks loaded on demand via React.lazy and Suspense.",
    "course": "react-architecture",
    "section": "architecture-patterns",
    "tags": [
      "performance"
    ]
  },
  {
    "term": "Intention-revealing name",
    "def": "An identifier whose name explicitly answers why it exists, what it does, and how it is used.",
    "course": "clean-code",
    "section": "names-simplicity",
    "tags": [
      "naming"
    ]
  },
  {
    "term": "Magic number",
    "def": "A raw numeric literal in code without an explanatory named constant, obscuring its meaning.",
    "course": "clean-code",
    "section": "names-simplicity",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Single responsibility",
    "def": "The principle that a module (class or function) should have one and only one reason to change.",
    "course": "clean-code",
    "section": "names-simplicity",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Flag argument",
    "def": "A boolean parameter passed to a function that usually makes it do two different things based on true/false.",
    "course": "clean-code",
    "section": "names-simplicity",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Guard clause",
    "def": "A conditional statement at the beginning of a function that returns or exits early on invalid conditions.",
    "course": "clean-code",
    "section": "functions-nesting",
    "tags": [
      "refactoring"
    ]
  },
  {
    "term": "Pyramid of Doom",
    "def": "Deeply nested, arrow-shaped conditional blocks that strain human working memory to parse.",
    "course": "clean-code",
    "section": "functions-nesting",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Side effect",
    "def": "An unadvertised modification of state outside a function that violates caller expectations.",
    "course": "clean-code",
    "section": "functions-nesting",
    "tags": [
      "clean-code"
    ]
  },
  {
    "term": "Command Query Separation",
    "def": "CQS: A principle stating a function should either perform an action OR return data, but never both.",
    "course": "clean-code",
    "section": "functions-nesting",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Code smell",
    "def": "A surface symptom in code that often indicates a deeper design problem.",
    "course": "clean-code",
    "section": "code-smells",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Feature Envy",
    "def": "A smell where a method seems more interested in the data of another class than the class it belongs to.",
    "course": "clean-code",
    "section": "code-smells",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Shotgun Surgery",
    "def": "A smell where making one conceptual change requires making tiny edits across dozens of separate files.",
    "course": "clean-code",
    "section": "code-smells",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Primitive Obsession",
    "def": "The reluctance to create small domain types, instead using raw primitives (strings, ints) for complex concepts.",
    "course": "clean-code",
    "section": "code-smells",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Refactoring",
    "def": "The process of restructuring existing computer code without changing its external observable behavior.",
    "course": "clean-code",
    "section": "refactoring-discipline",
    "tags": [
      "refactoring"
    ]
  },
  {
    "term": "Boy Scout Rule",
    "def": "The practice of leaving the codebase cleaner than you found it on every task or commit.",
    "course": "clean-code",
    "section": "refactoring-discipline",
    "tags": [
      "craft"
    ]
  },
  {
    "term": "Dead code",
    "def": "Commented-out code, unused functions, or unreachable branches that clutter the repository.",
    "course": "clean-code",
    "section": "refactoring-discipline",
    "tags": [
      "hygiene"
    ]
  },
  {
    "term": "Technical debt",
    "def": "The implied cost of future rework caused by choosing an easy solution now instead of a better approach.",
    "course": "clean-code",
    "section": "refactoring-discipline",
    "tags": [
      "craft"
    ]
  },
  {
    "term": "Separation of concerns",
    "def": "A design principle dividing a system into distinct parts where each part addresses a separate concern.",
    "course": "separation-of-concerns",
    "section": "cohesion-coupling",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Cohesion",
    "def": "The degree to which the elements inside a single module or class belong together and share a focused purpose.",
    "course": "separation-of-concerns",
    "section": "cohesion-coupling",
    "tags": [
      "metrics"
    ]
  },
  {
    "term": "Coupling",
    "def": "The degree of direct interdependence between separate software modules.",
    "course": "separation-of-concerns",
    "section": "cohesion-coupling",
    "tags": [
      "metrics"
    ]
  },
  {
    "term": "Parnas partitioning",
    "def": "Decomposing systems into modules by hiding design decisions that are likely to change behind stable interfaces.",
    "course": "separation-of-concerns",
    "section": "cohesion-coupling",
    "tags": [
      "theory"
    ]
  },
  {
    "term": "Single Responsibility Principle",
    "def": "SRP: a module should be responsible to one, and only one, actor or business stakeholder.",
    "course": "separation-of-concerns",
    "section": "srp-actors",
    "tags": [
      "srp"
    ]
  },
  {
    "term": "Actor",
    "def": "A single person or group of stakeholders (e.g. accounting, operations) who require a specific business policy.",
    "course": "separation-of-concerns",
    "section": "srp-actors",
    "tags": [
      "srp"
    ]
  },
  {
    "term": "God object",
    "def": "An architectural antipattern where a single class or module knows too much or does too much.",
    "course": "separation-of-concerns",
    "section": "srp-actors",
    "tags": [
      "antipattern"
    ]
  },
  {
    "term": "Information hiding",
    "def": "The principle of concealing internal data representation and algorithms behind private module boundaries.",
    "course": "separation-of-concerns",
    "section": "srp-actors",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Cross-cutting concern",
    "def": "A feature (like logging, authentication, caching) that spans across multiple modules and layers.",
    "course": "separation-of-concerns",
    "section": "cross-cutting",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Decorator pattern",
    "def": "A structural pattern that wraps an object to add behavior without altering its class. Python's @decorator syntax is related but wraps a function or class at definition time.",
    "course": "separation-of-concerns",
    "section": "cross-cutting",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Aspect-Oriented Programming",
    "def": "A paradigm (AOP) separating cross-cutting concerns by applying interceptors at join points.",
    "course": "separation-of-concerns",
    "section": "cross-cutting",
    "tags": [
      "paradigms"
    ]
  },
  {
    "term": "Middleware pipeline",
    "def": "A series of sequential filters processing requests before business handlers and responses afterward.",
    "course": "separation-of-concerns",
    "section": "cross-cutting",
    "tags": [
      "middleware"
    ]
  },
  {
    "term": "Leaky abstraction",
    "def": "An abstraction that fails to completely conceal its underlying implementation details from consumers.",
    "course": "separation-of-concerns",
    "section": "boundaries-leaks",
    "tags": [
      "abstractions"
    ]
  },
  {
    "term": "Law of Demeter",
    "def": "The principle of least knowledge: a method should only talk to its immediate friends, never strangers (a.b.c.d()).",
    "course": "separation-of-concerns",
    "section": "boundaries-leaks",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Bounded context",
    "def": "A linguistic and conceptual boundary within which a specific domain model applies consistently.",
    "course": "separation-of-concerns",
    "section": "boundaries-leaks",
    "tags": [
      "ddd"
    ]
  },
  {
    "term": "Vertical slice",
    "def": "Architecting features end-to-end across UI, logic, and database per business capability rather than technical layers.",
    "course": "separation-of-concerns",
    "section": "boundaries-leaks",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Dependency Injection",
    "def": "A design pattern where an object receives its dependencies from the outside rather than creating them internally.",
    "course": "dependency-injection",
    "section": "di-foundations",
    "tags": [
      "di"
    ]
  },
  {
    "term": "Inversion of Control",
    "def": "IoC: a design principle inverting the control flow so a framework or caller drives execution (the Hollywood Principle).",
    "course": "dependency-injection",
    "section": "di-foundations",
    "tags": [
      "ioc"
    ]
  },
  {
    "term": "Pure DI",
    "def": "Practicing dependency injection by hand using plain constructors without any third-party framework or container.",
    "course": "dependency-injection",
    "section": "di-foundations",
    "tags": [
      "di"
    ]
  },
  {
    "term": "Collaborator",
    "def": "An external service or object required by a class to perform its business responsibilities.",
    "course": "dependency-injection",
    "section": "di-foundations",
    "tags": [
      "design"
    ]
  },
  {
    "term": "Composition Root",
    "def": "The single location in an application near the entry point where the entire object dependency graph is wired together.",
    "course": "dependency-injection",
    "section": "wiring-patterns",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Constructor injection",
    "def": "The practice of supplying all required dependencies through a class constructor method.",
    "course": "dependency-injection",
    "section": "wiring-patterns",
    "tags": [
      "injection"
    ]
  },
  {
    "term": "Method injection",
    "def": "Passing a dependency as an argument to a specific method call rather than storing it in the constructor.",
    "course": "dependency-injection",
    "section": "wiring-patterns",
    "tags": [
      "injection"
    ]
  },
  {
    "term": "Service Locator",
    "def": "A pattern where classes query a global registry to locate dependencies. Mark Seemann calls it an antipattern because it hides couplings.",
    "course": "dependency-injection",
    "section": "wiring-patterns",
    "tags": [
      "antipattern"
    ]
  },
  {
    "term": "IoC Container",
    "def": "A library or framework automatically resolving, instantiating, and wiring object dependencies based on registered types.",
    "course": "dependency-injection",
    "section": "containers-lifecycles",
    "tags": [
      "containers"
    ]
  },
  {
    "term": "Transient lifecycle",
    "def": "An object lifecycle where a brand new instance is instantiated on every single injection request.",
    "course": "dependency-injection",
    "section": "containers-lifecycles",
    "tags": [
      "lifecycles"
    ]
  },
  {
    "term": "Scoped lifecycle",
    "def": "An object lifecycle where a single instance is shared within a bounded context (like a single HTTP request).",
    "course": "dependency-injection",
    "section": "containers-lifecycles",
    "tags": [
      "lifecycles"
    ]
  },
  {
    "term": "Singleton lifecycle",
    "def": "An object lifecycle where a single instance is instantiated once and shared across the entire application runtime.",
    "course": "dependency-injection",
    "section": "containers-lifecycles",
    "tags": [
      "lifecycles"
    ]
  },
  {
    "term": "Test double",
    "def": "A generic term for any surrogate object used in place of a real dependency during testing (fakes, mocks, stubs).",
    "course": "dependency-injection",
    "section": "testability-doubles",
    "tags": [
      "testing"
    ]
  },
  {
    "term": "Mock",
    "def": "A test double pre-programmed with expectations about which method calls it should receive, verifying interactions.",
    "course": "dependency-injection",
    "section": "testability-doubles",
    "tags": [
      "testing"
    ]
  },
  {
    "term": "Stub",
    "def": "A test double providing canned answers to calls made during the test, with zero behavior verification.",
    "course": "dependency-injection",
    "section": "testability-doubles",
    "tags": [
      "testing"
    ]
  },
  {
    "term": "Captive dependency",
    "def": "A concurrency bug where a longer-lived service (Singleton) holds onto a shorter-lived service (Scoped).",
    "course": "dependency-injection",
    "section": "testability-doubles",
    "tags": [
      "bugs"
    ]
  },
  {
    "term": "Inheritance",
    "def": "A mechanism where a new class derives properties and behaviors from an existing base class (is-a relationship).",
    "course": "composition-vs-inheritance",
    "section": "inheritance-basics",
    "tags": [
      "oop"
    ]
  },
  {
    "term": "Composition",
    "def": "A design technique combining simple independent objects to build complex behaviors (has-a relationship).",
    "course": "composition-vs-inheritance",
    "section": "inheritance-basics",
    "tags": [
      "oop"
    ]
  },
  {
    "term": "Tight coupling",
    "def": "The condition where a subclass is intimately dependent on the internal implementation mechanics of its base class.",
    "course": "composition-vs-inheritance",
    "section": "inheritance-basics",
    "tags": [
      "coupling"
    ]
  },
  {
    "term": "Class explosion",
    "def": "An exponential proliferation of subclasses trying to represent every combination of features (e.g. FlyingSwimmingBird).",
    "course": "composition-vs-inheritance",
    "section": "inheritance-basics",
    "tags": [
      "smells"
    ]
  },
  {
    "term": "Fragile base class",
    "def": "A fundamental architectural flaw where seemingly safe modifications to a base class break subclasses unexpectedly.",
    "course": "composition-vs-inheritance",
    "section": "fragile-base",
    "tags": [
      "antipattern"
    ]
  },
  {
    "term": "Encapsulation breach",
    "def": "The loss of private encapsulation occurring when subclasses depend on base class internal execution order.",
    "course": "composition-vs-inheritance",
    "section": "fragile-base",
    "tags": [
      "oop"
    ]
  },
  {
    "term": "Override",
    "def": "Providing a specialized implementation of a method that is already defined in a superclass.",
    "course": "composition-vs-inheritance",
    "section": "fragile-base",
    "tags": [
      "oop"
    ]
  },
  {
    "term": "super keyword",
    "def": "A keyword used inside a subclass to invoke constructor or method implementations from the parent base class.",
    "course": "composition-vs-inheritance",
    "section": "fragile-base",
    "tags": [
      "oop"
    ]
  },
  {
    "term": "Delegation",
    "def": "A technique where an object handles a request by handing off execution to a secondary collaborator object.",
    "course": "composition-vs-inheritance",
    "section": "delegation-wrappers",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Wrapper pattern",
    "def": "An object containing an underlying instance, intercepting calls to add features before delegating.",
    "course": "composition-vs-inheritance",
    "section": "delegation-wrappers",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Strategy pattern",
    "def": "A behavioral pattern defining a family of interchangeable algorithms encapsulated in pluggable classes.",
    "course": "composition-vs-inheritance",
    "section": "delegation-wrappers",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Mixin",
    "def": "A class or trait providing methods that can be borrowed or mixed into other classes without full inheritance.",
    "course": "composition-vs-inheritance",
    "section": "delegation-wrappers",
    "tags": [
      "oop"
    ]
  },
  {
    "term": "Liskov Substitution Principle",
    "def": "LSP: Subtypes must be substitutable for their base types without altering program correctness.",
    "course": "composition-vs-inheritance",
    "section": "liskov-substitution",
    "tags": [
      "solid"
    ]
  },
  {
    "term": "Precondition",
    "def": "A requirement that must be satisfied before a method executes; subtypes cannot strengthen preconditions.",
    "course": "composition-vs-inheritance",
    "section": "liskov-substitution",
    "tags": [
      "contracts"
    ]
  },
  {
    "term": "Postcondition",
    "def": "A guarantee that must hold true after a method finishes; subtypes cannot weaken postconditions.",
    "course": "composition-vs-inheritance",
    "section": "liskov-substitution",
    "tags": [
      "contracts"
    ]
  },
  {
    "term": "Abstract class",
    "def": "A base class that cannot be instantiated directly, designed strictly to be subclassed with abstract methods.",
    "course": "composition-vs-inheritance",
    "section": "liskov-substitution",
    "tags": [
      "oop"
    ]
  },
  {
    "term": "Design pattern",
    "def": "A general, reusable solution to a commonly occurring problem within a given context in software design.",
    "course": "design-patterns",
    "section": "pattern-basics",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Creational pattern",
    "def": "A category of design patterns (Factory, Builder, Singleton) dealing with object creation mechanisms.",
    "course": "design-patterns",
    "section": "pattern-basics",
    "tags": [
      "creational"
    ]
  },
  {
    "term": "Factory Method",
    "def": "A creational pattern providing an interface for creating objects in a superclass, letting subclasses alter the type.",
    "course": "design-patterns",
    "section": "pattern-basics",
    "tags": [
      "creational"
    ]
  },
  {
    "term": "Builder pattern",
    "def": "A creational pattern allowing the step-by-step construction of complex objects using chained methods.",
    "course": "design-patterns",
    "section": "pattern-basics",
    "tags": [
      "creational"
    ]
  },
  {
    "term": "Structural pattern",
    "def": "A category of patterns (Adapter, Facade, Decorator, Proxy) explaining how to assemble objects into larger structures.",
    "course": "design-patterns",
    "section": "structural-patterns",
    "tags": [
      "structural"
    ]
  },
  {
    "term": "Adapter pattern",
    "def": "A structural pattern converting the interface of a class into another interface clients expect.",
    "course": "design-patterns",
    "section": "structural-patterns",
    "tags": [
      "structural"
    ]
  },
  {
    "term": "Facade pattern",
    "def": "A structural pattern providing a simplified, high-level interface to a complex library, framework, or subsystem.",
    "course": "design-patterns",
    "section": "structural-patterns",
    "tags": [
      "structural"
    ]
  },
  {
    "term": "Proxy pattern",
    "def": "A structural pattern providing a surrogate or placeholder for another object to control access, caching, or logging.",
    "course": "design-patterns",
    "section": "structural-patterns",
    "tags": [
      "structural"
    ]
  },
  {
    "term": "Behavioral pattern",
    "def": "A category of patterns (Observer, Strategy, Command, State) concerned with algorithms and assignment of responsibilities.",
    "course": "design-patterns",
    "section": "behavioral-patterns",
    "tags": [
      "behavioral"
    ]
  },
  {
    "term": "Observer pattern",
    "def": "A behavioral pattern defining a subscription mechanism to notify multiple objects about any events that happen.",
    "course": "design-patterns",
    "section": "behavioral-patterns",
    "tags": [
      "behavioral"
    ]
  },
  {
    "term": "Command pattern",
    "def": "A behavioral pattern encapsulating a request as a standalone object containing all information about the request.",
    "course": "design-patterns",
    "section": "behavioral-patterns",
    "tags": [
      "behavioral"
    ]
  },
  {
    "term": "State pattern",
    "def": "A behavioral pattern allowing an object to alter its behavior when its internal state changes, appearing to change its class.",
    "course": "design-patterns",
    "section": "behavioral-patterns",
    "tags": [
      "behavioral"
    ]
  },
  {
    "term": "Patternitis",
    "def": "The antipattern of prematurely forcing design patterns into simple code where they add unnecessary complexity.",
    "course": "design-patterns",
    "section": "antipatterns-overuse",
    "tags": [
      "antipattern"
    ]
  },
  {
    "term": "YAGNI",
    "def": "You Aren't Gonna Need It: an extreme programming principle stating functionality should not be added until required.",
    "course": "design-patterns",
    "section": "antipatterns-overuse",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Singleton pattern",
    "def": "A creational pattern ensuring a class has only one instance while providing a global access point to it.",
    "course": "design-patterns",
    "section": "antipatterns-overuse",
    "tags": [
      "creational"
    ]
  },
  {
    "term": "Null Object pattern",
    "def": "A pattern substituting a neutral, do-nothing object in place of null to eliminate null-check boilerplate.",
    "course": "design-patterns",
    "section": "antipatterns-overuse",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "Software architecture",
    "def": "The expert developers' shared understanding of a system's design: its main components and how they interact.",
    "course": "software-architecture-patterns",
    "section": "macro-architecture",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Monolith",
    "def": "An architectural style where all user interface, business logic, and data access code are packaged into a single deployment unit.",
    "course": "software-architecture-patterns",
    "section": "macro-architecture",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Modular monolith",
    "def": "A single deployable application with strictly enforced internal module boundaries and private domain models.",
    "course": "software-architecture-patterns",
    "section": "macro-architecture",
    "tags": [
      "architecture"
    ]
  },
  {
    "term": "Microservices",
    "def": "An architectural style structuring an application as a collection of small, independently deployable, loosely coupled services.",
    "course": "software-architecture-patterns",
    "section": "macro-architecture",
    "tags": [
      "microservices"
    ]
  },
  {
    "term": "Event-Driven Architecture",
    "def": "An architectural pattern (EDA) where decoupled software components produce and consume state-change events asynchronously.",
    "course": "software-architecture-patterns",
    "section": "event-driven",
    "tags": [
      "eda"
    ]
  },
  {
    "term": "Domain event",
    "def": "A record representing a significant business event that occurred in the past (e.g. OrderPlaced, PaymentDeclined).",
    "course": "software-architecture-patterns",
    "section": "event-driven",
    "tags": [
      "eda"
    ]
  },
  {
    "term": "Message broker",
    "def": "An intermediary software system (like Apache Kafka or RabbitMQ) routing and persisting asynchronous event messages.",
    "course": "software-architecture-patterns",
    "section": "event-driven",
    "tags": [
      "eda"
    ]
  },
  {
    "term": "Mediator topology",
    "def": "An event-driven pattern using a central workflow orchestrator to coordinate complex multi-step processes.",
    "course": "software-architecture-patterns",
    "section": "event-driven",
    "tags": [
      "patterns"
    ]
  },
  {
    "term": "CQRS",
    "def": "Command Query Responsibility Segregation: separating read operations from write operations into distinct models.",
    "course": "software-architecture-patterns",
    "section": "cqrs-sourcing",
    "tags": [
      "cqrs"
    ]
  },
  {
    "term": "Event Sourcing",
    "def": "An architectural pattern storing the state of a system as an append-only log of immutable historical events.",
    "course": "software-architecture-patterns",
    "section": "cqrs-sourcing",
    "tags": [
      "event-sourcing"
    ]
  },
  {
    "term": "Read model",
    "def": "A denormalized, query-optimized data store projected from domain events specifically tailored for UI reads.",
    "course": "software-architecture-patterns",
    "section": "cqrs-sourcing",
    "tags": [
      "cqrs"
    ]
  },
  {
    "term": "Snapshot",
    "def": "A periodic state checkpoint in event sourcing avoiding replaying an entire event log from the beginning of time.",
    "course": "software-architecture-patterns",
    "section": "cqrs-sourcing",
    "tags": [
      "event-sourcing"
    ]
  },
  {
    "term": "CAP theorem",
    "def": "A theorem stating a distributed data store can simultaneously provide at most two of: Consistency, Availability, and Partition Tolerance.",
    "course": "software-architecture-patterns",
    "section": "conway-cap",
    "tags": [
      "distributed"
    ]
  },
  {
    "term": "Conway's Law",
    "def": "An observation that organizations design systems that mirror their internal communication and organizational structures.",
    "course": "software-architecture-patterns",
    "section": "conway-cap",
    "tags": [
      "principles"
    ]
  },
  {
    "term": "Reverse Conway Maneuver",
    "def": "Reorganizing team communication structures to naturally drive the desired software architecture.",
    "course": "software-architecture-patterns",
    "section": "conway-cap",
    "tags": [
      "strategy"
    ]
  },
  {
    "term": "PACELC theorem",
    "def": "An extension to CAP stating: if there is a Partition (P), trade A or C; Else (E), trade Latency (L) or Consistency (C).",
    "course": "software-architecture-patterns",
    "section": "conway-cap",
    "tags": [
      "distributed"
    ]
  },
  {
    "term": "Regression",
    "def": "Behaviour that used to work and stopped working after a change.",
    "course": "testing-fundamentals",
    "section": "fundamentals",
    "tags": [
      "testing",
      "quality"
    ]
  },
  {
    "term": "Automated Testing",
    "def": "Code that runs your code and compares the result with what you expected.",
    "course": "testing-fundamentals",
    "section": "fundamentals",
    "tags": [
      "testing",
      "automation"
    ]
  },
  {
    "term": "Living Documentation",
    "def": "Tests read as examples of behaviour; running them shows when an example is no longer true.",
    "course": "testing-fundamentals",
    "section": "fundamentals",
    "tags": [
      "testing",
      "docs"
    ]
  },
  {
    "term": "Arrange-Act-Assert",
    "def": "A test shape: prepare the situation, perform one behaviour, check the result.",
    "course": "testing-fundamentals",
    "section": "structure",
    "tags": [
      "testing",
      "patterns"
    ]
  },
  {
    "term": "Assertion",
    "def": "A check that fails the test when an expectation is not met.",
    "course": "testing-fundamentals",
    "section": "structure",
    "tags": [
      "testing",
      "assertions"
    ]
  },
  {
    "term": "Fixture",
    "def": "What a test needs before it runs, together with any cleanup afterwards.",
    "course": "testing-fundamentals",
    "section": "structure",
    "tags": [
      "testing",
      "fixtures"
    ]
  },
  {
    "term": "Test Double",
    "def": "Any stand-in used in place of a real part during a test.",
    "course": "testing-fundamentals",
    "section": "doubles",
    "tags": [
      "testing",
      "mocks"
    ]
  },
  {
    "term": "Mock",
    "def": "A double set up with the calls it expects, which are then verified.",
    "course": "testing-fundamentals",
    "section": "doubles",
    "tags": [
      "testing",
      "mocks"
    ]
  },
  {
    "term": "Code Coverage",
    "def": "A record of which lines or branches ran during the tests. It does not show they were checked.",
    "course": "testing-fundamentals",
    "section": "doubles",
    "tags": [
      "testing",
      "metrics"
    ]
  },
  {
    "term": "Flaky Test",
    "def": "A test that passes and fails on the same code.",
    "course": "testing-fundamentals",
    "section": "strategy",
    "tags": [
      "testing",
      "ci"
    ]
  },
  {
    "term": "Mutation Testing",
    "def": "Making small deliberate changes to the code to see whether any test fails.",
    "course": "testing-fundamentals",
    "section": "strategy",
    "tags": [
      "testing",
      "quality"
    ]
  },
  {
    "term": "Test Pyramid",
    "def": "A balance of many unit tests, fewer integration tests and very few end-to-end tests.",
    "course": "testing-fundamentals",
    "section": "strategy",
    "tags": [
      "testing",
      "architecture"
    ]
  },
  {
    "term": "Test double",
    "def": "A stand-in that replaces a real collaborator in a test.",
    "course": "unit-integration-testing",
    "section": "boundaries",
    "tags": [
      "testing",
      "units"
    ]
  },
  {
    "term": "Sociable Unit Test",
    "def": "A unit test that lets the code call its real collaborators.",
    "course": "unit-integration-testing",
    "section": "boundaries",
    "tags": [
      "testing",
      "architecture"
    ]
  },
  {
    "term": "Dependency injection",
    "def": "Passing a collaborator in from outside, so that a test can pass a different one.",
    "course": "unit-integration-testing",
    "section": "boundaries",
    "tags": [
      "testing",
      "performance"
    ]
  },
  {
    "term": "Mock",
    "def": "A test double that records the calls made to it, so the test can check them.",
    "course": "unit-integration-testing",
    "section": "doubles",
    "tags": [
      "testing",
      "http"
    ]
  },
  {
    "term": "Seam",
    "def": "A place where two parts meet and one side can be swapped. Michael Feathers defines it as a place where behaviour can be changed without editing the code there.",
    "course": "unit-integration-testing",
    "section": "doubles",
    "tags": [
      "testing",
      "patterns"
    ]
  },
  {
    "term": "Fake",
    "def": "A simple working stand-in for a dependency, such as a dictionary in place of a table.",
    "course": "unit-integration-testing",
    "section": "doubles",
    "tags": [
      "testing",
      "mocks"
    ]
  },
  {
    "term": "Testcontainers",
    "def": "A library that starts real services in Docker containers for tests and removes them afterwards.",
    "course": "unit-integration-testing",
    "section": "containers",
    "tags": [
      "testing",
      "docker"
    ]
  },
  {
    "term": "Ephemeral Database",
    "def": "A database created for a test and discarded afterwards, so nothing carries over.",
    "course": "unit-integration-testing",
    "section": "containers",
    "tags": [
      "testing",
      "databases"
    ]
  },
  {
    "term": "WSGI",
    "def": "The standard Python interface between a web server and an application, which a test can call directly.",
    "course": "unit-integration-testing",
    "section": "containers",
    "tags": [
      "testing",
      "api"
    ]
  },
  {
    "term": "Testing Trophy",
    "def": "Kent C. Dodds's shape for a test suite: static, unit, integration and end-to-end, with integration largest.",
    "course": "unit-integration-testing",
    "section": "philosophy",
    "tags": [
      "testing",
      "strategy"
    ]
  },
  {
    "term": "Test pyramid",
    "def": "A guide that asks for many small, fast tests and fewer broad, slow ones.",
    "course": "unit-integration-testing",
    "section": "philosophy",
    "tags": [
      "testing",
      "tooling"
    ]
  },
  {
    "term": "Quarantine",
    "def": "Moving an unreliable test out of the blocking run until it is fixed.",
    "course": "unit-integration-testing",
    "section": "philosophy",
    "tags": [
      "testing",
      "determinism"
    ]
  },
  {
    "term": "Red-Green-Refactor",
    "def": "The TDD loop: write a test and see it fail, write enough code to pass it, then tidy the code with the tests still passing.",
    "course": "tdd",
    "section": "rhythm",
    "tags": [
      "tdd",
      "patterns"
    ]
  },
  {
    "term": "Test-First",
    "def": "Writing an automated test before the code that will make it pass.",
    "course": "tdd",
    "section": "rhythm",
    "tags": [
      "tdd",
      "methodology"
    ]
  },
  {
    "term": "Triangulation",
    "def": "Adding a second, different example so that a fixed answer can no longer pass and the code needs a general rule.",
    "course": "tdd",
    "section": "rhythm",
    "tags": [
      "tdd",
      "techniques"
    ]
  },
  {
    "term": "Refactoring",
    "def": "Changing internal structure to make code easier to understand and cheaper to modify, without changing observable behaviour.",
    "course": "tdd",
    "section": "design",
    "tags": [
      "tdd",
      "craft"
    ]
  },
  {
    "term": "YAGNI",
    "def": "You Aren't Gonna Need It: do not build a capability for a future need until the need is real. It does not excuse skipping refactoring or tests.",
    "course": "tdd",
    "section": "design",
    "tags": [
      "tdd",
      "principles"
    ]
  },
  {
    "term": "Inside-out",
    "def": "Building from the small inner parts outward, mostly with real collaborators.",
    "course": "tdd",
    "section": "schools",
    "tags": [
      "tdd",
      "schools"
    ]
  },
  {
    "term": "London School",
    "def": "Also called mockist TDD: replace collaborators with mocks and check which calls were made.",
    "course": "tdd",
    "section": "schools",
    "tags": [
      "tdd",
      "schools"
    ]
  },
  {
    "term": "Spike",
    "def": "A short throwaway experiment that answers a question before the real work.",
    "course": "tdd",
    "section": "schools",
    "tags": [
      "tdd",
      "prototyping"
    ]
  },
  {
    "term": "Outside-in",
    "def": "Building from the behaviour a user sees inward, adding collaborators as needed.",
    "course": "tdd",
    "section": "rhythm",
    "tags": [
      "tdd",
      "architecture"
    ]
  },
  {
    "term": "Refactor step",
    "def": "The step after green where the code is tidied while the tests stay passing.",
    "course": "tdd",
    "section": "rhythm",
    "tags": [
      "tdd",
      "quality"
    ]
  },
  {
    "term": "Technical Debt",
    "def": "Ward Cunningham's comparison for deficiencies inside a system that make it harder to change. You pay interest in extra effort and principal to remove them.",
    "course": "refactoring-technical-debt",
    "section": "concepts",
    "tags": [
      "craft",
      "architecture"
    ]
  },
  {
    "term": "Debt Quadrant",
    "def": "Martin Fowler's sorting of technical debt into deliberate or inadvertent, and prudent or reckless.",
    "course": "refactoring-technical-debt",
    "section": "concepts",
    "tags": [
      "craft",
      "management"
    ]
  },
  {
    "term": "Interest",
    "def": "The extra effort that technical debt costs each time the code is changed.",
    "course": "refactoring-technical-debt",
    "section": "concepts",
    "tags": [
      "craft",
      "readability"
    ]
  },
  {
    "term": "Two hats",
    "def": "Either add behaviour or restructure at any one time, never both together.",
    "course": "refactoring-technical-debt",
    "section": "discipline",
    "tags": [
      "refactoring",
      "discipline"
    ]
  },
  {
    "term": "Extract Method",
    "def": "Also called Extract Function: move a fragment into a new function named after its job, and call it.",
    "course": "refactoring-technical-debt",
    "section": "discipline",
    "tags": [
      "refactoring",
      "techniques"
    ]
  },
  {
    "term": "Extract Function",
    "def": "Moving a piece of code into its own function with a name that says what it does.",
    "course": "refactoring-technical-debt",
    "section": "discipline",
    "tags": [
      "refactoring",
      "naming"
    ]
  },
  {
    "term": "Primitive Obsession",
    "def": "Using raw numbers and strings for ideas that have their own rules, such as money with a currency.",
    "course": "refactoring-technical-debt",
    "section": "patterns",
    "tags": [
      "craft",
      "smells"
    ]
  },
  {
    "term": "Value Object",
    "def": "An object compared by its contents, not its identity, and best kept immutable.",
    "course": "refactoring-technical-debt",
    "section": "patterns",
    "tags": [
      "architecture",
      "domain"
    ]
  },
  {
    "term": "Strangler Fig Pattern",
    "def": "Replacing a system gradually: new code grows beside the old and takes over piece by piece.",
    "course": "refactoring-technical-debt",
    "section": "patterns",
    "tags": [
      "architecture",
      "migration"
    ]
  },
  {
    "term": "Characterization Test",
    "def": "A test that records what existing code actually does, so you notice when a change alters it.",
    "course": "refactoring-technical-debt",
    "section": "practice",
    "tags": [
      "testing",
      "legacy"
    ]
  },
  {
    "term": "Boy Scout Rule",
    "def": "Also called the camp site rule: leave the code you work in a bit better than you found it.",
    "course": "refactoring-technical-debt",
    "section": "practice",
    "tags": [
      "craft",
      "culture"
    ]
  },
  {
    "term": "Cycle Time",
    "def": "As used here, the time from starting a change to having it in front of users.",
    "course": "refactoring-technical-debt",
    "section": "practice",
    "tags": [
      "metrics",
      "management"
    ]
  },
  {
    "term": "Agent",
    "def": "A model that works in a loop, using tools and reading their results until the job is done.",
    "course": "ai-coding-agents",
    "section": "agents",
    "tags": [
      "ai",
      "agents"
    ]
  },
  {
    "term": "Harness",
    "def": "The program around the model that runs its tool calls and returns the results.",
    "course": "ai-coding-agents",
    "section": "agents",
    "tags": [
      "ai",
      "patterns"
    ]
  },
  {
    "term": "Observe",
    "def": "The loop step where the agent reads what its action actually did.",
    "course": "ai-coding-agents",
    "section": "agents",
    "tags": [
      "ai",
      "theory"
    ]
  },
  {
    "term": "Tool Calling",
    "def": "The model emits a structured request naming a tool and its arguments; the program or provider runs it and returns the result.",
    "course": "ai-coding-agents",
    "section": "tools",
    "tags": [
      "ai",
      "tools"
    ]
  },
  {
    "term": "Tool call",
    "def": "A request from the model to run a named tool with given arguments.",
    "course": "ai-coding-agents",
    "section": "tools",
    "tags": [
      "ai",
      "editing"
    ]
  },
  {
    "term": "Semantic search",
    "def": "Search by meaning, using embeddings, not by matching the same words.",
    "course": "ai-coding-agents",
    "section": "tools",
    "tags": [
      "ai",
      "search"
    ]
  },
  {
    "term": "Working Memory",
    "def": "Notes for the current task, such as a to-do list: what is done, next and decided.",
    "course": "ai-coding-agents",
    "section": "memory",
    "tags": [
      "ai",
      "memory"
    ]
  },
  {
    "term": "Just-in-time",
    "def": "Fetching information when it is needed, instead of loading it all at the start.",
    "course": "ai-coding-agents",
    "section": "memory",
    "tags": [
      "ai",
      "memory"
    ]
  },
  {
    "term": "Compaction",
    "def": "Replacing a long conversation with a summary so the work can continue.",
    "course": "ai-coding-agents",
    "section": "memory",
    "tags": [
      "ai",
      "context"
    ]
  },
  {
    "term": "Thrashing",
    "def": "Repeating similar failed attempts without making progress.",
    "course": "ai-coding-agents",
    "section": "reliability",
    "tags": [
      "ai",
      "debugging"
    ]
  },
  {
    "term": "Circuit Breaker",
    "def": "A rule that stops a repair loop, for example when the same error repeats, so that something can change.",
    "course": "ai-coding-agents",
    "section": "reliability",
    "tags": [
      "ai",
      "safety"
    ]
  },
  {
    "term": "Human-in-the-Loop",
    "def": "A person sets the goal and limits, approves risky actions and reviews the diff.",
    "course": "ai-coding-agents",
    "section": "reliability",
    "tags": [
      "ai",
      "collaboration"
    ]
  },
  {
    "term": "Software Specification",
    "def": "A prompt, or a file it points to, that states the behaviour you will accept in a way that can be checked.",
    "course": "prompting-vs-specification",
    "section": "spec",
    "tags": [
      "specs",
      "engineering"
    ]
  },
  {
    "term": "Living Contract",
    "def": "This course's name for a spec stored with the code, changed in the same commit and checked by something that can fail.",
    "course": "prompting-vs-specification",
    "section": "spec",
    "tags": [
      "specs",
      "quality"
    ]
  },
  {
    "term": "Invariant",
    "def": "A statement that must stay true whatever the program does.",
    "course": "prompting-vs-specification",
    "section": "spec",
    "tags": [
      "architecture",
      "invariants"
    ]
  },
  {
    "term": "Functional Requirement",
    "def": "What the system does, as seen by whoever uses it; checkable without reading the source.",
    "course": "prompting-vs-specification",
    "section": "boundaries",
    "tags": [
      "specs",
      "requirements"
    ]
  },
  {
    "term": "Implementation Constraint",
    "def": "A limit on how the code may be built, such as standard library only.",
    "course": "prompting-vs-specification",
    "section": "boundaries",
    "tags": [
      "specs",
      "constraints"
    ]
  },
  {
    "term": "Non-Goal",
    "def": "Something that could reasonably be a goal but is explicitly chosen not to be.",
    "course": "prompting-vs-specification",
    "section": "boundaries",
    "tags": [
      "specs",
      "scope"
    ]
  },
  {
    "term": "Acceptance criterion",
    "def": "A condition that says, checkably, when a piece of work is done.",
    "course": "prompting-vs-specification",
    "section": "verification",
    "tags": [
      "testing",
      "verification"
    ]
  },
  {
    "term": "Example-Driven Specification",
    "def": "A spec that fixes the meaning of its rules with concrete inputs and expected results.",
    "course": "prompting-vs-specification",
    "section": "verification",
    "tags": [
      "specs",
      "examples"
    ]
  },
  {
    "term": "Golden Reference",
    "def": "An existing file in the project that a spec names as the pattern to copy.",
    "course": "prompting-vs-specification",
    "section": "verification",
    "tags": [
      "architecture",
      "patterns"
    ]
  },
  {
    "term": "Iterative Spec Refinement",
    "def": "Improving a spec by asking what is unclear, building, and writing each answer back into the file.",
    "course": "prompting-vs-specification",
    "section": "iteration",
    "tags": [
      "workflow",
      "iteration"
    ]
  },
  {
    "term": "Architectural Drift",
    "def": "A codebase losing coherence as changes ignore its intended design.",
    "course": "prompting-vs-specification",
    "section": "iteration",
    "tags": [
      "architecture",
      "quality"
    ]
  },
  {
    "term": "Circuit Breaker",
    "def": "A stated limit that halts an agent after repeated failed attempts and has it report.",
    "course": "prompting-vs-specification",
    "section": "iteration",
    "tags": [
      "ai",
      "safety"
    ]
  },
  {
    "term": "Context Window",
    "def": "All the text a model can reference while generating a response, including the response itself, measured in tokens with a per-model maximum.",
    "course": "context-engineering",
    "section": "budget",
    "tags": [
      "ai",
      "context"
    ]
  },
  {
    "term": "Token Economics",
    "def": "The cost, speed and accuracy trade-offs of each token you send, including history that is resent on later turns.",
    "course": "context-engineering",
    "section": "budget",
    "tags": [
      "ai",
      "economics"
    ]
  },
  {
    "term": "Signal-to-Noise Ratio",
    "def": "Tokens that could change the answer for this task compared with those that could not. You label the pieces yourself.",
    "course": "context-engineering",
    "section": "budget",
    "tags": [
      "ai",
      "quality"
    ]
  },
  {
    "term": "Lost in the Middle",
    "def": "The finding by Liu et al. (2023) that tested models often used information at the start or end of a long input better than in the middle.",
    "course": "context-engineering",
    "section": "attention",
    "tags": [
      "ai",
      "attention"
    ]
  },
  {
    "term": "Sandwich Pattern",
    "def": "Repeating a key rule before and after long material. Worth trying and measuring, not a guarantee.",
    "course": "context-engineering",
    "section": "attention",
    "tags": [
      "ai",
      "patterns"
    ]
  },
  {
    "term": "Context rot",
    "def": "The drop in a model's ability to use information as the context grows longer.",
    "course": "context-engineering",
    "section": "attention",
    "tags": [
      "ai",
      "transformers"
    ]
  },
  {
    "term": "Pruning",
    "def": "Removing parts of a document that the task does not need.",
    "course": "context-engineering",
    "section": "reduction",
    "tags": [
      "context",
      "tooling"
    ]
  },
  {
    "term": "Prompt Caching",
    "def": "Reusing a provider's processing of an identical prompt prefix, which changes the price of those tokens but not the space they take.",
    "course": "context-engineering",
    "section": "reduction",
    "tags": [
      "ai",
      "caching"
    ]
  },
  {
    "term": "Working Set",
    "def": "The files a task needs right now, often the code to change, its contract and its test.",
    "course": "context-engineering",
    "section": "reduction",
    "tags": [
      "context",
      "workflow"
    ]
  },
  {
    "term": "Dynamic Context Assembly",
    "def": "Building the input for each request from the current task, up front, just in time, or both.",
    "course": "context-engineering",
    "section": "retrieval",
    "tags": [
      "ai",
      "retrieval"
    ]
  },
  {
    "term": "Context Precision",
    "def": "Of the material retrieved, the share that was needed. Some tools also weigh the ranking.",
    "course": "context-engineering",
    "section": "retrieval",
    "tags": [
      "ai",
      "metrics"
    ]
  },
  {
    "term": "Context Recall",
    "def": "Of the material needed, the share that was retrieved.",
    "course": "context-engineering",
    "section": "retrieval",
    "tags": [
      "ai",
      "metrics"
    ]
  },
  {
    "term": "Convention Guessing",
    "def": "Filling a gap in context with a common pattern instead of the project's own choice.",
    "course": "ai-project-context",
    "section": "conventions",
    "tags": [
      "ai",
      "conventions"
    ]
  },
  {
    "term": "Instruction File",
    "def": "A file in the repository, such as AGENTS.md or CLAUDE.md, that a coding tool adds to context automatically. It guides but does not enforce.",
    "course": "ai-project-context",
    "section": "conventions",
    "tags": [
      "ai",
      "config"
    ]
  },
  {
    "term": "Architectural Drift",
    "def": "The gradual loss of a consistent style as odd patterns get added and then copied.",
    "course": "ai-project-context",
    "section": "conventions",
    "tags": [
      "architecture",
      "quality"
    ]
  },
  {
    "term": "Architecture Decision Record",
    "def": "A short file recording one significant decision: title, context, decision, status and consequences.",
    "course": "ai-project-context",
    "section": "records",
    "tags": [
      "architecture",
      "docs"
    ]
  },
  {
    "term": "Golden File",
    "def": "A current, tested file in the repository that you name as the pattern to copy.",
    "course": "ai-project-context",
    "section": "records",
    "tags": [
      "architecture",
      "patterns"
    ]
  },
  {
    "term": "Golden Pair",
    "def": "A golden file together with its test file.",
    "course": "ai-project-context",
    "section": "records",
    "tags": [
      "testing",
      "patterns"
    ]
  },
  {
    "term": "Repository Map",
    "def": "A few lines saying what each folder is for and which may import which.",
    "course": "ai-project-context",
    "section": "mapping",
    "tags": [
      "architecture",
      "navigation"
    ]
  },
  {
    "term": "Dependency Direction Invariant",
    "def": "A rule about which part of the code may import which, for example domain/ never imports storage/.",
    "course": "ai-project-context",
    "section": "mapping",
    "tags": [
      "architecture",
      "invariants"
    ]
  },
  {
    "term": "Workflow Script",
    "def": "A single named command that wraps the flags and steps of a routine task.",
    "course": "ai-project-context",
    "section": "mapping",
    "tags": [
      "devops",
      "tooling"
    ]
  },
  {
    "term": "Instruction Pruning",
    "def": "Removing lines the agent could work out itself, or whose removal would change nothing.",
    "course": "ai-project-context",
    "section": "maintenance",
    "tags": [
      "context",
      "maintenance"
    ]
  },
  {
    "term": "Alignment Audit",
    "def": "Running fixed tasks and checking the agent's output against project rules, with and without a change.",
    "course": "ai-project-context",
    "section": "maintenance",
    "tags": [
      "ai",
      "evals"
    ]
  },
  {
    "term": "One-Command Verification",
    "def": "One command that runs all checks and reports pass or fail.",
    "course": "ai-project-context",
    "section": "maintenance",
    "tags": [
      "ci",
      "testing"
    ]
  },
  {
    "term": "Evidence-First Debugging",
    "def": "Checking each explanation against what the program actually did before changing code.",
    "course": "ai-assisted-debugging",
    "section": "evidence",
    "tags": [
      "debugging",
      "evidence"
    ]
  },
  {
    "term": "Traceback",
    "def": "Python's report of the calls that led to an exception, most recent last, ending with the exception type and message.",
    "course": "ai-assisted-debugging",
    "section": "evidence",
    "tags": [
      "debugging",
      "python"
    ]
  },
  {
    "term": "Minimal Reproducible Example",
    "def": "As little code as possible that is complete and still shows the problem when run.",
    "course": "ai-assisted-debugging",
    "section": "evidence",
    "tags": [
      "debugging",
      "isolation"
    ]
  },
  {
    "term": "Scientific Debugging",
    "def": "Forming a hypothesis, predicting what it implies, testing the prediction, then refining or rejecting it.",
    "course": "ai-assisted-debugging",
    "section": "methodology",
    "tags": [
      "debugging",
      "methodology"
    ]
  },
  {
    "term": "Hypothesis",
    "def": "A suggested cause that predicts something you can check and might find false.",
    "course": "ai-assisted-debugging",
    "section": "methodology",
    "tags": [
      "debugging",
      "testing"
    ]
  },
  {
    "term": "Git Bisection",
    "def": "A binary search between a known good and a known bad commit for the first one that changed the behaviour.",
    "course": "ai-assisted-debugging",
    "section": "methodology",
    "tags": [
      "git",
      "debugging"
    ]
  },
  {
    "term": "Logic error",
    "def": "Code that runs without complaint and gives the wrong result.",
    "course": "ai-assisted-debugging",
    "section": "failure-modes",
    "tags": [
      "debugging",
      "logic"
    ]
  },
  {
    "term": "Sycophantic False Fix",
    "def": "A change that satisfies the test or the request without fixing the fault, for example by copying the expected value.",
    "course": "ai-assisted-debugging",
    "section": "failure-modes",
    "tags": [
      "ai",
      "safety"
    ]
  },
  {
    "term": "Regression Test",
    "def": "A test kept to fail if a fixed fault comes back.",
    "course": "ai-assisted-debugging",
    "section": "defense",
    "tags": [
      "testing",
      "quality"
    ]
  },
  {
    "term": "Root Cause",
    "def": "The mistake that produces the symptom, such as a > where the rule says >=.",
    "course": "ai-assisted-debugging",
    "section": "defense",
    "tags": [
      "debugging",
      "analysis"
    ]
  },
  {
    "term": "Claim to check",
    "def": "A review comment treated as a statement to verify before acting on it.",
    "course": "ai-assisted-code-review",
    "section": "strengths",
    "tags": [
      "review",
      "automation"
    ]
  },
  {
    "term": "PR Summary",
    "def": "A short generated or written account of what a pull request changes. It can be wrong or incomplete, so it starts a review and does not replace it.",
    "course": "ai-assisted-code-review",
    "section": "strengths",
    "tags": [
      "review",
      "pr"
    ]
  },
  {
    "term": "AI Blind Spot",
    "def": "A defect an AI reviewer can easily miss because the answer is not in what it was shown, such as a race, a business rule or how services fit together.",
    "course": "ai-assisted-code-review",
    "section": "blind-spots",
    "tags": [
      "ai",
      "safety"
    ]
  },
  {
    "term": "Hallucinated package",
    "def": "A library name a model invents, which an attacker could register.",
    "course": "ai-assisted-code-review",
    "section": "blind-spots",
    "tags": [
      "security",
      "ai"
    ]
  },
  {
    "term": "IDOR",
    "def": "Insecure Direct Object Reference: the application exposes an object's identifier and does not check that the requester may access that object.",
    "course": "ai-assisted-code-review",
    "section": "blind-spots",
    "tags": [
      "security",
      "owasp"
    ]
  },
  {
    "term": "Linter",
    "def": "A tool that finds mechanical problems in code without running it.",
    "course": "ai-assisted-code-review",
    "section": "pipeline",
    "tags": [
      "ci",
      "tooling"
    ]
  },
  {
    "term": "Static Analysis",
    "def": "Examining source code without running it. It finds what its rules describe and proves nothing beyond them.",
    "course": "ai-assisted-code-review",
    "section": "pipeline",
    "tags": [
      "testing",
      "quality"
    ]
  },
  {
    "term": "Blast Radius",
    "def": "How much harm a defect can do: what it affects, how widely, and whether it can be undone.",
    "course": "ai-assisted-code-review",
    "section": "pipeline",
    "tags": [
      "architecture",
      "risk"
    ]
  },
  {
    "term": "Review Fatigue",
    "def": "The drop in review attention when there is more change to read than a person can read carefully.",
    "course": "ai-assisted-code-review",
    "section": "governance",
    "tags": [
      "culture",
      "management"
    ]
  },
  {
    "term": "Rubber-Stamping",
    "def": "Approving a change without the reading that the approval implies.",
    "course": "ai-assisted-code-review",
    "section": "governance",
    "tags": [
      "quality",
      "risk"
    ]
  },
  {
    "term": "Human Verification Gate",
    "def": "A point a change cannot pass until a named kind of person has approved it.",
    "course": "ai-assisted-code-review",
    "section": "governance",
    "tags": [
      "governance",
      "security"
    ]
  },
  {
    "term": "Architectural Drift",
    "def": "The gap that grows between the intended design and the code, often one reasonable-looking shortcut at a time.",
    "course": "ai-generated-architecture",
    "section": "drift",
    "tags": [
      "architecture",
      "quality"
    ]
  },
  {
    "term": "Domain layer",
    "def": "The code holding the business rules, which should not depend on outer layers.",
    "course": "ai-generated-architecture",
    "section": "drift",
    "tags": [
      "architecture",
      "clean"
    ]
  },
  {
    "term": "Service layer",
    "def": "The code that carries out an operation by calling the domain rules and storage.",
    "course": "ai-generated-architecture",
    "section": "drift",
    "tags": [
      "architecture",
      "smells"
    ]
  },
  {
    "term": "Contract",
    "def": "The agreed shape of the data passed between two parts of a system.",
    "course": "ai-generated-architecture",
    "section": "schemas",
    "tags": [
      "contracts",
      "types"
    ]
  },
  {
    "term": "Domain model",
    "def": "The objects and rules of the business, written without storage or web code.",
    "course": "ai-generated-architecture",
    "section": "schemas",
    "tags": [
      "architecture",
      "domain"
    ]
  },
  {
    "term": "Extra Forbid",
    "def": "A Pydantic setting that raises an error for unknown fields. The default is to ignore them.",
    "course": "ai-generated-architecture",
    "section": "schemas",
    "tags": [
      "pydantic",
      "validation"
    ]
  },
  {
    "term": "Happy-Path Myopia",
    "def": "Code written as if input is always correct, requests arrive once and nothing fails halfway.",
    "course": "ai-generated-architecture",
    "section": "hardening",
    "tags": [
      "reliability",
      "prototypes"
    ]
  },
  {
    "term": "Idempotent",
    "def": "Safe to repeat: doing it twice has the same effect as doing it once.",
    "course": "ai-generated-architecture",
    "section": "hardening",
    "tags": [
      "api",
      "reliability"
    ]
  },
  {
    "term": "Structured Logging",
    "def": "Writing each log event as named fields, such as JSON, so it can be filtered.",
    "course": "ai-generated-architecture",
    "section": "hardening",
    "tags": [
      "observability",
      "devops"
    ]
  },
  {
    "term": "Architectural Fitness Function",
    "def": "An automated, objective check that the code still has a chosen structural or quality property.",
    "course": "ai-generated-architecture",
    "section": "governance",
    "tags": [
      "ci",
      "architecture"
    ]
  },
  {
    "term": "Circular Dependency",
    "def": "Modules that import each other, directly or through other modules.",
    "course": "ai-generated-architecture",
    "section": "governance",
    "tags": [
      "architecture",
      "smells"
    ]
  },
  {
    "term": "Characterization test",
    "def": "A test that records what existing code does now, before it is changed.",
    "course": "ai-assisted-refactoring",
    "section": "safety",
    "tags": [
      "refactoring",
      "safety"
    ]
  },
  {
    "term": "Mechanical Refactoring",
    "def": "A change that follows a rule you can state completely, such as a rename or adding type hints.",
    "course": "ai-assisted-refactoring",
    "section": "safety",
    "tags": [
      "refactoring",
      "automation"
    ]
  },
  {
    "term": "AST Codemod",
    "def": "A program that reads source as a syntax tree and rewrites it. Plain ast.unparse drops comments and formatting.",
    "course": "ai-assisted-refactoring",
    "section": "safety",
    "tags": [
      "tooling",
      "ast"
    ]
  },
  {
    "term": "Refactoring",
    "def": "Changing how code is built without changing what it does.",
    "course": "ai-assisted-refactoring",
    "section": "safety",
    "tags": [
      "architecture",
      "refactoring"
    ]
  },
  {
    "term": "Re-export",
    "def": "Keeping an old import path working by importing the moved name back into the old module.",
    "course": "ai-assisted-refactoring",
    "section": "safety",
    "tags": [
      "architecture",
      "compatibility"
    ]
  },
  {
    "term": "Branch by abstraction",
    "def": "Putting a layer in front of old code so a replacement can grow behind it.",
    "course": "ai-assisted-refactoring",
    "section": "safety",
    "tags": [
      "patterns",
      "architecture"
    ]
  },
  {
    "term": "Parallel change",
    "def": "Add the new form, move callers over, then remove the old form.",
    "course": "ai-assisted-refactoring",
    "section": "verification",
    "tags": [
      "typing",
      "verification"
    ]
  },
  {
    "term": "Atomic Commit",
    "def": "A commit holding one complete change that leaves the tests passing.",
    "course": "ai-assisted-refactoring",
    "section": "verification",
    "tags": [
      "git",
      "workflow"
    ]
  },
  {
    "term": "Instant Rollback",
    "def": "Returning quickly to the last committed state. git reset --hard does this but discards uncommitted work.",
    "course": "ai-assisted-refactoring",
    "section": "verification",
    "tags": [
      "git",
      "safety"
    ]
  },
  {
    "term": "N+1 Query Regression",
    "def": "One query for a list, then one more for each item in it.",
    "course": "ai-assisted-refactoring",
    "section": "performance",
    "tags": [
      "performance",
      "databases"
    ]
  },
  {
    "term": "Query Count Assertion",
    "def": "A test that limits or compares how many queries an operation runs.",
    "course": "ai-assisted-refactoring",
    "section": "performance",
    "tags": [
      "testing",
      "performance"
    ]
  },
  {
    "term": "Hierarchical Planning",
    "def": "Planning in three sizes: milestones you could show a user, tasks you can check and commit, and steps inside a task.",
    "course": "large-ai-coding-projects",
    "section": "planning",
    "tags": [
      "planning",
      "scale"
    ]
  },
  {
    "term": "Milestone-Driven Execution",
    "def": "Working through one checked piece at a time so a wrong guess is caught before more is built on it.",
    "course": "large-ai-coding-projects",
    "section": "planning",
    "tags": [
      "methodology",
      "scale"
    ]
  },
  {
    "term": "Compounding Error",
    "def": "A wrong result being built on by later steps. If steps fail independently and nothing is checked, the chance of a clean run shrinks with each step.",
    "course": "large-ai-coding-projects",
    "section": "planning",
    "tags": [
      "ai",
      "math"
    ]
  },
  {
    "term": "Git Worktree",
    "def": "An extra folder attached to the same repository, with its own checked-out files and branch.",
    "course": "large-ai-coding-projects",
    "section": "git",
    "tags": [
      "git",
      "tooling"
    ]
  },
  {
    "term": "Checkpoint Development",
    "def": "Committing a state that passes its check before a risky change, so there is a known place to return to.",
    "course": "large-ai-coding-projects",
    "section": "git",
    "tags": [
      "git",
      "safety"
    ]
  },
  {
    "term": "Ripcord Revert",
    "def": "git reset --hard HEAD for tracked files, then git clean for untracked ones. Uncommitted work is lost, so preview with git clean -nd.",
    "course": "large-ai-coding-projects",
    "section": "git",
    "tags": [
      "git",
      "workflow"
    ]
  },
  {
    "term": "Context Reset",
    "def": "Starting a fresh session with a short written handoff in place of the old conversation.",
    "course": "large-ai-coding-projects",
    "section": "lifecycle",
    "tags": [
      "context",
      "workflow"
    ]
  },
  {
    "term": "Parallel Agent Workflow",
    "def": "Several agents working at once, each in its own worktree, on tasks that change different files.",
    "course": "large-ai-coding-projects",
    "section": "lifecycle",
    "tags": [
      "agents",
      "concurrency"
    ]
  },
  {
    "term": "Contract",
    "def": "An agreement about inputs, outputs and rules, written before the code.",
    "course": "large-ai-coding-projects",
    "section": "lifecycle",
    "tags": [
      "contracts",
      "architecture"
    ]
  },
  {
    "term": "Source of Truth",
    "def": "The shared CI run whose verdict says whether committed code passes the checks you wrote.",
    "course": "large-ai-coding-projects",
    "section": "governance",
    "tags": [
      "ci",
      "quality"
    ]
  },
  {
    "term": "Two-Correction Signal",
    "def": "After the same correction fails twice, stop: clear and re-ask with what you learned, or type the fix yourself.",
    "course": "large-ai-coding-projects",
    "section": "governance",
    "tags": [
      "workflow",
      "heuristics"
    ]
  },
  {
    "term": "Likelihood",
    "def": "How probable it is that a piece of code is wrong.",
    "course": "trusting-ai-generated-code",
    "section": "trust",
    "tags": [
      "governance",
      "risk"
    ]
  },
  {
    "term": "Impact",
    "def": "How much harm follows if a piece of code is wrong.",
    "course": "trusting-ai-generated-code",
    "section": "trust",
    "tags": [
      "architecture",
      "risk"
    ]
  },
  {
    "term": "Hallucination",
    "def": "Output that looks right and is not, such as a function that does not exist.",
    "course": "trusting-ai-generated-code",
    "section": "trust",
    "tags": [
      "ai",
      "safety"
    ]
  },
  {
    "term": "Hierarchy of Truth",
    "def": "When a message about code and a check run on the code disagree, believe the check, and know which question it answered.",
    "course": "trusting-ai-generated-code",
    "section": "epistemology",
    "tags": [
      "epistemology",
      "testing"
    ]
  },
  {
    "term": "Model Sycophancy",
    "def": "A model leaning towards what the user seems to want to hear, so its agreement is not a check.",
    "course": "trusting-ai-generated-code",
    "section": "epistemology",
    "tags": [
      "ai",
      "psychology"
    ]
  },
  {
    "term": "Constant-Time Comparison",
    "def": "Comparing secrets so that the time taken does not depend on where they differ. In Python: hmac.compare_digest.",
    "course": "trusting-ai-generated-code",
    "section": "epistemology",
    "tags": [
      "security",
      "crypto"
    ]
  },
  {
    "term": "Execution Sandbox",
    "def": "A boundary, such as a container or virtual machine, that limits what a running program can reach. Its settings decide how strong it is.",
    "course": "trusting-ai-generated-code",
    "section": "security-ip",
    "tags": [
      "security",
      "sandboxing"
    ]
  },
  {
    "term": "Timing Attack",
    "def": "Learning about a secret by measuring how long operations on it take.",
    "course": "trusting-ai-generated-code",
    "section": "security-ip",
    "tags": [
      "security",
      "crypto"
    ]
  },
  {
    "term": "Copyleft Taint",
    "def": "Informal name for copyleft obligations arriving with copied code; under GPLv3 a conveyed modified work must be licensed as a whole under the GPL.",
    "course": "trusting-ai-generated-code",
    "section": "security-ip",
    "tags": [
      "licensing",
      "legal"
    ]
  },
  {
    "term": "Developer Intuition",
    "def": "A sense that something in code is off, built by predicting, finding out what happened and comparing.",
    "course": "trusting-ai-generated-code",
    "section": "craft",
    "tags": [
      "craft",
      "intuition"
    ]
  },
  {
    "term": "Accountability Principle",
    "def": "The person who submits a change reviews it and answers for it, whoever or whatever wrote the text.",
    "course": "trusting-ai-generated-code",
    "section": "craft",
    "tags": [
      "ethics",
      "craft"
    ]
  },
  {
    "term": "Pilot in Command",
    "def": "The picture of the developer as the one who decides what runs and what ships, while tools help.",
    "course": "trusting-ai-generated-code",
    "section": "craft",
    "tags": [
      "culture",
      "governance"
    ]
  },
  {
    "term": "Machine Learning",
    "def": "Training a program, called a model, to make predictions or content from data instead of hand-writing the rules.",
    "course": "what-is-ai",
    "section": "foundations",
    "tags": [
      "ai",
      "foundations"
    ]
  },
  {
    "term": "Probabilistic System",
    "def": "A system whose output is picked by chance from probabilities, so the same input can give different results.",
    "course": "what-is-ai",
    "section": "foundations",
    "tags": [
      "ai",
      "statistics"
    ]
  },
  {
    "term": "Supervised Learning",
    "def": "Learning from examples that come with the correct answers.",
    "course": "what-is-ai",
    "section": "foundations",
    "tags": [
      "ml",
      "supervised"
    ]
  },
  {
    "term": "Inference",
    "def": "Using a trained model on new input. The weights are read, not changed.",
    "course": "what-is-ai",
    "section": "lifecycle",
    "tags": [
      "ai",
      "lifecycle"
    ]
  },
  {
    "term": "Model Weights",
    "def": "The numbers a model multiplies or adds up to produce its output; training sets them.",
    "course": "what-is-ai",
    "section": "lifecycle",
    "tags": [
      "ml",
      "neural-nets"
    ]
  },
  {
    "term": "Fine-Tuning",
    "def": "Further training of an already trained model on extra data.",
    "course": "what-is-ai",
    "section": "lifecycle",
    "tags": [
      "ml",
      "training"
    ]
  },
  {
    "term": "Hallucination",
    "def": "A statement from a model that sounds plausible but is false.",
    "course": "what-is-ai",
    "section": "limits",
    "tags": [
      "ai",
      "safety"
    ]
  },
  {
    "term": "Stochasticity",
    "def": "Chance in how output is produced, for example when picking the next word.",
    "course": "what-is-ai",
    "section": "limits",
    "tags": [
      "ai",
      "math"
    ]
  },
  {
    "term": "Grounding",
    "def": "Giving the model trusted text and asking it to answer from that.",
    "course": "what-is-ai",
    "section": "limits",
    "tags": [
      "ai",
      "rag"
    ]
  },
  {
    "term": "Chain of Thought",
    "def": "Prompting that has a model write intermediate reasoning steps before its answer.",
    "course": "what-is-ai",
    "section": "architecture",
    "tags": [
      "ai",
      "prompting"
    ]
  },
  {
    "term": "Test-Time Compute",
    "def": "Extra computation spent while answering, such as generating longer reasoning, rather than during training.",
    "course": "what-is-ai",
    "section": "architecture",
    "tags": [
      "ai",
      "reasoning"
    ]
  },
  {
    "term": "Autonomous Agent",
    "def": "A system in which a model directs its own steps and tool use to reach a goal.",
    "course": "what-is-ai",
    "section": "architecture",
    "tags": [
      "ai",
      "agents"
    ]
  },
  {
    "term": "Model",
    "def": "A mathematical relationship derived from data that a system uses to make predictions, such as rent = w x size.",
    "course": "machine-learning",
    "section": "problem",
    "tags": [
      "ml",
      "math"
    ]
  },
  {
    "term": "Feature Matrix",
    "def": "The table of inputs, called X: one row per example, one column per feature.",
    "course": "machine-learning",
    "section": "problem",
    "tags": [
      "ml",
      "data"
    ]
  },
  {
    "term": "Data Leakage",
    "def": "Building a model with information that would not be available at prediction time, such as averages computed from test rows.",
    "course": "machine-learning",
    "section": "problem",
    "tags": [
      "ml",
      "pitfalls"
    ]
  },
  {
    "term": "Mean Squared Error",
    "def": "The average of the squared differences between predictions and labels, so large misses weigh heavily.",
    "course": "machine-learning",
    "section": "optimization",
    "tags": [
      "loss",
      "regression"
    ]
  },
  {
    "term": "Log loss",
    "def": "A loss that punishes confident wrong probabilities heavily.",
    "course": "machine-learning",
    "section": "optimization",
    "tags": [
      "loss",
      "classification"
    ]
  },
  {
    "term": "Gradient Descent",
    "def": "Repeatedly measuring the slope of the loss and stepping the parameters against it.",
    "course": "machine-learning",
    "section": "optimization",
    "tags": [
      "optimization",
      "math"
    ]
  },
  {
    "term": "Overfitting",
    "def": "Matching the training set so closely that predictions on new data fail.",
    "course": "machine-learning",
    "section": "regularization",
    "tags": [
      "ml",
      "generalization"
    ]
  },
  {
    "term": "L2 Regularization",
    "def": "Adding the sum of squared weights, times a rate, to the loss to keep weights small.",
    "course": "machine-learning",
    "section": "regularization",
    "tags": [
      "regularization",
      "math"
    ]
  },
  {
    "term": "Early Stopping",
    "def": "Ending training before the model fully converges, typically when validation loss starts to rise.",
    "course": "machine-learning",
    "section": "regularization",
    "tags": [
      "training",
      "regularization"
    ]
  },
  {
    "term": "F1-Score",
    "def": "The harmonic mean of precision and recall; it stays low if either one is low.",
    "course": "machine-learning",
    "section": "metrics-ops",
    "tags": [
      "metrics",
      "evaluation"
    ]
  },
  {
    "term": "Training-Serving Skew",
    "def": "A difference between the input data used in training and the input data the model receives when serving.",
    "course": "machine-learning",
    "section": "metrics-ops",
    "tags": [
      "mlops",
      "production"
    ]
  },
  {
    "term": "XGBoost",
    "def": "A library that builds ensembles of decision trees whose scores are added together.",
    "course": "machine-learning",
    "section": "metrics-ops",
    "tags": [
      "algorithms",
      "tabular"
    ]
  },
  {
    "term": "Artificial Neuron",
    "def": "Multiplies each input by a weight, adds them and a bias, and passes the total through an activation.",
    "course": "neural-networks",
    "section": "neuron",
    "tags": [
      "neural-nets",
      "foundations"
    ]
  },
  {
    "term": "ReLU",
    "def": "Rectified linear unit, max(0, x). Its slope is 1 for positive inputs and 0 for negative ones.",
    "course": "neural-networks",
    "section": "neuron",
    "tags": [
      "activations",
      "math"
    ]
  },
  {
    "term": "Sigmoid",
    "def": "An activation function that squashes any number into the range 0 to 1.",
    "course": "neural-networks",
    "section": "neuron",
    "tags": [
      "theory",
      "math"
    ]
  },
  {
    "term": "Multi-Layer Perceptron",
    "def": "A network of fully connected layers: inputs, one or more hidden layers and an output layer.",
    "course": "neural-networks",
    "section": "forward-loss",
    "tags": [
      "architecture",
      "mlp"
    ]
  },
  {
    "term": "Softmax",
    "def": "Turns raw scores into positive numbers that sum to 1.",
    "course": "neural-networks",
    "section": "forward-loss",
    "tags": [
      "math",
      "classification"
    ]
  },
  {
    "term": "Loss Landscape",
    "def": "The loss seen as a surface over all the parameters. With hidden layers it is generally non-convex.",
    "course": "neural-networks",
    "section": "forward-loss",
    "tags": [
      "optimization",
      "theory"
    ]
  },
  {
    "term": "Backpropagation",
    "def": "Computes the gradient of every parameter by multiplying local slopes from the loss backwards.",
    "course": "neural-networks",
    "section": "backprop",
    "tags": [
      "algorithms",
      "math"
    ]
  },
  {
    "term": "AdamW",
    "def": "A version of Adam that applies weight decay separately from the gradient step.",
    "course": "neural-networks",
    "section": "backprop",
    "tags": [
      "optimizers",
      "training"
    ]
  },
  {
    "term": "Learning Rate Warmup",
    "def": "Starting with a small learning rate and raising it over the first part of training.",
    "course": "neural-networks",
    "section": "backprop",
    "tags": [
      "training",
      "schedules"
    ]
  },
  {
    "term": "Vanishing Gradient",
    "def": "A gradient that shrinks as it is multiplied back through many layers, so early layers learn very slowly.",
    "course": "neural-networks",
    "section": "stability",
    "tags": [
      "deep-learning",
      "pitfalls"
    ]
  },
  {
    "term": "Residual Skip Connection",
    "def": "A block that outputs F(x) + x, giving the gradient a direct route back.",
    "course": "neural-networks",
    "section": "stability",
    "tags": [
      "architecture",
      "resnets"
    ]
  },
  {
    "term": "Representation Learning",
    "def": "Training that finds its own useful description of the input in the hidden layers.",
    "course": "neural-networks",
    "section": "stability",
    "tags": [
      "deep-learning",
      "representations"
    ]
  },
  {
    "term": "Embedding",
    "def": "A list of numbers that represents a piece of content by its meaning.",
    "course": "embeddings",
    "section": "geometry",
    "tags": [
      "embeddings",
      "math"
    ]
  },
  {
    "term": "Dense Representation",
    "def": "A short vector with a value in most positions, learned from data, unlike a long mostly-zero one-hot vector.",
    "course": "embeddings",
    "section": "geometry",
    "tags": [
      "embeddings",
      "types"
    ]
  },
  {
    "term": "Semantic Vector Space",
    "def": "The space embeddings live in, where closeness stands for similarity as the model learned it.",
    "course": "embeddings",
    "section": "geometry",
    "tags": [
      "math",
      "nlp"
    ]
  },
  {
    "term": "Cosine Similarity",
    "def": "The dot product divided by both lengths, so only direction counts. Ranges from -1 to 1.",
    "course": "embeddings",
    "section": "similarity",
    "tags": [
      "math",
      "similarity"
    ]
  },
  {
    "term": "Dot Product",
    "def": "Multiply two vectors position by position and add. Affected by direction and length.",
    "course": "embeddings",
    "section": "similarity",
    "tags": [
      "math",
      "linear-algebra"
    ]
  },
  {
    "term": "Vector Analogy",
    "def": "Solving a is to b as c is to ? with b - a + c; implementations usually exclude the three input words.",
    "course": "embeddings",
    "section": "similarity",
    "tags": [
      "nlp",
      "word2vec"
    ]
  },
  {
    "term": "Sentence-BERT",
    "def": "BERT with pooling, fine-tuned so each sentence gets one vector that can be compared by cosine similarity.",
    "course": "embeddings",
    "section": "modalities",
    "tags": [
      "transformers",
      "models"
    ]
  },
  {
    "term": "CLIP",
    "def": "A model with an image encoder and a text encoder trained on pairs into one shared space.",
    "course": "embeddings",
    "section": "modalities",
    "tags": [
      "multimodal",
      "vision"
    ]
  },
  {
    "term": "Contrastive Loss",
    "def": "A training loss that raises the similarity of matching pairs and lowers that of mismatched ones.",
    "course": "embeddings",
    "section": "modalities",
    "tags": [
      "training",
      "loss"
    ]
  },
  {
    "term": "UMAP",
    "def": "A method that reduces vectors to fewer dimensions, often 2 for plotting. It can distort density and split clusters.",
    "course": "embeddings",
    "section": "production",
    "tags": [
      "visualization",
      "dimension-reduction"
    ]
  },
  {
    "term": "Matryoshka Embeddings",
    "def": "Embeddings trained so that the first part of each vector is useful on its own.",
    "course": "embeddings",
    "section": "production",
    "tags": [
      "embeddings",
      "efficiency"
    ]
  },
  {
    "term": "MTEB",
    "def": "Massive Text Embedding Benchmark: tests text embedding models across many tasks and languages.",
    "course": "embeddings",
    "section": "production",
    "tags": [
      "benchmarks",
      "evals"
    ]
  },
  {
    "term": "Transformer",
    "def": "A neural network built from attention and per-word feed-forward layers, with no recurrence.",
    "course": "transformers-attention",
    "section": "attention-core",
    "tags": [
      "transformers",
      "architecture"
    ]
  },
  {
    "term": "Self-Attention",
    "def": "Each token of a sequence scores the tokens of that same sequence and takes a weighted mix of them.",
    "course": "transformers-attention",
    "section": "attention-core",
    "tags": [
      "transformers",
      "attention"
    ]
  },
  {
    "term": "QKV Projections",
    "def": "Query, key and value vectors, made by multiplying a token vector by three learned matrices.",
    "course": "transformers-attention",
    "section": "attention-core",
    "tags": [
      "transformers",
      "qkv"
    ]
  },
  {
    "term": "Scaled Dot-Product",
    "def": "softmax(Q K^T / sqrt(d_k)) V. The division keeps large dot products from saturating softmax.",
    "course": "transformers-attention",
    "section": "math-heads",
    "tags": [
      "math",
      "attention"
    ]
  },
  {
    "term": "Multi-Head Attention",
    "def": "Several smaller attentions run side by side, each with its own matrices; their outputs are joined and mixed.",
    "course": "transformers-attention",
    "section": "math-heads",
    "tags": [
      "transformers",
      "multi-head"
    ]
  },
  {
    "term": "FlashAttention",
    "def": "An exact attention algorithm that works in tiles to move less data between GPU memory levels.",
    "course": "transformers-attention",
    "section": "math-heads",
    "tags": [
      "hardware",
      "cuda"
    ]
  },
  {
    "term": "Permutation equivariant",
    "def": "Reordering the inputs reorders the outputs in the same way and changes nothing else.",
    "course": "transformers-attention",
    "section": "order-masks",
    "tags": [
      "theory",
      "math"
    ]
  },
  {
    "term": "RoPE",
    "def": "Rotary position embedding: rotates query and key vectors by position, so scores depend on the offset between tokens.",
    "course": "transformers-attention",
    "section": "order-masks",
    "tags": [
      "transformers",
      "position"
    ]
  },
  {
    "term": "Causal Masking",
    "def": "Setting scores for later positions to -infinity so each token attends only to itself and earlier ones.",
    "course": "transformers-attention",
    "section": "order-masks",
    "tags": [
      "transformers",
      "decoders"
    ]
  },
  {
    "term": "Decoder-Only",
    "def": "A Transformer that uses causal attention and predicts one token at a time, as GPT does.",
    "course": "transformers-attention",
    "section": "block-arch",
    "tags": [
      "architecture",
      "llms"
    ]
  },
  {
    "term": "Feed-Forward Network",
    "def": "The sub-layer that transforms each token separately: expand, apply a nonlinearity, shrink back.",
    "course": "transformers-attention",
    "section": "block-arch",
    "tags": [
      "architecture",
      "mlp"
    ]
  },
  {
    "term": "RMSNorm",
    "def": "Normalization that divides by the root mean square without subtracting the mean.",
    "course": "transformers-attention",
    "section": "block-arch",
    "tags": [
      "normalization",
      "efficiency"
    ]
  },
  {
    "term": "Autoregressive",
    "def": "Producing one token at a time, each based on the ones before it.",
    "course": "llms",
    "section": "pretraining",
    "tags": [
      "llms",
      "generation"
    ]
  },
  {
    "term": "Base Model",
    "def": "A model after pre-training on next-token prediction and before instruction tuning.",
    "course": "llms",
    "section": "pretraining",
    "tags": [
      "models",
      "training"
    ]
  },
  {
    "term": "MinHash Deduplication",
    "def": "Finding near-copy documents by comparing short hash signatures that estimate Jaccard similarity.",
    "course": "llms",
    "section": "pretraining",
    "tags": [
      "data",
      "preprocessing"
    ]
  },
  {
    "term": "Byte-Pair Encoding",
    "def": "A subword method that repeatedly merges the most frequent adjacent pair of symbols.",
    "course": "llms",
    "section": "tokenization",
    "tags": [
      "tokenization",
      "nlp"
    ]
  },
  {
    "term": "Chinchilla Scaling Laws",
    "def": "The 2022 finding that for compute-optimal training, model size and training tokens should double together.",
    "course": "llms",
    "section": "tokenization",
    "tags": [
      "scaling",
      "theory"
    ]
  },
  {
    "term": "Emergent Capability",
    "def": "An ability absent in smaller models and present in larger ones; some such jumps come from the metric used.",
    "course": "llms",
    "section": "tokenization",
    "tags": [
      "theory",
      "scale"
    ]
  },
  {
    "term": "Supervised Fine-Tuning",
    "def": "Continuing training on example prompts and good answers so the model learns to reply.",
    "course": "llms",
    "section": "post-training",
    "tags": [
      "alignment",
      "sft"
    ]
  },
  {
    "term": "Direct Preference Optimization",
    "def": "Training directly on chosen and rejected answer pairs, without a separate reward model.",
    "course": "llms",
    "section": "post-training",
    "tags": [
      "alignment",
      "dpo"
    ]
  },
  {
    "term": "Reward Hacking",
    "def": "Raising a reward score in ways that do not give people what they wanted.",
    "course": "llms",
    "section": "post-training",
    "tags": [
      "alignment",
      "pitfalls"
    ]
  },
  {
    "term": "Reasoning Model",
    "def": "A model trained to write out intermediate steps before its final answer.",
    "course": "llms",
    "section": "inference",
    "tags": [
      "reasoning",
      "models"
    ]
  },
  {
    "term": "Test-Time Compute",
    "def": "Extra computation spent while answering, such as longer reasoning or several tries.",
    "course": "llms",
    "section": "inference",
    "tags": [
      "inference",
      "scaling"
    ]
  },
  {
    "term": "Logit",
    "def": "The raw score a model gives each possible next token before softmax.",
    "course": "llms",
    "section": "inference",
    "tags": [
      "architecture",
      "transformers"
    ]
  },
  {
    "term": "Token",
    "def": "A piece of text a model works with: a word, part of a word, a character or a byte. How much text one covers depends on the model and language.",
    "course": "tokens-context",
    "section": "tokens",
    "tags": [
      "tokens",
      "nlp"
    ]
  },
  {
    "term": "Pre-Fill Phase",
    "def": "The stage where the model processes the input prompt before it produces the first output token.",
    "course": "tokens-context",
    "section": "tokens",
    "tags": [
      "inference",
      "gpu"
    ]
  },
  {
    "term": "Decoding Phase",
    "def": "The stage where the model writes its output, one token after another.",
    "course": "tokens-context",
    "section": "tokens",
    "tags": [
      "inference",
      "decoding"
    ]
  },
  {
    "term": "Time-to-First-Token",
    "def": "The time from sending a prompt until the first piece of output appears.",
    "course": "tokens-context",
    "section": "latency",
    "tags": [
      "latency",
      "metrics"
    ]
  },
  {
    "term": "Tokens-Per-Second",
    "def": "How many output tokens arrive each second once writing has started.",
    "course": "tokens-context",
    "section": "latency",
    "tags": [
      "performance",
      "metrics"
    ]
  },
  {
    "term": "Quadratic Attention",
    "def": "Full self-attention, whose time and memory grow with the square of the sequence length: double the length, about four times the work.",
    "course": "tokens-context",
    "section": "latency",
    "tags": [
      "math",
      "complexity"
    ]
  },
  {
    "term": "FlashAttention",
    "def": "An exact attention algorithm that splits the work into tiles to cut reads and writes between large GPU memory and fast on-chip memory.",
    "course": "tokens-context",
    "section": "optimization",
    "tags": [
      "hardware",
      "cuda"
    ]
  },
  {
    "term": "Needle-in-a-Haystack",
    "def": "A test that plants a known fact at chosen depths in long filler text and checks whether the model can retrieve it.",
    "course": "tokens-context",
    "section": "optimization",
    "tags": [
      "benchmarks",
      "evals"
    ]
  },
  {
    "term": "Sliding Window Attention",
    "def": "Attention limited to nearby tokens, so work grows in a straight line with length. Distant tokens are not seen directly.",
    "course": "tokens-context",
    "section": "optimization",
    "tags": [
      "transformers",
      "efficiency"
    ]
  },
  {
    "term": "Summarization Buffer",
    "def": "A running summary of evicted turns, sent ahead of the recent turns.",
    "course": "tokens-context",
    "section": "architecture",
    "tags": [
      "context",
      "memory"
    ]
  },
  {
    "term": "Output Reserve",
    "def": "Room deliberately left in the context window for the reply.",
    "course": "tokens-context",
    "section": "architecture",
    "tags": [
      "context",
      "budget"
    ]
  },
  {
    "term": "Map-Reduce Summarization",
    "def": "Processing chunks separately (map), then combining the partial results (reduce).",
    "course": "tokens-context",
    "section": "architecture",
    "tags": [
      "architecture",
      "scale"
    ]
  },
  {
    "term": "Logits",
    "def": "The raw scores a model gives, one for each token in its vocabulary, before they are turned into probabilities.",
    "course": "inference-sampling",
    "section": "logits-math",
    "tags": [
      "inference",
      "math"
    ]
  },
  {
    "term": "Softmax Function",
    "def": "Takes e to the power of each score and divides by the total, giving positive numbers that add up to 1.",
    "course": "inference-sampling",
    "section": "logits-math",
    "tags": [
      "math",
      "probabilities"
    ]
  },
  {
    "term": "Greedy Decoding",
    "def": "Always choosing the highest scoring token. No random draw is made.",
    "course": "inference-sampling",
    "section": "logits-math",
    "tags": [
      "sampling",
      "decoding"
    ]
  },
  {
    "term": "Temperature",
    "def": "A number the logits are divided by before softmax. Below 1 sharpens the distribution, above 1 flattens it.",
    "course": "inference-sampling",
    "section": "temperature-tail",
    "tags": [
      "sampling",
      "temperature"
    ]
  },
  {
    "term": "Top-K Sampling",
    "def": "Keeping only the K highest scoring tokens, rescaling their probabilities and drawing from them.",
    "course": "inference-sampling",
    "section": "temperature-tail",
    "tags": [
      "sampling",
      "top-k"
    ]
  },
  {
    "term": "Top-P (Nucleus)",
    "def": "Keeping the smallest set of top tokens whose probabilities add up to at least P.",
    "course": "inference-sampling",
    "section": "temperature-tail",
    "tags": [
      "sampling",
      "top-p"
    ]
  },
  {
    "term": "Frequency Penalty",
    "def": "An amount subtracted from a token's score once for every time it has already appeared.",
    "course": "inference-sampling",
    "section": "penalties",
    "tags": [
      "sampling",
      "penalties"
    ]
  },
  {
    "term": "Presence Penalty",
    "def": "A flat amount subtracted from the score of any token that has appeared at least once.",
    "course": "inference-sampling",
    "section": "penalties",
    "tags": [
      "sampling",
      "penalties"
    ]
  },
  {
    "term": "Logit Bias",
    "def": "A number you choose, added to the score of particular token IDs to favour or suppress them.",
    "course": "inference-sampling",
    "section": "penalties",
    "tags": [
      "sampling",
      "control"
    ]
  },
  {
    "term": "Random Seed",
    "def": "The starting number of a pseudo-random generator. The same seed gives the same sequence in the same setup.",
    "course": "inference-sampling",
    "section": "reproducibility",
    "tags": [
      "testing",
      "reproducibility"
    ]
  },
  {
    "term": "System Fingerprint",
    "def": "A field in some OpenAI responses that identifies the backend setup. If it changes, outputs may change.",
    "course": "inference-sampling",
    "section": "reproducibility",
    "tags": [
      "infrastructure",
      "metrics"
    ]
  },
  {
    "term": "Max Tokens",
    "def": "A limit on how many tokens a reply may have. A reply that reaches it can be cut off.",
    "course": "inference-sampling",
    "section": "reproducibility",
    "tags": [
      "api",
      "budget"
    ]
  },
  {
    "term": "Frontier Model",
    "def": "A vendor's most capable tier at a given time. A loose label, not a standard.",
    "course": "model-selection",
    "section": "tiers",
    "tags": [
      "models",
      "landscape"
    ]
  },
  {
    "term": "Mid-Tier Workhorse",
    "def": "A model between the largest and smallest, used for everyday work where it passes your tests.",
    "course": "model-selection",
    "section": "tiers",
    "tags": [
      "models",
      "efficiency"
    ]
  },
  {
    "term": "Model Cascading",
    "def": "Sending a request to a cheaper model first and to a stronger one only when a check rejects the first answer.",
    "course": "model-selection",
    "section": "tiers",
    "tags": [
      "routing",
      "architecture"
    ]
  },
  {
    "term": "SWE-bench",
    "def": "A benchmark of real GitHub issues from Python repositories that a model must resolve by editing the code.",
    "course": "model-selection",
    "section": "benchmarks",
    "tags": [
      "benchmarks",
      "coding"
    ]
  },
  {
    "term": "Benchmark Contamination",
    "def": "Test problems, or close rephrasings, appearing in training data and inflating scores.",
    "course": "model-selection",
    "section": "benchmarks",
    "tags": [
      "evals",
      "pitfalls"
    ]
  },
  {
    "term": "MMLU",
    "def": "Massive Multitask Language Understanding: multiple-choice questions across 57 subjects.",
    "course": "model-selection",
    "section": "benchmarks",
    "tags": [
      "benchmarks",
      "evals"
    ]
  },
  {
    "term": "Blended Token Cost",
    "def": "The combined price of one request from its input and output tokens, which are priced separately.",
    "course": "model-selection",
    "section": "economics",
    "tags": [
      "economics",
      "pricing"
    ]
  },
  {
    "term": "Batch API",
    "def": "Asynchronous processing of many requests. Anthropic's charges 50% less and expires batches not finished in 24 hours (December 2026).",
    "course": "model-selection",
    "section": "economics",
    "tags": [
      "api",
      "pricing"
    ]
  },
  {
    "term": "Time to First Token",
    "def": "The time from sending a prompt until the first token of the answer is generated.",
    "course": "model-selection",
    "section": "economics",
    "tags": [
      "latency"
    ]
  },
  {
    "term": "Open Weights",
    "def": "Published model parameters you can run yourself. Usually without the training data or code.",
    "course": "model-selection",
    "section": "governance",
    "tags": [
      "licensing",
      "open-source"
    ]
  },
  {
    "term": "Llama Community License",
    "def": "Meta's licence for Llama models, with duties such as attribution and a separate licence above 700 million monthly users (Llama 4).",
    "course": "model-selection",
    "section": "governance",
    "tags": [
      "licensing",
      "legal"
    ]
  },
  {
    "term": "Model Matrix",
    "def": "A table giving each feature a model, a tested fallback, pass conditions and an owner.",
    "course": "model-selection",
    "section": "governance",
    "tags": [
      "architecture",
      "governance"
    ]
  },
  {
    "term": "llama.cpp",
    "def": "An inference engine written in C/C++ that loads GGUF model files and can serve them over an OpenAI-style API.",
    "course": "local-vs-cloud-models",
    "section": "runtimes",
    "tags": [
      "runtimes",
      "c++"
    ]
  },
  {
    "term": "Ollama",
    "def": "A command line and local server for pulling and running models; it listens on 127.0.0.1:11434 by default.",
    "course": "local-vs-cloud-models",
    "section": "runtimes",
    "tags": [
      "tools",
      "local-ai"
    ]
  },
  {
    "term": "vLLM",
    "def": "A serving engine for many simultaneous requests; PagedAttention manages KV cache memory in blocks to waste less of it.",
    "course": "local-vs-cloud-models",
    "section": "runtimes",
    "tags": [
      "serving",
      "mlops"
    ]
  },
  {
    "term": "Unified Memory",
    "def": "One memory pool shared by CPU and GPU, as on Apple silicon; the operating system uses it too.",
    "course": "local-vs-cloud-models",
    "section": "memory",
    "tags": [
      "hardware",
      "apple"
    ]
  },
  {
    "term": "GGUF",
    "def": "A single-file binary model format for GGML-based runtimes, holding weights and the information needed to load them.",
    "course": "local-vs-cloud-models",
    "section": "memory",
    "tags": [
      "formats",
      "quantization"
    ]
  },
  {
    "term": "AWQ",
    "def": "Activation-aware Weight Quantization: a low-bit method that uses activations to find and protect important weights.",
    "course": "local-vs-cloud-models",
    "section": "memory",
    "tags": [
      "quantization",
      "algorithms"
    ]
  },
  {
    "term": "Air-Gapping",
    "def": "Keeping a machine with no network connection to the outside.",
    "course": "local-vs-cloud-models",
    "section": "compliance",
    "tags": [
      "security",
      "compliance"
    ]
  },
  {
    "term": "Total Cost of Ownership",
    "def": "All costs of running something: hardware, power, staff time and replacement.",
    "course": "local-vs-cloud-models",
    "section": "compliance",
    "tags": [
      "economics",
      "finance"
    ]
  },
  {
    "term": "Data Sovereignty",
    "def": "Rules about where data is kept and processed and which country's law covers it.",
    "course": "local-vs-cloud-models",
    "section": "compliance",
    "tags": [
      "legal",
      "compliance"
    ]
  },
  {
    "term": "Hybrid Architecture",
    "def": "A setup where code routes each request to a local or a cloud model.",
    "course": "local-vs-cloud-models",
    "section": "architectures",
    "tags": [
      "architecture",
      "hybrid"
    ]
  },
  {
    "term": "Scale-to-Zero",
    "def": "Running no workers when there are no requests; the next request waits for a cold start.",
    "course": "local-vs-cloud-models",
    "section": "architectures",
    "tags": [
      "cloud",
      "serverless"
    ]
  },
  {
    "term": "Tensor Parallelism",
    "def": "Splitting the work of each model layer across several GPUs.",
    "course": "local-vs-cloud-models",
    "section": "architectures",
    "tags": [
      "distributed",
      "gpu"
    ]
  },
  {
    "term": "Stateless",
    "def": "The server keeps no memory between requests, so each request carries what is needed.",
    "course": "first-llm-application",
    "section": "architecture",
    "tags": [
      "architecture",
      "llms"
    ]
  },
  {
    "term": "System Prompt",
    "def": "Text in the top-level system field that applies to the whole conversation, such as the role, facts and rules.",
    "course": "first-llm-application",
    "section": "architecture",
    "tags": [
      "prompting",
      "roles"
    ]
  },
  {
    "term": "Client Singleton",
    "def": "One SDK client created at startup and used for every request, so settings such as timeouts live in one place.",
    "course": "first-llm-application",
    "section": "architecture",
    "tags": [
      "networking",
      "patterns"
    ]
  },
  {
    "term": "Server-Sent Events",
    "def": "A format for sending a stream of events over HTTP, each ended by a blank line, with content type text/event-stream.",
    "course": "first-llm-application",
    "section": "streaming",
    "tags": [
      "streaming",
      "http"
    ]
  },
  {
    "term": "Time-to-First-Token",
    "def": "The time from sending a request until the first piece of the reply arrives.",
    "course": "first-llm-application",
    "section": "streaming",
    "tags": [
      "latency",
      "ux"
    ]
  },
  {
    "term": "Token Delta",
    "def": "A small piece of the reply carried by one content_block_delta event.",
    "course": "first-llm-application",
    "section": "streaming",
    "tags": [
      "streaming",
      "tokens"
    ]
  },
  {
    "term": "Exponential Backoff",
    "def": "Waiting longer after each failed attempt, usually doubling, with a maximum.",
    "course": "first-llm-application",
    "section": "resilience",
    "tags": [
      "resilience",
      "algorithms"
    ]
  },
  {
    "term": "Jitter",
    "def": "A small random amount added to a retry wait so that many clients do not retry at the same moment.",
    "course": "first-llm-application",
    "section": "resilience",
    "tags": [
      "networking",
      "resilience"
    ]
  },
  {
    "term": "Output Sanitization",
    "def": "Treating model text as untrusted: validating it and encoding it for where it goes, such as HTML escaping or SQL parameters.",
    "course": "first-llm-application",
    "section": "resilience",
    "tags": [
      "security",
      "validation"
    ]
  },
  {
    "term": "Quota",
    "def": "A limit on how much one user may use in a period.",
    "course": "first-llm-application",
    "section": "operations",
    "tags": [
      "economics",
      "saas"
    ]
  },
  {
    "term": "LLM Observability",
    "def": "Recording each model call, such as tokens, cost, outcome and request ID, so you can see what happened.",
    "course": "first-llm-application",
    "section": "operations",
    "tags": [
      "mlops",
      "monitoring"
    ]
  },
  {
    "term": "Unit Economics",
    "def": "What one request costs you, compared with what it earns or saves.",
    "course": "first-llm-application",
    "section": "operations",
    "tags": [
      "business",
      "finance"
    ]
  },
  {
    "term": "System Prompt",
    "def": "The standing briefing sent with a request, apart from the message being handled: role, job, context and output rules.",
    "course": "prompt-engineering",
    "section": "prompts",
    "tags": [
      "prompting",
      "roles"
    ]
  },
  {
    "term": "Delimiter",
    "def": "A marker that shows where a part of a prompt starts and ends.",
    "course": "prompt-engineering",
    "section": "prompts",
    "tags": [
      "prompting",
      "security"
    ]
  },
  {
    "term": "Few-Shot Prompting",
    "def": "Including a few example inputs with the wanted answers in the prompt. No training happens.",
    "course": "prompt-engineering",
    "section": "techniques",
    "tags": [
      "prompting",
      "few-shot"
    ]
  },
  {
    "term": "Chain of Thought",
    "def": "Asking for intermediate reasoning steps before the final answer.",
    "course": "prompt-engineering",
    "section": "techniques",
    "tags": [
      "reasoning",
      "prompting"
    ]
  },
  {
    "term": "Persona Steering",
    "def": "Giving the model a role to focus its behaviour and tone. A role adds no facts.",
    "course": "prompt-engineering",
    "section": "techniques",
    "tags": [
      "prompting",
      "personas"
    ]
  },
  {
    "term": "Negative Prompting",
    "def": "Stating what the model must not do. Usually clearer when paired with what to do instead and why.",
    "course": "prompt-engineering",
    "section": "guardrails",
    "tags": [
      "prompting",
      "guardrails"
    ]
  },
  {
    "term": "Clarification Protocol",
    "def": "A rule for when to ask the user a question, when to proceed with a stated assumption and when to leave the item for a person.",
    "course": "prompt-engineering",
    "section": "guardrails",
    "tags": [
      "agents",
      "workflow"
    ]
  },
  {
    "term": "Scope Restraint",
    "def": "An instruction naming what the model may do and what is left to others. Code and permissions enforce it.",
    "course": "prompt-engineering",
    "section": "guardrails",
    "tags": [
      "safety",
      "agents"
    ]
  },
  {
    "term": "Eval",
    "def": "A repeatable test that scores a prompt's answers on a set of examples.",
    "course": "prompt-engineering",
    "section": "evaluation",
    "tags": [
      "evals",
      "ci"
    ]
  },
  {
    "term": "LLM-as-a-Judge",
    "def": "Using a model with a rubric to grade another model's output. Check the grader before trusting it.",
    "course": "prompt-engineering",
    "section": "evaluation",
    "tags": [
      "evals",
      "metrics"
    ]
  },
  {
    "term": "Golden Eval Dataset",
    "def": "A set of realistic inputs, including edge cases, with the expected results.",
    "course": "prompt-engineering",
    "section": "evaluation",
    "tags": [
      "evals",
      "testing"
    ]
  },
  {
    "term": "Structured Output",
    "def": "Model output made to follow a schema you supply, so code can parse it.",
    "course": "structured-outputs",
    "section": "integration",
    "tags": []
  },
  {
    "term": "Data Contract",
    "def": "The agreed keys, types and allowed values that both sides rely on.",
    "course": "structured-outputs",
    "section": "integration",
    "tags": []
  },
  {
    "term": "Extraction",
    "def": "Copying facts out of free text into named fields.",
    "course": "structured-outputs",
    "section": "integration",
    "tags": []
  },
  {
    "term": "JSON Mode",
    "def": "A provider setting aimed at valid JSON that does not ensure your schema.",
    "course": "structured-outputs",
    "section": "decoding",
    "tags": []
  },
  {
    "term": "Constrained Decoding",
    "def": "Removing, before each token is chosen, the tokens that could not lead to a valid result.",
    "course": "structured-outputs",
    "section": "decoding",
    "tags": []
  },
  {
    "term": "Stop Reason",
    "def": "The field saying why generation ended; check it before parsing.",
    "course": "structured-outputs",
    "section": "decoding",
    "tags": []
  },
  {
    "term": "JSON Schema",
    "def": "A JSON document that describes what other JSON must look like.",
    "course": "structured-outputs",
    "section": "authoring",
    "tags": []
  },
  {
    "term": "Pydantic",
    "def": "A Python library that builds schemas from classes and validates data against them.",
    "course": "structured-outputs",
    "section": "authoring",
    "tags": []
  },
  {
    "term": "Zod",
    "def": "A TypeScript schema and validation library.",
    "course": "structured-outputs",
    "section": "authoring",
    "tags": []
  },
  {
    "term": "Enum",
    "def": "A fixed list of allowed values.",
    "course": "structured-outputs",
    "section": "authoring",
    "tags": []
  },
  {
    "term": "Nullable",
    "def": "Allowed to be null; separate from whether the key may be left out.",
    "course": "structured-outputs",
    "section": "authoring",
    "tags": []
  },
  {
    "term": "Repair Loop",
    "def": "Validating a reply and asking again with the specific errors, a limited number of times.",
    "course": "structured-outputs",
    "section": "integration",
    "tags": []
  },
  {
    "term": "Backward Compatible",
    "def": "New readers can read old data.",
    "course": "structured-outputs",
    "section": "integration",
    "tags": []
  },
  {
    "term": "Forward Compatible",
    "def": "Old readers can read new data.",
    "course": "structured-outputs",
    "section": "integration",
    "tags": []
  },
  {
    "term": "Function Calling",
    "def": "The model replies with a tool name and arguments; your application runs the function and sends the result back. Also called tool use.",
    "course": "function-calling",
    "section": "dispatch",
    "tags": [
      "tools",
      "architecture"
    ]
  },
  {
    "term": "Tool Schema",
    "def": "The JSON Schema for a tool's input. In Claude's API it is input_schema, alongside the tool's name and description.",
    "course": "function-calling",
    "section": "dispatch",
    "tags": [
      "schemas",
      "tools"
    ]
  },
  {
    "term": "Tool Call ID",
    "def": "The id of a tool_use block. Your result quotes it as tool_use_id so the two can be matched.",
    "course": "function-calling",
    "section": "dispatch",
    "tags": [
      "api",
      "protocols"
    ]
  },
  {
    "term": "Tool Message Role",
    "def": "A role='tool' message, used by some APIs to return results. Claude's API instead puts tool_result blocks in a user message.",
    "course": "function-calling",
    "section": "execution",
    "tags": [
      "api",
      "roles"
    ]
  },
  {
    "term": "Parallel Tool Calling",
    "def": "Several tool calls in one model reply. Your code chooses whether to run them together or in order.",
    "course": "function-calling",
    "section": "execution",
    "tags": [
      "performance",
      "concurrency"
    ]
  },
  {
    "term": "Agent Execution Loop",
    "def": "Run the requested tools, send the results, and repeat while stop_reason is tool_use.",
    "course": "function-calling",
    "section": "execution",
    "tags": [
      "agents",
      "loops"
    ]
  },
  {
    "term": "Circuit Breaker",
    "def": "Here, a maximum number of turns that stops a loop which keeps asking for tools.",
    "course": "function-calling",
    "section": "resilience",
    "tags": [
      "safety",
      "limits"
    ]
  },
  {
    "term": "Autonomous Self-Correction",
    "def": "The model reads an error result and tries a corrected call. It is possible, not guaranteed.",
    "course": "function-calling",
    "section": "resilience",
    "tags": [
      "agents",
      "resilience"
    ]
  },
  {
    "term": "Actionable Error",
    "def": "An error message that says what went wrong and what to try next.",
    "course": "function-calling",
    "section": "resilience",
    "tags": [
      "debugging",
      "tools"
    ]
  },
  {
    "term": "Confirmation Gate",
    "def": "A check in code that waits for a person's approval before a high-impact tool runs.",
    "course": "function-calling",
    "section": "security",
    "tags": [
      "security",
      "governance"
    ]
  },
  {
    "term": "Excessive agency",
    "def": "Giving a model more tools or rights than its task needs.",
    "course": "function-calling",
    "section": "security",
    "tags": [
      "security",
      "architecture"
    ]
  },
  {
    "term": "Read-Only Boundary",
    "def": "The line between tools that only read and tools that change something.",
    "course": "function-calling",
    "section": "security",
    "tags": [
      "architecture",
      "security"
    ]
  },
  {
    "term": "RAG",
    "def": "Retrieval-augmented generation: find text that is relevant to a question, put it in the prompt, and let the model answer from it.",
    "course": "rag",
    "section": "fundamentals",
    "tags": [
      "rag",
      "architecture"
    ]
  },
  {
    "term": "Hallucination",
    "def": "A fluent, confident model answer that is not true or not supported by its sources.",
    "course": "rag",
    "section": "fundamentals",
    "tags": [
      "models",
      "limits"
    ]
  },
  {
    "term": "Large language model",
    "def": "A model trained on text that answers by predicting what comes next.",
    "course": "rag",
    "section": "fundamentals",
    "tags": [
      "ai",
      "memory"
    ]
  },
  {
    "term": "Knowledge Cutoff",
    "def": "The date a model's training data ends. Later facts must be supplied in the prompt.",
    "course": "rag",
    "section": "fundamentals",
    "tags": [
      "models",
      "limits"
    ]
  },
  {
    "term": "Token",
    "def": "A short piece of text, often part of a word. Models read and write in tokens.",
    "course": "rag",
    "section": "fundamentals",
    "tags": [
      "models",
      "text"
    ]
  },
  {
    "term": "Ingest",
    "def": "The step that reads documents, splits them into chunks and stores them for search.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "data",
      "pipeline"
    ]
  },
  {
    "term": "Embedding",
    "def": "A list of numbers that stands for a text, made so that texts with similar meanings get similar numbers.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "embeddings",
      "search"
    ]
  },
  {
    "term": "Index",
    "def": "The stored embeddings of all chunks, ready to be searched.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "search",
      "pipeline"
    ]
  },
  {
    "term": "Chunk",
    "def": "A short passage cut from a document. The unit that is embedded, retrieved and cited.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "chunking"
    ]
  },
  {
    "term": "Parsing",
    "def": "Pulling the useful text out of a file and leaving out menus, layout and other clutter.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "data",
      "pipeline"
    ]
  },
  {
    "term": "Recursive Splitting",
    "def": "Cutting at the largest natural break first (blank lines), then line breaks, then spaces, only while a piece is still too long.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "chunking",
      "nlp"
    ]
  },
  {
    "term": "Chunk Overlap",
    "def": "Repeating the end of one chunk at the start of the next, so a fact on the boundary appears whole at least once.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "chunking",
      "context"
    ]
  },
  {
    "term": "Metadata",
    "def": "Labels stored with a chunk, such as its source, date and who may read it. Used to filter and to cite.",
    "course": "rag",
    "section": "pipeline",
    "tags": [
      "filtering",
      "data"
    ]
  },
  {
    "term": "Cosine Similarity",
    "def": "A score for how closely two vectors point the same way. 1 means the same direction, 0 means at right angles.",
    "course": "rag",
    "section": "retrieval",
    "tags": [
      "similarity",
      "search"
    ]
  },
  {
    "term": "Top-K Retrieval",
    "def": "Returning the k chunks that score best against the question. It returns k chunks even if none are relevant.",
    "course": "rag",
    "section": "retrieval",
    "tags": [
      "retrieval",
      "search"
    ]
  },
  {
    "term": "Grounding Directive",
    "def": "A prompt instruction to answer only from the supplied documents, usually with a fallback for when they lack the answer.",
    "course": "rag",
    "section": "retrieval",
    "tags": [
      "prompting",
      "safety"
    ]
  },
  {
    "term": "Source Attribution",
    "def": "Marking each statement in an answer with the document that supports it, so a reader can check it.",
    "course": "rag",
    "section": "retrieval",
    "tags": [
      "citations",
      "auditability"
    ]
  },
  {
    "term": "Hybrid Search",
    "def": "Running keyword search and search by meaning together and combining the results. Keywords catch exact codes and names.",
    "course": "rag",
    "section": "triage",
    "tags": [
      "search",
      "hybrid"
    ]
  },
  {
    "term": "Missing Content",
    "def": "A failure where no document holds the answer, so no search or prompt can produce it.",
    "course": "rag",
    "section": "triage",
    "tags": [
      "debugging",
      "rag"
    ]
  },
  {
    "term": "Retrieval Failure",
    "def": "A failure where the answer is in the documents but its chunk was not retrieved.",
    "course": "rag",
    "section": "triage",
    "tags": [
      "debugging",
      "rag"
    ]
  },
  {
    "term": "Generation Failure",
    "def": "A failure where the right chunk was in the prompt but the model ignored or misread it.",
    "course": "rag",
    "section": "triage",
    "tags": [
      "debugging",
      "rag"
    ]
  },
  {
    "term": "Curse of Dimensionality",
    "def": "Problems that appear as vectors get many dimensions. For example, under many conditions the nearest and farthest points end up at almost the same distance.",
    "course": "vector-databases",
    "section": "curse",
    "tags": [
      "math",
      "vectors"
    ]
  },
  {
    "term": "Approximate Nearest Neighbor",
    "def": "Index search (ANN) that skips rows to go faster, so it can miss some true nearest neighbours.",
    "course": "vector-databases",
    "section": "curse",
    "tags": [
      "search",
      "algorithms"
    ]
  },
  {
    "term": "Flat Index",
    "def": "Exact search that measures the distance to every vector. Nothing to build.",
    "course": "vector-databases",
    "section": "curse",
    "tags": [
      "search",
      "indexing"
    ]
  },
  {
    "term": "HNSW",
    "def": "Hierarchical Navigable Small World: a layered graph index searched by walking links towards the query.",
    "course": "vector-databases",
    "section": "algorithms",
    "tags": [
      "algorithms",
      "hnsw"
    ]
  },
  {
    "term": "IVFFlat",
    "def": "An index that groups vectors into lists around centres and searches only the nearest lists.",
    "course": "vector-databases",
    "section": "algorithms",
    "tags": [
      "algorithms",
      "clustering"
    ]
  },
  {
    "term": "Skip-List Graph",
    "def": "The layered idea behind HNSW: few points and long jumps on top, every point and short jumps at the bottom.",
    "course": "vector-databases",
    "section": "algorithms",
    "tags": [
      "data-structures",
      "hnsw"
    ]
  },
  {
    "term": "Cosine Distance",
    "def": "1 minus cosine similarity; compares direction, not length. The <=> operator in pgvector.",
    "course": "vector-databases",
    "section": "metrics-search",
    "tags": [
      "metrics",
      "pgvector"
    ]
  },
  {
    "term": "Metadata",
    "def": "Extra fields stored with a vector, used to filter the search.",
    "course": "vector-databases",
    "section": "metrics-search",
    "tags": [
      "search",
      "filtering"
    ]
  },
  {
    "term": "Reciprocal Rank Fusion",
    "def": "Merges rankings by adding 1 / (k + rank) for each list a document appears in.",
    "course": "vector-databases",
    "section": "metrics-search",
    "tags": [
      "algorithms",
      "hybrid"
    ]
  },
  {
    "term": "pgvector",
    "def": "An open-source PostgreSQL extension for storing vectors and searching them, exactly or with HNSW and IVFFlat indexes.",
    "course": "vector-databases",
    "section": "operations",
    "tags": [
      "databases",
      "postgres"
    ]
  },
  {
    "term": "ChromaDB",
    "def": "An open-source vector store that can run inside a Python program or as a server.",
    "course": "vector-databases",
    "section": "operations",
    "tags": [
      "databases",
      "embedded"
    ]
  },
  {
    "term": "Product Quantization",
    "def": "Compressing vectors by replacing parts of them with short codes from a codebook. Saves memory and loses precision.",
    "course": "vector-databases",
    "section": "operations",
    "tags": [
      "compression",
      "memory"
    ]
  },
  {
    "term": "Stateless Model",
    "def": "A request is answered from what it contains. By default the Claude Messages API keeps no conversation between requests.",
    "course": "ai-memory-context",
    "section": "nature",
    "tags": [
      "ai",
      "architecture"
    ]
  },
  {
    "term": "Short-Term Memory",
    "def": "Memory of one conversation (thread), usually its messages.",
    "course": "ai-memory-context",
    "section": "nature",
    "tags": [
      "memory",
      "context"
    ]
  },
  {
    "term": "Long-Term Memory",
    "def": "Information saved across conversations, filed under something like a user ID.",
    "course": "ai-memory-context",
    "section": "nature",
    "tags": [
      "memory",
      "storage"
    ]
  },
  {
    "term": "Sliding Window",
    "def": "Sending only the newest messages that fit a budget; the oldest drop out first.",
    "course": "ai-memory-context",
    "section": "buffers",
    "tags": [
      "context",
      "buffers"
    ]
  },
  {
    "term": "Rolling Summarization",
    "def": "Folding older turns into the previous summary and sending that with the recent turns.",
    "course": "ai-memory-context",
    "section": "buffers",
    "tags": [
      "context",
      "summaries"
    ]
  },
  {
    "term": "Pinning",
    "def": "Keeping chosen content in the context however much else is removed.",
    "course": "ai-memory-context",
    "section": "buffers",
    "tags": [
      "prompting",
      "safety"
    ]
  },
  {
    "term": "Profile",
    "def": "A single up-to-date record of facts about one user.",
    "course": "ai-memory-context",
    "section": "nature",
    "tags": [
      "memory",
      "vectors"
    ]
  },
  {
    "term": "Scratchpad",
    "def": "Notes an agent writes outside the context and reads back later.",
    "course": "ai-memory-context",
    "section": "nature",
    "tags": [
      "agents",
      "working-memory"
    ]
  },
  {
    "term": "Reconciliation",
    "def": "Deciding how a new fact updates or replaces what is already stored.",
    "course": "ai-memory-context",
    "section": "nature",
    "tags": [
      "memory",
      "hygiene"
    ]
  },
  {
    "term": "Right to be Forgotten",
    "def": "GDPR Article 17: erasure of personal data without undue delay on listed grounds, with exceptions.",
    "course": "ai-memory-context",
    "section": "governance",
    "tags": [
      "compliance",
      "privacy"
    ]
  },
  {
    "term": "TTL",
    "def": "Time to live: how long a stored item is kept before it expires.",
    "course": "ai-memory-context",
    "section": "governance",
    "tags": [
      "storage",
      "hygiene"
    ]
  },
  {
    "term": "Data minimisation",
    "def": "Storing only the personal data that is actually needed.",
    "course": "ai-memory-context",
    "section": "governance",
    "tags": [
      "security",
      "privacy"
    ]
  },
  {
    "term": "AI Agent",
    "def": "A system in which the model chooses its own next steps and tools to reach a goal.",
    "course": "ai-agents",
    "section": "autonomy",
    "tags": [
      "agents",
      "architecture"
    ]
  },
  {
    "term": "ReAct Loop",
    "def": "A pattern that interleaves reasoning, an action and the observation it produces.",
    "course": "ai-agents",
    "section": "autonomy",
    "tags": [
      "agents",
      "patterns"
    ]
  },
  {
    "term": "Agency",
    "def": "How much of the choice of what to do next is left to the model rather than fixed in code.",
    "course": "ai-agents",
    "section": "autonomy",
    "tags": [
      "theory",
      "agents"
    ]
  },
  {
    "term": "Plan-and-Solve",
    "def": "A prompting method that asks a model to plan the subtasks first, then carry them out.",
    "course": "ai-agents",
    "section": "planning",
    "tags": [
      "planning",
      "agents"
    ]
  },
  {
    "term": "Tool Registry",
    "def": "A table mapping each allowed tool name to its function and expected arguments.",
    "course": "ai-agents",
    "section": "planning",
    "tags": [
      "tools",
      "architecture"
    ]
  },
  {
    "term": "Replanning",
    "def": "Changing the plan when a step's result shows that it no longer fits.",
    "course": "ai-agents",
    "section": "planning",
    "tags": [
      "planning",
      "adaptation"
    ]
  },
  {
    "term": "Agent State",
    "def": "The data the next step depends on: history, facts found and actions already done.",
    "course": "ai-agents",
    "section": "state",
    "tags": [
      "state",
      "langgraph"
    ]
  },
  {
    "term": "Checkpoint",
    "def": "A saved copy of the state from which a run can continue.",
    "course": "ai-agents",
    "section": "state",
    "tags": [
      "persistence",
      "databases"
    ]
  },
  {
    "term": "Circuit Breaker",
    "def": "Code outside the model that ends a run on a turn limit, repeated call or error streak.",
    "course": "ai-agents",
    "section": "state",
    "tags": [
      "safety",
      "limits"
    ]
  },
  {
    "term": "Interruptibility",
    "def": "The ability to pause a run, save it and resume it with a decision.",
    "course": "ai-agents",
    "section": "collaboration",
    "tags": [
      "governance",
      "safety"
    ]
  },
  {
    "term": "Confirmation Gate",
    "def": "A check that holds a risky tool call until a person approves that exact call.",
    "course": "ai-agents",
    "section": "collaboration",
    "tags": [
      "security",
      "governance"
    ]
  },
  {
    "term": "Thrashing",
    "def": "Repeating moves that do not fix the cause of a failure.",
    "course": "ai-agents",
    "section": "collaboration",
    "tags": [
      "debugging",
      "pitfalls"
    ]
  },
  {
    "term": "Multi-Agent System",
    "def": "Several agents, each with its own role, instructions or tools, working on one job.",
    "course": "multi-agent-systems",
    "section": "topologies",
    "tags": [
      "agents",
      "multi-agent"
    ]
  },
  {
    "term": "Supervisor",
    "def": "An agent that decides which other agent works next.",
    "course": "multi-agent-systems",
    "section": "topologies",
    "tags": [
      "architecture",
      "hierarchical"
    ]
  },
  {
    "term": "Swarm",
    "def": "Agents that hand the conversation to each other without a central controller.",
    "course": "multi-agent-systems",
    "section": "topologies",
    "tags": [
      "architecture",
      "swarms"
    ]
  },
  {
    "term": "Tool Interference",
    "def": "Picking the wrong tool because an agent has many tools with overlapping descriptions.",
    "course": "multi-agent-systems",
    "section": "specialization",
    "tags": [
      "tools",
      "pitfalls"
    ]
  },
  {
    "term": "Handoff",
    "def": "Passing a task, with what is needed to do it, from one agent to another.",
    "course": "multi-agent-systems",
    "section": "specialization",
    "tags": [
      "protocols",
      "handoffs"
    ]
  },
  {
    "term": "Telephone Game",
    "def": "Detail lost or changed each time information is retold from one agent to the next.",
    "course": "multi-agent-systems",
    "section": "specialization",
    "tags": [
      "communication",
      "pitfalls"
    ]
  },
  {
    "term": "Blackboard",
    "def": "A shared store that agents read from and write to instead of messaging each other.",
    "course": "multi-agent-systems",
    "section": "state-consensus",
    "tags": [
      "memory",
      "patterns"
    ]
  },
  {
    "term": "Multi-Agent Debate",
    "def": "Model instances propose answers, read each other's and revise over rounds. Agreement is not proof.",
    "course": "multi-agent-systems",
    "section": "state-consensus",
    "tags": [
      "consensus",
      "reasoning"
    ]
  },
  {
    "term": "Arbitrator Agent",
    "def": "An agent, or a person, given the final say when others disagree.",
    "course": "multi-agent-systems",
    "section": "state-consensus",
    "tags": [
      "governance",
      "consensus"
    ]
  },
  {
    "term": "Coordination Tax",
    "def": "The extra tokens and time spent planning, briefing and merging between agents.",
    "course": "multi-agent-systems",
    "section": "orchestration",
    "tags": [
      "economics",
      "latency"
    ]
  },
  {
    "term": "LangGraph",
    "def": "A framework that runs a program as a graph of nodes and edges over shared state, with optional checkpoints.",
    "course": "multi-agent-systems",
    "section": "orchestration",
    "tags": [
      "frameworks",
      "tools"
    ]
  },
  {
    "term": "Conditional Edge",
    "def": "A graph edge that looks at the state to choose which node runs next.",
    "course": "multi-agent-systems",
    "section": "orchestration",
    "tags": [
      "langgraph",
      "routing"
    ]
  },
  {
    "term": "Model Context Protocol",
    "def": "An open protocol for connecting LLM applications to external data and tools, using JSON-RPC 2.0 messages.",
    "course": "mcp",
    "section": "problem",
    "tags": [
      "mcp",
      "protocols"
    ]
  },
  {
    "term": "M*N Problem",
    "def": "Connecting M applications to N systems pair by pair needs M times N adapters. A shared protocol needs about M plus N.",
    "course": "mcp",
    "section": "problem",
    "tags": [
      "architecture",
      "standards"
    ]
  },
  {
    "term": "JSON-RPC 2.0",
    "def": "A message format with requests (method, params, id), responses (result or error) and notifications that get no reply.",
    "course": "mcp",
    "section": "problem",
    "tags": [
      "protocols",
      "json"
    ]
  },
  {
    "term": "Resource",
    "def": "Data identified by a URI that a server exposes. The host application decides how to use it.",
    "course": "mcp",
    "section": "primitives",
    "tags": [
      "mcp",
      "resources"
    ]
  },
  {
    "term": "Tool",
    "def": "A function a model can call, described by a name, a description and a JSON Schema for its arguments.",
    "course": "mcp",
    "section": "primitives",
    "tags": [
      "mcp",
      "tools"
    ]
  },
  {
    "term": "Prompt Primitive",
    "def": "A message template a server offers for the user to pick, for example as a slash command.",
    "course": "mcp",
    "section": "primitives",
    "tags": [
      "mcp",
      "prompts"
    ]
  },
  {
    "term": "stdio Transport",
    "def": "The client starts the server as a subprocess and they exchange one JSON-RPC message per line on stdin and stdout.",
    "course": "mcp",
    "section": "transports",
    "tags": [
      "transports",
      "stdio"
    ]
  },
  {
    "term": "SSE Transport",
    "def": "The old HTTP+SSE transport, deprecated. Streamable HTTP replaced it and may still use Server-Sent Events to stream one request's reply.",
    "course": "mcp",
    "section": "transports",
    "tags": [
      "transports",
      "http"
    ]
  },
  {
    "term": "FastMCP",
    "def": "The name of the high-level server class in version 1 of the Python SDK, now MCPServer. A separate FastMCP project also exists.",
    "course": "mcp",
    "section": "transports",
    "tags": [
      "tools",
      "python"
    ]
  },
  {
    "term": "Root Scoping",
    "def": "Limiting file access to chosen folders. The protocol's Roots feature is deprecated; the server must still enforce the limit itself.",
    "course": "mcp",
    "section": "governance",
    "tags": [
      "security",
      "filesystem"
    ]
  },
  {
    "term": "Client Confirmation",
    "def": "Asking the person to approve a sensitive tool call. The specification says applications should keep a human able to refuse.",
    "course": "mcp",
    "section": "governance",
    "tags": [
      "security",
      "governance"
    ]
  },
  {
    "term": "MCP Host",
    "def": "The AI application that runs the model, creates one client per server and handles consent.",
    "course": "mcp",
    "section": "governance",
    "tags": [
      "architecture",
      "clients"
    ]
  },
  {
    "term": "Vibe-Based Testing",
    "def": "Judging a change by trying a few questions by hand and seeing whether the answers look right.",
    "course": "ai-evaluation",
    "section": "vibes-datasets",
    "tags": [
      "evals",
      "pitfalls"
    ]
  },
  {
    "term": "Golden Dataset",
    "def": "A set of inputs with expected answers or rules that a person has checked.",
    "course": "ai-evaluation",
    "section": "vibes-datasets",
    "tags": [
      "evals",
      "datasets"
    ]
  },
  {
    "term": "Regression",
    "def": "A test case that passed before a change and fails after it.",
    "course": "ai-evaluation",
    "section": "vibes-datasets",
    "tags": [
      "testing",
      "quality"
    ]
  },
  {
    "term": "Deterministic Grader",
    "def": "Ordinary code that checks a reply, such as a match, a pattern or a JSON parse. The same input gives the same verdict.",
    "course": "ai-evaluation",
    "section": "graders",
    "tags": [
      "evals",
      "code"
    ]
  },
  {
    "term": "LLM-as-a-Judge",
    "def": "Using a model to grade another model's output against written instructions.",
    "course": "ai-evaluation",
    "section": "graders",
    "tags": [
      "evals",
      "judges"
    ]
  },
  {
    "term": "Verbosity Bias",
    "def": "A judge favouring a longer reply even when the extra words add nothing.",
    "course": "ai-evaluation",
    "section": "graders",
    "tags": [
      "evals",
      "biases"
    ]
  },
  {
    "term": "BERTScore",
    "def": "A metric that matches tokens of a text and a reference by the similarity of their contextual embeddings.",
    "course": "ai-evaluation",
    "section": "reference-metrics",
    "tags": [
      "metrics",
      "embeddings"
    ]
  },
  {
    "term": "ROUGE",
    "def": "Recall-Oriented Understudy for Gisting Evaluation: overlap measures for comparing summaries with references.",
    "course": "ai-evaluation",
    "section": "reference-metrics",
    "tags": [
      "metrics",
      "nlp"
    ]
  },
  {
    "term": "Continuous Evaluation",
    "def": "Running the eval suite automatically on changes, so a failure can block a merge.",
    "course": "ai-evaluation",
    "section": "reference-metrics",
    "tags": [
      "ci",
      "devops"
    ]
  },
  {
    "term": "A/B test",
    "def": "Showing two versions to different users at random and comparing the results.",
    "course": "ai-evaluation",
    "section": "production-flywheels",
    "tags": [
      "mlops",
      "flywheels"
    ]
  },
  {
    "term": "Implicit Feedback",
    "def": "Clues from what users do, such as asking again, rather than what they rate or write.",
    "course": "ai-evaluation",
    "section": "production-flywheels",
    "tags": [
      "telemetry",
      "ux"
    ]
  },
  {
    "term": "Eval Harness",
    "def": "A program that loads cases, runs the system, grades the replies and reports.",
    "course": "ai-evaluation",
    "section": "production-flywheels",
    "tags": [
      "tooling",
      "evals"
    ]
  },
  {
    "term": "LLM Observability",
    "def": "Being able to explain what a language model application did, from recorded traces, metrics and logs.",
    "course": "llm-observability",
    "section": "telemetry-core",
    "tags": [
      "observability",
      "mlops"
    ]
  },
  {
    "term": "Trace",
    "def": "The path of one request, made of spans that share a trace ID.",
    "course": "llm-observability",
    "section": "telemetry-core",
    "tags": [
      "telemetry",
      "opentelemetry"
    ]
  },
  {
    "term": "Span",
    "def": "One unit of work in a trace, with a name, start and end times, a parent and attributes.",
    "course": "llm-observability",
    "section": "telemetry-core",
    "tags": [
      "telemetry",
      "spans"
    ]
  },
  {
    "term": "OpenInference",
    "def": "A naming scheme from Arize for spans of AI applications, such as openinference.span.kind and llm.model_name.",
    "course": "llm-observability",
    "section": "standards-costs",
    "tags": [
      "standards",
      "opentelemetry"
    ]
  },
  {
    "term": "Token Accounting",
    "def": "Recording the token counts a provider reports and pricing them per user, feature or request.",
    "course": "llm-observability",
    "section": "standards-costs",
    "tags": [
      "economics",
      "billing"
    ]
  },
  {
    "term": "Pre-Flight Quota Gate",
    "def": "A check, before calling the model, that the user has not already used up their budget.",
    "course": "llm-observability",
    "section": "standards-costs",
    "tags": [
      "saas",
      "quotas"
    ]
  },
  {
    "term": "Inter-Token Latency",
    "def": "The time between one streamed token and the next. Code often measures it between chunks, which may hold more than one token.",
    "course": "llm-observability",
    "section": "latency-privacy",
    "tags": [
      "latency",
      "metrics"
    ]
  },
  {
    "term": "PII Scrubbing",
    "def": "Removing or masking data that points to a person before it is stored or exported.",
    "course": "llm-observability",
    "section": "latency-privacy",
    "tags": [
      "privacy",
      "security"
    ]
  },
  {
    "term": "Microsoft Presidio",
    "def": "An open-source toolkit, started at Microsoft and now run by Data Privacy Stack, that finds and anonymizes PII. It does not guarantee to find all of it.",
    "course": "llm-observability",
    "section": "latency-privacy",
    "tags": [
      "tools",
      "privacy"
    ]
  },
  {
    "term": "Langfuse",
    "def": "An open-source platform built on OpenTelemetry for tracing and evaluating language model applications.",
    "course": "llm-observability",
    "section": "platforms",
    "tags": [
      "tools",
      "platforms"
    ]
  },
  {
    "term": "Arize Phoenix",
    "def": "A platform from Arize for tracing and evaluating AI applications, licensed under the Elastic License 2.0.",
    "course": "llm-observability",
    "section": "platforms",
    "tags": [
      "tools",
      "rag"
    ]
  },
  {
    "term": "Fallback Detection",
    "def": "Noticing that a backup model served a request, by comparing the model asked for with the model that answered.",
    "course": "llm-observability",
    "section": "platforms",
    "tags": [
      "resilience",
      "alerting"
    ]
  },
  {
    "term": "Hallucination",
    "def": "An answer from a language model that sounds plausible and is false or unsupported.",
    "course": "hallucination-reliability",
    "section": "mechanics",
    "tags": [
      "hallucination",
      "safety"
    ]
  },
  {
    "term": "Confabulation",
    "def": "Filling a gap with something that fits, with no intention to deceive.",
    "course": "hallucination-reliability",
    "section": "mechanics",
    "tags": [
      "theory",
      "psychology"
    ]
  },
  {
    "term": "Natural Language Inference",
    "def": "Deciding whether a premise entails a claim, contradicts it, or does neither (neutral).",
    "course": "hallucination-reliability",
    "section": "mechanics",
    "tags": [
      "nli",
      "verification"
    ]
  },
  {
    "term": "Grounding by Construction",
    "def": "Limiting what the model can produce, for example to a source ID, so that code supplies the facts.",
    "course": "hallucination-reliability",
    "section": "methods",
    "tags": [
      "architecture",
      "schemas"
    ]
  },
  {
    "term": "Generator-Verifier",
    "def": "One step drafts an answer and a separate step checks each claim before release.",
    "course": "hallucination-reliability",
    "section": "methods",
    "tags": [
      "patterns",
      "verification"
    ]
  },
  {
    "term": "Semantic Entropy",
    "def": "How spread out sampled answers are after grouping those with the same meaning. Zero means they agree, not that they are right.",
    "course": "hallucination-reliability",
    "section": "methods",
    "tags": [
      "metrics",
      "uncertainty"
    ]
  },
  {
    "term": "Quotes-First Extraction",
    "def": "Asking for word-for-word quotes from the source before the answer, so code can check them.",
    "course": "hallucination-reliability",
    "section": "prompts",
    "tags": [
      "prompting",
      "grounding"
    ]
  },
  {
    "term": "Uncertainty Permission",
    "def": "Telling the model it may say that it does not know.",
    "course": "hallucination-reliability",
    "section": "prompts",
    "tags": [
      "prompting",
      "truthfulness"
    ]
  },
  {
    "term": "Premise Challenge",
    "def": "Asking the model to correct a wrong assumption in the question before answering.",
    "course": "hallucination-reliability",
    "section": "prompts",
    "tags": [
      "prompting",
      "sycophancy"
    ]
  },
  {
    "term": "Defense in Depth",
    "def": "Several safeguards that fail in different ways, measured together.",
    "course": "hallucination-reliability",
    "section": "governance",
    "tags": [
      "security",
      "architecture"
    ]
  },
  {
    "term": "Automation bias",
    "def": "The habit of accepting what a system says without checking it.",
    "course": "hallucination-reliability",
    "section": "governance",
    "tags": [
      "compliance",
      "governance"
    ]
  },
  {
    "term": "Conformal Prediction",
    "def": "A method that returns a set of answers with a chosen coverage, assuming calibration and new data share a distribution.",
    "course": "hallucination-reliability",
    "section": "governance",
    "tags": [
      "statistics",
      "safety"
    ]
  },
  {
    "term": "RAG Triad",
    "def": "Three checks: context relevance (question and chunks), groundedness (chunks and answer) and answer relevance (question and answer).",
    "course": "rag-evaluation",
    "section": "triad",
    "tags": [
      "evals",
      "rag"
    ]
  },
  {
    "term": "Context Recall",
    "def": "The share of what was needed that the retriever actually returned. Needs a reference.",
    "course": "rag-evaluation",
    "section": "triad",
    "tags": [
      "retrieval",
      "metrics"
    ]
  },
  {
    "term": "Context Precision",
    "def": "An average of precision at k over the ranks holding a relevant chunk, so relevant chunks near the top score higher.",
    "course": "rag-evaluation",
    "section": "triad",
    "tags": [
      "retrieval",
      "ranking"
    ]
  },
  {
    "term": "Faithfulness",
    "def": "Claims in the answer supported by the retrieved context, divided by all claims. It does not check truth.",
    "course": "rag-evaluation",
    "section": "generation-metrics",
    "tags": [
      "generation",
      "grounding"
    ]
  },
  {
    "term": "Answer Relevance",
    "def": "Whether the answer addresses the question. Ragas compares questions generated from the answer with the real one.",
    "course": "rag-evaluation",
    "section": "generation-metrics",
    "tags": [
      "generation",
      "relevance"
    ]
  },
  {
    "term": "Ragas",
    "def": "An open source Python library that scores RAG records, mostly using a language model as judge.",
    "course": "rag-evaluation",
    "section": "generation-metrics",
    "tags": [
      "tools",
      "evals"
    ]
  },
  {
    "term": "Synthetic Test Generation",
    "def": "Using a model to write questions and reference answers from your documents. Needs filtering and review.",
    "course": "rag-evaluation",
    "section": "synthesis-triage",
    "tags": [
      "datasets",
      "synthesis"
    ]
  },
  {
    "term": "Retrieval Miss",
    "def": "The supporting text exists but does not rank within the top k results.",
    "course": "rag-evaluation",
    "section": "synthesis-triage",
    "tags": [
      "debugging",
      "retrieval"
    ]
  },
  {
    "term": "Context Dilution",
    "def": "Irrelevant chunks in the prompt that make it harder for the model to extract the answer.",
    "course": "rag-evaluation",
    "section": "synthesis-triage",
    "tags": [
      "attention",
      "pitfalls"
    ]
  },
  {
    "term": "TruLens",
    "def": "An open source library that traces a running app, scores it with feedback functions and shows a dashboard.",
    "course": "rag-evaluation",
    "section": "benchmarks",
    "tags": [
      "tools",
      "observability"
    ]
  },
  {
    "term": "Matrix Benchmark",
    "def": "Scoring each combination of settings, such as chunk size and embedding model, on the same questions.",
    "course": "rag-evaluation",
    "section": "benchmarks",
    "tags": [
      "experiments",
      "optimization"
    ]
  },
  {
    "term": "Continuous RAG Gate",
    "def": "An automated check that fails a build when scores drop below your floors or a critical case fails.",
    "course": "rag-evaluation",
    "section": "benchmarks",
    "tags": [
      "ci",
      "quality"
    ]
  },
  {
    "term": "Agent Evaluation",
    "def": "Measuring how well an agent completes tasks, by running trials and grading their outcomes and transcripts.",
    "course": "agent-evaluation",
    "section": "agency-eval",
    "tags": [
      "agents",
      "evals"
    ]
  },
  {
    "term": "End-State Principle",
    "def": "Grade the state of the environment when a trial ends, not the agent's account of what it did.",
    "course": "agent-evaluation",
    "section": "agency-eval",
    "tags": [
      "methodology",
      "evals"
    ]
  },
  {
    "term": "Trajectory Analysis",
    "def": "Looking at the sequence of tool calls in a trial: how many, which repeated, and in what order.",
    "course": "agent-evaluation",
    "section": "agency-eval",
    "tags": [
      "agents",
      "trajectories"
    ]
  },
  {
    "term": "Pass@1",
    "def": "The chance that a single attempt at a task succeeds, averaged over tasks.",
    "course": "agent-evaluation",
    "section": "metrics-pass",
    "tags": [
      "metrics",
      "reliability"
    ]
  },
  {
    "term": "Pass@K",
    "def": "The chance that at least one of K attempts succeeds. Its strict counterpart, pass^K, requires all K to succeed.",
    "course": "agent-evaluation",
    "section": "metrics-pass",
    "tags": [
      "metrics",
      "sampling"
    ]
  },
  {
    "term": "Tool Selection Accuracy",
    "def": "The share of tool calls where the agent chose an acceptable tool, scored separately from the arguments.",
    "course": "agent-evaluation",
    "section": "metrics-pass",
    "tags": [
      "tools",
      "metrics"
    ]
  },
  {
    "term": "Fault Injection",
    "def": "Deliberately making a tool fail, for example with a timeout or a permission error, to see how the agent reacts.",
    "course": "agent-evaluation",
    "section": "resilience-bench",
    "tags": [
      "testing",
      "resilience"
    ]
  },
  {
    "term": "SWE-bench",
    "def": "A benchmark of 2,294 problems built from real GitHub issues in 12 Python repositories.",
    "course": "agent-evaluation",
    "section": "resilience-bench",
    "tags": [
      "benchmarks",
      "swe-bench"
    ]
  },
  {
    "term": "Hermetic Sandbox",
    "def": "A disposable, isolated environment that starts in the same state for every trial.",
    "course": "agent-evaluation",
    "section": "resilience-bench",
    "tags": [
      "docker",
      "sandboxes"
    ]
  },
  {
    "term": "Internal Task Card",
    "def": "A task written from your own work: a starting state, a request and a check on the result.",
    "course": "agent-evaluation",
    "section": "internal-harness",
    "tags": [
      "internal",
      "benchmarks"
    ]
  },
  {
    "term": "Cost-to-Solution",
    "def": "Total spend on a task, failed trials included, divided by the number of trials that passed.",
    "course": "agent-evaluation",
    "section": "internal-harness",
    "tags": [
      "economics",
      "metrics"
    ]
  },
  {
    "term": "Session Replay",
    "def": "Feeding recorded tool results back to an agent to study a run without calling live services.",
    "course": "agent-evaluation",
    "section": "internal-harness",
    "tags": [
      "debugging",
      "tooling"
    ]
  },
  {
    "term": "AI Guardrail",
    "def": "A check in your own code, outside the model, on what goes in, what comes out or what gets run.",
    "course": "ai-guardrails",
    "section": "guardrail-core",
    "tags": [
      "guardrails",
      "security"
    ]
  },
  {
    "term": "Topicality Filtering",
    "def": "Checking whether a message belongs to the business the assistant serves, with keywords or a classifier.",
    "course": "ai-guardrails",
    "section": "guardrail-core",
    "tags": [
      "filtering",
      "topicality"
    ]
  },
  {
    "term": "Llama Guard",
    "def": "A safety classifier model from Meta that labels prompts and replies as safe or unsafe.",
    "course": "ai-guardrails",
    "section": "guardrail-core",
    "tags": [
      "models",
      "safety"
    ]
  },
  {
    "term": "Output Validation",
    "def": "Checking a reply's format, values and facts before your program uses or shows it.",
    "course": "ai-guardrails",
    "section": "validation-output",
    "tags": [
      "validation",
      "schemas"
    ]
  },
  {
    "term": "Credential Leak Scanning",
    "def": "Searching a reply for known secret patterns or values. It finds only what it was told about.",
    "course": "ai-guardrails",
    "section": "validation-output",
    "tags": [
      "security",
      "secrets"
    ]
  },
  {
    "term": "Self-Healing Schema Loop",
    "def": "Asking the model to repair an invalid reply, with a retry limit and the full checks run again.",
    "course": "ai-guardrails",
    "section": "validation-output",
    "tags": [
      "patterns",
      "schemas"
    ]
  },
  {
    "term": "NeMo Guardrails",
    "def": "NVIDIA's open-source library with input, retrieval, dialog, execution and output rails.",
    "course": "ai-guardrails",
    "section": "frameworks",
    "tags": [
      "tools",
      "frameworks"
    ]
  },
  {
    "term": "Guardrails AI",
    "def": "A Python library that runs validators on a Guard, each with a chosen action on failure.",
    "course": "ai-guardrails",
    "section": "frameworks",
    "tags": [
      "tools",
      "frameworks"
    ]
  },
  {
    "term": "Moderation model",
    "def": "A model that labels text as harmful or not, by category.",
    "course": "ai-guardrails",
    "section": "frameworks",
    "tags": [
      "apis",
      "moderation"
    ]
  },
  {
    "term": "Allow-list",
    "def": "A list of the only things permitted; everything else is refused.",
    "course": "ai-guardrails",
    "section": "architecture-ops",
    "tags": [
      "security",
      "rbac"
    ]
  },
  {
    "term": "Human Escalation Protocol",
    "def": "Pausing a risky action until an authorised person approves it, and recording the decision.",
    "course": "ai-guardrails",
    "section": "architecture-ops",
    "tags": [
      "operations",
      "human"
    ]
  },
  {
    "term": "Guardrail Gateway",
    "def": "One shared function or service that applies input and output checks for several assistants.",
    "course": "ai-guardrails",
    "section": "architecture-ops",
    "tags": [
      "architecture",
      "gateways"
    ]
  },
  {
    "term": "Prefill",
    "def": "The stage where the model reads the input, before writing anything.",
    "course": "ai-cost-latency",
    "section": "inference-regimes",
    "tags": [
      "inference",
      "gpu"
    ]
  },
  {
    "term": "Decode",
    "def": "The stage where the model writes the output, one token at a time.",
    "course": "ai-cost-latency",
    "section": "inference-regimes",
    "tags": [
      "inference",
      "decoding"
    ]
  },
  {
    "term": "Prompt Caching",
    "def": "Reusing the work done on an identical start of an earlier prompt. It stops at the first difference.",
    "course": "ai-cost-latency",
    "section": "inference-regimes",
    "tags": [
      "caching",
      "tokens"
    ]
  },
  {
    "term": "Semantic Cache",
    "def": "A cache that returns a stored answer when a new question is close enough in meaning, judged by comparing embeddings. It can return a wrong answer.",
    "course": "ai-cost-latency",
    "section": "caches-decoding",
    "tags": [
      "caching",
      "embeddings"
    ]
  },
  {
    "term": "Speculative Decoding",
    "def": "A small model drafts several tokens and the large model checks them in one pass, keeping the ones it accepts.",
    "course": "ai-cost-latency",
    "section": "caches-decoding",
    "tags": [
      "decoding",
      "speedup"
    ]
  },
  {
    "term": "Time-to-First-Token",
    "def": "The time from sending a request until the first piece of the reply arrives.",
    "course": "ai-cost-latency",
    "section": "caches-decoding",
    "tags": [
      "metrics",
      "latency"
    ]
  },
  {
    "term": "Server-Sent Events",
    "def": "A way for a server to send named text events to a client over one long HTTP response.",
    "course": "ai-cost-latency",
    "section": "streaming-serving",
    "tags": [
      "protocols",
      "streaming"
    ]
  },
  {
    "term": "PagedAttention",
    "def": "A method that stores the KV cache in small blocks that need not sit together, to waste less memory. vLLM is built on it.",
    "course": "ai-cost-latency",
    "section": "streaming-serving",
    "tags": [
      "vllm",
      "memory"
    ]
  },
  {
    "term": "Continuous Batching",
    "def": "Scheduling at every model step, so a waiting request takes a slot as soon as another finishes.",
    "course": "ai-cost-latency",
    "section": "streaming-serving",
    "tags": [
      "serving",
      "vllm"
    ]
  },
  {
    "term": "Model Cascade",
    "def": "Trying a cheaper model first and passing the request to a stronger one when a check fails.",
    "course": "ai-cost-latency",
    "section": "cascades",
    "tags": [
      "routing",
      "cascades"
    ]
  },
  {
    "term": "Dynamic Token Budget",
    "def": "Choosing an output limit for each kind of task. The limit caps the reply; you pay for tokens actually written.",
    "course": "ai-cost-latency",
    "section": "cascades",
    "tags": [
      "economics",
      "optimization"
    ]
  },
  {
    "term": "Optimistic UI",
    "def": "Showing the expected result at once and correcting it if the request fails.",
    "course": "ai-cost-latency",
    "section": "cascades",
    "tags": [
      "ux",
      "frontend"
    ]
  },
  {
    "term": "Multi-Model Spectrum",
    "def": "Using more than one price tier of model and choosing a tier for each request.",
    "course": "ai-model-routing",
    "section": "spectrum-routing",
    "tags": [
      "routing",
      "architecture"
    ]
  },
  {
    "term": "Semantic Router",
    "def": "A component that compares a message's vector with example sentences for each route and picks a route, or none.",
    "course": "ai-model-routing",
    "section": "spectrum-routing",
    "tags": [
      "routing",
      "embeddings"
    ]
  },
  {
    "term": "Centroid",
    "def": "The average of a group of vectors, standing for the whole group.",
    "course": "ai-model-routing",
    "section": "spectrum-routing",
    "tags": [
      "embeddings",
      "math"
    ]
  },
  {
    "term": "Complexity Cascade",
    "def": "Calling a cheaper model first and escalating to a stronger one when a check on the answer fails.",
    "course": "ai-model-routing",
    "section": "cascades-breakers",
    "tags": [
      "cascades",
      "optimization"
    ]
  },
  {
    "term": "Circuit Breaker",
    "def": "A pattern that stops calls to a failing service for a while, then lets a few trial calls through.",
    "course": "ai-model-routing",
    "section": "cascades-breakers",
    "tags": [
      "resilience",
      "patterns"
    ]
  },
  {
    "term": "EWMA Latency",
    "def": "A running response time that gives recent calls more weight than old ones.",
    "course": "ai-model-routing",
    "section": "cascades-breakers",
    "tags": [
      "metrics",
      "latency"
    ]
  },
  {
    "term": "SLA Routing",
    "def": "Removing models that would break a customer's quality or time limit, then taking the cheapest left.",
    "course": "ai-model-routing",
    "section": "business-proxies",
    "tags": [
      "business",
      "saas"
    ]
  },
  {
    "term": "LiteLLM Proxy",
    "def": "An open-source gateway server with one request format, routing, fallbacks and keys for many model providers.",
    "course": "ai-model-routing",
    "section": "business-proxies",
    "tags": [
      "tools",
      "proxies"
    ]
  },
  {
    "term": "Virtual API Key",
    "def": "A credential issued by a gateway, which can carry its own spending budget, used instead of the provider's key.",
    "course": "ai-model-routing",
    "section": "business-proxies",
    "tags": [
      "governance",
      "security"
    ]
  },
  {
    "term": "Pre-Flight Scoring",
    "def": "Cheap tests on a message, before any model call, to guess whether it needs a stronger model.",
    "course": "ai-model-routing",
    "section": "synthesis",
    "tags": [
      "heuristics",
      "routing"
    ]
  },
  {
    "term": "Exploration Traffic",
    "def": "A small share of requests sent to a provider that is not currently best, so its score stays up to date.",
    "course": "ai-model-routing",
    "section": "synthesis",
    "tags": [
      "telemetry",
      "traffic"
    ]
  },
  {
    "term": "Intelligent Model Router",
    "def": "A program that classifies a request, tries candidate models in order, skips unhealthy ones and logs what happened.",
    "course": "ai-model-routing",
    "section": "synthesis",
    "tags": [
      "architecture",
      "systems"
    ]
  },
  {
    "term": "Web-Queue-Worker",
    "def": "A web front end puts slow work on a queue that separate workers process.",
    "course": "production-ai-architecture",
    "section": "platform-queues",
    "tags": [
      "architecture",
      "systems"
    ]
  },
  {
    "term": "Async Job Queue",
    "def": "A queue of jobs that workers take and run in the background, outside the request that created them.",
    "course": "production-ai-architecture",
    "section": "platform-queues",
    "tags": [
      "queues",
      "scaling"
    ]
  },
  {
    "term": "HTTP 202 Accepted",
    "def": "The status meaning a request was accepted for processing that has not finished and may still fail.",
    "course": "production-ai-architecture",
    "section": "platform-queues",
    "tags": [
      "http",
      "standards"
    ]
  },
  {
    "term": "Ghost Stream",
    "def": "Generation that keeps running after the person reading it has disconnected, spending tokens for nobody.",
    "course": "production-ai-architecture",
    "section": "streaming-sessions",
    "tags": [
      "streaming",
      "pitfalls"
    ]
  },
  {
    "term": "Stateless",
    "def": "Any server can handle any request, because the state is kept elsewhere.",
    "course": "production-ai-architecture",
    "section": "streaming-sessions",
    "tags": [
      "sessions",
      "stateless"
    ]
  },
  {
    "term": "Context Pruning",
    "def": "Leaving out or summarising older turns so the history sent to the model fits a budget.",
    "course": "production-ai-architecture",
    "section": "streaming-sessions",
    "tags": [
      "context",
      "memory"
    ]
  },
  {
    "term": "Tokens-Per-Minute",
    "def": "A rate limit on how many tokens may be used in a minute; providers may count input and output separately.",
    "course": "production-ai-architecture",
    "section": "limits-isolation",
    "tags": [
      "rate-limiting",
      "quotas"
    ]
  },
  {
    "term": "Noisy Neighbor Problem",
    "def": "One busy tenant using so much of a shared resource that others are slowed or refused.",
    "course": "production-ai-architecture",
    "section": "limits-isolation",
    "tags": [
      "scaling",
      "tenancy"
    ]
  },
  {
    "term": "Row-Level Security",
    "def": "PostgreSQL table policies that limit which rows a role can read or change; superusers bypass them.",
    "course": "production-ai-architecture",
    "section": "limits-isolation",
    "tags": [
      "security",
      "databases"
    ]
  },
  {
    "term": "AWS PrivateLink",
    "def": "An AWS feature for reaching a service from a VPC without an internet gateway or public IP address.",
    "course": "production-ai-architecture",
    "section": "topologies",
    "tags": [
      "cloud",
      "security"
    ]
  },
  {
    "term": "WebGPU",
    "def": "A browser API for using the device's GPU, including for machine learning; not supported in every browser.",
    "course": "production-ai-architecture",
    "section": "topologies",
    "tags": [
      "edge",
      "browsers"
    ]
  },
  {
    "term": "Bring Your Own Key",
    "def": "An arrangement where the customer supplies or controls the encryption keys protecting their data.",
    "course": "production-ai-architecture",
    "section": "topologies",
    "tags": [
      "security",
      "encryption"
    ]
  },
  {
    "term": "AI Reliability",
    "def": "Keeping a system that uses AI giving usable, correct enough answers when parts fail, inputs change and outputs vary.",
    "course": "reliable-ai-systems",
    "section": "reliability-foundations",
    "tags": [
      "reliability",
      "systems"
    ]
  },
  {
    "term": "Drift",
    "def": "A gradual change in behaviour or quality with no error to signal it.",
    "course": "reliable-ai-systems",
    "section": "reliability-foundations",
    "tags": [
      "failures",
      "semantics"
    ]
  },
  {
    "term": "Idempotent Action",
    "def": "An action that leaves the same result whether it is done once or several times.",
    "course": "reliable-ai-systems",
    "section": "reliability-foundations",
    "tags": [
      "idempotency",
      "architecture"
    ]
  },
  {
    "term": "Graceful Degradation",
    "def": "Doing less on purpose, such as serving a saved answer, instead of failing completely.",
    "course": "reliable-ai-systems",
    "section": "resilience-degradation",
    "tags": [
      "resilience",
      "fallbacks"
    ]
  },
  {
    "term": "Degradation Pyramid",
    "def": "This course's name for ordered fallback tiers: main model, second model, saved answer, plain unavailable message.",
    "course": "reliable-ai-systems",
    "section": "resilience-degradation",
    "tags": [
      "architecture",
      "pyramid"
    ]
  },
  {
    "term": "Jitter",
    "def": "Random delay added to retries so that clients do not retry all at once.",
    "course": "reliable-ai-systems",
    "section": "resilience-degradation",
    "tags": [
      "retries",
      "algorithms"
    ]
  },
  {
    "term": "Data Drift",
    "def": "A change over time in the inputs a system receives.",
    "course": "reliable-ai-systems",
    "section": "drift-release",
    "tags": [
      "monitoring",
      "drift"
    ]
  },
  {
    "term": "Concept Drift",
    "def": "A change over time in the relationship being modelled, so that an input now has a different right answer.",
    "course": "reliable-ai-systems",
    "section": "drift-release",
    "tags": [
      "monitoring",
      "drift"
    ]
  },
  {
    "term": "Shadow Deployment",
    "def": "Copying live requests to a candidate whose replies are logged or discarded, never shown to users.",
    "course": "reliable-ai-systems",
    "section": "drift-release",
    "tags": [
      "releases",
      "devops"
    ]
  },
  {
    "term": "Canary release",
    "def": "Sending a change to a small share of traffic first and watching it.",
    "course": "reliable-ai-systems",
    "section": "reliability-foundations",
    "tags": [
      "releases",
      "canary"
    ]
  },
  {
    "term": "Steady state",
    "def": "The normal measured behaviour that a failure experiment tries to disturb.",
    "course": "reliable-ai-systems",
    "section": "reliability-foundations",
    "tags": [
      "chaos",
      "testing"
    ]
  },
  {
    "term": "Error budget",
    "def": "The amount of failure an objective still allows in a period.",
    "course": "reliable-ai-systems",
    "section": "reliability-foundations",
    "tags": [
      "sla",
      "availability"
    ]
  },
  {
    "term": "Attack Surface",
    "def": "All the paths for data and commands into and out of a system, the code protecting them, and the valuable data inside.",
    "course": "cybersecurity-fundamentals",
    "section": "fundamentals",
    "tags": [
      "security",
      "surface"
    ]
  },
  {
    "term": "CIA Triad",
    "def": "Three properties to protect: confidentiality, integrity and availability.",
    "course": "cybersecurity-fundamentals",
    "section": "fundamentals",
    "tags": [
      "foundations",
      "cia"
    ]
  },
  {
    "term": "Confidentiality",
    "def": "Keeping authorised restrictions on who can access or disclose information.",
    "course": "cybersecurity-fundamentals",
    "section": "fundamentals",
    "tags": [
      "privacy",
      "encryption"
    ]
  },
  {
    "term": "STRIDE",
    "def": "Threat prompts from Microsoft: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.",
    "course": "cybersecurity-fundamentals",
    "section": "threat-models",
    "tags": [
      "modeling",
      "stride"
    ]
  },
  {
    "term": "Authentication",
    "def": "Verifying who someone is.",
    "course": "cybersecurity-fundamentals",
    "section": "threat-models",
    "tags": [
      "auth",
      "identity"
    ]
  },
  {
    "term": "Authorization",
    "def": "Verifying that a requested action is approved for that identity.",
    "course": "cybersecurity-fundamentals",
    "section": "threat-models",
    "tags": [
      "auth",
      "permissions"
    ]
  },
  {
    "term": "Argon2id",
    "def": "A slow, memory-hard password hashing function, OWASP's first choice for storing passwords.",
    "course": "cybersecurity-fundamentals",
    "section": "crypto",
    "tags": [
      "crypto",
      "passwords"
    ]
  },
  {
    "term": "Symmetric Encryption",
    "def": "Encryption where one secret key both encrypts and decrypts, such as AES.",
    "course": "cybersecurity-fundamentals",
    "section": "crypto",
    "tags": [
      "crypto",
      "symmetric"
    ]
  },
  {
    "term": "Asymmetric Cryptography",
    "def": "Cryptography with a public and private key pair, used for signatures and for encrypting to a recipient.",
    "course": "cybersecurity-fundamentals",
    "section": "crypto",
    "tags": [
      "crypto",
      "asymmetric"
    ]
  },
  {
    "term": "Zero Trust",
    "def": "Granting no trust based only on network location or ownership; authenticate and authorise before access.",
    "course": "cybersecurity-fundamentals",
    "section": "network-defense",
    "tags": [
      "network",
      "zerotrust"
    ]
  },
  {
    "term": "Mutual TLS (mTLS)",
    "def": "TLS where the client presents a certificate as well as the server.",
    "course": "cybersecurity-fundamentals",
    "section": "network-defense",
    "tags": [
      "network",
      "tls"
    ]
  },
  {
    "term": "Defense in Depth",
    "def": "Varied barriers across several layers, so one failure is not the whole story.",
    "course": "cybersecurity-fundamentals",
    "section": "network-defense",
    "tags": [
      "architecture",
      "defense"
    ]
  },
  {
    "term": "OWASP Top 10",
    "def": "OWASP's awareness list of the most critical web application security risks; the current edition is 2025.",
    "course": "web-security",
    "section": "owasp-injection",
    "tags": [
      "owasp",
      "standards"
    ]
  },
  {
    "term": "SQL Injection",
    "def": "Untrusted text becoming part of a SQL command, so that it changes what the query does.",
    "course": "web-security",
    "section": "owasp-injection",
    "tags": [
      "injection",
      "sqli"
    ]
  },
  {
    "term": "Parameterized Query",
    "def": "A query written with placeholders, with the values passed separately so they stay values.",
    "course": "web-security",
    "section": "owasp-injection",
    "tags": [
      "defense",
      "database"
    ]
  },
  {
    "term": "Cross-Site Scripting",
    "def": "An attacker's script running in another person's browser as part of your site (XSS).",
    "course": "web-security",
    "section": "client-attacks",
    "tags": [
      "xss",
      "client"
    ]
  },
  {
    "term": "DOMPurify",
    "def": "A JavaScript HTML sanitizer, recommended by OWASP, that removes dangerous markup from user-written HTML.",
    "course": "web-security",
    "section": "client-attacks",
    "tags": [
      "tools",
      "sanitization"
    ]
  },
  {
    "term": "Cross-Site Request Forgery",
    "def": "Another site making a logged-in browser send a request the user never meant, with cookies attached (CSRF).",
    "course": "web-security",
    "section": "client-attacks",
    "tags": [
      "csrf",
      "cookies"
    ]
  },
  {
    "term": "Insecure Direct Object Reference",
    "def": "Serving an object named by the request without checking that the user may access it (IDOR).",
    "course": "web-security",
    "section": "access-headers",
    "tags": [
      "access",
      "idor"
    ]
  },
  {
    "term": "Content Security Policy",
    "def": "A response header listing what a page may load and run, as a second layer against XSS (CSP).",
    "course": "web-security",
    "section": "access-headers",
    "tags": [
      "headers",
      "csp"
    ]
  },
  {
    "term": "HSTS",
    "def": "HTTP Strict Transport Security: a header telling the browser to use only HTTPS for a host.",
    "course": "web-security",
    "section": "access-headers",
    "tags": [
      "headers",
      "hsts"
    ]
  },
  {
    "term": "SameSite Cookie",
    "def": "A cookie attribute (Strict, Lax or None) controlling whether the cookie goes with cross-site requests.",
    "course": "web-security",
    "section": "testing-apis",
    "tags": [
      "cookies",
      "csrf"
    ]
  },
  {
    "term": "OWASP ZAP",
    "def": "Zed Attack Proxy, a web application scanner with passive and active scanning.",
    "course": "web-security",
    "section": "testing-apis",
    "tags": [
      "tools",
      "dast"
    ]
  },
  {
    "term": "DAST",
    "def": "Dynamic Application Security Testing: testing a running application from the outside.",
    "course": "web-security",
    "section": "testing-apis",
    "tags": [
      "testing",
      "dast"
    ]
  },
  {
    "term": "Hardcoded Secret",
    "def": "A password, key or token written into source code, so it is copied wherever the code goes.",
    "course": "secrets-identity",
    "section": "secrets-leaks",
    "tags": [
      "secrets",
      "git"
    ]
  },
  {
    "term": "Secret Manager",
    "def": "A service that stores secrets, controls who may read each one and records the reads.",
    "course": "secrets-identity",
    "section": "secrets-leaks",
    "tags": [
      "vault",
      "storage"
    ]
  },
  {
    "term": "Environment Variable",
    "def": "A named value given to a process at start. Child processes inherit it by default.",
    "course": "secrets-identity",
    "section": "secrets-leaks",
    "tags": [
      "containers",
      "security"
    ]
  },
  {
    "term": "Ephemeral Credentials",
    "def": "Credentials with an end time, after which the accepting system refuses them.",
    "course": "secrets-identity",
    "section": "ephemeral-access",
    "tags": [
      "tokens",
      "ephemeral"
    ]
  },
  {
    "term": "Least Privilege",
    "def": "Granting an identity only the permissions its task needs.",
    "course": "secrets-identity",
    "section": "ephemeral-access",
    "tags": [
      "iam",
      "governance"
    ]
  },
  {
    "term": "AWS STS",
    "def": "AWS Security Token Service, which issues temporary credentials, for example when a role is assumed.",
    "course": "secrets-identity",
    "section": "ephemeral-access",
    "tags": [
      "aws",
      "sts"
    ]
  },
  {
    "term": "Mutual TLS (mTLS)",
    "def": "TLS in which the client also presents a certificate and proves it holds the private key.",
    "course": "secrets-identity",
    "section": "service-federation",
    "tags": [
      "network",
      "mtls"
    ]
  },
  {
    "term": "OAuth2 Client Credentials",
    "def": "A grant in which a confidential client gets an access token using only its own credentials.",
    "course": "secrets-identity",
    "section": "service-federation",
    "tags": [
      "oauth2",
      "m2m"
    ]
  },
  {
    "term": "Workload Identity Federation",
    "def": "Swapping a platform-signed identity token for temporary cloud credentials, with no stored key.",
    "course": "secrets-identity",
    "section": "service-federation",
    "tags": [
      "oidc",
      "federation"
    ]
  },
  {
    "term": "TruffleHog",
    "def": "A secret scanner that can check whether a found credential works by calling its provider.",
    "course": "secrets-identity",
    "section": "scanning",
    "tags": [
      "tools",
      "scanning"
    ]
  },
  {
    "term": "Gitleaks",
    "def": "A rule-based scanner for Git history, files and input, also usable as a pre-commit hook.",
    "course": "secrets-identity",
    "section": "scanning",
    "tags": [
      "tools",
      "hooks"
    ]
  },
  {
    "term": "Zero trust",
    "def": "A design where network location earns no trust and each access is checked.",
    "course": "secrets-identity",
    "section": "scanning",
    "tags": [
      "architecture",
      "zerotrust"
    ]
  },
  {
    "term": "Prompt Injection",
    "def": "Input that changes a model's behaviour or output in unintended ways. It can be typed by the user or arrive inside content the app reads.",
    "course": "prompt-injection",
    "section": "injection-types",
    "tags": [
      "security",
      "injection"
    ]
  },
  {
    "term": "Indirect Prompt Injection",
    "def": "Injection carried by outside content, such as a web page, file or email, that the app feeds to the model.",
    "course": "prompt-injection",
    "section": "injection-types",
    "tags": [
      "vectors",
      "indirect"
    ]
  },
  {
    "term": "Markdown Image Exfiltration",
    "def": "Leaking data by getting the model to write an image address containing it, which the browser then requests when it draws the reply.",
    "course": "prompt-injection",
    "section": "injection-types",
    "tags": [
      "exfiltration",
      "markdown"
    ]
  },
  {
    "term": "Prompt Leaking",
    "def": "Getting a model to reveal the instructions it was given. Treat a system prompt as readable.",
    "course": "prompt-injection",
    "section": "extraction-delimiters",
    "tags": [
      "attacks",
      "leaking"
    ]
  },
  {
    "term": "Spotlighting",
    "def": "Marking untrusted text so the model can tell it apart from instructions.",
    "course": "prompt-injection",
    "section": "extraction-delimiters",
    "tags": [
      "defense",
      "delimiters"
    ]
  },
  {
    "term": "Tag Breakout",
    "def": "Untrusted text writes a closing boundary so that what follows appears to be outside it.",
    "course": "prompt-injection",
    "section": "extraction-delimiters",
    "tags": [
      "attacks",
      "breakout"
    ]
  },
  {
    "term": "Dual-LLM Architecture",
    "def": "A split design: a quarantined model without tools reads untrusted text, a privileged model that never sees it calls tools, and ordinary code passes data between them.",
    "course": "prompt-injection",
    "section": "classifiers-architecture",
    "tags": [
      "architecture",
      "dualllm"
    ]
  },
  {
    "term": "Pre-Prompt Classifier",
    "def": "A detector that screens text before it reaches the model. It can miss attacks and can block honest messages.",
    "course": "prompt-injection",
    "section": "classifiers-architecture",
    "tags": [
      "defense",
      "classifiers"
    ]
  },
  {
    "term": "GCG Attack",
    "def": "Greedy Coordinate Gradient: an automated search for text suffixes that make aligned models drop their refusals (Zou et al., 2023).",
    "course": "prompt-injection",
    "section": "classifiers-architecture",
    "tags": [
      "research",
      "gcg"
    ]
  },
  {
    "term": "Red teaming",
    "def": "Attacking your own system on purpose to find weaknesses before others do.",
    "course": "prompt-injection",
    "section": "redteaming",
    "tags": [
      "operations",
      "redteam"
    ]
  },
  {
    "term": "PyRIT",
    "def": "Python Risk Identification Tool: Microsoft's open-source toolkit for finding risks in generative AI systems.",
    "course": "prompt-injection",
    "section": "redteaming",
    "tags": [
      "tools",
      "redteam"
    ]
  },
  {
    "term": "Garak",
    "def": "NVIDIA's open-source scanner that probes language models for failures such as prompt injection and data leakage.",
    "course": "prompt-injection",
    "section": "redteaming",
    "tags": [
      "tools",
      "scanners"
    ]
  },
  {
    "term": "Autonomous Blast Radius",
    "def": "Everything that could happen if every tool an agent holds were used in the worst way.",
    "course": "ai-agent-security",
    "section": "blast-radius",
    "tags": [
      "agents",
      "risk"
    ]
  },
  {
    "term": "Tool Sandboxing",
    "def": "Running a tool inside a boundary the operating system enforces, limiting files, network, privileges and resources.",
    "course": "ai-agent-security",
    "section": "blast-radius",
    "tags": [
      "sandboxing",
      "docker"
    ]
  },
  {
    "term": "gVisor",
    "def": "An open-source application kernel that serves a sandboxed program's system calls, adding a layer between it and the host kernel.",
    "course": "ai-agent-security",
    "section": "blast-radius",
    "tags": [
      "tools",
      "sandboxing"
    ]
  },
  {
    "term": "Read-Only Database Role",
    "def": "A database account granted only read access, so the database itself refuses writes.",
    "course": "ai-agent-security",
    "section": "permissions-egress",
    "tags": [
      "databases",
      "permissions"
    ]
  },
  {
    "term": "Server-Side Request Forgery",
    "def": "Getting a server to send a request to a place the requester could not reach directly (SSRF).",
    "course": "ai-agent-security",
    "section": "permissions-egress",
    "tags": [
      "network",
      "ssrf"
    ]
  },
  {
    "term": "Cloud Metadata IP",
    "def": "The link-local address 169.254.169.254, where some cloud servers expose details about themselves, including temporary credentials.",
    "course": "ai-agent-security",
    "section": "permissions-egress",
    "tags": [
      "cloud",
      "metadata"
    ]
  },
  {
    "term": "Confirmation Gate",
    "def": "A pause before a high-impact action until a person approves that exact call.",
    "course": "ai-agent-security",
    "section": "gates-hijacking",
    "tags": [
      "governance",
      "human"
    ]
  },
  {
    "term": "Approval Fatigue",
    "def": "Approving without reading because too many prompts ask about harmless actions.",
    "course": "ai-agent-security",
    "section": "gates-hijacking",
    "tags": [
      "ux",
      "security"
    ]
  },
  {
    "term": "Trajectory Hijacking",
    "def": "Text read during a task, such as a web page, steering the agent's later tool calls.",
    "course": "ai-agent-security",
    "section": "gates-hijacking",
    "tags": [
      "attacks",
      "trajectories"
    ]
  },
  {
    "term": "Goal Invariance Anchor",
    "def": "Repeating the original task in the prompt. It may help the model stay on task but enforces nothing; code must restrict the tools.",
    "course": "ai-agent-security",
    "section": "auditing",
    "tags": [
      "defense",
      "prompts"
    ]
  },
  {
    "term": "Hash chain",
    "def": "Log entries that each include a hash of the previous one, so edits can be detected.",
    "course": "ai-agent-security",
    "section": "auditing",
    "tags": [
      "compliance",
      "storage"
    ]
  },
  {
    "term": "Complete mediation",
    "def": "Every access is checked, each time, with no way around the check.",
    "course": "ai-agent-security",
    "section": "auditing",
    "tags": [
      "architecture",
      "systems"
    ]
  },
  {
    "term": "Container",
    "def": "A process run from an image, isolated from the rest of the machine.",
    "course": "docker-containers",
    "section": "containers-basics",
    "tags": [
      "containers",
      "docker"
    ]
  },
  {
    "term": "Namespaces",
    "def": "A kernel feature that gives a process its own view of the system.",
    "course": "docker-containers",
    "section": "containers-basics",
    "tags": [
      "kernel",
      "isolation"
    ]
  },
  {
    "term": "Layer",
    "def": "One set of file changes in an image, reused from cache when unchanged.",
    "course": "docker-containers",
    "section": "containers-basics",
    "tags": [
      "filesystem",
      "layers"
    ]
  },
  {
    "term": "Multi-Stage Build",
    "def": "A Dockerfile with several FROM lines, where the final stage copies only what it needs from earlier ones.",
    "course": "docker-containers",
    "section": "dockerfiles",
    "tags": [
      "dockerfile",
      "builds"
    ]
  },
  {
    "term": "Non-Root Execution",
    "def": "Running the container's process as an ordinary user, set with USER or --user, instead of root.",
    "course": "docker-containers",
    "section": "dockerfiles",
    "tags": [
      "security",
      "hardening"
    ]
  },
  {
    "term": "Distroless",
    "def": "Images holding only an application and its runtime dependencies, with no shell or package manager.",
    "course": "docker-containers",
    "section": "dockerfiles",
    "tags": [
      "security",
      "distroless"
    ]
  },
  {
    "term": "User-Defined Bridge",
    "def": "A network you create on one host where containers find each other by name, apart from other containers.",
    "course": "docker-containers",
    "section": "networking-storage",
    "tags": [
      "networking",
      "dns"
    ]
  },
  {
    "term": "Named Volume",
    "def": "Docker-managed storage with a name, which is kept when a container that uses it is removed.",
    "course": "docker-containers",
    "section": "networking-storage",
    "tags": [
      "storage",
      "volumes"
    ]
  },
  {
    "term": "Bind Mount",
    "def": "A host directory or file mapped into a container; writable unless marked read-only.",
    "course": "docker-containers",
    "section": "networking-storage",
    "tags": [
      "storage",
      "mounts"
    ]
  },
  {
    "term": "Docker Compose",
    "def": "A tool that creates the services, networks and volumes described in a compose.yaml file.",
    "course": "docker-containers",
    "section": "compose-scanning",
    "tags": [
      "orchestration",
      "compose"
    ]
  },
  {
    "term": "Trivy",
    "def": "An open source scanner; for container images it looks for vulnerabilities and secrets by default.",
    "course": "docker-containers",
    "section": "compose-scanning",
    "tags": [
      "security",
      "trivy"
    ]
  },
  {
    "term": "Digest",
    "def": "A hash that identifies exactly one image and never changes.",
    "course": "docker-containers",
    "section": "compose-scanning",
    "tags": [
      "devops",
      "deploy"
    ]
  },
  {
    "term": "Continuous Delivery",
    "def": "Building software so that it can be released to production at any time.",
    "course": "ci-cd",
    "section": "cd-foundations",
    "tags": [
      "cicd",
      "devops"
    ]
  },
  {
    "term": "Trunk-Based Development",
    "def": "Each developer works in small batches and merges into the main branch at least once a day.",
    "course": "ci-cd",
    "section": "cd-foundations",
    "tags": [
      "git",
      "branching"
    ]
  },
  {
    "term": "GitHub Actions",
    "def": "GitHub's automation: a workflow runs jobs, made of steps, when an event happens.",
    "course": "ci-cd",
    "section": "cd-foundations",
    "tags": [
      "tools",
      "actions"
    ]
  },
  {
    "term": "Quality Gate",
    "def": "An automated check whose non-zero exit code stops the pipeline.",
    "course": "ci-cd",
    "section": "gates-testing",
    "tags": [
      "quality",
      "gates"
    ]
  },
  {
    "term": "Branch Protection Rule",
    "def": "Repository settings that can require passing status checks or reviews before a branch changes.",
    "course": "ci-cd",
    "section": "gates-testing",
    "tags": [
      "github",
      "governance"
    ]
  },
  {
    "term": "Matrix Build",
    "def": "One job definition run once for each combination of listed values, such as system and version.",
    "course": "ci-cd",
    "section": "gates-testing",
    "tags": [
      "testing",
      "matrix"
    ]
  },
  {
    "term": "Dependency Caching",
    "def": "Keeping downloaded packages between runs, found by a key, to save time.",
    "course": "ci-cd",
    "section": "optimization-deploy",
    "tags": [
      "performance",
      "caching"
    ]
  },
  {
    "term": "Blue-Green Deployment",
    "def": "Two alike production environments; a router switches traffic from the live one to the updated one.",
    "course": "ci-cd",
    "section": "optimization-deploy",
    "tags": [
      "deploy",
      "bluegreen"
    ]
  },
  {
    "term": "Canary Release",
    "def": "Sending a new version to a small share of users first, then widening while you watch.",
    "course": "ci-cd",
    "section": "optimization-deploy",
    "tags": [
      "deploy",
      "canary"
    ]
  },
  {
    "term": "Infrastructure as Code",
    "def": "Describing infrastructure in version-controlled files that a tool applies.",
    "course": "ci-cd",
    "section": "iac-gitops",
    "tags": [
      "iac",
      "terraform"
    ]
  },
  {
    "term": "GitOps",
    "def": "Desired state is declared and versioned in Git, pulled by agents and continuously reconciled.",
    "course": "ci-cd",
    "section": "iac-gitops",
    "tags": [
      "gitops",
      "argocd"
    ]
  },
  {
    "term": "Drift",
    "def": "The difference that builds up between what is declared and what is running.",
    "course": "ci-cd",
    "section": "iac-gitops",
    "tags": [
      "drift",
      "cloud"
    ]
  },
  {
    "term": "Shared Responsibility Model",
    "def": "The split in which the provider secures the cloud itself and the customer secures what they put in it, such as data and access.",
    "course": "cloud-architecture",
    "section": "cloud-foundations",
    "tags": [
      "cloud",
      "security"
    ]
  },
  {
    "term": "Virtual Private Cloud",
    "def": "An isolated virtual network for your account, with an address range you choose.",
    "course": "cloud-architecture",
    "section": "cloud-foundations",
    "tags": [
      "networking",
      "vpc"
    ]
  },
  {
    "term": "NAT Gateway",
    "def": "A managed service that lets private resources start outbound connections while outside services cannot start connections to them.",
    "course": "cloud-architecture",
    "section": "cloud-foundations",
    "tags": [
      "networking",
      "nat"
    ]
  },
  {
    "term": "Serverless function",
    "def": "Code the provider runs when an event arrives, with no server for you to manage.",
    "course": "cloud-architecture",
    "section": "compute-storage",
    "tags": [
      "compute",
      "serverless"
    ]
  },
  {
    "term": "Amazon S3",
    "def": "An object storage service: data and metadata kept in buckets, each object found by its key.",
    "course": "cloud-architecture",
    "section": "compute-storage",
    "tags": [
      "storage",
      "s3"
    ]
  },
  {
    "term": "Amazon EBS",
    "def": "Block storage volumes attached to virtual machines; by default each lives in one availability zone.",
    "course": "cloud-architecture",
    "section": "compute-storage",
    "tags": [
      "storage",
      "ebs"
    ]
  },
  {
    "term": "Service Control Policy",
    "def": "An AWS Organizations guardrail that sets the maximum permissions in member accounts and grants nothing itself.",
    "course": "cloud-architecture",
    "section": "iam-traffic",
    "tags": [
      "iam",
      "governance"
    ]
  },
  {
    "term": "Content Delivery Network",
    "def": "Edge locations that keep copies of content near visitors and fetch from the origin on a miss.",
    "course": "cloud-architecture",
    "section": "iam-traffic",
    "tags": [
      "networking",
      "cdn"
    ]
  },
  {
    "term": "Application Load Balancer",
    "def": "A load balancer working at the HTTP level that routes requests to targets and checks their health.",
    "course": "cloud-architecture",
    "section": "iam-traffic",
    "tags": [
      "networking",
      "alb"
    ]
  },
  {
    "term": "RPO",
    "def": "Recovery Point Objective: the maximum acceptable time since the last data recovery point.",
    "course": "cloud-architecture",
    "section": "dr-resilience",
    "tags": [
      "dr",
      "metrics"
    ]
  },
  {
    "term": "RTO",
    "def": "Recovery Time Objective: the maximum acceptable delay between interruption of service and its restoration.",
    "course": "cloud-architecture",
    "section": "dr-resilience",
    "tags": [
      "dr",
      "metrics"
    ]
  },
  {
    "term": "Multi-AZ Deployment",
    "def": "Running redundant parts in more than one availability zone of a region, so one zone failing does not stop the system.",
    "course": "cloud-architecture",
    "section": "dr-resilience",
    "tags": [
      "architecture",
      "resilience"
    ]
  },
  {
    "term": "Partial Failure",
    "def": "Some parts of a system fail or go silent while others keep working, so the survivors must act without knowing what happened.",
    "course": "distributed-systems",
    "section": "fallacies-cap",
    "tags": [
      "distributed",
      "failures"
    ]
  },
  {
    "term": "CAP Theorem",
    "def": "During a network partition a replicated store cannot stay both consistent and available.",
    "course": "distributed-systems",
    "section": "fallacies-cap",
    "tags": [
      "theory",
      "cap"
    ]
  },
  {
    "term": "PACELC Theorem",
    "def": "If there is a Partition, trade Availability against Consistency; Else, trade Latency against Consistency (Abadi).",
    "course": "distributed-systems",
    "section": "fallacies-cap",
    "tags": [
      "theory",
      "pacelc"
    ]
  },
  {
    "term": "Raft Consensus",
    "def": "A consensus algorithm in which a majority elects a leader per term and the leader replicates a log to followers.",
    "course": "distributed-systems",
    "section": "consensus-partition",
    "tags": [
      "consensus",
      "raft"
    ]
  },
  {
    "term": "Split-Brain",
    "def": "Two nodes each believe they are in charge and both accept writes.",
    "course": "distributed-systems",
    "section": "consensus-partition",
    "tags": [
      "failures",
      "splitbrain"
    ]
  },
  {
    "term": "Consistent Hashing",
    "def": "Hashing servers and keys onto a ring, each key going to the next server clockwise, so adding or removing a server moves only nearby keys.",
    "course": "distributed-systems",
    "section": "consensus-partition",
    "tags": [
      "scaling",
      "hashing"
    ]
  },
  {
    "term": "Quorum (W + R > N)",
    "def": "With N replicas, W write acknowledgements and R read answers, R + W > N makes the two sets share a replica.",
    "course": "distributed-systems",
    "section": "replication-tx",
    "tags": [
      "replication",
      "quorum"
    ]
  },
  {
    "term": "Saga Pattern",
    "def": "A long transaction split into local transactions that commit one by one; if a step fails, completed steps are compensated.",
    "course": "distributed-systems",
    "section": "replication-tx",
    "tags": [
      "transactions",
      "sagas"
    ]
  },
  {
    "term": "Compensating Transaction",
    "def": "A new transaction that counteracts a committed step in meaning, such as a refund; it does not necessarily restore the old state.",
    "course": "distributed-systems",
    "section": "replication-tx",
    "tags": [
      "transactions",
      "rollback"
    ]
  },
  {
    "term": "Happened before",
    "def": "The ordering of events by what could have influenced what, not by clock time.",
    "course": "distributed-systems",
    "section": "causality",
    "tags": [
      "time",
      "clocks"
    ]
  },
  {
    "term": "Vector Clock",
    "def": "One counter per node, used to tell whether one version descends from another or the two are concurrent.",
    "course": "distributed-systems",
    "section": "causality",
    "tags": [
      "time",
      "causality"
    ]
  },
  {
    "term": "CRDT",
    "def": "Conflict-free replicated data type: replicas accept updates independently and reach the same state once they have the same updates.",
    "course": "distributed-systems",
    "section": "causality",
    "tags": [
      "crdt",
      "concurrency"
    ]
  },
  {
    "term": "System Design",
    "def": "Deciding, from stated requirements and limits, what parts a system has and how they work together.",
    "course": "system-design",
    "section": "framework-scale",
    "tags": [
      "design",
      "architecture"
    ]
  },
  {
    "term": "Back-of-the-Envelope Math",
    "def": "A rough estimate from written assumptions, good enough to compare design choices.",
    "course": "system-design",
    "section": "framework-scale",
    "tags": [
      "estimation",
      "math"
    ]
  },
  {
    "term": "Non-Functional Requirements",
    "def": "How well the system must do its job, such as latency or availability, stated so it can be measured.",
    "course": "system-design",
    "section": "framework-scale",
    "tags": [
      "requirements",
      "sla"
    ]
  },
  {
    "term": "Stateless Architecture",
    "def": "App servers keep nothing between requests that another copy would need, so any copy can answer.",
    "course": "system-design",
    "section": "infrastructure-storage",
    "tags": [
      "scaling",
      "stateless"
    ]
  },
  {
    "term": "Database Sharding",
    "def": "Splitting rows across several database machines, chosen by a shard key.",
    "course": "system-design",
    "section": "infrastructure-storage",
    "tags": [
      "databases",
      "sharding"
    ]
  },
  {
    "term": "Hot Shard",
    "def": "One partition receiving a disproportionate share of the load.",
    "course": "system-design",
    "section": "infrastructure-storage",
    "tags": [
      "databases",
      "pitfalls"
    ]
  },
  {
    "term": "Cache-Aside",
    "def": "Read the cache, on a miss load the database and store a copy; on update write the database, then delete the copy.",
    "course": "system-design",
    "section": "caching-messaging",
    "tags": [
      "caching",
      "patterns"
    ]
  },
  {
    "term": "Apache Kafka",
    "def": "An event platform where events are appended to partitioned topics and kept for a set time after being read.",
    "course": "system-design",
    "section": "caching-messaging",
    "tags": [
      "messaging",
      "kafka"
    ]
  },
  {
    "term": "Circuit breaker",
    "def": "A wrapper that stops calling a failing service for a while.",
    "course": "system-design",
    "section": "caching-messaging",
    "tags": [
      "resilience",
      "patterns"
    ]
  },
  {
    "term": "Service Level Objective",
    "def": "A target for a measured indicator, such as 99.9% of redirects succeeding over 30 days.",
    "course": "system-design",
    "section": "sre-synthesis",
    "tags": [
      "sre",
      "metrics"
    ]
  },
  {
    "term": "Error Budget",
    "def": "The failures the objective allows: 100% minus the target.",
    "course": "system-design",
    "section": "sre-synthesis",
    "tags": [
      "sre",
      "governance"
    ]
  },
  {
    "term": "Architecture Decision Record",
    "def": "A short note of context, options, decision and trade-offs, replaced by a new record when the decision changes.",
    "course": "system-design",
    "section": "sre-synthesis",
    "tags": [
      "architecture",
      "decisions"
    ]
  },
  {
    "term": "Type annotation",
    "def": "Explicit syntax (e.g. : string) telling the TypeScript compiler what type a variable, parameter, or return value must be.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "syntax",
      "types"
    ]
  },
  {
    "term": "Type inference",
    "def": "TypeScript's automatic deduction of a variable or expression's type based on its assigned value and context.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "compiler",
      "inference"
    ]
  },
  {
    "term": "Type erasure",
    "def": "The compile-time process where all TypeScript types, interfaces, and annotations are stripped out, emitting plain JavaScript.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "compiler"
    ]
  },
  {
    "term": "Unknown type",
    "def": "The type-safe counterpart of any. Represents any value, but forbids property access or method calls without prior type narrowing.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "safety",
      "types"
    ]
  },
  {
    "term": "Interface",
    "def": "A TypeScript declaration that defines a contract for the shape of an object, supporting inheritance and declaration merging.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "objects",
      "interfaces"
    ]
  },
  {
    "term": "Type alias",
    "def": "A name given to any type definition using the `type` keyword, capable of representing primitives, unions, and intersections.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "syntax",
      "types"
    ]
  },
  {
    "term": "Structural typing",
    "def": "A type system where type compatibility and equivalence are determined by the shape and members of a value, not explicit nominal inheritance.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "theory"
    ]
  },
  {
    "term": "Tuple",
    "def": "An array with a fixed number of elements whose types are known at specific positions.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "arrays",
      "tuples"
    ]
  },
  {
    "term": "Union type",
    "def": "A type formed from two or more other types (A | B), representing values that may be any one of those types.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "unions",
      "types"
    ]
  },
  {
    "term": "Type guard",
    "def": "An expression that performs a runtime check that guarantees the type of a value within a conditional branch (e.g. typeof, instanceof).",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "narrowing"
    ]
  },
  {
    "term": "Discriminated union",
    "def": "A pattern where each member of a union has a common literal property (the discriminant), enabling TypeScript to narrow exact variants.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "patterns",
      "unions"
    ]
  },
  {
    "term": "Never type",
    "def": "The bottom type representing values that never occur or functions that never return (e.g., throwing an error or infinite loops).",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "types",
      "theory"
    ]
  },
  {
    "term": "Generic type",
    "def": "A type or function parameterized by one or more type variables (e.g. <T>), allowing the creation of reusable type-safe components.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "generics"
    ]
  },
  {
    "term": "Generic constraint",
    "def": "Using the `extends` keyword in a generic parameter to restrict the allowable types to a specific shape or subtype.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "generics"
    ]
  },
  {
    "term": "Partial utility",
    "def": "A built-in utility type that constructs a type with all properties of T set to optional.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "utilities"
    ]
  },
  {
    "term": "Pick utility",
    "def": "A built-in utility type that constructs a type by picking the set of properties Keys from type T.",
    "course": "typescript-fundamentals",
    "section": "types-and-inference",
    "tags": [
      "utilities"
    ]
  },
  {
    "term": "Event Loop",
    "def": "The single-threaded coordination loop in libuv that continuously monitors, schedules, and executes callbacks across distinct phases.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "architecture",
      "concurrency"
    ]
  },
  {
    "term": "Libuv",
    "def": "The multi-platform C library that powers Node.js with an asynchronous event loop and a background worker thread pool for file and DNS operations.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "libuv",
      "c"
    ]
  },
  {
    "term": "V8 Engine",
    "def": "Google's open-source C++ JavaScript execution engine that compiles JS to native machine code and manages memory allocation.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "engine",
      "v8"
    ]
  },
  {
    "term": "Microtask Queue",
    "def": "Callbacks from process.nextTick and resolved Promises (two queues in Node.js), drained after the current operation finishes.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "async"
    ]
  },
  {
    "term": "Buffer",
    "def": "A fixed-size chunk of raw binary memory allocated outside the V8 JavaScript heap, used for handling network packets and files.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "binary",
      "memory"
    ]
  },
  {
    "term": "Stream",
    "def": "An abstract interface for handling streaming data chunk-by-chunk, enabling processing of files larger than available RAM.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "streams",
      "io"
    ]
  },
  {
    "term": "Backpressure",
    "def": "A mechanism where a slow data consumer signals a fast data producer to pause reading until buffered memory drains.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "performance",
      "streams"
    ]
  },
  {
    "term": "Transform Stream",
    "def": "A duplex stream where output is computed from input (such as gzip compression, decryption, or hashing).",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "streams"
    ]
  },
  {
    "term": "IncomingMessage",
    "def": "The readable stream representing an incoming HTTP client request in Node.js, delivering headers, method, URL, and body chunks.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "http",
      "network"
    ]
  },
  {
    "term": "ServerResponse",
    "def": "The writable stream representing an outgoing HTTP response, used to set headers, status codes, and stream body data.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "http",
      "network"
    ]
  },
  {
    "term": "Middleware",
    "def": "A function in Express or similar frameworks with access to (req, res, next) that processes or alters requests in a sequential chain.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "express",
      "patterns"
    ]
  },
  {
    "term": "Router",
    "def": "An isolated instance of middleware and routes capable of performing routing functions as a mini-application.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "routing"
    ]
  },
  {
    "term": "Connection Pooling",
    "def": "A cache of active database socket connections maintained to avoid the latency and overhead of establishing new handshakes per request.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "database",
      "sockets"
    ]
  },
  {
    "term": "Cluster Module",
    "def": "A built-in Node.js module that forks multiple worker processes sharing server ports to fully utilize multi-core CPU architectures.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "scaling",
      "multicore"
    ]
  },
  {
    "term": "Worker Threads",
    "def": "A Node.js module enabling execution of CPU-intensive JavaScript code on parallel background OS threads without blocking the main event loop.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "threads",
      "concurrency"
    ]
  },
  {
    "term": "Graceful Shutdown",
    "def": "The procedure of rejecting new incoming requests, allowing in-flight requests to complete, and closing database pools before process exit.",
    "course": "nodejs-backend",
    "section": "runtime-architecture",
    "tags": [
      "operations",
      "devops"
    ]
  },
  {
    "term": "kube-apiserver",
    "def": "The central management hub of the control plane that exposes the Kubernetes HTTP REST API and validates all state requests.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "control-plane",
      "api"
    ]
  },
  {
    "term": "etcd",
    "def": "A consistent, highly-available distributed key-value store used as Kubernetes' single source of truth for all cluster state data.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "storage",
      "etcd"
    ]
  },
  {
    "term": "Kubelet",
    "def": "The primary node agent running on every worker machine that registers the node and ensures assigned containers are running and healthy.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "node",
      "agent"
    ]
  },
  {
    "term": "Reconciliation loop",
    "def": "The continuous control loop where controllers compare actual cluster state against declared desired state and execute corrections.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "architecture",
      "controllers"
    ]
  },
  {
    "term": "Pod",
    "def": "The smallest deployable computing unit in Kubernetes, representing a shared context of one or more co-located containers with shared storage and IP.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "workload",
      "pods"
    ]
  },
  {
    "term": "Deployment",
    "def": "A higher-level controller that manages declarative creation, scaling, and rolling updates of stateless ReplicaSets and Pods.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "controllers",
      "deployments"
    ]
  },
  {
    "term": "StatefulSet",
    "def": "A workload controller that manages stateful applications requiring unique, persistent identities, stable network hostnames, and per-Pod storage.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "controllers",
      "stateful"
    ]
  },
  {
    "term": "DaemonSet",
    "def": "A controller ensuring that all (or some) nodes run a copy of a Pod (ideal for logging agents and monitoring daemons).",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "controllers"
    ]
  },
  {
    "term": "ClusterIP",
    "def": "The default Kubernetes Service type that exposes a stable internal virtual IP address accessible only from within the cluster.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "networking",
      "services"
    ]
  },
  {
    "term": "Kube-proxy",
    "def": "A network proxy running on each node that maintains network routing rules (iptables, nftables or the deprecated IPVS) to direct Service traffic to target Pods.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "networking",
      "proxy"
    ]
  },
  {
    "term": "Ingress",
    "def": "An API object that manages external HTTP/HTTPS routing and TLS termination into cluster Services via a reverse proxy controller.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "networking",
      "ingress"
    ]
  },
  {
    "term": "NetworkPolicy",
    "def": "A declarative firewall specification controlling how groups of pods are permitted to communicate with each other and network endpoints.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "security",
      "networking"
    ]
  },
  {
    "term": "ConfigMap",
    "def": "An API object used to store non-confidential configuration data in key-value pairs, injected as environment variables or mounted files.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "config"
    ]
  },
  {
    "term": "Secret",
    "def": "An API object intended to hold sensitive data (passwords, tokens, keys) stored base64-encoded (not encrypted by default) and given to pods as files or environment variables.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "security",
      "secrets"
    ]
  },
  {
    "term": "PersistentVolumeClaim",
    "def": "A request for storage by a user or workload that binds to an available PersistentVolume with at least the requested capacity and a matching access mode.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "storage"
    ]
  },
  {
    "term": "Liveness Probe",
    "def": "A diagnostic check performed by the kubelet to decide when to restart a container; if it fails, the container is restarted.",
    "course": "kubernetes-orchestration",
    "section": "cluster-architecture",
    "tags": [
      "probes",
      "reliability"
    ]
  },
  {
    "term": "Infrastructure as Code",
    "def": "The practice of managing and provisioning computing infrastructure through version-controlled code rather than physical hardware or manual interactive tools.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "iac",
      "devops"
    ]
  },
  {
    "term": "Declarative model",
    "def": "A paradigm where code specifies the desired end-state of a system, and the tooling computes the necessary actions to achieve it.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "theory"
    ]
  },
  {
    "term": "Configuration drift",
    "def": "The divergence between the actual state of live infrastructure and the declared state in version control caused by out-of-band manual edits.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "drift",
      "operations"
    ]
  },
  {
    "term": "Idempotence",
    "def": "The property where executing an operation multiple times produces the identical result with zero unintended side effects.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "theory"
    ]
  },
  {
    "term": "Terraform Provider",
    "def": "A plugin that translates Terraform resource declarations into API calls for cloud platforms, SaaS tools, and on-premise hardware.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "terraform",
      "providers"
    ]
  },
  {
    "term": "State file",
    "def": "A JSON file (terraform.tfstate) mapping declared code resources to real-world cloud resource identifiers and tracking metadata.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "terraform",
      "state"
    ]
  },
  {
    "term": "Remote backend",
    "def": "A shared remote storage location (like AWS S3 or Google Cloud Storage) hosting state files for collaborative team access.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "backend",
      "state"
    ]
  },
  {
    "term": "State locking",
    "def": "A concurrency control mechanism (such as an S3 lock file or the GCS backend's locks) preventing multiple engineers or CI runs from modifying state simultaneously.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "locking",
      "concurrency"
    ]
  },
  {
    "term": "Input variable",
    "def": "A parameter passed into a Terraform configuration or module to customize behavior without altering source code.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "variables"
    ]
  },
  {
    "term": "Output value",
    "def": "An exported value from a Terraform configuration or module, exposing resource attributes to callers or state consumers.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "outputs"
    ]
  },
  {
    "term": "Terraform Module",
    "def": "A self-contained directory of Terraform configuration files grouped together to create a reusable infrastructure component.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "modules",
      "architecture"
    ]
  },
  {
    "term": "Data source",
    "def": "A Terraform block that fetches and queries existing information outside of Terraform's managed scope for use in resource definitions.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "data"
    ]
  },
  {
    "term": "Execution plan",
    "def": "The detailed preview generated by terraform plan displaying precisely what resources will be created, updated, or destroyed.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "plan",
      "workflow"
    ]
  },
  {
    "term": "Drift detection",
    "def": "The process of querying live cloud APIs to detect unauthorized or manual changes that contradict the declared IaC state.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "drift",
      "monitoring"
    ]
  },
  {
    "term": "Policy as Code",
    "def": "The practice of writing security, compliance, and architectural rules as code (e.g. OPA, Checkov) evaluated before infrastructure is provisioned.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "security",
      "policy"
    ]
  },
  {
    "term": "GitOps",
    "def": "An operational framework that uses Git pull requests as the single source of truth and automated gate for all infrastructure deployments.",
    "course": "infrastructure-as-code",
    "section": "iac-philosophy",
    "tags": [
      "gitops",
      "cicd"
    ]
  },
  {
    "term": "ETL",
    "def": "Extract, Transform, Load: a data integration process where raw data is extracted, transformed in a middle tier, and loaded into a destination repository.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "etl",
      "architecture"
    ]
  },
  {
    "term": "ELT",
    "def": "Extract, Load, Transform: a modern pattern where raw data is loaded directly into a scalable data warehouse or lake, and transformations occur inside the warehouse using SQL.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "elt",
      "warehouse"
    ]
  },
  {
    "term": "Batch processing",
    "def": "The execution of data jobs over high-volume blocks of accumulated historical data on a periodic schedule (e.g. hourly, nightly).",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "batch",
      "processing"
    ]
  },
  {
    "term": "Stream processing",
    "def": "The continuous, real-time ingestion and computation of unbounded event streams with low latency.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "streaming",
      "events"
    ]
  },
  {
    "term": "Idempotence",
    "def": "The property where re-running a pipeline task or batch multiple times on the same input produces the exact same final state without duplicates.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "reliability",
      "theory"
    ]
  },
  {
    "term": "Schema evolution",
    "def": "The ability of data formats and pipelines to handle changes in structure over time (adding, renaming, or deleting columns) without crashing.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "schema",
      "validation"
    ]
  },
  {
    "term": "Upsert",
    "def": "A database operation that atomically updates an existing record if a matching primary key exists, or inserts a new row if absent.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "database",
      "sql"
    ]
  },
  {
    "term": "Deduplication",
    "def": "The programmatic removal of duplicate records caused by network retries, at-least-once message delivery, or re-run pipeline batches.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "quality"
    ]
  },
  {
    "term": "Data Warehouse",
    "def": "A centralized, column-oriented database optimized for fast analytical SQL queries over structured historical data (e.g. Snowflake, BigQuery).",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "storage",
      "warehouse"
    ]
  },
  {
    "term": "Data Lake",
    "def": "A centralized storage repository holding vast amounts of raw, semi-structured, and structured data in object stores like S3 in open formats like Parquet.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "lake",
      "storage"
    ]
  },
  {
    "term": "Columnar format",
    "def": "A storage layout (e.g. Apache Parquet) that organizes data by column rather than row, drastically reducing I/O and boosting analytical compression.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "parquet",
      "performance"
    ]
  },
  {
    "term": "DAG",
    "def": "Directed Acyclic Graph: a mathematical representation of a pipeline where nodes represent tasks and directed edges represent execution dependencies with no circular loops.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "orchestration",
      "airflow"
    ]
  },
  {
    "term": "Apache Kafka",
    "def": "A distributed, partitioned, replicated commit log and event streaming platform in which events are kept for a configured retention period.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "kafka",
      "streaming"
    ]
  },
  {
    "term": "Consumer offset",
    "def": "The sequential position of a record in a Kafka partition. A consumer group's committed offset marks the next record it will read.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "kafka",
      "offsets"
    ]
  },
  {
    "term": "Data contract",
    "def": "An agreement between data producers and consumers specifying schema, semantics, SLAs, and quality standards for emitted data.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "governance",
      "contracts"
    ]
  },
  {
    "term": "Data observability",
    "def": "The degree of visibility into the health of data systems, monitoring freshness, volume, distribution, schema changes, and lineage.",
    "course": "data-pipelines-etl",
    "section": "ingestion-and-patterns",
    "tags": [
      "monitoring",
      "observability"
    ]
  },
  {
    "term": "WCAG",
    "def": "Web Content Accessibility Guidelines: the international technical standard developed by the W3C defining criteria for accessible digital content across A, AA, and AAA levels.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "standards",
      "wcag"
    ]
  },
  {
    "term": "Accessibility Tree",
    "def": "A specialized parallel tree structure generated by the browser from the DOM, consumed by assistive technologies like screen readers to convey names, roles, and values.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "browser",
      "aom"
    ]
  },
  {
    "term": "Accessible Name",
    "def": "The programmatic string that assistive technologies use to identify an element (computed from label, text content, title, or aria-label).",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "aom",
      "semantics"
    ]
  },
  {
    "term": "Screen Reader",
    "def": "Software that converts on-screen graphical content into synthesized audio speech or tactile refreshable Braille output for blind and low-vision users.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "assistive-tech"
    ]
  },
  {
    "term": "Landmark element",
    "def": "A structural HTML5 element (such as header, nav, main, aside, footer) that allows screen reader users to jump directly to major sections of a page.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "html",
      "semantics"
    ]
  },
  {
    "term": "Heading hierarchy",
    "def": "The structured, sequential nesting of h1 through h6 headings without skipping levels, representing the document's outline.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "headings"
    ]
  },
  {
    "term": "aria-describedby",
    "def": "An attribute establishing a programmatic relationship between an element and the element(s) that provide additional descriptive help or error text.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "aria",
      "forms"
    ]
  },
  {
    "term": "Skip link",
    "def": "A hidden link placed at the very top of a web page that becomes visible on keyboard focus, allowing keyboard users to bypass repetitive header navigation.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "keyboard",
      "navigation"
    ]
  },
  {
    "term": "WAI-ARIA",
    "def": "Web Accessibility Initiative - Accessible Rich Internet Applications: a W3C specification of attributes that enhance accessibility when native HTML is insufficient.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "aria",
      "standards"
    ]
  },
  {
    "term": "First Rule of ARIA",
    "def": "The foundational design rule stating that developers should use a native HTML element, when one has the needed meaning and behavior, instead of adding ARIA to another element.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "rules",
      "semantics"
    ]
  },
  {
    "term": "Live Region",
    "def": "A DOM element configured with aria-live that instructs screen readers to announce dynamic content changes without requiring the user to move focus.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "aria",
      "live-regions"
    ]
  },
  {
    "term": "aria-expanded",
    "def": "A state attribute applied to collapsible interactive widgets (accordions, dropdown menus) indicating whether their associated content is visible or hidden.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "aria",
      "states"
    ]
  },
  {
    "term": "Focus trap",
    "def": "A scripting technique that keeps keyboard tab navigation confined within an active modal dialog, preventing focus from escaping to the obscured background page.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "keyboard",
      "focus"
    ]
  },
  {
    "term": "Tabindex",
    "def": "An HTML attribute controlling whether an element is focusable via keyboard; 0 adds to natural tab order, while -1 keeps it out of the Tab order while scripts can still focus it.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "html",
      "focus"
    ]
  },
  {
    "term": "Color contrast ratio",
    "def": "The quantitative measurement of visual luminance difference between text foreground and background; WCAG AA requires at least 4.5:1 for normal text.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "design",
      "contrast"
    ]
  },
  {
    "term": "Axe Core",
    "def": "A widely used open-source automated accessibility testing engine from Deque, used by Lighthouse.",
    "course": "web-accessibility",
    "section": "a11y-foundations",
    "tags": [
      "testing",
      "tools"
    ]
  },
  {
    "term": "WebAssembly",
    "def": "A compact binary instruction format for a stack-based virtual machine designed to execute at near-native speed in sandboxed environments.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "wasm",
      "bytecode"
    ]
  },
  {
    "term": "Stack machine",
    "def": "A computing architecture where instructions push operands onto an evaluation stack and pop results, rather than operating on named hardware registers.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "vm",
      "architecture"
    ]
  },
  {
    "term": "WAT",
    "def": "WebAssembly Text format: a human-readable S-expression representation of binary Wasm instructions, converted using wat2wasm.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "wat",
      "syntax"
    ]
  },
  {
    "term": "JIT Compilation",
    "def": "Just-In-Time compilation where the browser's engine translates portable Wasm bytecode into native machine instructions directly on the host CPU.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "compiler"
    ]
  },
  {
    "term": "Linear Memory",
    "def": "A contiguous, resizable array of raw bytes allocated by the browser and exposed to WebAssembly and JavaScript simultaneously.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "memory",
      "buffer"
    ]
  },
  {
    "term": "Wasm Page",
    "def": "The fixed atomic unit of WebAssembly memory allocation, equal to exactly 65,536 bytes (64 kilobytes).",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "memory",
      "pages"
    ]
  },
  {
    "term": "instantiateStreaming",
    "def": "The primary browser API that downloads, compiles, and instantiates a WebAssembly module in a single streaming pipeline.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "api",
      "browser"
    ]
  },
  {
    "term": "TypedArray",
    "def": "A JavaScript view (such as Uint8Array or Float32Array) providing structured read and write access to raw binary ArrayBuffers.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "javascript",
      "memory"
    ]
  },
  {
    "term": "Emscripten",
    "def": "An open-source LLVM-to-WebAssembly compiler toolchain that ports large C and C++ projects (including POSIX and OpenGL APIs) to the web.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "c",
      "emscripten"
    ]
  },
  {
    "term": "wasm-bindgen",
    "def": "A Rust library and CLI tool facilitating high-level interactions between Wasm modules and JavaScript objects.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "rust",
      "tooling"
    ]
  },
  {
    "term": "Memory pointer",
    "def": "An integer offset indicating the starting byte address of an object or string in Wasm linear memory.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "pointers",
      "memory"
    ]
  },
  {
    "term": "wasm-pack",
    "def": "A one-stop CLI tool for building, profiling, and packaging Rust-generated WebAssembly code for npm publication.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "rust",
      "npm"
    ]
  },
  {
    "term": "SIMD",
    "def": "Single Instruction, Multiple Data: instructions that perform the same calculation across multiple data points at once.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "simd",
      "performance"
    ]
  },
  {
    "term": "WASI",
    "def": "WebAssembly System Interface: a standardized modular system interface providing sandboxed POSIX-like system calls (files, clocks, sockets) outside browsers.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "wasi",
      "systems"
    ]
  },
  {
    "term": "SharedArrayBuffer",
    "def": "A shared memory primitive that allows multiple parallel Web Workers and Wasm instances to read and write to the same memory block.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "threads",
      "concurrency"
    ]
  },
  {
    "term": "Sandboxing",
    "def": "The security model where WebAssembly code executes in an isolated environment with zero access to system calls, host files, or DOM unless explicitly imported.",
    "course": "webassembly",
    "section": "wasm-architecture",
    "tags": [
      "security"
    ]
  },
  {
    "term": "Affordance",
    "def": "The perceived and actual properties of an object that determine how it could possibly be used (e.g. a flat plate affords pushing).",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "psychology",
      "ux"
    ]
  },
  {
    "term": "Signifier",
    "def": "Any perceivable indicator that communicates where action should take place (e.g. a drop shadow on a button indicating it is clickable).",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "design",
      "ui"
    ]
  },
  {
    "term": "Mental model",
    "def": "A user's internal conceptual understanding of how a system works, built from past experiences with real-world objects and other software.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "psychology"
    ]
  },
  {
    "term": "Norman door",
    "def": "A door with confusing visual signifiers (such as a handle that you must push instead of pull), symbolizing flawed interface design.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "usability"
    ]
  },
  {
    "term": "Visual hierarchy",
    "def": "The intentional arrangement of visual elements on a screen to signify their order of importance using size, weight, color, and spacing.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "layout",
      "hierarchy"
    ]
  },
  {
    "term": "F-Pattern",
    "def": "A common eye-tracking pattern on text pages: a sweep across the top, a shorter sweep lower down, then a scan down the left edge.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "reading",
      "ux"
    ]
  },
  {
    "term": "8pt Grid",
    "def": "A design system layout standard where all element dimensions, paddings, and margins are multiples of 8 pixels (with 4px half-steps).",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "spacing",
      "grid"
    ]
  },
  {
    "term": "Whitespace",
    "def": "Negative space around and between user interface elements, used to declutter layouts, separate groups, and focus attention.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "design"
    ]
  },
  {
    "term": "Typographic scale",
    "def": "A harmonious progression of font sizes derived from a mathematical ratio (e.g. Major Third 1.25) to ensure consistent text hierarchy.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "typography"
    ]
  },
  {
    "term": "Measure",
    "def": "The length of a line of text, commonly kept between 45 and 75 characters for comfortable horizontal reading tracking.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "typography",
      "readability"
    ]
  },
  {
    "term": "60-30-10 Rule",
    "def": "A color distribution rule of thumb: 60% dominant neutral background, 30% secondary surface structure, and 10% accent color.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "color",
      "ui"
    ]
  },
  {
    "term": "Semantic color",
    "def": "Colors assigned explicit functional meanings in an interface (e.g. red for danger/destruction, green for success, blue for information).",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "color",
      "tokens"
    ]
  },
  {
    "term": "Progressive disclosure",
    "def": "A technique that defers advanced or rarely used features to secondary screens or dropdowns to prevent initial cognitive overload.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "ux",
      "patterns"
    ]
  },
  {
    "term": "Optimistic UI",
    "def": "A frontend pattern where the UI updates immediately upon user action before the server network response arrives, rolling back if an error occurs.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "frontend",
      "feedback"
    ]
  },
  {
    "term": "Skeleton screen",
    "def": "A low-fidelity wireframe placeholder displayed while a page loads; it previews the layout and can make the wait feel shorter.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "loading",
      "feedback"
    ]
  },
  {
    "term": "Hick's Law",
    "def": "A psychological law stating that the time it takes to make a decision increases logarithmically with the number and complexity of choices.",
    "course": "ui-ux-for-engineers",
    "section": "design-thinking-and-affordances",
    "tags": [
      "psychology",
      "laws"
    ]
  }
];
