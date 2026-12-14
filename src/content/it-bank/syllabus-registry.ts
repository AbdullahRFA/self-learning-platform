export interface SubtopicMetadata {
  number: number;
  title: string;
  slug: string;
  keywords?: readonly string[];
}

export interface ChapterMetadata {
  number: number;
  title: string;
  slug: string;
  highYield: boolean;
  keywords?: readonly string[];
  subtopics: readonly SubtopicMetadata[];
}

export const syllabusRegistry = [
  {
    number: 1,
    title: "Computer Fundamentals",
    slug: "01-computer-fundamentals",
    highYield: false,
    subtopics: [
      {
        number: 1,
        title: "Computer Generation & Types",
        slug: "1-1-computer-generation-and-types",
      },
      {
        number: 2,
        title: "Central Processing Unit",
        slug: "1-2-central-processing-unit",
      },
      { number: 3, title: "Computer Memory", slug: "1-3-computer-memory" },
      {
        number: 4,
        title: "Computer Hardware Component",
        slug: "1-4-computer-hardware-component",
      },
      { number: 5, title: "Computer Software", slug: "1-5-computer-software" },
      { number: 6, title: "Computer Virus", slug: "1-6-computer-virus" },
      { number: 7, title: "File System", slug: "1-7-file-system" },
      { number: 8, title: "Computer Bus", slug: "1-8-computer-bus" },
      {
        number: 9,
        title: "Computer Keyboard Shortcut Keys",
        slug: "1-9-computer-keyboard-shortcut-keys",
      },
      { number: 10, title: "Microsoft Excel", slug: "1-10-microsoft-excel" },
    ],
  },
  {
    number: 2,
    title: "Computer Organization & Architecture",
    slug: "02-computer-organization-and-architecture",
    highYield: false,
    subtopics: [
      {
        number: 1,
        title: "Computer Architecture",
        slug: "2-1-computer-architecture",
      },
      {
        number: 2,
        title: "Registers in Computer Architecture",
        slug: "2-2-registers-in-computer-architecture",
      },
      { number: 3, title: "Pipelining", slug: "2-3-pipelining" },
      { number: 4, title: "Data Hazards", slug: "2-4-data-hazards" },
      { number: 5, title: "Interrupts", slug: "2-5-interrupts" },
    ],
  },
  {
    number: 3,
    title: "Programming in C / Computer Programming",
    slug: "03-c-programming",
    highYield: true,
    subtopics: [
      { number: 1, title: "Introduction", slug: "3-1-introduction" },
      { number: 2, title: "Keywords", slug: "3-2-keywords" },
      { number: 3, title: "Variable", slug: "3-3-variable" },
      { number: 4, title: "Data types", slug: "3-4-data-types" },
      { number: 5, title: "Operators", slug: "3-5-operators" },
      {
        number: 6,
        title: "Programming Errors",
        slug: "3-6-programming-errors",
      },
      {
        number: 7,
        title: "Conditional Operator in C",
        slug: "3-7-conditional-operator-in-c",
      },
      { number: 8, title: "Parameter passing", slug: "3-8-parameter-passing" },
      { number: 9, title: "Recursion", slug: "3-9-recursion" },
      { number: 10, title: "C Array", slug: "3-10-c-array" },
      {
        number: 11,
        title: "C Output Problems",
        slug: "3-11-c-output-problems",
      },
      { number: 12, title: "Determine Error", slug: "3-12-determine-error" },
      {
        number: 13,
        title: "C Programming Problem & Solve",
        slug: "3-13-c-programming-problem-and-solve",
      },
    ],
  },
  {
    number: 4,
    title: "Object-Oriented Programming (OOP)",
    slug: "04-object-oriented-programming",
    highYield: false,
    subtopics: [
      { number: 1, title: "OOP Features", slug: "4-1-oop-features" },
      {
        number: 2,
        title: "Pointer & Reference",
        slug: "4-2-pointer-and-reference",
      },
      {
        number: 3,
        title: "Output Problems (C++)",
        slug: "4-3-output-problems-cpp",
      },
      {
        number: 4,
        title: "Programming Problems (C++)",
        slug: "4-4-programming-problems-cpp",
      },
      { number: 5, title: "Java Programming", slug: "4-5-java-programming" },
      {
        number: 6,
        title: "Java Output Programs",
        slug: "4-6-java-output-programs",
      },
      {
        number: 7,
        title: "Some Java Programs",
        slug: "4-7-some-java-programs",
      },
    ],
  },
  {
    number: 5,
    title: "Data Structure and Algorithm",
    slug: "05-data-structure-and-algorithm",
    highYield: true,
    keywords: ["DSA", "algorithms", "data structures"],
    subtopics: [
      { number: 1, title: "Data Structure", slug: "5-1-data-structure" },
      { number: 2, title: "Linked List", slug: "5-2-linked-list" },
      { number: 3, title: "Stack & Queue", slug: "5-3-stack-and-queue" },
      { number: 4, title: "Tree", slug: "5-4-tree" },
      {
        number: 5,
        title: "Shortest path algorithms",
        slug: "5-5-shortest-path-algorithms",
        keywords: ["Dijkstra", "Bellman-Ford", "Floyd-Warshall", "graph paths"],
      },
      { number: 6, title: "Graph", slug: "5-6-graph" },
      {
        number: 7,
        title: "Searching & Sorting Technique",
        slug: "5-7-searching-and-sorting-technique",
      },
      {
        number: 8,
        title: "Expression Parsing",
        slug: "5-8-expression-parsing",
      },
      { number: 9, title: "Algorithms", slug: "5-9-algorithms" },
    ],
  },
  {
    number: 6,
    title: "Database Management System / Database Systems",
    slug: "06-database-management-system",
    highYield: true,
    keywords: ["DBMS", "database systems"],
    subtopics: [
      { number: 1, title: "Database", slug: "6-1-database" },
      {
        number: 2,
        title: "Degree of Relationship",
        slug: "6-2-degree-of-relationship",
      },
      {
        number: 3,
        title: "Transaction/ACID property",
        slug: "6-3-transaction-acid-property",
      },
      { number: 4, title: "File Organization", slug: "6-4-file-organization" },
      { number: 5, title: "Database Schema", slug: "6-5-database-schema" },
      { number: 6, title: "ER model", slug: "6-6-er-model" },
      { number: 7, title: "Key Constraints", slug: "6-7-key-constraints" },
      { number: 8, title: "SQL Commands", slug: "6-8-sql-commands" },
      { number: 9, title: "SQL JOIN", slug: "6-9-sql-join" },
      {
        number: 10,
        title: "Normalization",
        slug: "6-10-normalization",
        keywords: ["database normalization", "1NF", "2NF", "3NF", "BCNF"],
      },
      {
        number: 11,
        title: "SQL Logical Operators",
        slug: "6-11-sql-logical-operators",
      },
      {
        number: 12,
        title: "States of Transaction & Deadlock",
        slug: "6-12-states-of-transaction-and-deadlock",
      },
      {
        number: 13,
        title: "Database Security",
        slug: "6-13-database-security",
      },
      {
        number: 14,
        title: "Data Flow Diagram",
        slug: "6-14-data-flow-diagram",
      },
      { number: 15, title: "Cloud Database", slug: "6-15-cloud-database" },
      {
        number: 16,
        title: "SQL Query Analysis",
        slug: "6-16-sql-query-analysis",
      },
    ],
  },
  {
    number: 7,
    title: "Data Communication & Computer Networking",
    slug: "07-data-communication-and-networking",
    highYield: true,
    subtopics: [
      {
        number: 1,
        title: "Data Communication",
        slug: "7-1-data-communication",
      },
      {
        number: 2,
        title: "Digital Transmission",
        slug: "7-2-digital-transmission",
      },
      { number: 3, title: "Line coding", slug: "7-3-line-coding" },
      {
        number: 4,
        title: "Modulation and Demodulation",
        slug: "7-4-modulation-and-demodulation",
      },
      {
        number: 5,
        title: "Analog Transmission",
        slug: "7-5-analog-transmission",
      },
      {
        number: 6,
        title: "Bandwidth Utilization",
        slug: "7-6-bandwidth-utilization",
      },
      {
        number: 7,
        title: "Transmission Media",
        slug: "7-7-transmission-media",
      },
      { number: 8, title: "Switching", slug: "7-8-switching" },
      { number: 9, title: "Topology", slug: "7-9-topology" },
      { number: 10, title: "Computer Network", slug: "7-10-computer-network" },
      {
        number: 11,
        title: "Components of a Computer Network",
        slug: "7-11-components-of-a-computer-network",
      },
      { number: 12, title: "Network Models", slug: "7-12-network-models" },
      {
        number: 13,
        title: "Congestion Control",
        slug: "7-13-congestion-control",
      },
      { number: 14, title: "IP Addressing", slug: "7-14-ip-addressing" },
      {
        number: 15,
        title: "Error Detection and Correction",
        slug: "7-15-error-detection-and-correction",
      },
      { number: 16, title: "Protocols", slug: "7-16-protocols" },
      {
        number: 17,
        title: "Advance Networking (Routing)",
        slug: "7-17-advance-networking-routing",
      },
      {
        number: 18,
        title: "Some Others Topics",
        slug: "7-18-some-others-topics",
      },
      {
        number: 19,
        title: "Basic Networking Command (Cisco)",
        slug: "7-19-basic-networking-command-cisco",
      },
    ],
  },
  {
    number: 8,
    title: "Telecommunication",
    slug: "08-telecommunication",
    highYield: false,
    subtopics: [
      { number: 1, title: "Telecommunication", slug: "8-1-telecommunication" },
      { number: 2, title: "Internal Backbone", slug: "8-2-internal-backbone" },
    ],
  },
  {
    number: 9,
    title: "Operating System",
    slug: "09-operating-system",
    highYield: true,
    subtopics: [
      { number: 1, title: "Operating System", slug: "9-1-operating-system" },
      { number: 2, title: "Process", slug: "9-2-process" },
      { number: 3, title: "Deadlock", slug: "9-3-deadlock" },
      { number: 4, title: "Virtual Memory", slug: "9-4-virtual-memory" },
      { number: 5, title: "Paging", slug: "9-5-paging" },
      { number: 6, title: "RAID Structure", slug: "9-6-raid-structure" },
      {
        number: 7,
        title: "DOS Operating System",
        slug: "9-7-dos-operating-system",
      },
      { number: 8, title: "Disk Scheduling", slug: "9-8-disk-scheduling" },
    ],
  },
  {
    number: 10,
    title: "Basic Linux",
    slug: "10-basic-linux",
    highYield: false,
    subtopics: [
      { number: 1, title: "Linux", slug: "10-1-linux" },
      {
        number: 2,
        title: "Some important Linux Commands",
        slug: "10-2-some-important-linux-commands",
      },
      {
        number: 3,
        title: "Key Board Shortcuts",
        slug: "10-3-key-board-shortcuts",
      },
    ],
  },
  {
    number: 11,
    title: "Digital Electronics / Digital System / Digital Logic Design",
    slug: "11-digital-logic-design",
    highYield: false,
    subtopics: [
      { number: 1, title: "Number System", slug: "11-1-number-system" },
      { number: 2, title: "Binary Codes", slug: "11-2-binary-codes" },
      { number: 3, title: "Boolean Algebra", slug: "11-3-boolean-algebra" },
      { number: 4, title: "Karnaugh Map", slug: "11-4-karnaugh-map" },
      { number: 5, title: "Logic Gates", slug: "11-5-logic-gates" },
      { number: 6, title: "Binary Adder", slug: "11-6-binary-adder" },
      { number: 7, title: "Multiplexer", slug: "11-7-multiplexer" },
      { number: 8, title: "Flip-Flops", slug: "11-8-flip-flops" },
      {
        number: 9,
        title: "Encoder & Decoder",
        slug: "11-9-encoder-and-decoder",
      },
      {
        number: 10,
        title: "Register and Counter",
        slug: "11-10-register-and-counter",
      },
    ],
  },
  {
    number: 12,
    title: "Microprocessor & Assembly Language",
    slug: "12-microprocessor-and-assembly-language",
    highYield: false,
    subtopics: [
      { number: 1, title: "Microprocessor", slug: "12-1-microprocessor" },
      {
        number: 2,
        title: "Microprocessor Classification",
        slug: "12-2-microprocessor-classification",
      },
      {
        number: 3,
        title: "8085 & 8086 Microprocessor",
        slug: "12-3-8085-and-8086-microprocessor",
      },
      { number: 4, title: "Assembly Language", slug: "12-4-assembly-language" },
    ],
  },
  {
    number: 13,
    title: "Software Engineering",
    slug: "13-software-engineering",
    highYield: false,
    subtopics: [
      {
        number: 1,
        title: "Characteristics of Software Engineering",
        slug: "13-1-characteristics-of-software-engineering",
      },
      { number: 2, title: "SDLC Models", slug: "13-2-sdlc-models" },
      {
        number: 3,
        title: "Requirement Engineering",
        slug: "13-3-requirement-engineering",
      },
      { number: 4, title: "Software Testing", slug: "13-4-software-testing" },
      { number: 5, title: "Design Pattern", slug: "13-5-design-pattern" },
      {
        number: 6,
        title: "Some Differences in Software Engineering",
        slug: "13-6-some-differences-in-software-engineering",
      },
    ],
  },
  {
    number: 14,
    title: "Discrete Mathematics",
    slug: "14-discrete-mathematics",
    highYield: false,
    subtopics: [
      { number: 1, title: "Sets", slug: "14-1-sets" },
      {
        number: 2,
        title: "Propositional Logic",
        slug: "14-2-propositional-logic",
      },
    ],
  },
  {
    number: 15,
    title: "Web Technology",
    slug: "15-web-technology",
    highYield: false,
    subtopics: [
      { number: 1, title: "Website", slug: "15-1-website" },
      { number: 2, title: "HTML", slug: "15-2-html" },
      { number: 3, title: "CSS", slug: "15-3-css" },
      { number: 4, title: "JavaScript", slug: "15-4-javascript" },
      { number: 5, title: "jQuery", slug: "15-5-jquery" },
      { number: 6, title: "Ajax & JSON", slug: "15-6-ajax-and-json" },
      { number: 7, title: "ASP.NET", slug: "15-7-asp-net" },
      { number: 8, title: "PHP", slug: "15-8-php" },
    ],
  },
  {
    number: 16,
    title: "Internet of Things (IoT)",
    slug: "16-internet-of-things",
    highYield: false,
    subtopics: [
      { number: 1, title: "IoT", slug: "16-1-iot" },
      { number: 2, title: "Challenges in IoT", slug: "16-2-challenges-in-iot" },
    ],
  },
  {
    number: 17,
    title: "Cyber Security",
    slug: "17-cyber-security",
    highYield: false,
    subtopics: [
      { number: 1, title: "Cyber security", slug: "17-1-cyber-security" },
      {
        number: 2,
        title: "Types of Cyber Attacks",
        slug: "17-2-types-of-cyber-attacks",
      },
      {
        number: 3,
        title: "Types of Cyber Attackers",
        slug: "17-3-types-of-cyber-attackers",
      },
      { number: 4, title: "Digital Signature", slug: "17-4-digital-signature" },
      {
        number: 5,
        title: "Encryption & Decryption",
        slug: "17-5-encryption-and-decryption",
      },
      { number: 6, title: "Algorithms", slug: "17-6-algorithms" },
    ],
  },
  {
    number: 18,
    title: "Cloud Computing",
    slug: "18-cloud-computing",
    highYield: false,
    subtopics: [
      { number: 1, title: "Cloud Computing", slug: "18-1-cloud-computing" },
      { number: 2, title: "Virtualization", slug: "18-2-virtualization" },
      { number: 3, title: "AWS", slug: "18-3-aws" },
    ],
  },
  {
    number: 19,
    title: "Information Security",
    slug: "19-information-security",
    highYield: false,
    subtopics: [
      {
        number: 1,
        title: "Information Security",
        slug: "19-1-information-security",
      },
      { number: 2, title: "Network Attacks", slug: "19-2-network-attacks" },
      {
        number: 3,
        title: "Different types of malwares",
        slug: "19-3-different-types-of-malwares",
      },
      {
        number: 4,
        title: "Network Infrastructure devices",
        slug: "19-4-network-infrastructure-devices",
      },
      { number: 5, title: "Cryptography", slug: "19-5-cryptography" },
    ],
  },
  {
    number: 20,
    title: "Big Data",
    slug: "20-big-data",
    highYield: false,
    subtopics: [
      { number: 1, title: "Big Data", slug: "20-1-big-data" },
      { number: 2, title: "Data Mining", slug: "20-2-data-mining" },
    ],
  },
  {
    number: 21,
    title: "Data Center",
    slug: "21-data-center",
    highYield: false,
    subtopics: [
      { number: 1, title: "Data center", slug: "21-1-data-center" },
      {
        number: 2,
        title: "Virtual Machine (VM)",
        slug: "21-2-virtual-machine-vm",
      },
      { number: 3, title: "Short Questions", slug: "21-3-short-questions" },
    ],
  },
  {
    number: 22,
    title: "Compiler Design",
    slug: "22-compiler-design",
    highYield: false,
    subtopics: [
      { number: 1, title: "Compiler", slug: "22-1-compiler" },
      { number: 2, title: "DFA & NFA", slug: "22-2-dfa-and-nfa" },
      {
        number: 3,
        title: "Context free grammar",
        slug: "22-3-context-free-grammar",
      },
      {
        number: 4,
        title: "Phases of a Compiler",
        slug: "22-4-phases-of-a-compiler",
      },
    ],
  },
  {
    number: 23,
    title: "Automata Theory",
    slug: "23-automata-theory",
    highYield: false,
    subtopics: [
      { number: 1, title: "Automata", slug: "23-1-automata" },
      { number: 2, title: "Parsing", slug: "23-2-parsing" },
      {
        number: 3,
        title: "Unambiguous Grammar",
        slug: "23-3-unambiguous-grammar",
      },
    ],
  },
  {
    number: 24,
    title: "VLSI",
    slug: "24-vlsi",
    highYield: false,
    subtopics: [
      {
        number: 1,
        title: "VLSI (Very Large-Scale Integration)",
        slug: "24-1-vlsi-very-large-scale-integration",
      },
      {
        number: 2,
        title: "Bipolar Junction Transistor",
        slug: "24-2-bipolar-junction-transistor",
      },
    ],
  },
  {
    number: 25,
    title: "Artificial Intelligence",
    slug: "25-artificial-intelligence",
    highYield: false,
    subtopics: [
      {
        number: 1,
        title: "Artificial Intelligence",
        slug: "25-1-artificial-intelligence",
      },
      { number: 2, title: "Neural Network", slug: "25-2-neural-network" },
      { number: 3, title: "Turing Test", slug: "25-3-turing-test" },
      {
        number: 4,
        title: "Agent and Environment",
        slug: "25-4-agent-and-environment",
      },
    ],
  },
  {
    number: 26,
    title: "E-Commerce & Digital Marketing",
    slug: "26-e-commerce-and-digital-marketing",
    highYield: false,
    subtopics: [
      { number: 1, title: "E-Commerce", slug: "26-1-e-commerce" },
      {
        number: 2,
        title: "Electronic Data Interchange (EDI)",
        slug: "26-2-electronic-data-interchange-edi",
      },
    ],
  },
  {
    number: 27,
    title: "Circuit Analysis",
    slug: "27-circuit-analysis",
    highYield: false,
    subtopics: [
      { number: 1, title: "Circuit", slug: "27-1-circuit" },
      { number: 2, title: "Transistor", slug: "27-2-transistor" },
      { number: 3, title: "Current", slug: "27-3-current" },
    ],
  },
  {
    number: 28,
    title: "Miscellaneous",
    slug: "28-miscellaneous",
    highYield: false,
    subtopics: [
      { number: 1, title: "Data Science", slug: "28-1-data-science" },
      {
        number: 2,
        title: "Data Mining & Blockchain and Bitcoin",
        slug: "28-2-data-mining-and-blockchain-and-bitcoin",
      },
    ],
  },
  {
    number: 29,
    title: "ICT in Banking Sector",
    slug: "29-ict-in-banking-sector",
    highYield: false,
    subtopics: [
      { number: 1, title: "Introduction", slug: "29-1-introduction" },
      { number: 2, title: "ATM Card", slug: "29-2-atm-card" },
      { number: 3, title: "Bitcoin", slug: "29-3-bitcoin" },
      {
        number: 4,
        title: "Switching Software",
        slug: "29-4-switching-software",
      },
      { number: 5, title: "Agent Banking", slug: "29-5-agent-banking" },
    ],
  },
  {
    number: 30,
    title: "Numerical Analysis",
    slug: "30-numerical-analysis",
    highYield: false,
    subtopics: [
      {
        number: 1,
        title: "Common Numerical Methods",
        slug: "30-1-common-numerical-methods",
      },
    ],
  },
] as const satisfies readonly ChapterMetadata[];

export type ChapterSlug = (typeof syllabusRegistry)[number]["slug"];

export type SubtopicReference = {
  chapterSlug: ChapterSlug;
  subtopic: SubtopicMetadata;
};

const orderedSubtopics: readonly SubtopicReference[] = syllabusRegistry.flatMap(
  (chapter) =>
    chapter.subtopics.map((subtopic) => ({
      chapterSlug: chapter.slug,
      subtopic,
    })),
);

export function getChapter(slug: string) {
  return syllabusRegistry.find((chapter) => chapter.slug === slug);
}

export function getSubtopic(chapterSlug: string, subtopicSlug: string) {
  return getChapter(chapterSlug)?.subtopics.find(
    (subtopic) => subtopic.slug === subtopicSlug,
  );
}

function getSubtopicIndex(chapterSlug: string, subtopicSlug: string) {
  return orderedSubtopics.findIndex(
    (entry) =>
      entry.chapterSlug === chapterSlug && entry.subtopic.slug === subtopicSlug,
  );
}

export function getPreviousSubtopic(chapterSlug: string, subtopicSlug: string) {
  const index = getSubtopicIndex(chapterSlug, subtopicSlug);
  return index > 0 ? orderedSubtopics[index - 1] : undefined;
}

export function getNextSubtopic(chapterSlug: string, subtopicSlug: string) {
  const index = getSubtopicIndex(chapterSlug, subtopicSlug);
  return index >= 0 ? orderedSubtopics[index + 1] : undefined;
}
