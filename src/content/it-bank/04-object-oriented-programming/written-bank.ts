export const written = [
  {
    id: "04-wr-01",
    subtopicSlug: "4-1-oop-features",
    marks: 5,
    question: "Define encapsulation, abstraction, inheritance and polymorphism. Give one mechanism for each.",
    modelAnswer: "Encapsulation bundles state and behavior and controls access using access specifiers. Abstraction exposes essential operations while hiding implementation, for example an interface or abstract class. Inheritance derives a specialized class from a base class. Polymorphism lets one interface select different behavior, through overloading at compile time or virtual overriding at runtime.",
    rubric: [{ criterion: "Accurate encapsulation definition and mechanism", points: 1 }, { criterion: "Accurate abstraction definition and mechanism", points: 1 }, { criterion: "Accurate inheritance definition", points: 1 }, { criterion: "Accurate polymorphism definition", points: 1 }, { criterion: "Distinguishes static and dynamic example", points: 1 }],
  },
  {
    id: "04-wr-02",
    subtopicSlug: "4-2-pointer-and-reference",
    marks: 5,
    question: "Compare C++ pointers and references and distinguish new/delete from malloc/free.",
    modelAnswer: "A pointer stores an address, may be null and reassigned, and needs dereference syntax. A reference must bind to an object and cannot be reseated; it is used with ordinary syntax. new allocates and constructs an object; delete invokes its destructor and releases storage. malloc/free manage raw storage and do not invoke C++ constructors or destructors.",
    rubric: [{ criterion: "Pointer nullability and reassignment", points: 1 }, { criterion: "Reference binding and syntax", points: 1 }, { criterion: "Correct new behavior", points: 1 }, { criterion: "Correct delete behavior", points: 1 }, { criterion: "Correct malloc/free distinction", points: 1 }],
  },
  {
    id: "04-wr-03",
    subtopicSlug: "4-3-output-problems-cpp",
    marks: 10,
    question: "Describe construction and destruction order for a derived C++ object, and explain virtual dispatch and virtual destructors with a short example.",
    modelAnswer: "Construction initializes base subobjects first, then members in declaration order, then executes the derived constructor body. Destruction runs the derived destructor body, destroys members in reverse declaration order, then destroys bases in reverse order. A virtual call through a base pointer invokes the final overrider for the dynamic object type. If a derived object is deleted through a base pointer, the base destructor should be virtual so the derived destructor also runs. Example: Base has virtual ~Base() and virtual show(); Derived overrides show(); Base* p = new Derived; p->show(); delete p; dispatches Derived::show and destroys Derived then Base.",
    rubric: [{ criterion: "Base-before-derived construction", points: 2 }, { criterion: "Member declaration initialization order", points: 1 }, { criterion: "Reverse destruction order", points: 2 }, { criterion: "Explains virtual runtime dispatch", points: 2 }, { criterion: "Explains virtual destructor through base pointer", points: 2 }, { criterion: "Valid illustrative example", points: 1 }],
  },
  {
    id: "04-wr-04",
    subtopicSlug: "4-5-java-programming",
    marks: 10,
    question: "Explain Java's bytecode architecture, compare JDK/JRE/JVM, distinguish checked and unchecked exceptions, and describe synchronized counter updates.",
    modelAnswer: "The Java compiler translates source into class-file bytecode. A compatible JVM loads and executes that bytecode, supporting portability across platforms with compatible runtimes. The JVM is the execution engine; a JRE denotes runtime components, while a JDK adds development tools (modern distributions may not package a separate JRE). Checked exceptions must be caught or declared; unchecked exceptions are RuntimeException/Error families. throw raises an exception, while throws declares propagation. A synchronized increment holds the same object's monitor around the full read-modify-write, preventing lost updates among code using that monitor and providing visibility on lock release/acquisition.",
    rubric: [{ criterion: "Source-to-bytecode compilation", points: 2 }, { criterion: "JVM role", points: 1 }, { criterion: "JRE and JDK distinction", points: 2 }, { criterion: "Checked versus unchecked", points: 2 }, { criterion: "throw versus throws", points: 1 }, { criterion: "Explains synchronized atomicity and visibility", points: 2 }],
  },
];
