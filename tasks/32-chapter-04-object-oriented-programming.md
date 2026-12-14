# Task 32 — Chapter 04: Object-Oriented Programming (OOP)

**Branch:** `feature/32-chapter-04-object-oriented-programming`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `31-chapter-02-computer-organization-and-architecture` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/04-object-oriented-programming/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** class hierarchy and virtual dispatch; pointer and reference memory view; object construction and destruction order
**Worked example types:** C++ and Java output problems; inheritance, overloading, overriding; standard Java and C++ programs
**Accuracy rules:** Compile and run every C++ and Java snippet. State the language version where behaviour differs.

**Question banks**
- MCQs: at least 35, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (4.1 to 4.7)

### 4.1 OOP Features
File: `4-1-oop-features.tsx`
* **Core Pillars of OOP:**
  * **Encapsulation:** Data hiding using access specifiers (`private`, `protected`, `public`), getters/setters.
  * **Abstraction:** Hiding implementation details using Abstract Classes and Interfaces.
  * **Inheritance:** Single, Multilevel, Multiple, Hierarchical, and Hybrid inheritance; The Diamond Problem and Virtual Inheritance.
  * **Polymorphism:** Compile-time/Static (Function & Operator Overloading) vs. Runtime/Dynamic (Method Overriding, Virtual Functions, V-Table & V-Ptr).
* **Class & Object Essentials:** Constructors (Default, Parameterized, Copy Constructor - Shallow vs. Deep Copy), Destructors (Virtual Destructors), `this` pointer, `static` data members & member functions, and `friend` functions/classes.

### 4.2 Pointer & Reference
File: `4-2-pointer-and-reference.tsx`
* **Pointers vs. References in C++:** Nullability, reassignment, memory address behavior, and syntax differences.
* **Dynamic Memory in C++:** `new` and `delete` operators vs. `malloc()` and `free()` (constructor/destructor invocation).
* **Smart Pointers (Modern C++):** `unique_ptr`, `shared_ptr`, and `weak_ptr` concepts.

### 4.3 Output Problems (C++)
File: `4-3-output-problems-cpp.tsx`
* **C++ Specific Output Scenarios:** Constructor and Destructor execution order in inheritance hierarchies, Virtual vs. Non-virtual function dispatch via base class pointers, Copy constructor invocation, and Default function arguments.

### 4.4 Programming Problems (C++)
File: `4-4-programming-problems-cpp.tsx`
* **OOP Design & Implementation Tasks:** Operator overloading (`+`, `==`, `<<`), Bank Account class simulation (Deposit, Withdraw, Balance inquiry with encapsulation), Shape area calculation using runtime polymorphism, and Function templates.

### 4.5 Java Programming
File: `4-5-java-programming.tsx`
* **Java Architecture:** JDK vs. JRE vs. JVM, Bytecode, Platform independence ("Write Once, Run Anywhere"), and Garbage Collection.
* **Core Java Concepts:** `final`, `finally`, and `finalize()`; `String` (String Constant Pool, immutability) vs. `StringBuilder` vs. `StringBuffer`; `super` and `this` keywords; Static blocks.
* **Interfaces & Abstract Classes:** Multiple inheritance via Interfaces, `default` and `static` methods in Java 8+ interfaces.
* **Exception Handling & Multithreading:** Checked vs. Unchecked exceptions (`try-catch-finally`, `throw` vs. `throws`), Thread lifecycle, `Runnable` vs. `Thread`, and `synchronized` keyword.

### 4.6 Java Output Programs
File: `4-6-java-output-programs.tsx`
* **Java Output Traps:** String pool reference comparison (`==` vs. `.equals()`), Static vs. Instance initialization block order, Method overriding with covariant return types, and Exception propagation in `try-catch-finally`.

### 4.7 Some Java Programs
File: `4-7-some-java-programs.tsx`
* **Standard Java Written Problems:** Custom Exception creation, Multithreaded producer-consumer or counter synchronization, Java Collections (`ArrayList`, `HashMap`, `HashSet`) manipulation, and Interface implementation.

## Commit plan (minimum)
1. `feat(ch04): add 4.1 oop features lesson`
2. `feat(ch04): add 4.2 pointer & reference lesson`
3. `feat(ch04): add 4.3 output problems (c++) lesson`
4. `feat(ch04): add 4.4 programming problems (c++) lesson`
5. `feat(ch04): add 4.5 java programming lesson`
6. `feat(ch04): add 4.6 java output programs lesson`
7. `feat(ch04): add 4.7 some java programs lesson`
8. `feat(ch04): add MCQ bank`
9. `feat(ch04): add written questions and rubrics`
10. `test(ch04): verify visualizer logic and register lessons`

## Done when
- [ ] All 7 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `33-chapter-08-telecommunication`
