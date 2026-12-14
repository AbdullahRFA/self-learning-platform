# Task 55 — Chapter 30: Numerical Analysis

**Branch:** `feature/55-chapter-30-numerical-analysis`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `54-chapter-29-ict-in-banking-sector` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/30-numerical-analysis/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** bisection, false position and Newton-Raphson iteration with graph and table; trapezoidal and Simpson area visual
**Worked example types:** iteration tables; interpolation; numerical integration
**Accuracy rules:** Unit-test every method and state stopping criteria and rounding.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (30.1 to 30.1)

### 30.1 Common Numerical Methods
File: `30-1-common-numerical-methods.tsx`
* **Root-Finding Methods (Step-by-Step Iteration Math):** Bisection Method, False Position (Regula Falsi) Method, and Newton-Raphson Method ($x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$).
* **Interpolation & Numerical Integration:** Lagrange Interpolation, Newton's Forward/Backward Interpolation, Trapezoidal Rule, and Simpson's $\frac{1}{3}$ & $\frac{3}{8}$ Rules.

## Commit plan (minimum)
1. `feat(ch30): add 30.1 common numerical methods lesson`
2. `feat(ch30): add MCQ bank`
3. `feat(ch30): add written questions and rubrics`
4. `test(ch30): verify visualizer logic and register lessons`

## Done when
- [ ] All 1 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `56-general-bank-structure`
