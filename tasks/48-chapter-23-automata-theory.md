# Task 48 — Chapter 23: Automata Theory

**Branch:** `feature/48-chapter-23-automata-theory`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `47-chapter-22-compiler-design` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/23-automata-theory/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** DFA/NFA runner reusing the chapter 22 component; parse tree builder; FIRST and FOLLOW table walk-through
**Worked example types:** FIRST/FOLLOW; LL(1) table; shift-reduce trace; removing ambiguity
**Accuracy rules:** Check each parsing table by hand or by test.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (23.1 to 23.3)

### 23.1 Automata
File: `23-1-automata.tsx`
* **Chomsky Hierarchy of Formal Languages:** Type-3 (Regular Grammar $\rightarrow$ Finite Automata), Type-2 (Context-Free Grammar $\rightarrow$ Pushdown Automata), Type-1 (Context-Sensitive Grammar $\rightarrow$ Linear Bounded Automata), and Type-0 (Unrestricted Grammar $\rightarrow$ Turing Machine); Pumping Lemma.

### 23.2 Parsing
File: `23-2-parsing.tsx`
* **Top-Down vs. Bottom-Up Parsing:** Recursive Descent, LL(1) Parser (computing `FIRST` and `FOLLOW` sets); Shift-Reduce Parsing, LR(0), SLR(1), LALR(1), CLR(1), and Operator Precedence Parsing.

### 23.3 Unambiguous Grammar
File: `23-3-unambiguous-grammar.tsx`
* **Eliminating Ambiguity:** Operator precedence and associativity enforcement in expression grammars, and resolving the Dangling-Else ambiguity.

## Commit plan (minimum)
1. `feat(ch23): add 23.1 automata lesson`
2. `feat(ch23): add 23.2 parsing lesson`
3. `feat(ch23): add 23.3 unambiguous grammar lesson`
4. `feat(ch23): add MCQ bank`
5. `feat(ch23): add written questions and rubrics`
6. `test(ch23): verify visualizer logic and register lessons`

## Done when
- [ ] All 3 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `49-chapter-24-vlsi`
