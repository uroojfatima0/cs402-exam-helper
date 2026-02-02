import { ChapterContent, SubjectOverview } from "../types";

export const SUBJECT_INFO: SubjectOverview = {
  title: "Theory of Automata",
  code: "CS402",
  description: "Theory of Automata is the study of abstract machines and automata, as well as the computational problems that can be solved using them. It forms the theoretical backbone of Computer Science, defining what is computable and how efficiently it can be computed.",
  importance: [
    "Foundation of compiler design and programming language construction.",
    "Essential for understanding limits of computation (what computers can/cannot do).",
    "Provides mathematical models for algorithm design and analysis.",
    "Critical for designing complex software systems defined by states (e.g. Protocols)."
  ],
  learningOutcomes: [
    "Design Finite Automata (FA), Transition Graphs (TG), and Pushdown Automata (PDA).",
    "Understand and write Regular Expressions (RE) and Context-Free Grammars (CFG).",
    "Analyze the equivalence between different computational models (Kleene's Theorem).",
    "Grasp the concept of Turing Machines and decidability problems."
  ],
  connections: [
    { field: "Compilers", description: "Lexical analysis uses Finite Automata; Parsing uses Context-Free Grammars." },
    { field: "Artificial Intelligence", description: "NLP relies heavily on formal grammar structures (CFGs)." },
    { field: "Software Engineering", description: "State transition diagrams used to model complex object lifecycles." },
    { field: "Hardware Design", description: "Sequential logic circuits are physical implementations of Finite Automata." }
  ]
};

// FULL LECTURE LIST
export const PRELOADED_CHAPTERS: ChapterContent[] = [
  // --- LECTURE 1 ---
  {
    id: "lec-1",
    chapterTitle: "Lecture 1: Introduction & Basic Concepts",
    mcqs: [
      {
        question: "What does the term 'Automata' mean?",
        options: ["Manual processing", "Something that works automatically", "Compilation", "Memory unit"],
        correctIndex: 1,
        correctExplanation: "Plural of automaton, meaning self-acting.",
        comprehensiveExplanation: "**Correct Answer:** Something that works automatically\n\n**Why:** Derived from Greek, referring to self-acting mechanisms. In CS, it refers to abstract computing machines."
      },
      {
        question: "Which Greek letter denotes an Alphabet?",
        options: ["Γ", "Σ", "Λ", "δ"],
        correctIndex: 1,
        correctExplanation: "Σ (Sigma) denotes a finite non-empty set of symbols.",
        comprehensiveExplanation: "**Correct Answer:** Σ\n\n**Why:** Standard notation. Λ is null string, Γ is stack alphabet."
      },
      {
        question: "How many letters are in the alphabet of ALGOL (as per handouts)?",
        options: ["26", "52", "113", "128"],
        correctIndex: 2,
        correctExplanation: "The handout explicitly mentions 113 letters.",
        comprehensiveExplanation: "**Correct Answer:** 113\n\n**Why:** A specific detail illustrating that alphabets can be large but must be finite."
      },
      {
        question: "Why is Σ = {B, Ba, bab, d} invalid?",
        options: ["Contains d", "Too many letters", "Prefix property violated", "No 'a'"],
        correctIndex: 2,
        correctExplanation: "'B' is a prefix of 'Ba', creating ambiguity.",
        comprehensiveExplanation: "**Correct Answer:** Prefix property violated\n\n**Why:** Scanner cannot uniquely tokenize 'Ba'. Is it 'B' then 'a' (if a existed) or 'Ba'?"
      },
      {
        question: "What is the length of s='abab' over Σ={a,b}?",
        options: ["2", "4", "5", "8"],
        correctIndex: 1,
        correctExplanation: "Count of positions: 4.",
        comprehensiveExplanation: "**Correct Answer:** 4\n\n**Why:** Length is simply the number of symbols concatenated."
      },
      {
        question: "What is a Null String (Λ)?",
        options: ["String with 1 space", "String with 0 symbols", "Invalid string", "End of file"],
        correctIndex: 1,
        correctExplanation: "Length is 0.",
        comprehensiveExplanation: "**Correct Answer:** String with 0 symbols\n\n**Why:** Identity element for concatenation."
      },
      {
        question: "What is Reverse(Reverse(s))?",
        options: ["s", "Rev(s)", "Λ", "s*s"],
        correctIndex: 0,
        correctExplanation: "Reversing twice restores original order.",
        comprehensiveExplanation: "**Correct Answer:** s\n\n**Why:** (s^r)^r = s."
      }
    ],
    shortQuestions: [
      { question: "Define Alphabet.", answer: "A finite, non-empty set of symbols (letters), denoted by Σ. Example: Σ={a,b}." },
      { question: "Define String vs Word.", answer: "String: Any concatenation of letters. Word: A string belonging to a specific language." },
      { question: "What is a Valid Alphabet?", answer: "One where no letter is a prefix of another to avoid tokenization ambiguity." },
      { question: "Define Length of string.", answer: "Number of letters in it. |s| denotes length." },
      { question: "Define Palindrome.", answer: "A string s such that Rev(s) = s." },
      { question: "What is Λ?", answer: "The string with zero letters. Identity for concatenation." },
      { question: "Define Empty Language.", answer: "A language with no words, denoted by Ø. Distinct from {Λ}." }
    ],
    longQuestions: [
      { question: "Explain Valid/Invalid Alphabets.", answer: "### Valid vs Invalid\n**Rule:** No letter can be a prefix of another.\n\n**Invalid:** {a, ab}. String 'ab' is ambiguous (a,b or ab?).\n**Valid:** {a, b, c}. No prefix overlap." },
      { question: "Descriptive Definition of Languages.", answer: "### Descriptive Definition\nDefining a language by conditions.\n\n**Example:**\n*   **EQUAL:** Strings with equal a's and b's.\n*   **EVEN-EVEN:** Even a's and Even b's." },
      { question: "Explain Palindromes.", answer: "### Palindromes\nStrings reading same forward and backward.\n**Recursive Def:**\n1. Λ, a, b in P.\n2. If x in P, axa, bxb in P.\n\n**Property:** Same number of palindromes of length 2n as 2n-1." }
    ]
  },
  // --- LECTURE 2 ---
  {
    id: "lec-2",
    chapterTitle: "Lecture 2: Recursive Definitions",
    mcqs: [
      { question: "What is Σ*?", options: ["All non-empty strings", "All strings including Λ", "Finite strings", "None"], correctIndex: 1, correctExplanation: "Kleene Star includes Λ.", comprehensiveExplanation: "**Correct Answer:** All strings including Λ\n\n**Why:** Universal set of strings over Σ." },
      { question: "Σ+ equals:", options: ["Σ* - {Λ}", "Σ*", "Σ* U {Λ}", "Λ"], correctIndex: 0, correctExplanation: "Plus excludes null.", comprehensiveExplanation: "**Correct Answer:** Σ* - {Λ}\n\n**Why:** Generates all non-empty strings." },
      { question: "Base case for INTEGER?", options: ["0 is int", "1 is int", "x+1 is int", "null"], correctIndex: 1, correctExplanation: "Handout starts at 1.", comprehensiveExplanation: "**Correct Answer:** 1 is int\n\n**Why:** 1 is base, then x+1, x-1." },
      { question: "Base case for EVEN?", options: ["2 is EVEN", "1 is EVEN", "0", "4"], correctIndex: 0, correctExplanation: "Starts at 2.", comprehensiveExplanation: "**Correct Answer:** 2 is EVEN\n\n**Why:** 2, then x+2, x-2." },
      { question: "Recursive definition of Factorial starts with:", options: ["0!=0", "0!=1", "1!=1", "None"], correctIndex: 1, correctExplanation: "0! is defined as 1.", comprehensiveExplanation: "**Correct Answer:** 0!=1\n\n**Why:** Base case 1 is in FACTORIAL." },
      { question: "Language {a^n b^n} includes:", options: ["ab, aabb", "a, b", "ba", "aabba"], correctIndex: 0, correctExplanation: "n a's then n b's.", comprehensiveExplanation: "**Correct Answer:** ab, aabb\n\n**Why:** Matches counts." },
      { question: "Steps in Recursive Def?", options: ["1", "2", "3", "4"], correctIndex: 2, correctExplanation: "Base, Recursion, Closure.", comprehensiveExplanation: "**Correct Answer:** 3\n\n**Why:** Base case, Recursive step, Closure property." }
    ],
    shortQuestions: [
      { question: "Define Σ*.", answer: "Set of all strings over Σ, including Λ." },
      { question: "Define Σ+.", answer: "Set of all non-empty strings over Σ." },
      { question: "Define FACTORIAL recursively.", answer: "1. 1 is in FACTORIAL. 2. If n in FACTORIAL, n*(n-1)! logic." },
      { question: "Define PALINDROME recursively.", answer: "1. a, b, Λ in P. 2. If x in P, axa, bxb in P." },
      { question: "What is Closure Property?", answer: "The statement that 'No other strings are in the language' except those built by rules." },
      { question: "Define {a^n b^n}.", answer: "1. ab in L. 2. If x in L, axb in L." },
      { question: "What is Λ in recursion?", answer: "Usually the base case for languages allowing empty strings." }
    ],
    longQuestions: [
      { question: "Recursive Def of EVEN-EVEN.", answer: "### EVEN-EVEN\n1. **Base:** Λ, aa, bb.\n2. **Recursion:** If x in L, axa, bxb, abxba, baxab in L.\n3. **Closure.**" },
      { question: "Recursive Def of INTEGER.", answer: "### INTEGER\n1. **Base:** 1 in I.\n2. **Recursion:** If x in I, x+1, x-1 in I.\n3. **Closure.**" },
      { question: "Recursive Def of AE.", answer: "### AE (Algebraic Expressions)\n1. **Base:** a, b, ... z in AE.\n2. **Recursion:** If x, y in AE, then x+y, x-y, x*y, x/y, (x) in AE." }
    ]
  },
  // --- LECTURE 3 ---
  {
    id: "lec-3",
    chapterTitle: "Lecture 3: Regular Expressions",
    mcqs: [
      { question: "RE for {Λ, a, aa...}?", options: ["a+", "a*", "(a)*", "a?"], correctIndex: 1, correctExplanation: "Kleene Star.", comprehensiveExplanation: "**Correct Answer:** a*\n\n**Why:** Zero or more a's." },
      { question: "(a+b)* generates?", options: ["Only a", "Only b", "All strings", "None"], correctIndex: 2, correctExplanation: "Universal set.", comprehensiveExplanation: "**Correct Answer:** All strings\n\n**Why:** Any combination of a and b." },
      { question: "RE for 'exactly one a'?", options: ["b*ab*", "a*", "b*", "ab"], correctIndex: 0, correctExplanation: "b's, then a, then b's.", comprehensiveExplanation: "**Correct Answer:** b*ab*\n\n**Why:** Only one 'a' allowed." },
      { question: "RE for even length?", options: ["(aa+bb)*", "((a+b)(a+b))*", "(ab)*", "a*"], correctIndex: 1, correctExplanation: "Pairs.", comprehensiveExplanation: "**Correct Answer:** ((a+b)(a+b))*\n\n**Why:** Groups of 2." },
      { question: "RE for starting with a?", options: ["a(a+b)*", "(a+b)*a", "a*", "a+"], correctIndex: 0, correctExplanation: "a then anything.", comprehensiveExplanation: "**Correct Answer:** a(a+b)*\n\n**Why:** Prefix fixed as a." },
      { question: "RE for ending in b?", options: ["(a+b)*b", "b(a+b)*", "b*", "b"], correctIndex: 0, correctExplanation: "Anything then b.", comprehensiveExplanation: "**Correct Answer:** (a+b)*b\n\n**Why:** Suffix fixed as b." },
      { question: "Is L(R1R2) = L(R1)L(R2)?", options: ["Yes", "No", "Maybe", "Only finite"], correctIndex: 0, correctExplanation: "Product rule.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Concatenation of sets." }
    ],
    shortQuestions: [
      { question: "Define Regular Expression.", answer: "Recursive definition using letters, +, concatenation, and *." },
      { question: "RE for start 'aa' end 'bb'?", answer: "`aa(a+b)*bb`" },
      { question: "RE for length 3?", answer: "` (a+b)(a+b)(a+b) `" },
      { question: "RE for at least one a?", answer: "` (a+b)*a(a+b)* `" },
      { question: "RE for alternating a's and b's?", answer: "` (ab)* + (ba)* `" },
      { question: "What is Product of REs?", answer: "Concatenation: R1R2." },
      { question: "What is Union of REs?", answer: "R1 + R2." }
    ],
    longQuestions: [
      { question: "RE Derivation Examples.", answer: "### Examples\n1. **Odd Length:** `(a+b)((a+b)(a+b))*`\n2. **Start/End Different:** `a(a+b)*b + b(a+b)*a`\n3. **No double a:** `(b+ab)*(a+Λ)`" },
      { question: "Explain RE Operators.", answer: "### Operators\n1. **Union (+):** Choice.\n2. **Concatenation:** Sequence.\n3. **Kleene Star (*):** Loop/Repetition." },
      { question: "RE for Even-Even.", answer: "### Even-Even RE\n` (aa+bb + (ab+ba)(aa+bb)*(ab+ba))* `" }
    ]
  },
  // --- LECTURE 4 ---
  {
    id: "lec-4",
    chapterTitle: "Lecture 4: Equivalent REs & Finite Automata",
    mcqs: [
      { question: "Equivalent REs mean?", options: ["Same length", "Same Language", "Same symbols", "None"], correctIndex: 1, correctExplanation: "Accept same strings.", comprehensiveExplanation: "**Correct Answer:** Same Language\n\n**Why:** L(R1) = L(R2)." },
      { question: "Is (a+b)* = (a*b*)*?", options: ["Yes", "No", "Maybe", "In TGs only"], correctIndex: 0, correctExplanation: "Both generate all strings.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Both cover Σ*." },
      { question: "Finite Automata must have:", options: ["Tape", "Finite States", "Stack", "Output"], correctIndex: 1, correctExplanation: "Finite control.", comprehensiveExplanation: "**Correct Answer:** Finite States\n\n**Why:** Core component." },
      { question: "How many start states in FA?", options: ["0", "1", "2", "Many"], correctIndex: 1, correctExplanation: "Exactly one.", comprehensiveExplanation: "**Correct Answer:** 1\n\n**Why:** Deterministic start." },
      { question: "Dead State loops on:", options: ["All inputs", "Some inputs", "No inputs", "Final"], correctIndex: 0, correctExplanation: "Trap.", comprehensiveExplanation: "**Correct Answer:** All inputs\n\n**Why:** Cannot leave." },
      { question: "Language of FA with no final states?", options: ["Σ*", "Λ", "Ø", "a*"], correctIndex: 2, correctExplanation: "Empty set.", comprehensiveExplanation: "**Correct Answer:** Ø\n\n**Why:** Rejects everything." },
      { question: "Are Finite Languages Regular?", options: ["Yes", "No", "Maybe", "Small ones only"], correctIndex: 0, correctExplanation: "Union of words.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Finite union of singletons." }
    ],
    shortQuestions: [
      { question: "Define Equivalent REs.", answer: "REs generating same language." },
      { question: "Define FA.", answer: "5-tuple: States, Alphabet, Transitions, Start, Final." },
      { question: "Visualizing FA?", answer: "Transition Diagram (States as circles, Edges as transitions)." },
      { question: "Transition Table?", answer: "Matrix representation of δ function." },
      { question: "Start State notation?", answer: "- sign or arrow from nowhere." },
      { question: "Final State notation?", answer: "+ sign or double circle." },
      { question: "Finite Languages property?", answer: "Always Regular (Union of finite REs)." }
    ],
    longQuestions: [
      { question: "FA Game Board Analogy.", answer: "### Analogy\n*   States = Boxes.\n*   Input = Dice/Cards.\n*   Rules = Moves.\n*   Win = Land on Final." },
      { question: "Check Equivalence of (a+b)* and (a*b*)*.", answer: "### Proof\n1. (a+b)* generates all.\n2. (a*b*)* generates combinations of a blocks and b blocks.\n3. Since any string is seq of a's and b's, they are equal." }
    ]
  },
  // --- LECTURE 5 ---
  {
    id: "lec-5",
    chapterTitle: "Lecture 5: FA Examples & Construction",
    mcqs: [
      { question: "FA for Even Length needs states:", options: ["1", "2", "3", "4"], correctIndex: 1, correctExplanation: "Even, Odd.", comprehensiveExplanation: "**Correct Answer:** 2\n\n**Why:** Parity flip." },
      { question: "FA for 'starts with a' dead state?", options: ["Needed if starts b", "Not needed", "Optional", "Final"], correctIndex: 0, correctExplanation: "Trap for 'b'.", comprehensiveExplanation: "**Correct Answer:** Needed if starts b\n\n**Why:** Must reject b-start forever." },
      { question: "Accept Λ?", options: ["Start is Final", "Start is Dead", "No edges", "Loop"], correctIndex: 0, correctExplanation: "Accepts immediately.", comprehensiveExplanation: "**Correct Answer:** Start is Final\n\n**Why:** 0 transitions." },
      { question: "FA for L={a,b} states?", options: ["2", "3", "4", "5"], correctIndex: 2, correctExplanation: "Start, Accept(1), Dead(2+).", comprehensiveExplanation: "**Correct Answer:** 4\n\n**Why:** Start -> Accept -> Dead. Also need Dead for >1 length." },
      { question: "Can FA accept Σ*?", options: ["Yes", "No", "TG only", "RE only"], correctIndex: 0, correctExplanation: "1 State, Final, Loop.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** All paths valid." },
      { question: "Double circle means:", options: ["Start", "Final", "Dead", "Trap"], correctIndex: 1, correctExplanation: "Accept.", comprehensiveExplanation: "**Correct Answer:** Final\n\n**Why:** Standard notation." },
      { question: "Transition for 'read a' goes to:", options: ["Any state", "Unique state", "Two states", "None"], correctIndex: 1, correctExplanation: "Deterministic.", comprehensiveExplanation: "**Correct Answer:** Unique state\n\n**Why:** FA is deterministic." }
    ],
    shortQuestions: [
      { question: "FA for Even Length.", answer: "2 States (Even+, Odd). Transitions flip." },
      { question: "FA for Odd Length.", answer: "2 States (Even, Odd+). Transitions flip." },
      { question: "FA for Starts with b.", answer: "Start ->(b)-> Final, Start ->(a)-> Dead." },
      { question: "FA for Ends with a.", answer: "State 1 (-), State 2 (+). 1->2 on a, 2->2 on a, 2->1 on b." },
      { question: "Davey John Locker.", answer: "Slang for Dead/Trap state." },
      { question: "FA for {Λ}.", answer: "Start(+) ->(any)-> Dead." },
      { question: "FA for Ø.", answer: "Start(-) ->(any)-> Start. No final." }
    ],
    longQuestions: [
      { question: "Design FA: Starts 'ab'.", answer: "### FA: Starts ab\n1. **S:** Start.\n2. **A:** Read a.\n3. **B:** Read b (Final).\n4. **D:** Dead.\n**Trans:** S->a->A, S->b->D. A->b->B, A->a->D. B loops." },
      { question: "Design FA: Ends 'ab'.", answer: "### FA: Ends ab\n1. **S:** No progress.\n2. **A:** Ends a.\n3. **B:** Ends ab (Final).\n**Trans:** S->a->A. A->b->B, A->a->A. B->a->A, B->b->S." }
    ]
  },
  // --- LECTURE 6 ---
  {
    id: "lec-6",
    chapterTitle: "Lecture 6: Equivalent FAs & Complex Examples",
    mcqs: [
      { question: "Equivalent FAs:", options: ["Same states", "Same language", "Same edges", "Isomorphic"], correctIndex: 1, correctExplanation: "Accept same set.", comprehensiveExplanation: "**Correct Answer:** Same language\n\n**Why:** Structure differs, function same." },
      { question: "FA for 'double a' states:", options: ["2", "3", "4", "5"], correctIndex: 1, correctExplanation: "None, One, Two(+).", comprehensiveExplanation: "**Correct Answer:** 3\n\n**Why:** S, A, AA." },
      { question: "Triple a's FA?", options: ["3 states", "4 states", "2 states", "5 states"], correctIndex: 1, correctExplanation: "0,1,2,3.", comprehensiveExplanation: "**Correct Answer:** 4 states\n\n**Why:** Need to count to 3." },
      { question: "Multiple FAs for one language?", options: ["Possible", "Impossible", "Only finite", "None"], correctIndex: 0, correctExplanation: "Infinite variations.", comprehensiveExplanation: "**Correct Answer:** Possible\n\n**Why:** Can add redundant states." },
      { question: "Double 0 or Double 1?", options: ["Union", "Concat", "Star", "Not Regular"], correctIndex: 0, correctExplanation: "Parallel paths.", comprehensiveExplanation: "**Correct Answer:** Union\n\n**Why:** Check 00 OR 11." },
      { question: "Acceptance condition?", options: ["End in +", "End in -", "Pass +", "Loop"], correctIndex: 0, correctExplanation: "Stop at Final.", comprehensiveExplanation: "**Correct Answer:** End in +\n\n**Why:** Definition of acceptance." },
      { question: "Can FA have multiple final states?", options: ["Yes", "No", "Only 2", "Only 1"], correctIndex: 0, correctExplanation: "Set F is subset of Q.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Any number of states can be final." }
    ],
    shortQuestions: [
      { question: "FA for 'contains aa'.", answer: "3 States. Once AA reached, loop." },
      { question: "FA for 'contains aaa'.", answer: "4 States. Reset on b before 3rd a." },
      { question: "Disjoint Final States?", answer: "Valid. Strings ending in either are accepted." },
      { question: "Simplify FA?", answer: "Remove unreachable/redundant states." },
      { question: "FA for 'contains aa or bb'.", answer: "Branch to track a-streak and b-streak. Merge at success." },
      { question: "What is Minimal FA?", answer: "FA with fewest possible states for L." },
      { question: "Connect FAs?", answer: "Conceptually parallel or serial." }
    ],
    longQuestions: [
      { question: "Design FA: Contains 'aa' or 'bb'.", answer: "### FA: aa or bb\n1. **Start**\n2. **A:** Last a.\n3. **B:** Last b.\n4. **Final:** Seen aa/bb.\n**Trans:** S->a->A. A->a->F. A->b->B." },
      { question: "Equivalence Logic.", answer: "### Equivalence\nTwo FAs are equivalent if they accept the same set of strings. We can prove this by checking if their Symmetric Difference is empty." }
    ]
  },
  // --- LECTURE 7 ---
  {
    id: "lec-7",
    chapterTitle: "Lecture 7: Finite Languages & Transition Graphs",
    mcqs: [
      { question: "Every finite language is:", options: ["Regular", "Non-Regular", "Infinite", "Context Free only"], correctIndex: 0, correctExplanation: "Construct RE by union.", comprehensiveExplanation: "**Correct Answer:** Regular\n\n**Why:** Union of finite singletons." },
      { question: "Transition Graph (TG) differs from FA by:", options: ["Reading substrings", "Reading infinite", "No states", "No edges"], correctIndex: 0, correctExplanation: "Edges can have strings.", comprehensiveExplanation: "**Correct Answer:** Reading substrings\n\n**Why:** Edges labeled with words/Λ." },
      { question: "TG start states:", options: ["Exactly 1", "At least 1", "Zero", "Max 1"], correctIndex: 1, correctExplanation: "Multiple allowed.", comprehensiveExplanation: "**Correct Answer:** At least 1\n\n**Why:** Relaxed rule compared to FA." },
      { question: "TG acceptance:", options: ["1 successful path", "All paths success", "No crash", "Reach any state"], correctIndex: 0, correctExplanation: "Exists one valid path.", comprehensiveExplanation: "**Correct Answer:** 1 successful path\n\n**Why:** Nondeterministic acceptance." },
      { question: "Can TG crash?", options: ["Yes", "No", "Only if infinite", "Never"], correctIndex: 0, correctExplanation: "No transition defined.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Allowed in TG." },
      { question: "Is every FA a TG?", options: ["Yes", "No", "Maybe", "Inverse only"], correctIndex: 0, correctExplanation: "FA is subset.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** FA is a restricted TG." },
      { question: "Λ-transition means:", options: ["Read nothing, move", "Read Λ, stay", "Stop", "Crash"], correctIndex: 0, correctExplanation: "Spontaneous move.", comprehensiveExplanation: "**Correct Answer:** Read nothing, move\n\n**Why:** Change state without input." }
    ],
    shortQuestions: [
      { question: "Are Finite Languages Regular?", answer: "Yes. RE = w1 + w2 + ... + wn." },
      { question: "Define Transition Graph (TG).", answer: "Collection of states, input Σ, transitions (substrings/Λ), 1+ Start, 0+ Final." },
      { question: "TG vs FA: Start States.", answer: "FA: Exactly 1. TG: 1 or more." },
      { question: "TG vs FA: Transitions.", answer: "FA: Single letter. TG: Strings or Λ." },
      { question: "TG Acceptance Def.", answer: "String w accepted if *exists* a path from Start to Final reading w." },
      { question: "Explain Nondeterminism in TG.", answer: "Choice of paths. Machine 'guesses' the right one." },
      { question: "Can TG have 0 Final States?", answer: "Yes, accepts Ø." }
    ],
    longQuestions: [
      { question: "Design TG for 'Contains aa'.", answer: "### TG: Contains aa\n**States:** 1(-), 2(+).\n**Edges:**\n*   1 loop: a,b\n*   1->2: aa\n*   2 loop: a,b\n**Logic:** Loop until 'aa' seen, then jump to Final." },
      { question: "Comparison FA vs TG.", answer: "### Comparison\n| Feature | FA | TG |\n|---|---|---|\n| Start | 1 | >=1 |\n| Edge | Letter | String/Λ |\n| Determinism | Yes | No |" }
    ]
  },
  // --- LECTURE 8 ---
  {
    id: "lec-8",
    chapterTitle: "Lecture 8: Transition Graph Examples",
    mcqs: [
      { question: "TG for (aa)* needs:", options: ["Loop 'aa'", "Loop 'a'", "Loop 'b'", "2 states"], correctIndex: 0, correctExplanation: "Cycle reading aa.", comprehensiveExplanation: "**Correct Answer:** Loop 'aa'\n\n**Why:** Matches the RE structure." },
      { question: "TG with no edges accepts:", options: ["Null string", "Nothing", "All", "a*"], correctIndex: 1, correctExplanation: "If no start/final match.", comprehensiveExplanation: "**Correct Answer:** Nothing\n\n**Why:** Unless Start is Final, then Λ." },
      { question: "Can TG read 3 letters at once?", options: ["Yes", "No", "Max 2", "Max 1"], correctIndex: 0, correctExplanation: "Substrings allowed.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Edge label can be 'abc'." },
      { question: "Multiple paths for same string?", options: ["Allowed", "Forbidden", "Only in FA", "Only for Λ"], correctIndex: 0, correctExplanation: "Nondeterminism.", comprehensiveExplanation: "**Correct Answer:** Allowed\n\n**Why:** Core feature of TG." },
      { question: "TG for 'starts with a'?", options: ["Edge 'a' to Final", "Loop 'a'", "Edge 'b'", "None"], correctIndex: 0, correctExplanation: "Initial mandatory move.", comprehensiveExplanation: "**Correct Answer:** Edge 'a' to Final\n\n**Why:** 1->(a)->2(+)." },
      { question: "Acceptance check:", options: ["Check all paths", "Check 1 path", "Check states", "Check edges"], correctIndex: 1, correctExplanation: "Existential.", comprehensiveExplanation: "**Correct Answer:** Check 1 path\n\n**Why:** If one works, Accepted." },
      { question: "TG Optimization?", options: ["Fewer states usually", "More states", "Same as FA", "Harder"], correctIndex: 0, correctExplanation: "More concise.", comprehensiveExplanation: "**Correct Answer:** Fewer states usually\n\n**Why:** String edges compress logic." }
    ],
    shortQuestions: [
      { question: "TG for 'Even Length'.", answer: "2 States, loop 'aa', 'ab', 'ba', 'bb'." },
      { question: "TG for 'Ends in b'.", answer: "Loop (a,b) at Start, edge 'b' to Final." },
      { question: "TG for 'Contains a or b'.", answer: "Start ->(a,b)-> Final. Loops everywhere." },
      { question: "Can we trace traces?", answer: "Yes, visualize string consumption on graph." },
      { question: "TG for L={Λ}.", answer: "Start(-+) with no edges (or loops to Dead)." },
      { question: "TG for {a, b}.", answer: "Start ->(a)-> Final, Start ->(b)-> Final." },
      { question: "Simplest TG.", answer: "1 State (-+), no edges. Accepts Λ." }
    ],
    longQuestions: [
      { question: "Design TG for 'Words with double letters'.", answer: "### TG: Double Letters\n**States:** 1(-), 2(+).\n**Edges:**\n*   1 Loop: a,b\n*   1->2: aa, bb\n*   2 Loop: a,b" },
      { question: "Trace 'abba' on a TG.", answer: "### Tracing\nFollow all possible paths.\n*   Path 1: Read a -> Read b -> Stuck?\n*   Path 2: Read ab -> Read ba... success.\nIf any path consumes 'abba' and ends in +, Accept." }
    ]
  },
  // --- LECTURE 9 ---
  {
    id: "lec-9",
    chapterTitle: "Lecture 9: Generalized Transition Graphs",
    mcqs: [
      { question: "GTG edges are labeled with:", options: ["Letters", "Strings", "Regular Expressions", "Integers"], correctIndex: 2, correctExplanation: "Full REs.", comprehensiveExplanation: "**Correct Answer:** Regular Expressions\n\n**Why:** Generalization of TG." },
      { question: "GTG relaxation:", options: ["Multiple Start", "RE Labels", "Both", "None"], correctIndex: 2, correctExplanation: "Combines all features.", comprehensiveExplanation: "**Correct Answer:** Both\n\n**Why:** Max flexibility." },
      { question: "Can GTG have 2 states?", options: ["Yes", "No", "Min 3", "Min 5"], correctIndex: 0, correctExplanation: "Often reduced to 2.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Kleene reduction target." },
      { question: "GTG for (a+b)*?", options: ["1 state loop (a+b)*", "2 states", "3 states", "No states"], correctIndex: 0, correctExplanation: "Loop RE.", comprehensiveExplanation: "**Correct Answer:** 1 state loop (a+b)*\n\n**Why:** Single state (-+) with loop labeled (a+b)*." },
      { question: "Can GTG accept Ø?", options: ["Yes", "No", "Only FA", "Never"], correctIndex: 0, correctExplanation: "No path.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** No final states." },
      { question: "GTG determinism?", options: ["Deterministic", "Nondeterministic", "Stochastic", "None"], correctIndex: 1, correctExplanation: "Choice.", comprehensiveExplanation: "**Correct Answer:** Nondeterministic\n\n**Why:** Multiple transitions allowed." },
      { question: "Why use GTG?", options: ["Proof of Kleene's Thm", "Hardware", "Parsing", "Speed"], correctIndex: 0, correctExplanation: "Theoretical tool.", comprehensiveExplanation: "**Correct Answer:** Proof of Kleene's Thm\n\n**Why:** Intermediate step converting FA to RE." }
    ],
    shortQuestions: [
      { question: "Define GTG.", answer: "TG where edges are labeled with Regular Expressions." },
      { question: "GTG vs TG.", answer: "TG edges: strings. GTG edges: REs." },
      { question: "One-State GTG.", answer: "State (-+) with loop r*. Accepts L(r*)." },
      { question: "Two-State GTG.", answer: "Start(-) ->(RE)-> Final(+)." },
      { question: "Reading a GTG edge.", answer: "Consumes a substring matching the edge's RE." },
      { question: "GTG for a*b*.", answer: "Start ->(a*)-> Mid ->(b*)-> Final." },
      { question: "Acceptance in GTG.", answer: "Path exists where consumed string matches sequence of REs." }
    ],
    longQuestions: [
      { question: "Explain GTG Structure.", answer: "### GTG Structure\n1. Finite States.\n2. Multiple Start/Final.\n3. Edges labeled with REs.\n4. Move A->B by reading string in L(RE)." },
      { question: "GTG for 'Starts a, Ends b'.", answer: "### GTG\n**States:** 1(-), 2(+).\n**Edge:** 1->2 labeled `a (a+b)* b`.\n**Result:** Directly reflects the RE." }
    ]
  },
  // --- LECTURE 10 ---
  {
    id: "lec-10",
    chapterTitle: "Lecture 10: Nondeterminism",
    mcqs: [
      { question: "Nondeterminism means:", options: ["One path", "Choice of paths", "No paths", "Infinite loops"], correctIndex: 1, correctExplanation: "Multiple options.", comprehensiveExplanation: "**Correct Answer:** Choice of paths\n\n**Why:** Machine can choose transition." },
      { question: "TGs are:", options: ["Deterministic", "Nondeterministic", "Both", "Neither"], correctIndex: 1, correctExplanation: "Inherently ND.", comprehensiveExplanation: "**Correct Answer:** Nondeterministic\n\n**Why:** Multiple start states, duplicate edges." },
      { question: "Human vs Machine Nondeterminism.", options: ["Machine guesses best", "Machine tries all", "Machine randomly picks", "Machine halts"], correctIndex: 0, correctExplanation: "Conceptual 'lucky guess'.", comprehensiveExplanation: "**Correct Answer:** Machine guesses best\n\n**Why:** In theory, if *any* path works, the machine finds it." },
      { question: "Cost of Nondeterminism?", options: ["Speed", "Backtracking/Parallelism", "Memory", "None"], correctIndex: 1, correctExplanation: "Implementation difficulty.", comprehensiveExplanation: "**Correct Answer:** Backtracking/Parallelism\n\n**Why:** Real computers must simulate all paths." },
      { question: "FA vs Nondeterminism.", options: ["FA has it", "FA lacks it", "FA uses it", "FA is TG"], correctIndex: 1, correctExplanation: "FA is Deterministic.", comprehensiveExplanation: "**Correct Answer:** FA lacks it\n\n**Why:** FA has exactly 1 rule per input." },
      { question: "Acceptance in ND:", options: ["All paths accept", "One path accepts", "Majority accept", "No crash"], correctIndex: 1, correctExplanation: "Existential.", comprehensiveExplanation: "**Correct Answer:** One path accepts\n\n**Why:** Definition." },
      { question: "Is ND more powerful?", options: ["Yes", "No (Equivalent)", "Sometimes", "Only for PDA"], correctIndex: 1, correctExplanation: "Kleene Thm.", comprehensiveExplanation: "**Correct Answer:** No (Equivalent)\n\n**Why:** For FAs, Nondeterminism doesn't increase power (NFA=DFA)." }
    ],
    shortQuestions: [
      { question: "Define Nondeterminism.", answer: "Ability to have multiple valid moves for same input." },
      { question: "Does TG have Nondeterminism?", answer: "Yes. Duplicate edges, Λ-transitions, multiple starts." },
      { question: "Machine Model of ND.", answer: "Cloning machine or perfect guesser." },
      { question: "Rejection in ND.", answer: "String rejected only if ALL paths fail." },
      { question: "Benefits of ND.", answer: "Easier design, smaller graphs." },
      { question: "Implementation of ND.", answer: "Backtracking or parallel threads." },
      { question: "ND in FA?", answer: "Called NFA (Nondeterministic Finite Automaton)." }
    ],
    longQuestions: [
      { question: "Explain Nondeterminism with Maze analogy.", answer: "### Maze Analogy\n*   **Deterministic:** Right-hand rule. One path.\n*   **Nondeterministic:** Split into clones at every junction. If any clone exits, Success." },
      { question: "Why Nondeterminism helps design.", answer: "### Design Benefit\nWe focus on the 'success' path. We ignore dead ends. E.g., 'Ends in a': Just guess when the last 'a' comes." }
    ]
  },
  // --- LECTURE 11 ---
  {
    id: "lec-11",
    chapterTitle: "Lecture 11: Kleene's Theorem Part II",
    mcqs: [
      { question: "Kleene Part II converts:", options: ["FA to TG", "TG to RE", "RE to FA", "FA to RE"], correctIndex: 1, correctExplanation: "Graph to Expression.", comprehensiveExplanation: "**Correct Answer:** TG to RE\n\n**Why:** State elimination." },
      { question: "State Elimination reduces states to:", options: ["0", "1", "2", "3"], correctIndex: 2, correctExplanation: "Start and Final.", comprehensiveExplanation: "**Correct Answer:** 2\n\n**Why:** Start(-) ->(RE)-> Final(+)." },
      { question: "Bypass operation:", options: ["Removes state", "Adds state", "Adds edge", "Removes edge"], correctIndex: 0, correctExplanation: "Connects neighbors.", comprehensiveExplanation: "**Correct Answer:** Removes state\n\n**Why:** Shortcuts the path through the state." },
      { question: "If multiple edges between 2 states:", options: ["Intersect", "Union (+)", "Concat", "Star"], correctIndex: 1, correctExplanation: "Parallel = OR.", comprehensiveExplanation: "**Correct Answer:** Union (+)\n\n**Why:** r1 + r2." },
      { question: "If loop on state being removed:", options: ["Use *", "Use +", "Ignore", "Crash"], correctIndex: 0, correctExplanation: "Closure.", comprehensiveExplanation: "**Correct Answer:** Use *\n\n**Why:** In -> Loop* -> Out." },
      { question: "Initial setup for Part II:", options: ["1 Start, 1 Final", "Many Starts", "No Finals", "Any"], correctIndex: 0, correctExplanation: "Unify states.", comprehensiveExplanation: "**Correct Answer:** 1 Start, 1 Final\n\n**Why:** Algorithm requires single entry/exit." },
      { question: "Final Result:", options: ["RE on one edge", "Empty graph", "FA", "NFA"], correctIndex: 0, correctExplanation: "Solution.", comprehensiveExplanation: "**Correct Answer:** RE on one edge\n\n**Why:** L(RE) is the language." }
    ],
    shortQuestions: [
      { question: "Goal of Kleene Part II.", answer: "Convert TG to Regular Expression." },
      { question: "First Step of Alg.", answer: "Create unique Start and unique Final (using Λ edges if needed)." },
      { question: "Handling Multiple Edges.", answer: "Combine r1, r2 into r1+r2." },
      { question: "Bypass Formula.", answer: "New Edge = In (Loop)* Out." },
      { question: "When to stop?", answer: "When only Start and Final states remain." },
      { question: "What if 3 states?", answer: "Eliminate the middle one." },
      { question: "Unifying Start States.", answer: "Create new Start, Λ-edges to old starts." }
    ],
    longQuestions: [
      { question: "Explain State Elimination Algorithm.", answer: "### Algorithm\n1. **Normalize:** 1 Start, 1 Final.\n2. **Eliminate:** Pick state $Q$.\n3. **Calculate:** For every $In \\to Q \\to Out$, add edge $In \\to Out$ labeled $RE_{in} (Loop)^* RE_{out}$.\n4. **Remove:** Delete $Q$.\n5. **Repeat:** Until 2 states." },
      { question: "Why we need unique Start/Final.", answer: "### Uniqueness\nTo simplify the reduction. If we have multiple starts, the RE would be a complex sum. Unifying them allows structured elimination." }
    ]
  },
  // --- LECTURE 12 ---
  {
    id: "lec-12",
    chapterTitle: "Lecture 12: Kleene's Theorem III (Union)",
    mcqs: [
      { question: "Kleene Part III converts:", options: ["RE to FA", "FA to RE", "TG to FA", "FA to TG"], correctIndex: 0, correctExplanation: "Synthesis.", comprehensiveExplanation: "**Correct Answer:** RE to FA\n\n**Why:** Proves constructive existence." },
      { question: "RE to FA uses:", options: ["Decomposition", "Building blocks", "Elimination", "Pumping"], correctIndex: 1, correctExplanation: "Union, Concat, Star.", comprehensiveExplanation: "**Correct Answer:** Building blocks\n\n**Why:** Build FA for primitives, then combine." },
      { question: "Union (r1+r2) construction:", options: ["New Start -> Old Starts", "Connect Finals", "Loop", "Serial"], correctIndex: 0, correctExplanation: "Parallel branch.", comprehensiveExplanation: "**Correct Answer:** New Start -> Old Starts\n\n**Why:** Choice (OR)." },
      { question: "FA for Union is initially:", options: ["Deterministic", "Nondeterministic", "TG", "RE"], correctIndex: 1, correctExplanation: "Multiple paths.", comprehensiveExplanation: "**Correct Answer:** Nondeterministic\n\n**Why:** Λ-transitions create NFA." },
      { question: "Number of states in Union FA:", options: ["Sum + 1", "Product", "Zero", "Infinite"], correctIndex: 0, correctExplanation: "States(A)+States(B)+Start.", comprehensiveExplanation: "**Correct Answer:** Sum + 1\n\n**Why:** Add a new start state." },
      { question: "Base case FAs:", options: ["FA for letters", "FA for words", "FA for *", "None"], correctIndex: 0, correctExplanation: "FA for 'a', 'b', Λ.", comprehensiveExplanation: "**Correct Answer:** FA for letters\n\n**Why:** Atomic units." },
      { question: "Resulting machine type:", options: ["NFA", "DFA", "PDA", "TM"], correctIndex: 0, correctExplanation: "Easier to build.", comprehensiveExplanation: "**Correct Answer:** NFA\n\n**Why:** We allow Λ transitions for simplicity." }
    ],
    shortQuestions: [
      { question: "Goal of Kleene Part III.", answer: "Prove RE can be converted to FA." },
      { question: "FA for letter 'a'.", answer: "Start ->(a)-> Final." },
      { question: "FA for Λ.", answer: "Start(+) (or Start ->(Λ)-> Final)." },
      { question: "Union Construction.", answer: "New Start state, Λ-transitions to starts of FA1 and FA2." },
      { question: "Is Union FA deterministic?", answer: "No, typically NFA." },
      { question: "Why Nondeterminism is okay.", answer: "Because NFA = DFA (Part I/IV logic)." },
      { question: "FA for Ø.", answer: "Start state, no final states." }
    ],
    longQuestions: [
      { question: "Construct FA for Union.", answer: "### FA Union\n**Input:** FA1, FA2.\n**Step:**\n1. Create $S_{new}$.\n2. Add $S_{new} \\xrightarrow{\\Lambda} S_1$.\n3. Add $S_{new} \\xrightarrow{\\Lambda} S_2$.\n**Result:** Machine accepts $L_1 \\cup L_2$." },
      { question: "Explain Recursive Construction.", answer: "### Logic\nSince RE is recursive (Base + Ops), we show:\n1. Base FAs exist.\n2. If FAs exist for $r1, r2$, we can build FAs for $r1+r2, r1r2, r1*$.\nThus, FA exists for any RE." }
    ]
  },
  // --- LECTURE 13 ---
  {
    id: "lec-13",
    chapterTitle: "Lecture 13: Kleene's Theorem III (Concatenation)",
    mcqs: [
      { question: "Concatenation (r1r2) logic:", options: ["Parallel", "Serial", "Loop", "Reverse"], correctIndex: 1, correctExplanation: "One after another.", comprehensiveExplanation: "**Correct Answer:** Serial\n\n**Why:** Finish r1, then start r2." },
      { question: "Connecting FAs:", options: ["Final1 -> Start2", "Start1 -> Start2", "Final1 -> Final2", "Loop"], correctIndex: 0, correctExplanation: "Bridge.", comprehensiveExplanation: "**Correct Answer:** Final1 -> Start2\n\n**Why:** Transition from end of first to start of second." },
      { question: "Transition used for connection:", options: ["a", "b", "Λ", "Dead"], correctIndex: 2, correctExplanation: "Seamless jump.", comprehensiveExplanation: "**Correct Answer:** Λ\n\n**Why:** Don't consume input during jump." },
      { question: "Old finals of FA1 become:", options: ["Non-final", "Final", "Dead", "Start"], correctIndex: 0, correctExplanation: "Intermediate.", comprehensiveExplanation: "**Correct Answer:** Non-final\n\n**Why:** Only FA2 finals accept the full string." },
      { question: "Start state of new FA:", options: ["Start1", "Start2", "New", "Final1"], correctIndex: 0, correctExplanation: "Begin at 1.", comprehensiveExplanation: "**Correct Answer:** Start1\n\n**Why:** Must parse r1 first." },
      { question: "Final states of new FA:", options: ["Final1", "Final2", "Both", "None"], correctIndex: 1, correctExplanation: "End at 2.", comprehensiveExplanation: "**Correct Answer:** Final2\n\n**Why:** Acceptance happens after r2." },
      { question: "FA for r1r2r3?", options: ["Chain 3 FAs", "Parallel 3", "Loop", "Impossible"], correctIndex: 0, correctExplanation: "Daisy chain.", comprehensiveExplanation: "**Correct Answer:** Chain 3 FAs\n\n**Why:** Associative property." }
    ],
    shortQuestions: [
      { question: "Concat Construction Step 1.", answer: "Take FA1 and FA2." },
      { question: "Concat Connection.", answer: "Draw Λ-edges from all Final states of FA1 to Start state of FA2." },
      { question: "Status of FA1 Finals.", answer: "Change them to Non-Final (unless Λ accepted in FA2)." },
      { question: "Overall Start.", answer: "Start of FA1." },
      { question: "Overall Final.", answer: "Finals of FA2." },
      { question: "Logic.", answer: "Path must go through FA1 then FA2." },
      { question: "Result type.", answer: "NFA (due to Λ edges)." }
    ],
    longQuestions: [
      { question: "Construct FA for Concatenation.", answer: "### FA Concat\n**Input:** FA1, FA2.\n**Steps:**\n1. Keep $S_1$ as Start.\n2. For every $f \\in F_1$, add $f \\xrightarrow{\\Lambda} S_2$.\n3. Unmark $F_1$ as finals.\n4. Keep $F_2$ as finals.\n**Result:** Accepts $L_1 L_2$." },
      { question: "Example FA for 'ab'.", answer: "### FA: ab\n1. **FA a:** 1->2(a).\n2. **FA b:** 3->4(b).\n3. **Link:** 2->3(Λ).\n4. **Result:** 1->2->3->4. Path reads a, Λ, b." }
    ]
  },
  // --- LECTURE 14 ---
  {
    id: "lec-14",
    chapterTitle: "Lecture 14: Kleene's Theorem III (Closure)",
    mcqs: [
      { question: "Closure (r*) logic:", options: ["Loop back", "Go forward", "Stop", "Parallel"], correctIndex: 0, correctExplanation: "Repeat.", comprehensiveExplanation: "**Correct Answer:** Loop back\n\n**Why:** Allow restarting the machine." },
      { question: "Loop connection:", options: ["Final -> Start", "Start -> Final", "Dead -> Start", "Final -> Dead"], correctIndex: 0, correctExplanation: "Restart.", comprehensiveExplanation: "**Correct Answer:** Final -> Start\n\n**Why:** After accepting a chunk, go back to start." },
      { question: "What about Λ?", options: ["Must be accepted", "Rejected", "Ignored", "None"], correctIndex: 0, correctExplanation: "r* includes Λ.", comprehensiveExplanation: "**Correct Answer:** Must be accepted\n\n**Why:** Zero repetitions." },
      { question: "New Start State needed?", options: ["Yes", "No", "Maybe", "Never"], correctIndex: 0, correctExplanation: "To accept Λ cleanly.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Old start might not be final." },
      { question: "New Start is:", options: ["Final", "Non-final", "Dead", "Loop"], correctIndex: 0, correctExplanation: "Accepts 0 reps.", comprehensiveExplanation: "**Correct Answer:** Final\n\n**Why:** Λ must be accepted." },
      { question: "Transitions from New Start:", options: ["Λ to Old Start", "Copy Old Start", "None", "Loop"], correctIndex: 0, correctExplanation: "Enter machine.", comprehensiveExplanation: "**Correct Answer:** Λ to Old Start\n\n**Why:** To begin processing r." },
      { question: "Final states of r*:", options: ["Old Finals + New Start", "Old Finals", "New Start", "None"], correctIndex: 0, correctExplanation: "All accept.", comprehensiveExplanation: "**Correct Answer:** Old Finals + New Start\n\n**Why:** Can stop after any repetition." }
    ],
    shortQuestions: [
      { question: "Closure Construction Step 1.", answer: "Create New Start State (Final)." },
      { question: "Closure Construction Step 2.", answer: "Add Λ from New Start to Old Start." },
      { question: "Closure Construction Step 3.", answer: "Add Λ from all Old Finals to Old Start." },
      { question: "Why New Start?", answer: "To accept Λ without modifying internal loops of FA." },
      { question: "Resulting structure.", answer: "Looping NFA." },
      { question: "Acceptance.", answer: "Λ (at New Start) or any sequence of r's." },
      { question: "Infinite loop?", answer: "Possible if Λ-cycle exists." }
    ],
    longQuestions: [
      { question: "Construct FA for Closure.", answer: "### FA Closure\n**Input:** FA.\n**Steps:**\n1. Add $S_{new}$ (+).\n2. $S_{new} \\xrightarrow{\\Lambda} S_{old}$.\n3. $\\forall f \\in F_{old}, f \\xrightarrow{\\Lambda} S_{old}$.\n**Result:** Machine accepts $L^*$." },
      { question: "Summary of Kleene Part III.", answer: "### Summary\nWe have algorithms to build FAs for:\n1. Atomic letters.\n2. Union (+).\n3. Concatenation (.).\n4. Closure (*).\nThus any RE can be built." }
    ]
  },
  // --- LECTURE 15 ---
  {
    id: "lec-15",
    chapterTitle: "Lecture 15: Nondeterministic Finite Automata (NFA)",
    mcqs: [
      { question: "NFA vs FA:", options: ["Unique transitions", "Multiple transitions", "No transitions", "Infinite"], correctIndex: 1, correctExplanation: "Choice.", comprehensiveExplanation: "**Correct Answer:** Multiple transitions\n\n**Why:** Can have >1 edge for same letter." },
      { question: "NFA Acceptance:", options: ["All paths", "One path", "No paths", "Majority"], correctIndex: 1, correctExplanation: "Existential.", comprehensiveExplanation: "**Correct Answer:** One path\n\n**Why:** If there is a way to reach Final, it accepts." },
      { question: "Can NFA have Λ?", options: ["No", "Yes (NFA-Λ)", "Only DFA", "Never"], correctIndex: 0, correctExplanation: "Strict NFA no, NFA-Λ yes.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** Lecture distinction: NFA usually means no Λ, NFA-Λ has it." },
      { question: "Missing edge in NFA means:", options: ["Crash/Reject", "Loop", "Skip", "Accept"], correctIndex: 0, correctExplanation: "Death.", comprehensiveExplanation: "**Correct Answer:** Crash/Reject\n\n**Why:** No valid move kills the branch." },
      { question: "NFA to FA conversion possible?", options: ["Yes", "No", "Sometimes", "Never"], correctIndex: 0, correctExplanation: "Subset constr.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Equivalent power." },
      { question: "NFA size vs FA:", options: ["Smaller", "Larger", "Same", "Zero"], correctIndex: 0, correctExplanation: "Compact.", comprehensiveExplanation: "**Correct Answer:** Smaller\n\n**Why:** Nondeterminism compresses logic." },
      { question: "Design ease:", options: ["NFA Easier", "FA Easier", "Same", "NFA Impossible"], correctIndex: 0, correctExplanation: "Flexible.", comprehensiveExplanation: "**Correct Answer:** NFA Easier\n\n**Why:** Ignore dead ends." }
    ],
    shortQuestions: [
      { question: "Define NFA.", answer: "FA where states can have 0, 1, or more transitions for a symbol." },
      { question: "NFA Rejection.", answer: "Rejected if ALL possible paths fail to reach Final." },
      { question: "Why NFA?", answer: "Easier to design for union/concat/patterns." },
      { question: "Implicit Dead State.", answer: "Missing edges imply crashing (rejecting)." },
      { question: "Nondeterminism.", answer: "Parallel processing of choices." },
      { question: "NFA = DFA?", answer: "Yes, they define the same class of languages (Regular)." },
      { question: "Transition Function.", answer: "Returns a SET of states, not one state." }
    ],
    longQuestions: [
      { question: "Comparison NFA vs FA.", answer: "### Comparison\n| Feature | FA | NFA |\n|---|---|---|\n| Trans | Unique | Multiple/None |\n| Logic | Deterministic | Guessing |\n| Fail | Dead State | Crash |\n| Power | Regular | Regular |" },
      { question: "Design NFA for 'Contains aa'.", answer: "### NFA\n1. **S:** Loop a,b. Edge a->A.\n2. **A:** Edge a->F.\n3. **F:** Loop a,b.\n**Logic:** Guess start of 'aa' at S." }
    ]
  },
  // --- LECTURE 16 ---
  {
    id: "lec-16",
    chapterTitle: "Lecture 16: NFA with Null String",
    mcqs: [
      { question: "NFA-Λ allows:", options: ["Λ transitions", "Infinite states", "No start", "No final"], correctIndex: 0, correctExplanation: "Null moves.", comprehensiveExplanation: "**Correct Answer:** Λ transitions\n\n**Why:** Move without input." },
      { question: "Λ-Closure(q) includes:", options: ["q only", "q + reachable by Λ", "Finals", "Starts"], correctIndex: 1, correctExplanation: "Reachability.", comprehensiveExplanation: "**Correct Answer:** q + reachable by Λ\n\n**Why:** All states reachable for free." },
      { question: "NFA-Λ vs NFA:", options: ["Equivalent", "NFA-Λ stronger", "NFA stronger", "Different"], correctIndex: 0, correctExplanation: "Reducible.", comprehensiveExplanation: "**Correct Answer:** Equivalent\n\n**Why:** Can remove Λ edges." },
      { question: "Using Λ helps in:", options: ["Union/Concat", "Complements", "Intersection", "None"], correctIndex: 0, correctExplanation: " gluing machines.", comprehensiveExplanation: "**Correct Answer:** Union/Concat\n\n**Why:** Kleene III constructions." },
      { question: "Processing Λ:", options: ["Consumes input", "No input consumed", "Consumes 2", "Stops"], correctIndex: 1, correctExplanation: "Instant.", comprehensiveExplanation: "**Correct Answer:** No input consumed\n\n**Why:** Spontaneous transition." },
      { question: "Can NFA-Λ loop?", options: ["Yes (Λ-cycle)", "No", "Only FA", "Never"], correctIndex: 0, correctExplanation: "Infinite loop.", comprehensiveExplanation: "**Correct Answer:** Yes (Λ-cycle)\n\n**Why:** Loop of nulls." },
      { question: "Start state closure:", options: ["Initial set", "Single state", "Final set", "None"], correctIndex: 0, correctExplanation: "Effective start.", comprehensiveExplanation: "**Correct Answer:** Initial set\n\n**Why:** Machine starts in all closure(q0) states." }
    ],
    shortQuestions: [
      { question: "Define NFA-Λ.", answer: "NFA allowing transitions on Λ." },
      { question: "Define Λ-Closure.", answer: "Set of states reachable from state q using only Λ-transitions." },
      { question: "Why NFA-Λ?", answer: "Simplifies Kleene Theorem proofs." },
      { question: "Removing Λ.", answer: "Algorithm exists to convert NFA-Λ to NFA/FA." },
      { question: "NFA-Λ Acceptance.", answer: "Accepts if any path (inc Λ) ends in Final." },
      { question: "Effect of Λ-cycle.", answer: "Machine can stay or move indefinitely without input." },
      { question: "Conversion.", answer: "NFA-Λ -> FA uses Closure in transition function." }
    ],
    longQuestions: [
      { question: "Explain Λ-Closure Algorithm.", answer: "### Algorithm\n1. Start with set {q}.\n2. For every state in set, find targets of Λ-edges.\n3. Add targets to set.\n4. Repeat until no new states." },
      { question: "Significance of NFA-Λ.", answer: "### Significance\nBridges RE and FA. RE components are easily built as NFA-Λ (Union is just branching). Converting NFA-Λ to FA proves RE -> FA." }
    ]
  },
  // --- LECTURE 17 ---
  {
    id: "lec-17",
    chapterTitle: "Lecture 17: NFA to FA Conversion",
    mcqs: [
      { question: "Conversion Method name:", options: ["Subset Construction", "Pumping", "Minimization", "Parsing"], correctIndex: 0, correctExplanation: "Power set.", comprehensiveExplanation: "**Correct Answer:** Subset Construction\n\n**Why:** FA states are subsets of NFA states." },
      { question: "Max states in FA (from N states):", options: ["N", "2N", "2^N", "N^2"], correctIndex: 2, correctExplanation: "Power set size.", comprehensiveExplanation: "**Correct Answer:** 2^N\n\n**Why:** Every subset is a potential state." },
      { question: "Start state of FA:", options: ["Start of NFA", "Closure(Start NFA)", "All states", "Finals"], correctIndex: 1, correctExplanation: "Reachable by Λ.", comprehensiveExplanation: "**Correct Answer:** Closure(Start NFA)\n\n**Why:** Effective starting set." },
      { question: "Final states of FA:", options: ["Sets containing NFA Final", "Sets with only NFA Final", "Empty sets", "None"], correctIndex: 0, correctExplanation: "Any success.", comprehensiveExplanation: "**Correct Answer:** Sets containing NFA Final\n\n**Why:** If one thread succeeds, the set accepts." },
      { question: "Dead State in FA represents:", options: ["Empty Set {}", "All Set", "Start", "Final"], correctIndex: 0, correctExplanation: "No valid NFA states.", comprehensiveExplanation: "**Correct Answer:** Empty Set {}\n\n**Why:** If NFA crashes, FA goes to {}." },
      { question: "Is the FA unique?", options: ["Yes (Deterministic)", "No", "Maybe", "Only if NFA is tree"], correctIndex: 0, correctExplanation: "Algorithm is fixed.", comprehensiveExplanation: "**Correct Answer:** Yes (Deterministic)\n\n**Why:** Output is a DFA." },
      { question: "Transition logic:", options: ["Union of targets", "Intersection", "First", "Last"], correctIndex: 0, correctExplanation: "Collect all.", comprehensiveExplanation: "**Correct Answer:** Union of targets\n\n**Why:** Where can *any* of the NFA threads go?" }
    ],
    shortQuestions: [
      { question: "Subset Construction.", answer: "Method to convert NFA to FA using state subsets." },
      { question: "FA State definition.", answer: "Each state in FA is a subset of NFA states." },
      { question: "Dead State in conversion.", answer: "Represents the empty set (no active NFA paths)." },
      { question: "Why 2^N?", answer: "Total combinations of N states." },
      { question: "Is resulting FA minimal?", answer: "Not necessarily. May need minimization." },
      { question: "Final State Rule.", answer: "If subset contains *any* NFA final state, it is Final." },
      { question: "Handling Λ.", answer: "Use Λ-closure before/after transitions." }
    ],
    longQuestions: [
      { question: "NFA to FA Algorithm.", answer: "### Algorithm\n1. **Start:** $Q_0 = \\Lambda$-closure($q_0$).\n2. **Iterate:** For current set $Q_i$ and input $x$:\n   * Target = $\\bigcup \\Lambda$-closure($\\delta(q, x)$) for all $q \\in Q_i$.\n   * If Target is new, add to states.\n   * Draw edge $Q_i \\to$ Target.\n3. **Finals:** Mark sets with original final states." },
      { question: "Example Conversion.", answer: "### Example\nNFA: 1->(a)->2.\nFA:\n*   Start: {1}.\n*   Read a: {2}.\n*   Read b: { } (Dead).\nTransitions defined on sets." }
    ]
  },
  // --- LECTURE 18 ---
  {
    id: "lec-18",
    chapterTitle: "Lecture 18: NFA Concatenation & Closure",
    mcqs: [
      { question: "NFA Union uses:", options: ["New Start + Λ", "New Final", "Direct link", "Loop"], correctIndex: 0, correctExplanation: "Branching.", comprehensiveExplanation: "**Correct Answer:** New Start + Λ\n\n**Why:** Branch to NFA1 or NFA2." },
      { question: "NFA Concat uses:", options: ["Final1 -> Λ -> Start2", "Start -> Start", "Final -> Final", "None"], correctIndex: 0, correctExplanation: "Bridge.", comprehensiveExplanation: "**Correct Answer:** Final1 -> Λ -> Start2\n\n**Why:** Flow from 1 to 2." },
      { question: "NFA Closure uses:", options: ["Loop Final -> Start", "Loop Start -> Final", "Loop Dead", "None"], correctIndex: 0, correctExplanation: "Repeat.", comprehensiveExplanation: "**Correct Answer:** Loop Final -> Start\n\n**Why:** Restart machine." },
      { question: "Does NFA approach simplify Kleene III?", options: ["Yes", "No", "Complex", "Impossible"], correctIndex: 0, correctExplanation: "Avoids complex FA states.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Λ-transitions make combining graphs trivial." },
      { question: "Result of NFA Ops is:", options: ["NFA-Λ", "DFA", "TG", "RE"], correctIndex: 0, correctExplanation: "Machine with Λ.", comprehensiveExplanation: "**Correct Answer:** NFA-Λ\n\n**Why:** We introduce Λ edges." },
      { question: "Proof Validity:", options: ["Valid", "Invalid", "Approximation", "Heuristic"], correctIndex: 0, correctExplanation: "Rigorous.", comprehensiveExplanation: "**Correct Answer:** Valid\n\n**Why:** Since NFA-Λ <-> FA, proof holds." },
      { question: "Memory usage:", options: ["Low", "High", "Infinite", "Zero"], correctIndex: 0, correctExplanation: "Structure is simple.", comprehensiveExplanation: "**Correct Answer:** Low\n\n**Why:** Add few states vs product construction." }
    ],
    shortQuestions: [
      { question: "Union with NFA.", answer: "Branch from new start to both machines." },
      { question: "Concat with NFA.", answer: "Join End1 to Start2 with Λ." },
      { question: "Closure with NFA.", answer: "Feedback loop from End to Start with Λ." },
      { question: "Efficiency.", answer: "NFA ops are O(1) in graph modification." },
      { question: "Kleene III Recapped.", answer: "Using NFA-Λ makes synthesis intuitive." },
      { question: "Start State in Closure.", answer: "New state to handle empty string." },
      { question: "Order of Ops.", answer: "Build atomic NFAs, then combine." }
    ],
    longQuestions: [
      { question: "Detailed Closure Construction.", answer: "### Closure\n1. Input NFA $M$.\n2. Add $S_{new}$.\n3. Edge $S_{new} \\to S_M$ ($\\Lambda$).\n4. Edge $F_M \\to S_M$ ($\\Lambda$).\n5. $S_{new}$ is Final." },
      { question: "Comparison: FA Construction vs NFA Construction.", answer: "### Comparison\n*   **FA:** Deterministic, creates huge state explosion (Product).\n*   **NFA:** Nondeterministic, uses $\\Lambda$, linear state growth, requires conversion later." }
    ]
  },
  // --- LECTURE 19 ---
  {
    id: "lec-19",
    chapterTitle: "Lecture 19: Memory & Distinguishability",
    mcqs: [
      { question: "FA memory is:", options: ["Finite", "Infinite", "Stack", "Tape"], correctIndex: 0, correctExplanation: "Limited states.", comprehensiveExplanation: "**Correct Answer:** Finite\n\n**Why:** Limited by number of states." },
      { question: "Distinguishable strings:", options: ["Go to different states", "Same state", "Accept", "Reject"], correctIndex: 0, correctExplanation: "Different future.", comprehensiveExplanation: "**Correct Answer:** Go to different states\n\n**Why:** Must be distinguished to handle future inputs differently." },
      { question: "Indistinguishable strings:", options: ["Same state", "Different state", "One accept", "One reject"], correctIndex: 0, correctExplanation: "Same class.", comprehensiveExplanation: "**Correct Answer:** Same state\n\n**Why:** Machine forgets difference." },
      { question: "a^n b^n requires:", options: ["Finite memory", "Infinite memory", "No memory", "1 bit"], correctIndex: 1, correctExplanation: "Count n.", comprehensiveExplanation: "**Correct Answer:** Infinite memory\n\n**Why:** n is unbounded." },
      { question: "Relation to Regularity:", options: ["Finite classes = Regular", "Infinite classes = Regular", "No relation", "Inverse"], correctIndex: 0, correctExplanation: "Myhill-Nerode.", comprehensiveExplanation: "**Correct Answer:** Finite classes = Regular\n\n**Why:** Regular languages have finite index." },
      { question: "Can FA count to 100?", options: ["Yes", "No", "Only 10", "Only 1"], correctIndex: 0, correctExplanation: "Finite number.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** 100 states is finite." },
      { question: "Can FA count to n?", options: ["No", "Yes", "If n small", "Always"], correctIndex: 0, correctExplanation: "n arbitrary.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** Cannot handle unbounded n." }
    ],
    shortQuestions: [
      { question: "Define Distinguishable.", answer: "x, y distinguishable if exists z where xz in L, yz not in L." },
      { question: "Define Indistinguishable.", answer: "x, y equivalent if for all z, xz and yz have same fate." },
      { question: "Memory limit.", answer: "FA has no external storage, only states." },
      { question: "Why a^n b^n fails.", answer: "Need to remember 'n'. FA runs out of states." },
      { question: "Equivalence Class.", answer: "Set of strings ending in same state." },
      { question: "Regularity Condition.", answer: "Language is regular iff equivalence classes are finite." },
      { question: "Counting.", answer: "FA can count modulo k, but not infinite." }
    ],
    longQuestions: [
      { question: "Explain Distinguishability Logic.", answer: "### Logic\nIf $x$ and $y$ go to same state, they are indistinguishable. If they need to be treated differently (one accepts $z$, one rejects $z$), they MUST go to different states. Infinite distinguishable strings $\\to$ Infinite states $\\to$ Not Regular." },
      { question: "Prove a^n b^n not Regular (Memory).", answer: "### Proof\n*   Consider $a^1, a^2, a^3...$\n*   Each needs to match specific $b^k$.\n*   $a^i$ must be distinguishable from $a^j$.\n*   Infinite a's $\\to$ Infinite classes.\n*   FA is finite. Contradiction." }
    ]
  },
  // --- LECTURE 20 ---
  {
    id: "lec-20",
    chapterTitle: "Lecture 20: Finite Automata with Output",
    mcqs: [
      { question: "Moore Machine output depends on:", options: ["State only", "Transition", "Input", "None"], correctIndex: 0, correctExplanation: "State property.", comprehensiveExplanation: "**Correct Answer:** State only\n\n**Why:** Output printed upon entering state." },
      { question: "Mealy Machine output depends on:", options: ["State + Input", "State only", "Input only", "None"], correctIndex: 0, correctExplanation: "Transition property.", comprehensiveExplanation: "**Correct Answer:** State + Input\n\n**Why:** Output on edge." },
      { question: "Final states in Moore/Mealy?", options: ["Yes", "No", "Maybe", "Moore only"], correctIndex: 1, correctExplanation: "Transducers.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** They translate, don't accept/reject." },
      { question: "Moore Output Length (input n):", options: ["n", "n+1", "n-1", "2n"], correctIndex: 1, correctExplanation: "Initial print.", comprehensiveExplanation: "**Correct Answer:** n+1\n\n**Why:** Prints at start (t=0) + n inputs." },
      { question: "Mealy Output Length (input n):", options: ["n", "n+1", "n-1", "0"], correctIndex: 0, correctExplanation: "Per edge.", comprehensiveExplanation: "**Correct Answer:** n\n\n**Why:** 1 output per 1 input transition." },
      { question: "Application:", options: ["Logic circuits", "Parsing", "Storage", "Games"], correctIndex: 0, correctExplanation: "Digital logic.", comprehensiveExplanation: "**Correct Answer:** Logic circuits\n\n**Why:** Sequential circuits." },
      { question: "Machine Type:", options: ["Transducer", "Acceptor", "Generator", "Parser"], correctIndex: 0, correctExplanation: "Translation.", comprehensiveExplanation: "**Correct Answer:** Transducer\n\n**Why:** Converts input string to output string." }
    ],
    shortQuestions: [
      { question: "Define Moore Machine.", answer: "FA where output is associated with states." },
      { question: "Define Mealy Machine.", answer: "FA where output is associated with transitions." },
      { question: "Transducer.", answer: "Machine converting input sequence to output sequence." },
      { question: "Why Moore is n+1?", answer: "Outputs for Start state before reading input." },
      { question: "Usage.", answer: "Binary addition, complement, traffic lights." },
      { question: "Tuple.", answer: "(Q, Σ, Γ, δ, λ, q0)." },
      { question: "Equivalence.", answer: "Moore and Mealy are equivalent in power." }
    ],
    longQuestions: [
      { question: "Design Moore: 1's Complement.", answer: "### Moore: 1's Comp\n*   **State A (0):** Output 1. Trans: 0->A, 1->B.\n*   **State B (1):** Output 0. Trans: 0->A, 1->B.\n*   *Note:* Shifts output by 1 pos." },
      { question: "Comparison Moore vs Mealy.", answer: "### Comparison\n| | Moore | Mealy |\n|---|---|---|\n| Output | On State | On Edge |\n| Timing | State Entry | During Trans |\n| Length | n+1 | n |" }
    ]
  },
  // --- LECTURE 21 ---
  {
    id: "lec-21",
    chapterTitle: "Lecture 21: Mealy Machines",
    mcqs: [
      { question: "Mealy output location:", options: ["Inside circle", "On arrow", "Outside", "Nowhere"], correctIndex: 1, correctExplanation: "Label x/y.", comprehensiveExplanation: "**Correct Answer:** On arrow\n\n**Why:** Input/Output pair on edge." },
      { question: "Reaction time:", options: ["Immediate", "Delayed", "Clocked", "Never"], correctIndex: 0, correctExplanation: "Reacts to input.", comprehensiveExplanation: "**Correct Answer:** Immediate\n\n**Why:** Changes as input changes." },
      { question: "Incrementing Machine is:", options: ["Mealy", "Moore", "FA", "NFA"], correctIndex: 0, correctExplanation: "Standard ex.", comprehensiveExplanation: "**Correct Answer:** Mealy\n\n**Why:** Carry depends on input bit." },
      { question: "Input 101, Mealy 1's comp output:", options: ["010", "101", "000", "111"], correctIndex: 0, correctExplanation: "Invert.", comprehensiveExplanation: "**Correct Answer:** 010\n\n**Why:** 1->0, 0->1, 1->0." },
      { question: "Carry logic:", options: ["State memory", "Tape", "Stack", "None"], correctIndex: 0, correctExplanation: "State represents carry.", comprehensiveExplanation: "**Correct Answer:** State memory\n\n**Why:** State 1=Carry, State 2=No Carry." },
      { question: "Sequential Logic:", options: ["Combinational + Memory", "Combinational only", "Memory only", "Wire"], correctIndex: 0, correctExplanation: "Feedback.", comprehensiveExplanation: "**Correct Answer:** Combinational + Memory\n\n**Why:** Output depends on history (State)." },
      { question: "Label format:", options: ["i/o", "i,o", "i->o", "o/i"], correctIndex: 0, correctExplanation: "Slash.", comprehensiveExplanation: "**Correct Answer:** i/o\n\n**Why:** Standard notation Input/Output." }
    ],
    shortQuestions: [
      { question: "Notation i/o.", answer: "Read 'i', Output 'o'." },
      { question: "Incrementing Machine.", answer: "Adds 1 to binary string." },
      { question: "1's Complement Mealy.", answer: "1 State looping. 0/1, 1/0." },
      { question: "Overflow.", answer: "If carry remains at end, string grows." },
      { question: "Processing Direction.", answer: "Usually LSB to MSB (Reverse string)." },
      { question: "State meaning.", answer: "Captures 'context' (e.g. Carry/No Carry)." },
      { question: "Mealy for Delay.", answer: "Output previous input. 0/?, 1/?." }
    ],
    longQuestions: [
      { question: "Design Mealy: Incrementer.", answer: "### Incrementer\n**States:** NoCarry, Carry(Start).\n**Transitions:**\n*   **Carry:** 1/0 (Loop), 0/1 -> NoCarry.\n*   **NoCarry:** 0/0, 1/1 (Loop)." },
      { question: "Trace 1011 + 1.", answer: "### Trace\nInput (Rev): 1101\n1. Read 1, State Carry -> Out 0, Stay.\n2. Read 1, State Carry -> Out 0, Stay.\n3. Read 0, State Carry -> Out 1, Goto NoCarry.\n4. Read 1, State NoCarry -> Out 1, Stay.\nResult: 1100 (Rev) -> 0011. (Wait, 1011+1=1100. Correct)." }
    ]
  },
  // --- LECTURE 22 ---
  {
    id: "lec-22",
    chapterTitle: "Lecture 22: Moore & Mealy Equivalence",
    mcqs: [
      { question: "Moore to Mealy:", options: ["Possible", "Impossible", "Lossy", "Manual only"], correctIndex: 0, correctExplanation: "Algorithm.", comprehensiveExplanation: "**Correct Answer:** Possible\n\n**Why:** Push state output to incoming edges." },
      { question: "Mealy to Moore:", options: ["Possible", "Impossible", "Exact", "Lossy"], correctIndex: 0, correctExplanation: "Split states.", comprehensiveExplanation: "**Correct Answer:** Possible\n\n**Why:** Split state per incoming output." },
      { question: "Moore output shift:", options: ["Shifted 1", "Same", "Shifted 2", "None"], correctIndex: 0, correctExplanation: "Time 0.", comprehensiveExplanation: "**Correct Answer:** Shifted 1\n\n**Why:** Moore prints at start." },
      { question: "Which has more states usually?", options: ["Moore", "Mealy", "Same", "Unknown"], correctIndex: 0, correctExplanation: "Splitting.", comprehensiveExplanation: "**Correct Answer:** Moore\n\n**Why:** Mealy->Moore conversion splits states." },
      { question: "Equivalence proof:", options: ["Constructive", "Abstract", "Negative", "None"], correctIndex: 0, correctExplanation: "Algorithms exist.", comprehensiveExplanation: "**Correct Answer:** Constructive\n\n**Why:** We can build one from other." },
      { question: "Ignore Start Output:", options: ["To match Mealy", "Error", "Never", "Always"], correctIndex: 0, correctExplanation: "Align.", comprehensiveExplanation: "**Correct Answer:** To match Mealy\n\n**Why:** Mealy has no t=0 output." },
      { question: "Convert State Q(1) to Mealy:", options: ["Incoming edges /1", "Outgoing /1", "Loop /1", "None"], correctIndex: 0, correctExplanation: "Push back.", comprehensiveExplanation: "**Correct Answer:** Incoming edges /1\n\n**Why:** Output happens on arrival." }
    ],
    shortQuestions: [
      { question: "Moore -> Mealy Rule.", answer: "Assign state's output to all incoming transitions." },
      { question: "Mealy -> Moore Rule.", answer: "If incoming edges have different outputs, split state." },
      { question: "Number of States M->Me.", answer: "Same number of states." },
      { question: "Number of States Me->M.", answer: "Same or More (Splitting)." },
      { question: "Equivalence Definition.", answer: "Same output sequence for same input (ignoring Moore's initial)." },
      { question: "Why split states?", answer: "Moore state can only have ONE output value." },
      { question: "Start Output.", answer: "Moore prints for q0, Mealy doesn't. We usually ignore Moore's first char to equate." }
    ],
    longQuestions: [
      { question: "Explain Mealy to Moore Algo.", answer: "### Mealy -> Moore\n1. Inspect State Q.\n2. Check incoming edges.\n3. If edges output 0 AND 1, split Q into $Q_0$ (Out 0) and $Q_1$ (Out 1).\n4. Redirect 0-edges to $Q_0$, 1-edges to $Q_1$.\n5. Copy outgoing edges." },
      { question: "Explain Moore to Mealy Algo.", answer: "### Moore -> Mealy\n1. Take State Q with output C.\n2. Find all edges entering Q ($X \\to Q$).\n3. Label them $Input/C$.\n4. Remove C from State Q." }
    ]
  },
  // --- LECTURE 23 ---
  {
    id: "lec-23",
    chapterTitle: "Lecture 23: Sequential Circuits",
    mcqs: [
      { question: "Sequential Circuit:", options: ["Memory + Logic", "Logic only", "Memory only", "Wire"], correctIndex: 0, correctExplanation: "Feedback.", comprehensiveExplanation: "**Correct Answer:** Memory + Logic\n\n**Why:** Feedback loops create state." },
      { question: "Flip-Flop represents:", options: ["1 bit", "1 byte", "1 word", "0 bits"], correctIndex: 0, correctExplanation: "Binary state.", comprehensiveExplanation: "**Correct Answer:** 1 bit\n\n**Why:** Stores 0 or 1." },
      { question: "Clock signal:", options: ["Synch", "Power", "Data", "Noise"], correctIndex: 0, correctExplanation: "Timing.", comprehensiveExplanation: "**Correct Answer:** Synch\n\n**Why:** Updates state at discrete steps." },
      { question: "Input to Circuit:", options: ["Alphabet", "Voltage", "Current", "Heat"], correctIndex: 0, correctExplanation: "Binary string.", comprehensiveExplanation: "**Correct Answer:** Alphabet\n\n**Why:** Abstracted as 0/1 sequence." },
      { question: "Output of Circuit:", options: ["State/Trans", "Heat", "Light", "Sound"], correctIndex: 0, correctExplanation: "Moore/Mealy.", comprehensiveExplanation: "**Correct Answer:** State/Trans\n\n**Why:** Modeled by automata." },
      { question: "Feedback loop:", options: ["Output to Input", "Input to Output", "Ground", "None"], correctIndex: 0, correctExplanation: "Memory.", comprehensiveExplanation: "**Correct Answer:** Output to Input\n\n**Why:** Next state depends on Current state." },
      { question: "NAND/AND/OR:", options: ["Combinational", "Sequential", "Memory", "State"], correctIndex: 0, correctExplanation: "Gates.", comprehensiveExplanation: "**Correct Answer:** Combinational\n\n**Why:** Instant logic." }
    ],
    shortQuestions: [
      { question: "Combinational Logic.", answer: "Output depends only on current input." },
      { question: "Sequential Logic.", answer: "Output depends on input + history." },
      { question: "Flip-Flop.", answer: "Basic memory element (1 bit)." },
      { question: "Clock.", answer: "Signal determining when state updates occur." },
      { question: "Relation to FA.", answer: "Sequential circuits implement FAs physically." },
      { question: "Feedback.", answer: "Feeding output back to input to maintain state." },
      { question: "Delay.", answer: "Time taken for signal to propagate (memory)." }
    ],
    longQuestions: [
      { question: "Circuit to FA mapping.", answer: "### Mapping\n*   **Flip-Flops** = State variables.\n*   **Gates** = Transition Function.\n*   **Wires** = Flow.\n*   **Clock** = Step." },
      { question: "Why Seq Circuits are Automata.", answer: "### Explanation\nThey have:\n1. Finite States ($2^n$ for n flip-flops).\n2. Inputs (0/1).\n3. Deterministic transitions.\n4. Output logic.\nThus, they are Moore/Mealy machines." }
    ]
  },
  // --- LECTURE 24 ---
  {
    id: "lec-24",
    chapterTitle: "Lecture 24: Regular Languages Properties",
    mcqs: [
      { question: "Union of Regular Langs is:", options: ["Regular", "Non-Reg", "CFL", "Unknown"], correctIndex: 0, correctExplanation: "Closure.", comprehensiveExplanation: "**Correct Answer:** Regular\n\n**Why:** Closed under Union." },
      { question: "Complement of Regular is:", options: ["Regular", "Non-Reg", "CFL", "Unknown"], correctIndex: 0, correctExplanation: "Flip states.", comprehensiveExplanation: "**Correct Answer:** Regular\n\n**Why:** Flip Final/Non-Final." },
      { question: "Intersection of Regular is:", options: ["Regular", "Non-Reg", "CFL", "Unknown"], correctIndex: 0, correctExplanation: "DeMorgan.", comprehensiveExplanation: "**Correct Answer:** Regular\n\n**Why:** L1 n L2 = (L1' U L2')'." },
      { question: "Concatenation of Regular:", options: ["Regular", "Non-Reg", "CFL", "Unknown"], correctIndex: 0, correctExplanation: "Kleene III.", comprehensiveExplanation: "**Correct Answer:** Regular\n\n**Why:** Standard op." },
      { question: "Star of Regular:", options: ["Regular", "Non-Reg", "CFL", "Unknown"], correctIndex: 0, correctExplanation: "Kleene III.", comprehensiveExplanation: "**Correct Answer:** Regular\n\n**Why:** Standard op." },
      { question: "Is L1 - L2 Regular?", options: ["Yes", "No", "Maybe", "Only if finite"], correctIndex: 0, correctExplanation: "Difference.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** L1 n L2'." },
      { question: "Reversal of Regular:", options: ["Regular", "Non-Reg", "CFL", "Unknown"], correctIndex: 0, correctExplanation: "Reverse edges.", comprehensiveExplanation: "**Correct Answer:** Regular\n\n**Why:** Reverse FA arrows." }
    ],
    shortQuestions: [
      { question: "Closure Properties list.", answer: "Union, Intersection, Complement, Concat, Star, Reverse." },
      { question: "DeMorgan's Law.", answer: "L1 n L2 = (L1' U L2')'." },
      { question: "Complement FA.", answer: "Swap Final and Non-Final states." },
      { question: "Intersection FA.", answer: "Product machine or DeMorgan." },
      { question: "Difference (L1-L2).", answer: "L1 Intersect L2 Complement." },
      { question: "Reversal FA.", answer: "Reverse arrows, swap Start/Final (convert to NFA)." },
      { question: "Are all subsets Regular?", answer: "No. Subset of regular isn't always regular." }
    ],
    longQuestions: [
      { question: "Prove Intersection Closure.", answer: "### Proof\n1. Let $L_1, L_2$ be regular.\n2. By closure of complement, $L_1', L_2'$ are regular.\n3. By closure of union, $L_1' \\cup L_2'$ is regular.\n4. By closure of complement, $(L_1' \\cup L_2')'$ is regular.\n5. This equals $L_1 \\cap L_2$." },
      { question: "Construct Complement FA.", answer: "### Construction\n**Input:** DFA M.\n**Step:** For every state $q$:\n*   If $q \\in F$, make $q \\notin F'$.\n*   If $q \\notin F$, make $q \\in F'$.\n**Result:** Accepts everything M rejects." }
    ]
  },
  // --- LECTURE 25 ---
  {
    id: "lec-25",
    chapterTitle: "Lecture 25: Non-Regular Languages",
    mcqs: [
      { question: "Is {a^n b^n} regular?", options: ["No", "Yes", "Maybe", "Finite"], correctIndex: 0, correctExplanation: "Infinite memory.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** Requires counting unbounded n." },
      { question: "Is PALINDROME regular?", options: ["No", "Yes", "Maybe", "Finite"], correctIndex: 0, correctExplanation: "Stack needed.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** Must match reverse." },
      { question: "Is {a^n} regular?", options: ["Yes", "No", "Maybe", "Infinite"], correctIndex: 0, correctExplanation: "a*.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Unary alphabet, defined by a*." },
      { question: "Why is a^n b^n not regular?", options: ["FA is finite", "FA is infinite", "It's finite", "It's empty"], correctIndex: 0, correctExplanation: "States limit.", comprehensiveExplanation: "**Correct Answer:** FA is finite\n\n**Why:** Cannot track n states for all n." },
      { question: "Tool to prove Non-Regularity:", options: ["Pumping Lemma", "Kleene Thm", "Subset", "Moore"], correctIndex: 0, correctExplanation: "Contradiction.", comprehensiveExplanation: "**Correct Answer:** Pumping Lemma\n\n**Why:** Standard disproof tool." },
      { question: "Is {w w} regular?", options: ["No", "Yes", "Maybe", "Finite"], correctIndex: 0, correctExplanation: "Copy.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** Requires matching infinite pattern." },
      { question: "Pigeonhole Principle logic:", options: ["States < Length", "States > Length", "Edges", "Loops"], correctIndex: 0, correctExplanation: "Loop forced.", comprehensiveExplanation: "**Correct Answer:** States < Length\n\n**Why:** If string > states, must repeat state." }
    ],
    shortQuestions: [
      { question: "Define Non-Regular Language.", answer: "Language that cannot be accepted by any FA." },
      { question: "Canonical Example.", answer: "a^n b^n." },
      { question: "Intuition.", answer: "FA has limited memory, cannot count to infinity." },
      { question: "Pigeonhole Principle.", answer: "If n items put in m containers (n>m), one container has >1 item." },
      { question: "Looping.", answer: "Long strings force FA to revisit states." },
      { question: "Is EQUAL regular?", answer: "No. (Equal a's and b's)." },
      { question: "Is PRIME regular?", answer: "No. ({a^p | p is prime})." }
    ],
    longQuestions: [
      { question: "Why FA fails for a^n b^n.", answer: "### Failure\n1. FA has $k$ states.\n2. Read $a^n$ where $n > k$.\n3. By PHP, two prefixes $a^i, a^j$ land in same state.\n4. Append $b^i$. Machine accepts $a^i b^i$ and $a^j b^i$.\n5. But $a^j b^i \\notin L$. Contradiction." },
      { question: "List Non-Regular Examples.", answer: "### Examples\n1. $a^n b^n$\n2. Palindromes\n3. $ww$\n4. Balanced Parentheses\n5. $a^{n^2}$" }
    ]
  },
  // --- LECTURE 26 ---
  {
    id: "lec-26",
    chapterTitle: "Lecture 26: Pumping Lemma I",
    mcqs: [
      { question: "Pumping Lemma applies to:", options: ["Regular Langs", "Non-Reg", "Finite", "None"], correctIndex: 0, correctExplanation: "Property of Regular.", comprehensiveExplanation: "**Correct Answer:** Regular Langs\n\n**Why:** All Regular L satisfy it." },
      { question: "Used to prove:", options: ["Non-Regularity", "Regularity", "Finiteness", "Emptiness"], correctIndex: 0, correctExplanation: "Contradiction.", comprehensiveExplanation: "**Correct Answer:** Non-Regularity\n\n**Why:** If fails PL, then Non-Reg." },
      { question: "Decomposition:", options: ["xyz", "xy", "x", "y"], correctIndex: 0, correctExplanation: "Three parts.", comprehensiveExplanation: "**Correct Answer:** xyz\n\n**Why:** Prefix, Pump-part, Suffix." },
      { question: "Condition on y:", options: ["Not Empty", "Empty", "Any", "Length 0"], correctIndex: 0, correctExplanation: "Must loop.", comprehensiveExplanation: "**Correct Answer:** Not Empty\n\n**Why:** |y| > 0." },
      { question: "Condition on |xy|:", options: ["<= n", ">= n", "= n", "Any"], correctIndex: 0, correctExplanation: "First loop.", comprehensiveExplanation: "**Correct Answer:** <= n\n\n**Why:** Loop occurs within first n states." },
      { question: "Pumping means:", options: ["Repeating y", "Deleting y", "Changing x", "Changing z"], correctIndex: 0, correctExplanation: "xy^kz.", comprehensiveExplanation: "**Correct Answer:** Repeating y\n\n**Why:** Loop traversal." },
      { question: "Quantifiers:", options: ["Exists n, Forall w, Exists xyz", "Forall n...", "Exists w", "None"], correctIndex: 0, correctExplanation: "Logic.", comprehensiveExplanation: "**Correct Answer:** Exists n, Forall w, Exists xyz\n\n**Why:** Logical structure of lemma." }
    ],
    shortQuestions: [
      { question: "Statement of Pumping Lemma.", answer: "If L is regular, exists p, such that any w (|w|>=p) can be split xyz where xy^iz is in L." },
      { question: "What is 'p' or 'n'?", answer: "Pumping length (related to number of states)." },
      { question: "Why |y| > 0?", answer: "Loop must consume at least one symbol." },
      { question: "Why |xy| <= p?", answer: "Loop must be found within first p states (PHP)." },
      { question: "What does i=0 mean?", answer: "Pumping down (removing y)." },
      { question: "Can we prove Regularity with PL?", answer: "No. It is necessary but not sufficient." },
      { question: "Who pumps?", answer: "Adversary picks w, You pick xyz." }
    ],
    longQuestions: [
      { question: "Proof of Pumping Lemma.", answer: "### Proof Sketch\n1. Let FA have $n$ states.\n2. Consider string $w$, $|w| \\ge n$.\n3. Path touches $n+1$ states.\n4. PHP: One state repeats.\n5. The segment between repeats is $y$.\n6. We can loop $y$ any times." },
      { question: "Using PL for Proof.", answer: "### Strategy\n1. Assume L is Reg.\n2. Adversary gives $n$.\n3. Pick $w \\in L$ depending on $n$.\n4. Show no decomposition $xyz$ works for all pump $k$.\n5. Contradiction." }
    ]
  },
  // --- LECTURE 27 ---
  {
    id: "lec-27",
    chapterTitle: "Lecture 27: Pumping Lemma II",
    mcqs: [
      { question: "Proving Palindrome Non-Reg:", options: ["Pump puts chars out of sync", "States", "Edges", "Loop"], correctIndex: 0, correctExplanation: "Mismatch.", comprehensiveExplanation: "**Correct Answer:** Pump puts chars out of sync\n\n**Why:** xy^2z won't be palindrome." },
      { question: "Is L finite => Regular?", options: ["Yes", "No", "Maybe", "Check PL"], correctIndex: 0, correctExplanation: "Always.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Cannot pump finite strings (n > max length)." },
      { question: "Prime {a^p}:", options: ["Non-Regular", "Regular", "Finite", "CFL"], correctIndex: 0, correctExplanation: "Primes gaps grow.", comprehensiveExplanation: "**Correct Answer:** Non-Regular\n\n**Why:** Cannot hit all primes with arithmetic progression." },
      { question: "Pump k=0:", options: ["Valid", "Invalid", "Ignore", "Crash"], correctIndex: 0, correctExplanation: "Remove loop.", comprehensiveExplanation: "**Correct Answer:** Valid\n\n**Why:** xy^0z = xz must be in L." },
      { question: "Can regular L fail PL?", options: ["No", "Yes", "Maybe", "If infinite"], correctIndex: 0, correctExplanation: "Theorem.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** PL is property of ALL regular L." },
      { question: "Square {a^n^2}:", options: ["Non-Regular", "Regular", "Finite", "None"], correctIndex: 0, correctExplanation: "Gaps grow.", comprehensiveExplanation: "**Correct Answer:** Non-Regular\n\n**Why:** Difference between squares increases." },
      { question: "w = a^n b^n:", options: ["Pump 'a's", "Pump 'b's", "Pump 'ab'", "None"], correctIndex: 0, correctExplanation: "y in first n chars.", comprehensiveExplanation: "**Correct Answer:** Pump 'a's\n\n**Why:** |xy| <= n, so y consists of a's." }
    ],
    shortQuestions: [
      { question: "Pump a^n b^n.", answer: "y is a^k. xy^2z has n+k a's, n b's. Reject." },
      { question: "Pump Palindrome.", answer: "w = a^n b a^n. y is a^k. xy^2z mismatches reverse." },
      { question: "Pump Primes.", answer: "|w| = p. Pumped |w'| = p + k|y|. Make composite." },
      { question: "Constraint importance.", answer: "|xy|<=n forces y to be in first block." },
      { question: "Finite L and PL.", answer: "Trivially true (no strings >= p)." },
      { question: "Infinite Regular L.", answer: "Must satisfy PL." },
      { question: "Proof by Contradiction.", answer: "Assume Regular -> Find Flaw -> Not Regular." }
    ],
    longQuestions: [
      { question: "Prove {a^n b^n} Not Regular.", answer: "### Proof\n1. Assume Reg, length $N$.\n2. Pick $w = a^N b^N$.\n3. $y$ must be $a^k$ ($|xy| \\le N$).\n4. Pump $y^2$: $a^{N+k} b^N$.\n5. $N+k \\neq N$. Not in L.\n6. Contradiction." },
      { question: "Prove EQUAL Not Regular.", answer: "### Proof\n1. Intersect EQUAL with $a^* b^*$.\n2. Result is $a^n b^n$.\n3. Since $a^n b^n$ is non-regular and Reg closed under Intersection, EQUAL must be non-regular." }
    ]
  },
  // --- LECTURE 28 ---
  {
    id: "lec-28",
    chapterTitle: "Lecture 28: Myhill-Nerode Theorem",
    mcqs: [
      { question: "Myhill-Nerode characterizes:", options: ["Regularity", "CFL", "Decidability", "Parsing"], correctIndex: 0, correctExplanation: "Finite index.", comprehensiveExplanation: "**Correct Answer:** Regularity\n\n**Why:** Finite equivalence classes." },
      { question: "Indistinguishable strings:", options: ["Same future", "Different future", "Accept", "Reject"], correctIndex: 0, correctExplanation: "Equivalence.", comprehensiveExplanation: "**Correct Answer:** Same future\n\n**Why:** w1 z and w2 z both in/out L." },
      { question: "Number of classes equals:", options: ["States in min DFA", "States in NFA", "Edges", "Alphabet"], correctIndex: 0, correctExplanation: "Minimal states.", comprehensiveExplanation: "**Correct Answer:** States in min DFA\n\n**Why:** Each class = One state." },
      { question: "Infinite classes imply:", options: ["Non-Regular", "Regular", "Finite", "Empty"], correctIndex: 0, correctExplanation: "Infinite states.", comprehensiveExplanation: "**Correct Answer:** Non-Regular\n\n**Why:** FA must be finite." },
      { question: "Prefixes of a^n b^n:", options: ["All distinct", "All same", "Pairs", "None"], correctIndex: 0, correctExplanation: "Distinct classes.", comprehensiveExplanation: "**Correct Answer:** All distinct\n\n**Why:** a^i needs b^i. Different requirement." },
      { question: "Relation R_L:", options: ["Equivalence Relation", "Order", "Function", "Graph"], correctIndex: 0, correctExplanation: "Reflexive, Sym, Trans.", comprehensiveExplanation: "**Correct Answer:** Equivalence Relation\n\n**Why:** Partitions Σ*." },
      { question: "Application:", options: ["Minimization", "Pumping", "Parsing", "Sorting"], correctIndex: 0, correctExplanation: "Minimizing DFA.", comprehensiveExplanation: "**Correct Answer:** Minimization\n\n**Why:** Merges equivalent states." }
    ],
    shortQuestions: [
      { question: "Myhill-Nerode Statement.", answer: "L is regular iff index of R_L is finite." },
      { question: "Equivalence Class.", answer: "[x] = {y | x, y indistinguishable}." },
      { question: "Index of L.", answer: "Number of equivalence classes." },
      { question: "Distinguishing Extension.", answer: "z such that xz in L, yz not in L." },
      { question: "Minimization.", answer: "Collapsing indistinguishable states." },
      { question: "a^n b^n classes.", answer: "Infinite. [a], [aa], [aaa]... all distinct." },
      { question: "Regular L classes.", answer: "Finite." }
    ],
    longQuestions: [
      { question: "Prove a^n b^n non-regular via Myhill-Nerode.", answer: "### Proof\n1. Consider $S = \\{a, aa, aaa, ...\\}$.\n2. Take any $a^i, a^j$ ($i \\neq j$).\n3. Append $z = b^i$.\n4. $a^i b^i \\in L$, $a^j b^i \\notin L$.\n5. All $a^i$ are distinct.\n6. Infinite classes $\\to$ Non-Regular." },
      { question: "Minimization Algo.", answer: "### Algo\n1. Table of pairs $(p, q)$.\n2. Mark if one Final, one Non-Final.\n3. Loop: Mark $(p,q)$ if $(\\delta(p,a), \\delta(q,a))$ marked.\n4. Unmarked pairs are equivalent. Merge." }
    ]
  },
  // --- LECTURE 29 ---
  {
    id: "lec-29",
    chapterTitle: "Lecture 29: Decidability",
    mcqs: [
      { question: "Decidable means:", options: ["Algo exists", "No algo", "Guess", "Infinite"], correctIndex: 0, correctExplanation: "Halting algo.", comprehensiveExplanation: "**Correct Answer:** Algo exists\n\n**Why:** Effective procedure answers Yes/No." },
      { question: "Emptiness of FA:", options: ["Decidable", "Undecidable", "Hard", "Unknown"], correctIndex: 0, correctExplanation: "Path check.", comprehensiveExplanation: "**Correct Answer:** Decidable\n\n**Why:** Check path Start->Final." },
      { question: "Finiteness of FA:", options: ["Decidable", "Undecidable", "Hard", "Unknown"], correctIndex: 0, correctExplanation: "Loop check.", comprehensiveExplanation: "**Correct Answer:** Decidable\n\n**Why:** Check for loops on valid paths." },
      { question: "Membership (w in L):", options: ["Decidable", "Undecidable", "Hard", "Unknown"], correctIndex: 0, correctExplanation: "Run w.", comprehensiveExplanation: "**Correct Answer:** Decidable\n\n**Why:** Run FA on w." },
      { question: "Equivalence of 2 FAs:", options: ["Decidable", "Undecidable", "Hard", "Unknown"], correctIndex: 0, correctExplanation: "Sym Diff.", comprehensiveExplanation: "**Correct Answer:** Decidable\n\n**Why:** Check (L1-L2)U(L2-L1) empty." },
      { question: "Effective Procedure:", options: ["Algorithm", "Formula", "Guess", "None"], correctIndex: 0, correctExplanation: "Step-by-step.", comprehensiveExplanation: "**Correct Answer:** Algorithm\n\n**Why:** Deterministic finite steps." },
      { question: "Halting Problem:", options: ["Undecidable", "Decidable", "Easy", "Finite"], correctIndex: 0, correctExplanation: "Turing.", comprehensiveExplanation: "**Correct Answer:** Undecidable\n\n**Why:** General TMs." }
    ],
    shortQuestions: [
      { question: "Define Decidable.", answer: "Problem has an algorithm that always halts with Yes/No." },
      { question: "Check Emptiness.", answer: "Is there a path from Start to any Final?" },
      { question: "Check Finiteness.", answer: "Is there a loop on a successful path?" },
      { question: "Check Membership.", answer: "Trace w on FA. If ends in +, Yes." },
      { question: "Check Infiniteness.", answer: "If loop exists on valid path." },
      { question: "Blue Paint Alg.", answer: "Mark Start, mark neighbors... check if Final marked." },
      { question: "Regular Decidability.", answer: "Most FA problems are decidable." }
    ],
    longQuestions: [
      { question: "Algorithm for Finiteness.", answer: "### Finiteness\n1. Remove dead states.\n2. Check for cycles/loops.\n3. If cycle reachable from Start and can reach Final $\\to$ Infinite.\n4. Else Finite." },
      { question: "Algorithm for Equivalence.", answer: "### Equivalence\n1. Construct $M_3$ for $(L_1 \\cap L_2') \\cup (L_1' \\cap L_2)$.\n2. Check Emptiness of $M_3$.\n3. If Empty, $L_1 = L_2$." }
    ]
  },
  // --- LECTURE 30 ---
  {
    id: "lec-30",
    chapterTitle: "Lecture 30: Equivalence of Languages",
    mcqs: [
      { question: "L1 = L2 iff:", options: ["Sym Diff is Empty", "Union Empty", "Intersect Empty", "None"], correctIndex: 0, correctExplanation: "Matches.", comprehensiveExplanation: "**Correct Answer:** Sym Diff is Empty\n\n**Why:** No strings in one but not other." },
      { question: "Symmetric Difference:", options: ["(A-B)U(B-A)", "A-B", "A U B", "A n B"], correctIndex: 0, correctExplanation: "XOR.", comprehensiveExplanation: "**Correct Answer:** (A-B)U(B-A)\n\n**Why:** Elements in exactly one set." },
      { question: "Method 1:", options: ["Subset check", "Graph iso", "Guess", "None"], correctIndex: 0, correctExplanation: "A<B, B<A.", comprehensiveExplanation: "**Correct Answer:** Subset check\n\n**Why:** L1 subset L2 and L2 subset L1." },
      { question: "Method 2:", options: ["Symmetric Diff FA", "Pumping", "CFG", "None"], correctIndex: 0, correctExplanation: "Constructive.", comprehensiveExplanation: "**Correct Answer:** Symmetric Diff FA\n\n**Why:** Build FA for XOR." },
      { question: "Pref(Q):", options: ["Prefixes", "States", "Edges", "None"], correctIndex: 0, correctExplanation: "Concepts.", comprehensiveExplanation: "**Correct Answer:** Prefixes\n\n**Why:** Strings leading to Q." },
      { question: "Is equivalence deciding practical?", options: ["Yes", "No", "Infinite time", "Impossible"], correctIndex: 0, correctExplanation: "For FAs.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** FAs are efficient." },
      { question: "Can we check RE equivalence?", options: ["Yes", "No", "Maybe", "Never"], correctIndex: 0, correctExplanation: "Convert to FA.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** RE->FA->Equivalence." }
    ],
    shortQuestions: [
      { question: "Define Equivalence.", answer: "L1 and L2 contain same strings." },
      { question: "Symmetric Difference.", answer: "Elements in L1 or L2 but not both." },
      { question: "Subset Logic.", answer: "L1=L2 iff L1<=L2 and L2<=L1." },
      { question: "FA construction.", answer: "Complement, Intersection, Union." },
      { question: "Emptiness Check.", answer: "DFS/BFS on graph." },
      { question: "Why SymDiff?", answer: "Captures 'errors' (mismatches)." },
      { question: "Complexity.", answer: "Depends on FA size." }
    ],
    longQuestions: [
      { question: "Proof L1=L2 via SymDiff.", answer: "### Proof\n1. $D = (L_1 \\cap L_2') \\cup (L_1' \\cap L_2)$.\n2. If $x \\in D$, then $x$ is in one but not other $\\to$ Not equal.\n3. If $D = \\emptyset$, no such $x$ exists $\\to$ Equal." },
      { question: "Detailed Steps.", answer: "### Steps\n1. FA1, FA2.\n2. FA1' (Comp), FA2' (Comp).\n3. FA_A = FA1 n FA2'.\n4. FA_B = FA1' n FA2.\n5. FA_Final = FA_A U FA_B.\n6. Test Empty." }
    ]
  },
  // --- LECTURE 31 ---
  {
    id: "lec-31",
    chapterTitle: "Lecture 31: Context-Free Grammar (CFG)",
    mcqs: [
      { question: "CFG stands for:", options: ["Context-Free Grammar", "Complex Finite Graph", "Computer Free", "Common"], correctIndex: 0, correctExplanation: "Standard.", comprehensiveExplanation: "**Correct Answer:** Context-Free Grammar\n\n**Why:** Rules independent of context." },
      { question: "Components of CFG:", options: ["Terminals, Non-Terminals, Productions, Start", "States, Edges", "Tape, Head", "None"], correctIndex: 0, correctExplanation: "4-tuple.", comprehensiveExplanation: "**Correct Answer:** Terminals, Non-Terminals, Productions, Start\n\n**Why:** Definition." },
      { question: "Terminal:", options: ["Final char", "Variable", "Rule", "Start"], correctIndex: 0, correctExplanation: "Alphabet.", comprehensiveExplanation: "**Correct Answer:** Final char\n\n**Why:** Cannot be replaced." },
      { question: "Non-Terminal:", options: ["Variable", "Letter", "Digit", "End"], correctIndex: 0, correctExplanation: "Placeholder.", comprehensiveExplanation: "**Correct Answer:** Variable\n\n**Why:** Left side of rules." },
      { question: "Start Symbol:", options: ["S", "A", "Z", "Any"], correctIndex: 0, correctExplanation: "Convention.", comprehensiveExplanation: "**Correct Answer:** S\n\n**Why:** Root of derivation." },
      { question: "S -> aSb | ab generates:", options: ["a^n b^n", "a* b*", "ab*", "None"], correctIndex: 0, correctExplanation: "Nested.", comprehensiveExplanation: "**Correct Answer:** a^n b^n\n\n**Why:** Adds a/b pair." },
      { question: "Can CFG generate Regular L?", options: ["Yes", "No", "Some", "Only finite"], correctIndex: 0, correctExplanation: "Superset.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Regular is subset of CFL." }
    ],
    shortQuestions: [
      { question: "Define CFG.", answer: "System of rewriting rules (Productions)." },
      { question: "Terminals vs Non-Terminals.", answer: "Terminals: Actual chars. Non-Terminals: Variables." },
      { question: "Production Rule.", answer: "A -> string of vars/terms." },
      { question: "Derivation.", answer: "Sequence of replacements from S to string." },
      { question: "Language of CFG.", answer: "Set of all terminal strings derivable from S." },
      { question: "CFG for Palindrome.", answer: "S -> aSa | bSb | a | b | Λ." },
      { question: "CFL.", answer: "Context-Free Language (generated by CFG)." }
    ],
    longQuestions: [
      { question: "CFG for EQUAL (a=b).", answer: "### CFG EQUAL\nS -> aB | bA | Λ\nA -> aS | bAA | a\nB -> bS | aBB | b\n**Logic:** Track balance." },
      { question: "CFG for a^n b^n.", answer: "### CFG\nS -> aSb | ab\n**Derivation:**\nS -> aSb -> aaSbb -> aaabbb." }
    ]
  },
  // --- LECTURE 32 ---
  {
    id: "lec-32",
    chapterTitle: "Lecture 32: CFG Trees",
    mcqs: [
      { question: "Parse Tree represents:", options: ["Derivation", "FA path", "Flowchart", "Logic"], correctIndex: 0, correctExplanation: "Structure.", comprehensiveExplanation: "**Correct Answer:** Derivation\n\n**Why:** Visualizes rule application." },
      { question: "Root of tree:", options: ["Start Symbol", "Terminal", "Λ", "Any"], correctIndex: 0, correctExplanation: "Top.", comprehensiveExplanation: "**Correct Answer:** Start Symbol\n\n**Why:** Derivation starts at S." },
      { question: "Leaves of tree:", options: ["Terminals/Λ", "Variables", "Rules", "States"], correctIndex: 0, correctExplanation: "Result.", comprehensiveExplanation: "**Correct Answer:** Terminals/Λ\n\n**Why:** The string generated." },
      { question: "Internal nodes:", options: ["Non-Terminals", "Terminals", "Edges", "None"], correctIndex: 0, correctExplanation: "Expansion.", comprehensiveExplanation: "**Correct Answer:** Non-Terminals\n\n**Why:** Replaced variables." },
      { question: "Total Language Tree:", options: ["Infinite", "Finite", "Single path", "None"], correctIndex: 0, correctExplanation: "All strings.", comprehensiveExplanation: "**Correct Answer:** Infinite\n\n**Why:** Shows all possible derivations." },
      { question: "Leftmost Derivation:", options: ["Replace left NT", "Replace right NT", "Random", "Parallel"], correctIndex: 0, correctExplanation: "Order.", comprehensiveExplanation: "**Correct Answer:** Replace left NT\n\n**Why:** Deterministic order." },
      { question: "Yield of tree:", options: ["String", "Height", "Count", "Root"], correctIndex: 0, correctExplanation: "Result.", comprehensiveExplanation: "**Correct Answer:** String\n\n**Why:** Concatenation of leaves." }
    ],
    shortQuestions: [
      { question: "Define Parse Tree.", answer: "Tree showing how S derives a string." },
      { question: "Root.", answer: "Start Symbol S." },
      { question: "Leaves.", answer: "Terminals forming the string." },
      { question: "Yield.", answer: "Left-to-right read of leaves." },
      { question: "Leftmost Derivation.", answer: "Always expanding leftmost variable." },
      { question: "Rightmost Derivation.", answer: "Always expanding rightmost variable." },
      { question: "Tree vs Derivation.", answer: "Tree abstracts the order of independent replacements." }
    ],
    longQuestions: [
      { question: "Draw Parse Tree.", answer: "### Tree Construction\n1. Root S.\n2. Child nodes = Symbols in RHS of rule.\n3. Repeat for variables.\n4. Leaves form string." },
      { question: "Total Language Tree.", answer: "### TLT\nInfinite tree.\nRoot S.\nBranches for every valid production.\nPaths to leaves are words in L." }
    ]
  },
  // --- LECTURE 33 ---
  {
    id: "lec-33",
    chapterTitle: "Lecture 33: Polish Notation",
    mcqs: [
      { question: "Ambiguous Grammar:", options: [" >1 Tree for a string", " 1 Tree", " 0 Trees", " Infinite Trees"], correctIndex: 0, correctExplanation: "Multiple structures.", comprehensiveExplanation: "**Correct Answer:** >1 Tree for a string\n\n**Why:** Same string, different semantic structure." },
      { question: "Polish Notation:", options: ["Prefix", "Postfix", "Infix", "Mixed"], correctIndex: 0, correctExplanation: "Operator first.", comprehensiveExplanation: "**Correct Answer:** Prefix\n\n**Why:** *ab." },
      { question: "Ambiguity causes:", options: ["Semantic confusion", "Syntax error", "Crash", "Speed"], correctIndex: 0, correctExplanation: "Meaning.", comprehensiveExplanation: "**Correct Answer:** Semantic confusion\n\n**Why:** 2+3*4 = 14 or 20?" },
      { question: "Precedence solves:", options: ["Ambiguity", "Speed", "Size", "None"], correctIndex: 0, correctExplanation: "Order.", comprehensiveExplanation: "**Correct Answer:** Ambiguity\n\n**Why:** Defines binding strength." },
      { question: "Unambiguous CFG:", options: ["Unique tree per string", "Multiple trees", "No trees", "Regular"], correctIndex: 0, correctExplanation: "One meaning.", comprehensiveExplanation: "**Correct Answer:** Unique tree per string\n\n**Why:** Definition." },
      { question: "Infix:", options: ["a+b", "+ab", "ab+", "a b"], correctIndex: 0, correctExplanation: "Standard.", comprehensiveExplanation: "**Correct Answer:** a+b\n\n**Why:** Operator between." },
      { question: "Postfix:", options: ["ab+", "a+b", "+ab", "None"], correctIndex: 0, correctExplanation: "Reverse Polish.", comprehensiveExplanation: "**Correct Answer:** ab+\n\n**Why:** Operator after." }
    ],
    shortQuestions: [
      { question: "Define Ambiguity.", answer: "String has 2+ distinct Parse Trees." },
      { question: "Why is Ambiguity bad?", answer: "Compilers need unique meaning (semantics)." },
      { question: "Polish Notation.", answer: "Prefix notation (e.g. + 3 4)." },
      { question: "Operator Precedence.", answer: "Rules deciding order (e.g., * before +)." },
      { question: "Associativity.", answer: "Left or Right grouping (e.g. 1-2-3)." },
      { question: "Disambiguation.", answer: "Rewriting grammar to enforce hierarchy." },
      { question: "Infix/Prefix/Postfix.", answer: "Positions of operator." }
    ],
    longQuestions: [
      { question: "Ambiguous vs Unambiguous Grammar.", answer: "### Comparison\n**Ambiguous:** S -> S+S | S*S | a. (2+3*4 has 2 trees).\n**Unambiguous:**\nE -> E+T | T\nT -> T*F | F\nF -> a\n(Enforces precedence)." },
      { question: "Explain Polish Notation.", answer: "### Polish Notation\nOmit parenthesis.\n*   Infix: (a+b)*c\n*   Prefix: *+abc\n*   Postfix: ab+c*\nUnambiguous evaluation." }
    ]
  },
  // --- LECTURE 34 ---
  {
    id: "lec-34",
    chapterTitle: "Lecture 34: Regular Grammar",
    mcqs: [
      { question: "Regular Grammar generates:", options: ["Regular Lang", "CFL", "All", "None"], correctIndex: 0, correctExplanation: "Equivalent to FA.", comprehensiveExplanation: "**Correct Answer:** Regular Lang\n\n**Why:** Restricted CFG." },
      { question: "Format:", options: ["A->aB or A->a", "A->BC", "A->aBb", "A->B"], correctIndex: 0, correctExplanation: "Right linear.", comprehensiveExplanation: "**Correct Answer:** A->aB or A->a\n\n**Why:** Matches FA transition." },
      { question: "Semi-word:", options: ["Partially derived", "Full string", "Null", "None"], correctIndex: 0, correctExplanation: "Mixed.", comprehensiveExplanation: "**Correct Answer:** Partially derived\n\n**Why:** Terminal string + 1 Variable." },
      { question: "FA to Regular Grammar:", options: ["State=Var", "Edge=Prod", "Both", "None"], correctIndex: 2, correctExplanation: "Direct mapping.", comprehensiveExplanation: "**Correct Answer:** Both\n\n**Why:** 1-to-1 correspondence." },
      { question: "Regular Grammars are:", options: ["Context-Free", "Context-Sensitive", "Type 0", "None"], correctIndex: 0, correctExplanation: "Subset.", comprehensiveExplanation: "**Correct Answer:** Context-Free\n\n**Why:** Strict subset of CFG." },
      { question: "Rule S -> Λ:", options: ["Allowed", "Forbidden", "Only in PDA", "None"], correctIndex: 0, correctExplanation: "If Λ in L.", comprehensiveExplanation: "**Correct Answer:** Allowed\n\n**Why:** For empty string." },
      { question: "Left Regular:", options: ["A -> Ba", "A -> aB", "A -> BC", "None"], correctIndex: 0, correctExplanation: "Var on left.", comprehensiveExplanation: "**Correct Answer:** A -> Ba\n\n**Why:** Also generates Regular L." }
    ],
    shortQuestions: [
      { question: "Define Regular Grammar.", answer: "CFG where rules are A->aB or A->a (Right Linear)." },
      { question: "Semi-word.", answer: "String like 'aaB' (Terminals followed by Non-Terminal)." },
      { question: "FA to Grammar.", answer: "State $Q_i$ becomes variable. Trans $Q_i \\xrightarrow{a} Q_j$ becomes $Q_i \\to aQ_j$." },
      { question: "Grammar to FA.", answer: "Reverse process. Vars become states." },
      { question: "Linear Grammar.", answer: "At most one variable on RHS." },
      { question: "Right vs Left Linear.", answer: "Var on Right (aB) vs Var on Left (Ba)." },
      { question: "Consistency.", answer: "Both Left/Right linear generate Regular Languages." }
    ],
    longQuestions: [
      { question: "Convert FA to Regular Grammar.", answer: "### Algorithm\n1. Assign Var to each State.\n2. For $\\delta(A, a) = B$, write $A \\to aB$.\n3. For Final State $F$, if incoming is $X \\to aF$, add $X \\to a$." },
      { question: "Convert Grammar to FA.", answer: "### Algorithm\n1. Vars are States.\n2. $A \\to aB$ implies edge $A \\xrightarrow{a} B$.\n3. $A \\to a$ implies edge $A \\xrightarrow{a} Final$." }
    ]
  },
  // --- LECTURE 35 ---
  {
    id: "lec-35",
    chapterTitle: "Lecture 35: Null Productions",
    mcqs: [
      { question: "Null Production:", options: ["A -> Λ", "A -> B", "A -> a", "S -> S"], correctIndex: 0, correctExplanation: "Disappearing Var.", comprehensiveExplanation: "**Correct Answer:** A -> Λ\n\n**Why:** Variable replaced by empty string." },
      { question: "Nullable Variable:", options: ["Can derive Λ", "Cannot derive", "Terminal", "Start"], correctIndex: 0, correctExplanation: "A => ... => Λ.", comprehensiveExplanation: "**Correct Answer:** Can derive Λ\n\n**Why:** Eventually disappears." },
      { question: "Removing Null Prods:", options: ["Expands grammar", "Shrinks grammar", "No change", "Breaks it"], correctIndex: 0, correctExplanation: "Adds variations.", comprehensiveExplanation: "**Correct Answer:** Expands grammar\n\n**Why:** If S->AB and A->Λ, must add S->B." },
      { question: "Goal of removal:", options: ["CNF prep", "Make Regular", "Optimization", "None"], correctIndex: 0, correctExplanation: "Standardization.", comprehensiveExplanation: "**Correct Answer:** CNF prep\n\n**Why:** CNF allows no Λ rules (except S)." },
      { question: "If S is nullable:", options: ["Add S -> Λ", "Ignore", "Crash", "Remove S"], correctIndex: 0, correctExplanation: "Preserve semantics.", comprehensiveExplanation: "**Correct Answer:** Add S -> Λ\n\n**Why:** Language must still include Λ." },
      { question: "Algorithm:", options: ["Find Nullables -> Substitute", "Guess", "Delete all", "None"], correctIndex: 0, correctExplanation: "Systematic.", comprehensiveExplanation: "**Correct Answer:** Find Nullables -> Substitute\n\n**Why:** Propagate nullability." },
      { question: "Unit Production:", options: ["A -> B", "A -> Λ", "A -> a", "A -> BB"], correctIndex: 0, correctExplanation: "Chain.", comprehensiveExplanation: "**Correct Answer:** A -> B\n\n**Why:** Renaming." }
    ],
    shortQuestions: [
      { question: "Define Null Production.", answer: "A -> Λ." },
      { question: "Define Nullable Variable.", answer: "Variable that can derive Λ." },
      { question: "Why remove them?", answer: "To simplify parsing and convert to CNF." },
      { question: "Effect of removal.", answer: "Increases number of productions (combinations)." },
      { question: "Unit Production.", answer: "A -> B." },
      { question: "Removal Algo.", answer: "If A is nullable, for B->A, add B->Λ (conceptually) or modify rules." },
      { question: "S -> Λ exception.", answer: "Allowed if Λ in L." }
    ],
    longQuestions: [
      { question: "Algorithm to remove Null Prods.", answer: "### Algorithm\n1. Find set of Nullable variables.\n2. For each rule $X \\to YZ...$:\n   * Create new rules representing all combinations of Nullables disappearing.\n   * E.g., $S \\to AB$ (A,B null) $\\to S \\to AB | A | B$.\n3. Remove original $A \\to \\Lambda$." },
      { question: "Example.", answer: "### Ex\nS -> aA\nA -> Λ\n**Result:** S -> aA | a." }
    ]
  },
  // --- LECTURE 36 ---
  {
    id: "lec-36",
    chapterTitle: "Lecture 36: Chomsky Normal Form",
    mcqs: [
      { question: "CNF rules must be:", options: ["A->BC or A->a", "A->aB", "A->B", "A->Λ"], correctIndex: 0, correctExplanation: "Binary/Terminal.", comprehensiveExplanation: "**Correct Answer:** A->BC or A->a\n\n**Why:** Strict structure." },
      { question: "Advantage of CNF:", options: ["Parsing (CYK)", "Reading", "Writing", "None"], correctIndex: 0, correctExplanation: "Efficiency.", comprehensiveExplanation: "**Correct Answer:** Parsing (CYK)\n\n**Why:** Uniform tree structure." },
      { question: "Step 1 of CNF:", options: ["Remove Null/Unit", "Add S", "Rename", "None"], correctIndex: 0, correctExplanation: "Cleanup.", comprehensiveExplanation: "**Correct Answer:** Remove Null/Unit\n\n**Why:** Clean grammar required." },
      { question: "Handling A -> aB (mixed):", options: ["Intro X->a", "Delete", "Ignore", "Error"], correctIndex: 0, correctExplanation: "Separate terminals.", comprehensiveExplanation: "**Correct Answer:** Intro X->a\n\n**Why:** Replace 'a' with variable X." },
      { question: "Handling A -> BCD (long):", options: ["Split: A->BY, Y->CD", "Delete", "Flatten", "None"], correctIndex: 0, correctExplanation: "Binarize.", comprehensiveExplanation: "**Correct Answer:** Split: A->BY, Y->CD\n\n**Why:** Reduce length to 2." },
      { question: "Is CNF unique?", options: ["No", "Yes", "Maybe", "Always"], correctIndex: 0, correctExplanation: "Variations.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** Choice of new variable names." },
      { question: "Does CNF change L?", options: ["No", "Yes", "Maybe", "Removes Λ"], correctIndex: 0, correctExplanation: "Equivalent.", comprehensiveExplanation: "**Correct Answer:** No\n\n**Why:** Generates same language (except maybe Λ handling)." }
    ],
    shortQuestions: [
      { question: "Define CNF.", answer: "CFG where rules are Non-Term -> Non-Term Non-Term or Non-Term -> Terminal." },
      { question: "CNF Rule 1.", answer: "A -> BC." },
      { question: "CNF Rule 2.", answer: "A -> a." },
      { question: "Unit Prod Removal.", answer: "If A->B, copy B's rules to A." },
      { question: "Long Rule Removal.", answer: "Chain new variables." },
      { question: "Mixed Rule Removal.", answer: "Replace terminals with new variables." },
      { question: "Why 'Normal Form'?", answer: "Standardized structure." }
    ],
    longQuestions: [
      { question: "CNF Conversion Algorithm.", answer: "### Steps\n1. Remove Null Prods.\n2. Remove Unit Prods.\n3. Replace Terminals in mixed rules ($S \\to aB \\Rightarrow S \\to XB, X \\to a$).\n4. Break long bodies ($S \\to ABC \\Rightarrow S \\to AY, Y \\to BC$)." },
      { question: "Convert S->aSa | bSb | a | b.", answer: "### Process\n1. Terminals: $X_a \\to a, X_b \\to b$.\n2. $S \\to X_a S X_a | X_b S X_b | a | b$.\n3. Break: $S \\to X_a Y, Y \\to S X_a$..." }
    ]
  },
  // --- LECTURE 37 ---
  {
    id: "lec-37",
    chapterTitle: "Lecture 37: New Format for FAs",
    mcqs: [
      { question: "New FA format states:", options: ["Functional names", "Numbers", "Letters", "None"], correctIndex: 0, correctExplanation: "Read, Accept, etc.", comprehensiveExplanation: "**Correct Answer:** Functional names\n\n**Why:** READ, ACCEPT, REJECT." },
      { question: "READ state has:", options: ["Branches for inputs", "Loop", "Stack op", "None"], correctIndex: 0, correctExplanation: "Decision.", comprehensiveExplanation: "**Correct Answer:** Branches for inputs\n\n**Why:** Checks tape symbol." },
      { question: "ACCEPT state:", options: ["Halts & Yes", "Halts & No", "Loops", "Crashes"], correctIndex: 0, correctExplanation: "Success.", comprehensiveExplanation: "**Correct Answer:** Halts & Yes\n\n**Why:** Success condition." },
      { question: "REJECT state:", options: ["Halts & No", "Loops", "Accepts", "None"], correctIndex: 0, correctExplanation: "Fail.", comprehensiveExplanation: "**Correct Answer:** Halts & No\n\n**Why:** Failure condition." },
      { question: "This format helps:", options: ["Transition to PDA/TM", "Coding", "Drawing", "None"], correctIndex: 0, correctExplanation: "Flowchart style.", comprehensiveExplanation: "**Correct Answer:** Transition to PDA/TM\n\n**Why:** Matches logic of complex automata." },
      { question: "Tape reading:", options: ["Left to Right", "Right to Left", "Random", "None"], correctIndex: 0, correctExplanation: "Standard.", comprehensiveExplanation: "**Correct Answer:** Left to Right\n\n**Why:** Standard FA behavior." },
      { question: "Crash equivalent:", options: ["REJECT", "ACCEPT", "READ", "START"], correctIndex: 0, correctExplanation: "Explicit.", comprehensiveExplanation: "**Correct Answer:** REJECT\n\n**Why:** Explicit failure state." }
    ],
    shortQuestions: [
      { question: "Why new format?", answer: "Preparation for PDA/TM flowchart style." },
      { question: "READ state.", answer: "Consumes one letter, branches based on value." },
      { question: "ACCEPT state.", answer: "Machine stops and says Yes." },
      { question: "REJECT state.", answer: "Machine stops and says No." },
      { question: "Difference from Standard FA.", answer: "States are actions, not just memory." },
      { question: "Triangle notation.", answer: "Used for READ states." },
      { question: "Oval notation.", answer: "Used for ACCEPT/REJECT." }
    ],
    longQuestions: [
      { question: "Draw FA for 'a*' in New Format.", answer: "### Diagram\n1. **Start** $\\to$ **READ 1**.\n2. **READ 1**:\n   *   If 'a': $\\to$ **READ 1**.\n   *   If 'b': $\\to$ **REJECT**.\n   *   If $\\Delta$: $\\to$ **ACCEPT**." },
      { question: "Explain the shift.", answer: "### Concept\nStandard FA puts labels on edges. New format puts logic in states (READ). This matches software logic (if-else) and advanced automata." }
    ]
  },
  // --- LECTURE 38 ---
  {
    id: "lec-38",
    chapterTitle: "Lecture 38: Pushdown Automata (PDA) Intro",
    mcqs: [
      { question: "PDA adds:", options: ["Stack", "Tape", "Queue", "Nothing"], correctIndex: 0, correctExplanation: "LIFO.", comprehensiveExplanation: "**Correct Answer:** Stack\n\n**Why:** LIFO memory." },
      { question: "PUSH operation:", options: ["Add to top", "Remove top", "Read", "None"], correctIndex: 0, correctExplanation: "Insert.", comprehensiveExplanation: "**Correct Answer:** Add to top\n\n**Why:** Stack growth." },
      { question: "POP operation:", options: ["Remove top", "Add", "Read", "None"], correctIndex: 0, correctExplanation: "Read & Remove.", comprehensiveExplanation: "**Correct Answer:** Remove top\n\n**Why:** Stack access." },
      { question: "Stack Alphabet (Γ):", options: ["Can be distinct from Σ", "Same as Σ", "Empty", "None"], correctIndex: 0, correctExplanation: "Internal symbols.", comprehensiveExplanation: "**Correct Answer:** Can be distinct from Σ\n\n**Why:** Can store $ or X." },
      { question: "PDA accepts:", options: ["CFL", "Regular", "All", "Finite"], correctIndex: 0, correctExplanation: "Matches CFG.", comprehensiveExplanation: "**Correct Answer:** CFL\n\n**Why:** Equivalence." },
      { question: "Empty Stack:", options: ["Crash if Pop", "Accept", "Reset", "Ignore"], correctIndex: 0, correctExplanation: "Underflow.", comprehensiveExplanation: "**Correct Answer:** Crash if Pop\n\n**Why:** Illegal op." },
      { question: "Determinism:", options: ["DPDA < NPDA", "DPDA = NPDA", "DPDA > NPDA", "None"], correctIndex: 0, correctExplanation: "Strict subset.", comprehensiveExplanation: "**Correct Answer:** DPDA < NPDA\n\n**Why:** Nondeterminism adds power to PDAs." }
    ],
    shortQuestions: [
      { question: "Define PDA.", answer: "FA + Stack." },
      { question: "Stack Principle.", answer: "LIFO (Last In First Out)." },
      { question: "Why PUSH/POP?", answer: "To count/match infinite patterns (a^n b^n)." },
      { question: "Input Tape.", answer: "Read-only, One-way." },
      { question: "Stack Overflow?", answer: "Theoretically infinite stack." },
      { question: "Stack Underflow?", answer: "Popping empty stack causes crash." },
      { question: "Initial Stack.", answer: "Usually empty or with Start Symbol." }
    ],
    longQuestions: [
      { question: "PDA for a^n b^n.", answer: "### Logic\n1. **Read a:** PUSH a.\n2. **Read b:** POP a.\n3. **Read $\\Delta$:** If Stack Empty (or $), ACCEPT." },
      { question: "Explain DPDA vs NPDA.", answer: "### Difference\n*   **DPDA:** Deterministic. 1 move possible. Accepts subset of CFL.\n*   **NPDA:** Nondeterministic. Choice. Accepts all CFL.\n*   *Note:* Unlike FAs, ND matters here." }
    ]
  },
  // --- LECTURE 39 ---
  {
    id: "lec-39",
    chapterTitle: "Lecture 39: PDA for CFG",
    mcqs: [
      { question: "CFG to PDA logic:", options: ["Simulate derivation", "Inverse", "Random", "None"], correctIndex: 0, correctExplanation: "Stack = Tree.", comprehensiveExplanation: "**Correct Answer:** Simulate derivation\n\n**Why:** Stack holds current sentential form." },
      { question: "Start symbol goes:", options: ["On stack", "On tape", "In state", "Nowhere"], correctIndex: 0, correctExplanation: "Init.", comprehensiveExplanation: "**Correct Answer:** On stack\n\n**Why:** Root of tree." },
      { question: "If top is Non-Terminal:", options: ["Pop & Push RHS", "Match", "Reject", "Accept"], correctIndex: 0, correctExplanation: "Expand.", comprehensiveExplanation: "**Correct Answer:** Pop & Push RHS\n\n**Why:** Apply production rule." },
      { question: "If top is Terminal:", options: ["Match with Input", "Expand", "Push", "Reject"], correctIndex: 0, correctExplanation: "Verify.", comprehensiveExplanation: "**Correct Answer:** Match with Input\n\n**Why:** Consume matched char." },
      { question: "Nondeterminism used for:", options: ["Choosing production", "Matching", "Reading", "None"], correctIndex: 0, correctExplanation: "Choice.", comprehensiveExplanation: "**Correct Answer:** Choosing production\n\n**Why:** If A -> a | b, guess which one." },
      { question: "Leftmost derivation:", options: ["Used by Stack", "Rightmost", "Random", "None"], correctIndex: 0, correctExplanation: "Stack order.", comprehensiveExplanation: "**Correct Answer:** Used by Stack\n\n**Why:** Matches L-to-R input." },
      { question: "Acceptance:", options: ["Stack empty + Input empty", "Final state", "Loop", "Crash"], correctIndex: 0, correctExplanation: "Empty store.", comprehensiveExplanation: "**Correct Answer:** Stack empty + Input empty\n\n**Why:** Successful parse." }
    ],
    shortQuestions: [
      { question: "CFG -> PDA goal.", answer: "Build a machine that executes the grammar." },
      { question: "Action for Var A.", answer: "Pop A, Push RHS of A->..." },
      { question: "Action for Term a.", answer: "Pop a, Read Input. If match, continue. Else Reject." },
      { question: "Choice.", answer: "If multiple rules for A, use Nondeterminism." },
      { question: "Initial config.", answer: "Stack = S." },
      { question: "Input consumption.", answer: "Only when Terminal is on top." },
      { question: "Equivalence.", answer: "Proves CFL is subset of PDA-languages." }
    ],
    longQuestions: [
      { question: "Algorithm CFG -> PDA.", answer: "### Algo\n1. **Start:** Push $S$.\n2. **Loop:**\n   *   If Top is Var $A$: Pop $A$, Push $RHS$ (ND choice).\n   *   If Top is Term $x$: Pop $x$, Read input $i$. If $x=i$, continue. Else Reject.\n   *   If Stack Empty: Accept." },
      { question: "Trace S->aSb|ab on aabb.", answer: "### Trace\n1. Stack: S\n2. Replace S->aSb. Stack: aSb\n3. Match a. Stack: Sb\n4. Replace S->ab. Stack: abb\n5. Match a. Stack: bb\n6. Match b. Stack: b\n7. Match b. Stack: Empty. Accept." }
    ]
  },
  // --- LECTURE 40 ---
  {
    id: "lec-40",
    chapterTitle: "Lecture 40: Conversion Form of PDA",
    mcqs: [
      { question: "Conversion Form requirements:", options: ["Single Accept, Specific Pops", "Any", "Multiple Accepts", "No Pops"], correctIndex: 0, correctExplanation: "Standardization.", comprehensiveExplanation: "**Correct Answer:** Single Accept, Specific Pops\n\n**Why:** To map back to CFG." },
      { question: "Every READ must be followed by:", options: ["POP", "PUSH", "ACCEPT", "READ"], correctIndex: 0, correctExplanation: "Consumption.", comprehensiveExplanation: "**Correct Answer:** POP\n\n**Why:** Simplify state transitions." },
      { question: "Start sequence:", options: ["START -> PUSH -> ...", "START -> READ", "START -> POP", "None"], correctIndex: 0, correctExplanation: "Init stack.", comprehensiveExplanation: "**Correct Answer:** START -> PUSH -> ...\n\n**Why:** Ensure stack not empty." },
      { question: "ACCEPT state:", options: ["Unique", "Many", "None", "Dead"], correctIndex: 0, correctExplanation: "One exit.", comprehensiveExplanation: "**Correct Answer:** Unique\n\n**Why:** Simplifies graph." },
      { question: "Stack Empty:", options: ["Only at Accept", "Anytime", "Never", "Start"], correctIndex: 0, correctExplanation: "Clean.", comprehensiveExplanation: "**Correct Answer:** Only at Accept\n\n**Why:** Avoid accidental crash." },
      { question: "Joints:", options: ["States controlling flow", "Edges", "Inputs", "Outputs"], correctIndex: 0, correctExplanation: "Nodes.", comprehensiveExplanation: "**Correct Answer:** States controlling flow\n\n**Why:** START, READ, ACCEPT." },
      { question: "Why normalize?", options: ["PDA -> CFG proof", "Speed", "Code", "None"], correctIndex: 0, correctExplanation: "Theory.", comprehensiveExplanation: "**Correct Answer:** PDA -> CFG proof\n\n**Why:** Makes reverse proof possible." }
    ],
    shortQuestions: [
      { question: "Define Conversion Form.", answer: "Standardized PDA structure." },
      { question: "Rule 1.", answer: "One START, one ACCEPT." },
      { question: "Rule 2.", answer: "START goes to PUSH." },
      { question: "Rule 3.", answer: "READ always goes to POP." },
      { question: "Rule 4.", answer: "ACCEPT reached only with empty stack (conceptually)." },
      { question: "Why POP after READ?", answer: "To synchronize input consumption with stack action." },
      { question: "Joints.", answer: "Key states where path segments begin/end." }
    ],
    longQuestions: [
      { question: "Explain the Structure.", answer: "### Structure\n*   **START** $\\to$ **PUSH** $\\to$ ...\n*   **READ** $\\to$ **POP** $\\to$ ...\n*   **HERE** (Internal) $\\to$ ...\n*   **ACCEPT**.\nThis limits the types of transitions." },
      { question: "Converting arbitrary PDA.", answer: "### Conversion\n1. Unify Accepts.\n2. Add Dummy Pushes/Pops to ensure Read-Pop cycle.\n3. Add Bottom Marker." }
    ]
  },
  // --- LECTURE 41 ---
  {
    id: "lec-41",
    chapterTitle: "Lecture 41: Row Language & Summary Table",
    mcqs: [
      { question: "Summary Table tracks:", options: ["Net stack change", "Input only", "Output only", "States"], correctIndex: 0, correctExplanation: "Pop/Push diff.", comprehensiveExplanation: "**Correct Answer:** Net stack change\n\n**Why:** Maps Path from A to B popping X." },
      { question: "Row Language:", options: ["Set of valid rows", "Regular L", "CFL", "None"], correctIndex: 1, correctExplanation: "Paths.", comprehensiveExplanation: "**Correct Answer:** Regular L\n\n**Why:** Finite State paths." },
      { question: "Net Change 0 means:", options: ["Stack height same", "Empty", "Full", "None"], correctIndex: 0, correctExplanation: "Balanced.", comprehensiveExplanation: "**Correct Answer:** Stack height same\n\n**Why:** Pushed = Popped." },
      { question: "Net Change -1:", options: ["Pop X", "Push X", "No change", "None"], correctIndex: 0, correctExplanation: "One removal.", comprehensiveExplanation: "**Correct Answer:** Pop X\n\n**Why:** Consumed one stack symbol." },
      { question: "Joint to Joint path:", options: ["Unit of grammar", "Word", "Letter", "None"], correctIndex: 0, correctExplanation: "Production.", comprehensiveExplanation: "**Correct Answer:** Unit of grammar\n\n**Why:** Corresponds to Non-Terminal." },
      { question: "Variables in resulting CFG:", options: ["NetPD_Row_Col", "A, B, C", "S", "None"], correctIndex: 0, correctExplanation: "Triples.", comprehensiveExplanation: "**Correct Answer:** NetPD_Row_Col\n\n**Why:** Represent path segments." },
      { question: "Complexity:", options: ["High", "Low", "Zero", "None"], correctIndex: 0, correctExplanation: "Many vars.", comprehensiveExplanation: "**Correct Answer:** High\n\n**Why:** Many combinations." }
    ],
    shortQuestions: [
      { question: "Summary Table.", answer: "Matrix of transitions between Joints." },
      { question: "Row.", answer: "Path segment." },
      { question: "Net Change.", answer: "Push count minus Pop count." },
      { question: "Why Regular?", answer: "Paths on finite graph are Regular." },
      { question: "Goal.", answer: "Map PDA paths to CFG rules." },
      { question: "Non-Terminal meaning.", answer: "Variable deriving string that pops X." },
      { question: "Trip.", answer: "Path starting and ending with stack height change." }
    ],
    longQuestions: [
      { question: "Concept of Row Language.", answer: "### Concept\nWe extract the 'shape' of the PDA's operation. By creating a Regular Expression for the paths between joints, we identify valid sequences of operations." },
      { question: "PDA to CFG mapping.", answer: "### Mapping\n*   Path $A \\to B$ popping $X$ becomes production.\n*   Complex paths broken into segments.\n*   Ensures Grammar generates same strings PDA accepts." }
    ]
  },
  // --- LECTURE 42 ---
  {
    id: "lec-42",
    chapterTitle: "Lecture 42: PDA to CFG Conversion",
    mcqs: [
      { question: "Is every PDA equivalent to a CFG?", options: ["Yes", "No", "Only DPDA", "Only Finite"], correctIndex: 0, correctExplanation: "Theorem.", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** Constructive proof exists." },
      { question: "Non-Terminals form:", options: ["Joint-Stack-Joint", "State", "Letter", "None"], correctIndex: 0, correctExplanation: "Triples.", comprehensiveExplanation: "**Correct Answer:** Joint-Stack-Joint\n\n**Why:** Var $A_{pq}$ means go p to q popping A." },
      { question: "Production type 1:", options: ["Start -> ...", "A -> a", "A -> B", "None"], correctIndex: 0, correctExplanation: "Init.", comprehensiveExplanation: "**Correct Answer:** Start -> ...\n\n**Why:** S -> Start State." },
      { question: "Intermediate production:", options: ["Chain joints", "Delete", "Add", "None"], correctIndex: 0, correctExplanation: "Path concat.", comprehensiveExplanation: "**Correct Answer:** Chain joints\n\n**Why:** Path split." },
      { question: "Base case production:", options: ["Direct Read-Pop", "Loop", "Push", "None"], correctIndex: 0, correctExplanation: "Consume.", comprehensiveExplanation: "**Correct Answer:** Direct Read-Pop\n\n**Why:** Consumes terminal." },
      { question: "Resulting Grammar size:", options: ["Huge", "Small", "One rule", "Zero"], correctIndex: 0, correctExplanation: "Explosion.", comprehensiveExplanation: "**Correct Answer:** Huge\n\n**Why:** States^2 * StackAlphabet." },
      { question: "Proof verifies:", options: ["L(G) = L(PDA)", "L(G) < L(PDA)", "L(G) > L(PDA)", "None"], correctIndex: 0, correctExplanation: "Equality.", comprehensiveExplanation: "**Correct Answer:** L(G) = L(PDA)\n\n**Why:** Exact match." }
    ],
    shortQuestions: [
      { question: "Variable naming.", answer: "$A_{pq}$: Net pop of A from p to q." },
      { question: "Start Rule.", answer: "$S \\to A_{Start,Accept}$." },
      { question: "Split Rule.", answer: "$A_{pr} \\to A_{pq} B_{qr}$." },
      { question: "Terminal Rule.", answer: "$A_{pq} \\to a$." },
      { question: "Simplification.", answer: "Many generated rules are useless (unreachable)." },
      { question: "Significance.", answer: "CFG and PDA are equivalent models." },
      { question: "Can we optimize?", answer: "Yes, delete useless variables." }
    ],
    longQuestions: [
      { question: "Explain Variable $X_{pq}$.", answer: "### Meaning\nRepresents a derivation that:\n1. Starts at state p with X on stack.\n2. Ends at state q.\n3. Removes X from stack (Net change -1).\n4. Stack height never drops below initial." },
      { question: "Algorithm Summary.", answer: "### Summary\n1. Define Vars for all state pairs + stack symbols.\n2. Add $S$ rules.\n3. Add rules for PUSH/POP pairs (matching).\n4. Add rules for chaining (transitive).\n5. Simplify." }
    ]
  },
  // --- LECTURE 43 ---
  {
    id: "lec-43",
    chapterTitle: "Lecture 43: Non-Context-Free Languages",
    mcqs: [
      { question: "Canonical Non-CFL:", options: ["a^n b^n c^n", "a^n b^n", "a*", "ab"], correctIndex: 0, correctExplanation: "3 counts.", comprehensiveExplanation: "**Correct Answer:** a^n b^n c^n\n\n**Why:** PDA has 1 stack, can't match 3 groups." },
      { question: "Pumping Lemma for CFL pumps:", options: ["2 substrings (u, v)", "1 substring", "3 substrings", "None"], correctIndex: 0, correctExplanation: "uvxyz.", comprehensiveExplanation: "**Correct Answer:** 2 substrings (u, v)\n\n**Why:** v and y are pumped." },
      { question: "Decomposition:", options: ["uvxyz", "xyz", "uvw", "ab"], correctIndex: 0, correctExplanation: "5 parts.", comprehensiveExplanation: "**Correct Answer:** uvxyz\n\n**Why:** Standard form." },
      { question: "Condition:", options: ["uv^i xy^i z", "xy^i z", "u^i", "None"], correctIndex: 0, correctExplanation: "Pump 2 parts.", comprehensiveExplanation: "**Correct Answer:** uv^i xy^i z\n\n**Why:** Structure of parse tree." },
      { question: "Intersections of CFLs:", options: ["Not always CFL", "Always CFL", "Regular", "Empty"], correctIndex: 0, correctExplanation: "Not closed.", comprehensiveExplanation: "**Correct Answer:** Not always CFL\n\n**Why:** $a^n b^n c^*$ n $a^* b^n c^n$ = $a^n b^n c^n$." },
      { question: "Complement of CFL:", options: ["Not always CFL", "Always CFL", "Regular", "None"], correctIndex: 0, correctExplanation: "Not closed.", comprehensiveExplanation: "**Correct Answer:** Not always CFL\n\n**Why:** By DeMorgan." },
      { question: "Union of CFLs:", options: ["Always CFL", "Not always", "Regular", "None"], correctIndex: 0, correctExplanation: "Closed.", comprehensiveExplanation: "**Correct Answer:** Always CFL\n\n**Why:** S -> S1 | S2." }
    ],
    shortQuestions: [
      { question: "Example Non-CFL.", answer: "a^n b^n c^n, ww." },
      { question: "CFL Pumping Lemma.", answer: "w = uvxyz, |vy|>0, uv^ixy^iz in L." },
      { question: "Why 2 pumps?", answer: "Parse tree path repetition affects two subtrees." },
      { question: "Closure Properties of CFL.", answer: "Closed: Union, Concat, Star. Not Closed: Intersect, Complement." },
      { question: "Intersection Counterexample.", answer: "{a^n b^n c^m} n {a^m b^n c^n} = {a^n b^n c^n}." },
      { question: "ww is Non-CFL.", answer: "Cross-serial dependency." },
      { question: "Is CFL subset of CS?", answer: "Yes (Context Sensitive)." }
    ],
    longQuestions: [
      { question: "Prove a^n b^n c^n Non-CFL.", answer: "### Proof\n1. Pick $w = a^N b^N c^N$.\n2. Pump $v, y$.\n3. If $v, y$ contain one letter type, counts mismatch.\n4. If $v, y$ straddle boundary, order broken ($a...b...a...$).\n5. Contradiction." },
      { question: "Explain Parse Tree Pumping.", answer: "### Logic\n*   Tall tree (height > variables).\n*   Path repeats variable $A$.\n*   $A$ generates $vAy$.\n*   We can repeat $v...y$ loop." }
    ]
  },
  // --- LECTURE 44 ---
  {
    id: "lec-44",
    chapterTitle: "Lecture 44: Decidability & Parsing",
    mcqs: [
      { question: "Emptiness for CFL:", options: ["Decidable", "Undecidable", "Hard", "Unknown"], correctIndex: 0, correctExplanation: "Reachability.", comprehensiveExplanation: "**Correct Answer:** Decidable\n\n**Why:** Check if S generates terminals." },
      { question: "Finiteness for CFL:", options: ["Decidable", "Undecidable", "Hard", "Unknown"], correctIndex: 0, correctExplanation: "Loop check.", comprehensiveExplanation: "**Correct Answer:** Decidable\n\n**Why:** Check for loops." },
      { question: "Membership (CYK):", options: ["Decidable", "Undecidable", "Hard", "Unknown"], correctIndex: 0, correctExplanation: "Dynamic Prog.", comprehensiveExplanation: "**Correct Answer:** Decidable\n\n**Why:** CYK algorithm O(n^3)." },
      { question: "Equivalence of CFLs:", options: ["Undecidable", "Decidable", "Easy", "None"], correctIndex: 0, correctExplanation: "Hard problem.", comprehensiveExplanation: "**Correct Answer:** Undecidable\n\n**Why:** No algo exists." },
      { question: "Ambiguity checking:", options: ["Undecidable", "Decidable", "Easy", "None"], correctIndex: 0, correctExplanation: "Post.", comprehensiveExplanation: "**Correct Answer:** Undecidable\n\n**Why:** Post Correspondence Problem." },
      { question: "Regularity of CFL:", options: ["Undecidable", "Decidable", "Easy", "None"], correctIndex: 0, correctExplanation: "Hard.", comprehensiveExplanation: "**Correct Answer:** Undecidable\n\n**Why:** Cannot check if L(G) is Regular." },
      { question: "CYK requires:", options: ["CNF", "Regular", "PDA", "None"], correctIndex: 0, correctExplanation: "Normal form.", comprehensiveExplanation: "**Correct Answer:** CNF\n\n**Why:** Binary splitting." }
    ],
    shortQuestions: [
      { question: "Decidable CFL Problems.", answer: "Emptiness, Finiteness, Membership." },
      { question: "Undecidable CFL Problems.", answer: "Equivalence, Ambiguity, Regularity, Intersection Empty." },
      { question: "CYK Algorithm.", answer: "O(n^3) membership test using dynamic programming." },
      { question: "Why Undecidable?", answer: "Reducible to Halting/PCP." },
      { question: "Top-Down Parsing.", answer: "Start S, try to match input." },
      { question: "Bottom-Up Parsing.", answer: "Start input, reduce to S." },
      { question: "Parsing complexity.", answer: "General CFL: Cubic. Deterministic CFL: Linear." }
    ],
    longQuestions: [
      { question: "Explain CYK Logic.", answer: "### CYK\n1. Convert G to CNF.\n2. Build table $T[i,j]$ (substrings $i..j$).\n3. Base: $T[i,i]$ from terminals.\n4. Loop: Combine $T[i,k]$ and $T[k+1,j]$.\n5. Check if $S \\in T[1,n]$." },
      { question: "Decidability Summary.", answer: "### Summary\n| Prob | Reg | CFL |\n|---|---|---|\n| w in L | Y | Y |\n| Empty | Y | Y |\n| Equal | Y | **N** |\n| Ambig | - | **N** |" }
    ]
  },
  // --- LECTURE 45 (Existing) ---
  {
    id: "lec-45",
    chapterTitle: "Lecture 45: Turing Machines",
    mcqs: [
      { question: "What is a Turing Machine (TM)?", options: ["An FA with a Stack", "A general model of computation", "A machine that always halts", "A calculator"], correctIndex: 1, correctExplanation: "It is the most powerful automaton, capable of simulating any algorithm.", comprehensiveExplanation: "**Correct Answer:** A general model of computation\n\n**Why:** Proposed by Alan Turing, it has an infinite tape and can read/write/move in both directions. It defines what is 'computable'." },
      { question: "What happens if a TM enters a HALT state?", options: ["It crashes", "It stops and accepts", "It loops", "It resets"], correctIndex: 1, correctExplanation: "HALT means successful termination.", comprehensiveExplanation: "**Correct Answer:** It stops and accepts\n\n**Why:** Execution terminates immediately. The input is accepted." },
      { question: "The Tape Head of a TM can move:", options: ["Left only", "Right only", "Left and Right", "It cannot move"], correctIndex: 2, correctExplanation: "It has full freedom to move L or R.", comprehensiveExplanation: "**Correct Answer:** Left and Right\n\n**Why:** This random access ability gives TM its power over PDAs (which are LIFO)." },
      { question: "What is a DELETE subprogram?", options: ["Erases tape", "Deletes character and shifts string left", "Deletes state", "Stops machine"], correctIndex: 1, correctExplanation: "It removes a char and closes the gap.", comprehensiveExplanation: "**Correct Answer:** Deletes character and shifts string left\n\n**Why:** To maintain contiguous data, when a char is deleted, the rest of the tape must be shifted left to fill the blank." },
      { question: "What is an INSERT subprogram?", options: ["Overwrites character", "Shifts string right to make space", "Adds state", "None"], correctIndex: 1, correctExplanation: "It creates space for the new character.", comprehensiveExplanation: "**Correct Answer:** Shifts string right to make space\n\n**Why:** To insert without overwriting, we must push all subsequent characters one cell to the right." },
      { question: "Can a TM accept non-CFLs?", options: ["Yes", "No", "Only finite ones", "Only regular ones"], correctIndex: 0, correctExplanation: "TMs accept Recursively Enumerable languages (Type 0).", comprehensiveExplanation: "**Correct Answer:** Yes\n\n**Why:** TMs are more powerful than PDAs. They can accept {a^n b^n c^n}, which is a non-CFL." },
      { question: "What happens if a TM moves Left from the first cell?", options: ["Wraps around", "Crashes", "Stays put", "Halts"], correctIndex: 1, correctExplanation: "Falling off the tape creates a crash.", comprehensiveExplanation: "**Correct Answer:** Crashes\n\n**Why:** The tape is usually defined as semi-infinite (bounded on the left). Moving left from index 1 is an illegal operation." }
    ],
    shortQuestions: [
      { question: "Define Turing Machine components.", answer: "1. Tape (Infinite memory)\n2. Tape Head (Read/Write/Move)\n3. Finite Control (States)\n4. Alphabet (Input Σ, Tape Γ)" },
      { question: "What is the function of the Tape Head?", answer: "It reads the cell under it, writes a new symbol, and moves one step Left (L) or Right (R)." },
      { question: "Why is TM more powerful than PDA?", answer: "Because it has random access memory (Tape). It can revisit data, whereas a PDA loses data once popped." },
      { question: "Explain the DELETE subprogram.", answer: "A routine that deletes the character under the head and shifts all characters to the right of it one step LEFT to close the gap, filling the end with a Blank." },
      { question: "Explain the INSERT subprogram.", answer: "A routine that shifts all characters from the current position one step RIGHT to create a blank space, then writes the new character into that space." },
      { question: "What is the Church-Turing Thesis?", answer: "The hypothesis that any function that can be computed by an algorithm can be computed by a Turing Machine." },
      { question: "Can a TM loop forever?", answer: "Yes. If it never enters a HALT state or crashes, it loops. This corresponds to the Halting Problem." }
    ],
    longQuestions: [
      { question: "Design a Turing Machine algorithm to accept {a^n b^n c^n}.", answer: "### TM for a^n b^n c^n\n\n**Concept:**\nWe need to match equal counts of a, b, and c.\n\n**Algorithm:**\n1.  **Mark a:** Start at left. Replace first 'a' with 'X'.\n2.  **Mark b:** Move right past a's and X's. Find first 'b', replace with 'Y'.\n3.  **Mark c:** Move right past b's and Y's. Find first 'c', replace with 'Z'.\n4.  **Return:** Move left until 'X' is found. Move one step right.\n5.  **Loop:** Repeat steps 1-4. If 'a' exists, repeat.\n6.  **Verify:** If no 'a' left, scan to ensure no extra 'b's or 'c's remain.\n7.  **Accept:** If tape is `XX...YY...ZZ...` (blanks), Accept." },
      { question: "Explain the DELETE subprogram logic in detail.", answer: "### DELETE Subprogram\n**Goal:** Delete char at current head, shift rest Left.\n\n**Steps:**\n1.  **Read:** Read char $C_{current}$ at head.\n2.  **Move Right:** Move head Right. Read $C_{next}$.\n3.  **Move Left:** Move head Left. Write $C_{next}$ (Overwrite original).\n4.  **Move Right:** Move head Right (back to $C_{next}$ position).\n5.  **Loop:** Repeat until Blank ($\\Delta$) is found.\n6.  **Cleanup:** Write $\\Delta$ at the end of the string.\n7.  **Return:** Move head Left repeatedly until it returns to the original deletion spot." }
    ]
  }
];
