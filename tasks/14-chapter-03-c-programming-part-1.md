# Task 14 — Chapter 03: Programming in C / Computer Programming (part 1 of 2)

**Branch:** `feature/14-chapter-03-c-programming-part-1`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `13-global-search` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/03-c-programming/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

This chapter is split. Create the chapter folder, `index.ts` (with `contentComplete: false`), both banks and the loader entry now.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** call stack for recursion and parameter passing; variable scope and lifetime viewer; array and memory address view; step-through code tracer
**Worked example types:** output tracing with static variables, pointers, operator precedence and recursion; determine-the-error problems; classic coding problems with dry runs
**Accuracy rules:** Compile and run every C snippet and confirm its output. Mark undefined or implementation-defined behaviour instead of giving one "correct" output.

**Question banks**
- MCQs: at least 35 new ones in this part (5 per sub-topic)
- Written: at least 2 new questions in this part
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (3.1 to 3.7)

### 3.1 Introduction
File: `3-1-introduction.tsx`
* **Structure of a C Program:** Preprocessor directives (`#include`, `#define`), Global declarations, `main()` function, and Compilation stages (Preprocessing $\rightarrow$ Compilation $\rightarrow$ Assembly $\rightarrow$ Linking).
* **Formatted & Unformatted I/O:** `printf()`, `scanf()` format specifiers (`%d`, `%f`, `%c`, `%s`, `%p`, `%u`), return values of `printf`/`scanf`, `getchar()`, `putchar()`, and `fgets()`.

### 3.2 Keywords
File: `3-2-keywords.tsx`
* **32 ANSI C Keywords:** Categorization into Data types, Control flow, Storage classes, and User-defined types.
* **Special Purpose Keywords:** `const`, `volatile` (hardware/embedded relevance), `typedef`, `sizeof` (compile-time operator), and `return`.

### 3.3 Variable
File: `3-3-variable.tsx`
* **Identifier Rules & Scope:** Local vs. Global variables, Block scope, Function scope, and Variable shadowing.
* **Storage Classes (Crucial for Output Tracing):** `auto`, `static` (persistence across function calls), `extern` (multi-file linkage), and `register` — default values, storage location, scope, and lifetime.

### 3.4 Data types
File: `3-4-data-types.tsx`
* **Primitive Data Types & Modifiers:** `int`, `char`, `float`, `double`, `void`; `signed`, `unsigned`, `short`, `long` — memory sizes (16-bit vs. 32/64-bit) and value ranges ($-2^{n-1}$ to $2^{n-1}-1$).
* **Type Conversion:** Implicit Type Promotion (Integer promotion rules) vs. Explicit Type Casting, and Integer Overflow/Underflow behavior.
* **User-Defined Types:** `struct` (Structure padding & memory alignment), `union` (shared memory allocation), and `enum`.

### 3.5 Operators
File: `3-5-operators.tsx`
* **Operator Categories:** Arithmetic, Relational, Logical (Short-circuit evaluation in `&&` and `||`), Bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`), Assignment, and Increment/Decrement (`++i` vs. `i++`).
* **Operator Precedence & Associativity:** Evaluating complex expressions without parentheses (frequent MCQ & written trap).

### 3.6 Programming Errors
File: `3-6-programming-errors.tsx`
* **Error Classifications:** Syntax Errors (Compile-time), Semantic Errors, Linker Errors (undefined reference), Runtime Errors (Division by zero, Segmentation fault, Stack overflow), and Logical Errors.

### 3.7 Conditional Operator in C
File: `3-7-conditional-operator-in-c.tsx`
* **Decision Control Structures:** `if`, `if-else`, `else-if` ladder, dangling `else` problem, and `switch-case` (fall-through behavior, valid expression types).
* **Ternary Operator (`? :`):** Nested ternary expressions and converting `if-else` blocks into concise ternary statements.
* **Looping & Jump Statements:** `for`, `while`, `do-while` (entry vs. exit controlled), `break`, `continue`, and `goto`.

## Commit plan (minimum)
1. `feat(ch03): add 3.1 introduction lesson`
2. `feat(ch03): add 3.2 keywords lesson`
3. `feat(ch03): add 3.3 variable lesson`
4. `feat(ch03): add 3.4 data types lesson`
5. `feat(ch03): add 3.5 operators lesson`
6. `feat(ch03): add 3.6 programming errors lesson`
7. `feat(ch03): add 3.7 conditional operator in c lesson`
8. `feat(ch03): add MCQ bank`
9. `feat(ch03): add written questions and rubrics`
10. `test(ch03): verify visualizer logic and register lessons`

## Done when
- [ ] All 7 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `15-chapter-03-c-programming-part-2`
