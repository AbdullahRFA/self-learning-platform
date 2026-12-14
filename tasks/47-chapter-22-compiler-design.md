# Task 47 — Chapter 22: Compiler Design

**Branch:** `feature/47-chapter-22-compiler-design`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `46-chapter-21-data-center` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/22-compiler-design/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** compiler phases with a sample statement moving through them; DFA/NFA simulator
**Worked example types:** regular expression to NFA/DFA; context-free grammar derivations; three-address code
**Accuracy rules:** Unit-test the automaton simulator. Cross-link chapter 23 rather than repeating it.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (22.1 to 22.4)

### 22.1 Compiler
File: `22-1-compiler.tsx`
* **Language Processing System:** Source Code $\rightarrow$ Preprocessor $\rightarrow$ Compiler $\rightarrow$ Assembler $\rightarrow$ Linker/Loader $\rightarrow$ Target Machine Code; Single-pass vs. Multi-pass compilers, Cross-compiler, and Bootstrapping.

### 22.2 DFA & NFA
File: `22-2-dfa-and-nfa.tsx`
* **Finite Automata Comparison:** Deterministic Finite Automata (DFA) vs. Non-Deterministic Finite Automata (NFA) — transition functions, $\epsilon$-transitions, Subset Construction (NFA to DFA conversion), and DFA minimization.

### 22.3 Context free grammar
File: `22-3-context-free-grammar.tsx`
* **CFG & Derivations:** 4-tuple $(V, \Sigma, R, S)$, Leftmost Derivation (LMD), Rightmost Derivation (RMD), Parse Trees, Ambiguous Grammar, Left Recursion elimination, and Left Factoring.

### 22.4 Phases of a Compiler
File: `22-4-phases-of-a-compiler.tsx`
* **6 Phases of Compilation (Front-End vs. Back-End):**
  1. **Lexical Analysis:** Tokens, Lexemes, Patterns, Regular Expressions.
  2. **Syntax Analysis (Parser):** Context-Free Grammar, Parse Tree / Abstract Syntax Tree (AST).
  3. **Semantic Analysis:** Type checking, Scope resolution, Annotated Parse Tree.
  4. **Intermediate Code Generation:** Three-Address Code (TAC).
  5. **Code Optimization:** Dead code elimination, Constant folding, Loop unrolling.
  6. **Target Code Generation:** Register allocation & Machine instructions; Symbol Table & Error Handler across all phases.

## Commit plan (minimum)
1. `feat(ch22): add 22.1 compiler lesson`
2. `feat(ch22): add 22.2 dfa & nfa lesson`
3. `feat(ch22): add 22.3 context free grammar lesson`
4. `feat(ch22): add 22.4 phases of a compiler lesson`
5. `feat(ch22): add MCQ bank`
6. `feat(ch22): add written questions and rubrics`
7. `test(ch22): verify visualizer logic and register lessons`

## Done when
- [ ] All 4 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `48-chapter-23-automata-theory`
