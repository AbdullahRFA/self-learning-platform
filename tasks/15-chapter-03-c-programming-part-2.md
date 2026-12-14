# Task 15 — Chapter 03: Programming in C / Computer Programming (part 2 of 2)

**Branch:** `feature/15-chapter-03-c-programming-part-2`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `14-chapter-03-c-programming-part-1` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/03-c-programming/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

The chapter folder already exists from earlier parts. Extend `index.ts` and the banks; never change existing question IDs. This is the last part: set `contentComplete: true`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** call stack for recursion and parameter passing; variable scope and lifetime viewer; array and memory address view; step-through code tracer
**Worked example types:** output tracing with static variables, pointers, operator precedence and recursion; determine-the-error problems; classic coding problems with dry runs
**Accuracy rules:** Compile and run every C snippet and confirm its output. Mark undefined or implementation-defined behaviour instead of giving one "correct" output.

**Question banks**
- MCQs: at least 30 new ones in this part (5 per sub-topic); the whole chapter needs at least 65
- Written: at least 2 new questions in this part; the whole chapter needs at least two 5-mark and two 10-mark
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (3.8 to 3.13)

### 3.8 Parameter passing
File: `3-8-parameter-passing.tsx`
* **Function Mechanics:** Function declaration (prototype), definition, call stack frame, and Activation Record.
* **Call by Value vs. Call by Reference (Pointers):** Memory modifications, swapping two numbers with/without a third variable, and passing arrays/structures to functions.

### 3.9 Recursion
File: `3-9-recursion.tsx`
* **Recursion Fundamentals:** Base case, Recursive case, Call Stack trace, and Stack Overflow.
* **Types of Recursion:** Direct, Indirect, Tail Recursion (optimization), and Tree Recursion.
* **Classic Recursive Problems:** Factorial, Fibonacci series, GCD (Euclidean algorithm), Tower of Hanoi ($2^n - 1$ moves), and Binary Search.

### 3.10 C Array
File: `3-10-c-array.tsx`
* **1D & 2D Arrays:** Contiguous memory allocation, Address calculation formulas (Row-Major vs. Column-Major order), and Array initialization rules.
* **Pointers & Arrays:** Array decay to pointer, `arr[i]` vs. `*(arr + i)` vs. `i[arr]`, Pointer arithmetic, and Dynamic Memory Allocation (`malloc()`, `calloc()`, `realloc()`, `free()`, Memory leaks, Dangling & Wild pointers).
* **String Handling:** Null-terminated character arrays (`\0`), `strlen()`, `strcpy()`, `strcat()`, `strcmp()`, and buffer overflow risks.

### 3.11 C Output Problems
File: `3-11-c-output-problems.tsx`
* **High-Frequency Exam Traps:** Pre/post-increment inside `printf()`, `static` variable counters inside loops/functions, short-circuit logical expressions, pointer dereferencing (`*p++` vs. `(*p)++`), and bitwise shift operations.

### 3.12 Determine Error
File: `3-12-determine-error.tsx`
* **Code Debugging Checklist:** Modifying `const` variables, missing `break` or invalid `case` labels, uninitialized pointers/dereferencing `NULL`, array out-of-bounds, and returning address of a local variable.

### 3.13 C Programming Problem & Solve
File: `3-13-c-programming-problem-and-solve.tsx`
* **Must-Practice Written Coding Problems:**
  * Number theory: Prime check, Armstrong number, Palindrome number, Strong/Perfect number, LCM & GCD, Fibonacci sequence.
  * Pattern printing: Pyramid, Diamond, Floyd's triangle, Pascal's triangle.
  * Array & Matrix: Second largest element, Array rotation, Matrix multiplication, Transpose, Trace/Diagonal sum.
  * String manipulation: String reversal without library functions, Palindrome check, Vowel/Consonant frequency count.

## Commit plan (minimum)
1. `feat(ch03): add 3.8 parameter passing lesson`
2. `feat(ch03): add 3.9 recursion lesson`
3. `feat(ch03): add 3.10 c array lesson`
4. `feat(ch03): add 3.11 c output problems lesson`
5. `feat(ch03): add 3.12 determine error lesson`
6. `feat(ch03): add 3.13 c programming problem & solve lesson`
7. `feat(ch03): add MCQ bank`
8. `feat(ch03): add written questions and rubrics`
9. `test(ch03): verify visualizer logic and register lessons`

## Done when
- [ ] All 6 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `16-chapter-05-data-structure-and-algorithm-part-1`
