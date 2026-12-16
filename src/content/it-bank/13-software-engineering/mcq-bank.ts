export const mcqs = [
  {
    id: "13-mcq-001",
    subtopicSlug: "13-1-characteristics-of-software-engineering",
    question:
      "Which statement best explains why software does not have hardware-style wear-out?",
    options: [
      "Software has no physical components that wear with age",
      "Software cannot contain defects",
      "Software never changes after release",
      "Software failures are impossible",
    ],
    correctIndex: 0,
    explanation:
      "Software may fail because of defects or changed environments, but it does not physically wear like hardware.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-002",
    subtopicSlug: "13-1-characteristics-of-software-engineering",
    question:
      "A system shall complete 95% of balance requests within two seconds. This is primarily a:",
    options: [
      "Non-functional performance requirement",
      "Functional requirement",
      "Use case actor",
      "Hardware specification",
    ],
    correctIndex: 0,
    explanation:
      "The requirement sets a measurable quality constraint on response time.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-003",
    subtopicSlug: "13-1-characteristics-of-software-engineering",
    question: "Which pair is a widely recommended modular design goal?",
    options: [
      "High cohesion and low coupling",
      "Low cohesion and high coupling",
      "Low cohesion and low coupling",
      "High coupling and high duplication",
    ],
    correctIndex: 0,
    explanation:
      "Related responsibilities belong together, while unnecessary dependencies between modules are reduced.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-004",
    subtopicSlug: "13-1-characteristics-of-software-engineering",
    question:
      "Which property describes the proportion of time a service is usable?",
    options: ["Availability", "Maintainability", "Scalability", "Portability"],
    correctIndex: 0,
    explanation:
      "Availability concerns whether a service is operational when needed, often expressed as a proportion of time.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-005",
    subtopicSlug: "13-1-characteristics-of-software-engineering",
    question: "The software crisis chiefly refers to difficulty in:",
    options: [
      "Delivering complex software within constraints while meeting quality and user needs",
      "Manufacturing semiconductor wafers",
      "Writing all software in assembly language",
      "Eliminating the need for maintenance",
    ],
    correctIndex: 0,
    explanation:
      "The term captures recurring cost, schedule, quality and requirements challenges in software projects.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-006",
    subtopicSlug: "13-2-sdlc-models",
    question:
      "Which model explicitly emphasizes risk analysis in repeated cycles?",
    options: ["Spiral", "Waterfall", "Big-bang integration", "V-model"],
    correctIndex: 0,
    explanation:
      "Spiral development organizes cycles around objectives, risk analysis, development/validation and planning.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-007",
    subtopicSlug: "13-2-sdlc-models",
    question:
      "What is a key distinction between incremental and iterative development?",
    options: [
      "Incremental adds usable slices; iterative revisits and refines a solution",
      "Incremental means no testing; iterative means no requirements",
      "They are exact synonyms in every context",
      "Iterative requires a single final delivery",
    ],
    correctIndex: 0,
    explanation:
      "The terms describe different dimensions and can be combined in one project.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-008",
    subtopicSlug: "13-2-sdlc-models",
    question:
      "Which Scrum artifact contains the work selected and plan for a Sprint?",
    options: [
      "Sprint Backlog",
      "Product Backlog",
      "Release note",
      "Use case model",
    ],
    correctIndex: 0,
    explanation:
      "The Sprint Backlog is the Sprint Goal, selected Product Backlog items and delivery plan.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-009",
    subtopicSlug: "13-2-sdlc-models",
    question:
      "Which approach is known for visualizing workflow and limiting work in progress?",
    options: ["Kanban", "Waterfall", "V-model", "Prototyping"],
    correctIndex: 0,
    explanation:
      "Kanban manages flow visually and commonly uses explicit work-in-progress limits.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-010",
    subtopicSlug: "13-2-sdlc-models",
    question: "Which statement about the Scrum Master is most accurate?",
    options: [
      "The role supports Scrum effectiveness and helps address impediments",
      "The role alone assigns every task and owns all product value decisions",
      "The role is the same as the customer",
      "The role approves every line of code",
    ],
    correctIndex: 0,
    explanation:
      "The Scrum Master serves the team and organization in effective Scrum use; the Product Owner is accountable for product value and backlog ordering.",
    difficulty: "hard",
  },
  {
    id: "13-mcq-011",
    subtopicSlug: "13-3-requirement-engineering",
    question:
      "Which activity evaluates technical, economic, legal, operational and schedule viability?",
    options: [
      "Feasibility study",
      "Regression test",
      "Deployment",
      "Code inspection",
    ],
    correctIndex: 0,
    explanation:
      "A feasibility study evaluates whether the proposed system is viable under important constraints.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-012",
    subtopicSlug: "13-3-requirement-engineering",
    question: "JAD is best described as:",
    options: [
      "A structured collaborative workshop for eliciting and resolving requirements",
      "A white-box coverage measure",
      "A database replication method",
      "A deployment diagram",
    ],
    correctIndex: 0,
    explanation:
      "Joint Application Development sessions bring stakeholders and facilitators together to develop requirements.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-013",
    subtopicSlug: "13-3-requirement-engineering",
    question: "What is a principal purpose of an SRS?",
    options: [
      "Document software requirements, interfaces and constraints",
      "Store executable machine code",
      "Replace stakeholder validation",
      "Describe only user-interface colors",
    ],
    correctIndex: 0,
    explanation:
      "An SRS records requirements in a form that supports communication, design and verification.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-014",
    subtopicSlug: "13-3-requirement-engineering",
    question: "In a use case model, an actor is:",
    options: [
      "An external role or system interacting with the system",
      "A private method inside a class",
      "A database row",
      "A test coverage percentage",
    ],
    correctIndex: 0,
    explanation:
      "Actors represent external roles or systems that interact with the system under consideration.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-015",
    subtopicSlug: "13-3-requirement-engineering",
    question: "Which is a useful requirement validation criterion?",
    options: [
      "Verifiable under stated conditions",
      "Guaranteed to be code-free",
      "Written only as a diagram",
      "Independent of stakeholder needs",
    ],
    correctIndex: 0,
    explanation:
      "Requirements should be checkable against explicit conditions as well as clear, consistent and feasible.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-016",
    subtopicSlug: "13-4-software-testing",
    question: "Static testing is performed by:",
    options: [
      "Examining work products without executing the software",
      "Executing every possible program path",
      "Running only acceptance tests",
      "Deploying the software to production",
    ],
    correctIndex: 0,
    explanation:
      "Reviews and static analysis inspect artifacts without running the program.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-017",
    subtopicSlug: "13-4-software-testing",
    question:
      "Which integration strategy begins with low-level modules and uses drivers?",
    options: ["Bottom-up", "Top-down", "Big-bang", "Acceptance"],
    correctIndex: 0,
    explanation:
      "Bottom-up integration combines lower-level components first; drivers call components that lack higher-level callers.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-018",
    subtopicSlug: "13-4-software-testing",
    question:
      "For an accepted integer range 10 through 50 inclusive, which set best targets boundary values?",
    options: [
      "9, 10, 11, 49, 50, 51",
      "10, 20, 30, 40",
      "0, 100, 200",
      "15, 25, 35",
    ],
    correctIndex: 0,
    explanation:
      "Boundary value analysis samples at and just around lower and upper limits.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-019",
    subtopicSlug: "13-4-software-testing",
    question: "A control-flow graph has E=10, N=8, P=1. What is V(G)?",
    options: ["4", "2", "10", "19"],
    correctIndex: 0,
    explanation: "V(G)=E−N+2P=10−8+2=4.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-020",
    subtopicSlug: "13-4-software-testing",
    question:
      "Which technique uses combinations of conditions and resulting actions?",
    options: [
      "Decision table testing",
      "Statement coverage",
      "Equivalence partitioning",
      "Smoke testing",
    ],
    correctIndex: 0,
    explanation:
      "Decision tables systematically map condition combinations to actions.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-021",
    subtopicSlug: "13-5-design-pattern",
    question: "Which UML diagram is structural?",
    options: [
      "Component diagram",
      "Sequence diagram",
      "Activity diagram",
      "Use case diagram",
    ],
    correctIndex: 0,
    explanation:
      "Component diagrams show static software components and their relationships.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-022",
    subtopicSlug: "13-5-design-pattern",
    question:
      "Which pattern translates one interface into another expected by a client?",
    options: ["Adapter", "Observer", "Builder", "Command"],
    correctIndex: 0,
    explanation:
      "Adapter wraps an existing interface and translates calls to a target interface.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-023",
    subtopicSlug: "13-5-design-pattern",
    question:
      "Which pattern adds behavior by wrapping an object that follows the same interface?",
    options: ["Decorator", "Factory Method", "Strategy", "MVC"],
    correctIndex: 0,
    explanation:
      "Decorator composes wrappers to add responsibilities while preserving the component interface.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-024",
    subtopicSlug: "13-5-design-pattern",
    question:
      "Which pattern encapsulates interchangeable algorithms behind a common interface?",
    options: ["Strategy", "Singleton", "Facade", "Abstract Factory"],
    correctIndex: 0,
    explanation:
      "Strategy lets a context use alternative algorithm implementations through a common contract.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-025",
    subtopicSlug: "13-5-design-pattern",
    question: "MVC is best categorized as:",
    options: [
      "An architectural pattern separating model, view and controller responsibilities",
      "A UML structural diagram",
      "A GoF creational pattern",
      "A testing coverage metric",
    ],
    correctIndex: 0,
    explanation:
      "MVC separates domain state, presentation and input/control responsibilities and is generally treated as an architectural pattern.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-026",
    subtopicSlug: "13-6-some-differences-in-software-engineering",
    question: "Verification primarily checks whether:",
    options: [
      "A work product conforms to specified requirements",
      "The product physically wears out",
      "Every user likes the interface",
      "The project uses Agile",
    ],
    correctIndex: 0,
    explanation:
      "Verification compares work products with specified requirements; validation assesses fitness for stakeholder needs.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-027",
    subtopicSlug: "13-6-some-differences-in-software-engineering",
    question:
      "Which testing is typically performed by selected users in a real-use environment?",
    options: [
      "Beta testing",
      "Unit testing",
      "Code inspection",
      "Top-down integration",
    ],
    correctIndex: 0,
    explanation:
      "Beta testing commonly gathers field feedback from selected users in their environment.",
    difficulty: "easy",
  },
  {
    id: "13-mcq-028",
    subtopicSlug: "13-6-some-differences-in-software-engineering",
    question: "Black-box test cases are primarily derived from:",
    options: [
      "Specified behavior and input/output conditions",
      "Internal control-flow branches only",
      "Memory addresses",
      "Compiler optimization settings",
    ],
    correctIndex: 0,
    explanation:
      "Black-box testing bases cases on externally specified behavior, not internal implementation structure.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-029",
    subtopicSlug: "13-6-some-differences-in-software-engineering",
    question:
      "A broad, shallow check that a new build is stable enough for further tests is commonly called:",
    options: [
      "Smoke testing",
      "Sanity testing",
      "Path testing",
      "Alpha testing",
    ],
    correctIndex: 0,
    explanation:
      "Smoke testing is commonly a broad build-stability check before deeper testing.",
    difficulty: "medium",
  },
  {
    id: "13-mcq-030",
    subtopicSlug: "13-6-some-differences-in-software-engineering",
    question: "Which statement about Agile and Waterfall is most accurate?",
    options: [
      "They emphasize different planning and feedback patterns; neither label guarantees project success",
      "Agile means no documentation or testing",
      "Waterfall can never accept feedback",
      "Agile is always best for every project",
    ],
    correctIndex: 0,
    explanation:
      "These are broad process approaches; outcomes depend on context and execution rather than slogans.",
    difficulty: "hard",
  },
];
