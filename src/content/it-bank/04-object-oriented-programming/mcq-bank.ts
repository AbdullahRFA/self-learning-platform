const topics = ["4-1-oop-features", "4-2-pointer-and-reference", "4-3-output-problems-cpp", "4-4-programming-problems-cpp", "4-5-java-programming", "4-6-java-output-programs", "4-7-some-java-programs"] as const;

const bank = [
  [
    ["Which access level permits access only inside the defining C++ class and its friends?", ["public", "protected", "private", "package"], 2, "private restricts direct access to the class and its friends."],
    ["Which C++ inheritance form gives a derived class two direct base classes?", ["Single", "Multiple", "Multilevel", "Hierarchical"], 1, "Multiple inheritance has more than one direct base class."],
    ["What is the main purpose of a pure virtual function?", ["Force a class to be abstract until implemented", "Allocate heap storage", "Make every call static", "Create a friend function"], 0, "A class with an unimplemented pure virtual function is abstract and cannot be instantiated directly."],
    ["Which is compile-time polymorphism in C++?", ["Virtual dispatch", "Function overloading", "Dynamic cast", "Late binding"], 1, "Overload selection is resolved from compile-time argument types."],
    ["A virtual destructor is especially needed when", ["deleting a derived object through a base pointer", "using a static method", "declaring a friend", "overloading a constructor"], 0, "It ensures derived destruction occurs for deletion through a base pointer."],
  ],
  [
    ["Which statement about a C++ pointer is true?", ["It may be null", "It cannot be reassigned", "It must always refer to an object", "It is identical to a reference in syntax"], 0, "A pointer can represent no target with nullptr."],
    ["A C++ reference must be", ["initialized when declared", "deleted manually", "reassigned to another object", "allocated only with new"], 0, "A reference must bind to an object at initialization."],
    ["Which pair invokes a C++ constructor and destructor respectively?", ["malloc / free", "new / delete", "calloc / delete", "new / free"], 1, "new constructs; delete destroys and releases the object storage."],
    ["Which smart pointer expresses exclusive ownership?", ["weak_ptr", "shared_ptr", "unique_ptr", "auto_ptr"], 2, "unique_ptr is the standard exclusive-ownership pointer."],
    ["A weak_ptr is useful because it", ["increases shared ownership count", "observes shared ownership without keeping the object alive", "deletes raw pointers automatically", "can be dereferenced without checking"], 1, "weak_ptr does not contribute to the strong count; lock() checks whether the object remains alive."],
  ],
  [
    ["In C++, which constructor runs first for a derived object?", ["Derived", "Base", "Destructor", "Copy assignment"], 1, "Base subobjects are constructed before the derived part."],
    ["Which destructor runs first at scope exit for a derived object?", ["Base", "Derived", "Both simultaneously", "Neither"], 1, "Destruction reverses construction order."],
    ["A non-virtual function called through a base pointer is selected using the", ["dynamic type only", "static type of the pointer", "heap address", "most derived constructor"], 1, "Non-virtual calls use static type for member selection."],
    ["A default argument for a virtual call is selected based on the", ["dynamic object type", "static type at the call site", "return type", "v-table layout"], 1, "Default arguments are bound statically at the call site."],
    ["A copy constructor initializes", ["an existing object from another object", "a new object from an object of the same class", "a base class only", "a static member"], 1, "A copy constructor creates a new object from a same-class source object."],
  ],
  [
    ["A C++ stream insertion overload commonly has which left operand?", ["std::istream", "std::ostream", "std::string", "std::vector"], 1, "The left operand of << in output is std::ostream, so the overload is typically a non-member."],
    ["A bank account should usually store balance as", ["public mutable data", "private state changed through validated methods", "a global variable", "a friend-only static"], 1, "Encapsulation protects invariants such as nonnegative balance."],
    ["Runtime shape polymorphism is commonly implemented with", ["a virtual area function", "a preprocessor macro", "a global switch only", "a friend constructor"], 0, "A virtual function allows each derived shape to provide its area implementation."],
    ["A function template is instantiated for", ["every possible type at program startup", "types used with compatible operations", "only int", "only classes with virtual methods"], 1, "Templates are instantiated as required for uses, provided operations are valid."],
    ["An equality operator overload should ordinarily return", ["bool", "void*", "std::ostream", "the class's destructor"], 0, "Equality testing communicates true or false via bool."],
  ],
  [
    ["What does the JVM execute?", ["Java source directly", "Java bytecode", "C++ headers", "SQL bytecode only"], 1, "The JVM loads and executes Java class bytecode."],
    ["Which Java text class is mutable and unsynchronized?", ["String", "StringBuilder", "StringBuffer", "Character"], 1, "StringBuilder is mutable and not synchronized."],
    ["Which keyword raises an exception object?", ["throws", "throw", "finally", "catch"], 1, "throw is a statement that raises an exception."],
    ["Which Java construct can define a task separately from a thread?", ["Runnable", "finalize", "StringBuilder", "HashSet"], 0, "Runnable represents work that can be passed to a Thread."],
    ["What does synchronized primarily provide for a shared monitor?", ["Mutual exclusion and visibility ordering", "Automatic deadlock prevention", "Guaranteed fairness", "Parallel execution of the same critical section"], 0, "Monitor locking provides mutual exclusion and happens-before visibility; it does not guarantee fairness or prevent all deadlocks."],
  ],
  [
    ["In Java, String == compares", ["content always", "reference identity", "lexicographic order", "hash values"], 1, "For objects, == compares whether references identify the same object."],
    ["Which String call compares content?", ["same()", "equals()", "compareRef()", "hashCode()"], 1, "String.equals compares character content."],
    ["Instance initializer blocks execute", ["after constructor body", "before constructor body for each object", "once at JVM startup", "only on static methods"], 1, "Instance initializers run during object initialization before the constructor body."],
    ["A covariant return override may return", ["a subtype of the original return type", "any unrelated type", "a different parameter list only", "void in all cases"], 0, "Covariant returns allow a more specific reference return type."],
    ["What normally runs while an exception exits a try statement?", ["finally block", "static block", "constructor only", "default method"], 0, "A finally block normally executes during control leaving the try/catch, absent abrupt VM termination or similar exceptional conditions."],
  ],
  [
    ["A custom checked Java exception should extend", ["Exception", "Error", "Thread", "HashMap"], 0, "Extending Exception (but not RuntimeException) creates a checked exception."],
    ["Why is counter++ unsafe when concurrently unsynchronized?", ["It is a compound read-modify-write", "It allocates a thread", "It changes the class loader", "It is always atomic for int"], 0, "Increment consists of reading, adding, and writing; racing updates may be lost."],
    ["Which Java collection stores unique elements?", ["ArrayList", "HashSet", "StringBuilder", "Thread"], 1, "HashSet represents a set of unique elements."],
    ["Which collection associates keys with values?", ["HashMap", "HashSet", "ArrayList", "Runnable"], 0, "HashMap stores key-value mappings with unique keys."],
    ["For hash-based collections, equal objects must have", ["different hash codes", "the same hash code", "no equals method", "a synchronized constructor"], 1, "The equals/hashCode contract requires equal objects to have equal hash codes."],
  ],
] as const;

export const mcqs = bank.flatMap((questions, topicIndex) =>
  questions.map(([question, options, correctIndex, explanation], questionIndex) => ({
    id: `04-mcq-${String(topicIndex * 5 + questionIndex + 1).padStart(3, "0")}`,
    subtopicSlug: topics[topicIndex]!,
    question,
    options,
    correctIndex,
    explanation,
    difficulty: questionIndex < 2 ? "easy" : questionIndex < 4 ? "medium" : "hard",
  })),
);
