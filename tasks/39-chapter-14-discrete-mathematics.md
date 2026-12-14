# Task 39 — Chapter 14: Discrete Mathematics

**Branch:** `feature/39-chapter-14-discrete-mathematics`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `38-chapter-13-software-engineering` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/14-discrete-mathematics/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** Venn diagram set operations; truth table generator for propositions
**Worked example types:** set problems with inclusion-exclusion; tautology and equivalence proofs
**Accuracy rules:** Unit-test the truth table evaluator; do not use eval.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (14.1 to 14.2)

### 14.1 Sets
File: `14-1-sets.tsx`
* **Set Theory & Operations:** Union, Intersection, Difference, Symmetric Difference, Complement, Power Set ($|P(A)| = 2^n$), Cartesian Product, and Inclusion-Exclusion Principle (Word problems frequently appear in Bank IT written exams).
* **Relations & Functions:** Reflexive, Symmetric, Antisymmetric, Transitive relations; Equivalence Relations & Partial Orders; Injective (One-to-One), Surjective (Onto), and Bijective functions.
* **Combinatorics & Probability:** Permutations, Combinations, Pigeonhole Principle, and Conditional Probability / Bayes' Theorem.

### 14.2 Propositional Logic
File: `14-2-propositional-logic.tsx`
* **Logical Connectives & Truth Tables:** Negation ($\neg$), Conjunction ($\land$), Disjunction ($\lor$), Exclusive OR ($\oplus$), Conditional/Implication ($p \rightarrow q$), and Biconditional ($p \leftrightarrow q$).
* **Logical Equivalences & Derivations:** Tautology, Contradiction, Contingency; Converse, Inverse, and Contrapositive; Rules of Inference (Modus Ponens, Modus Tollens, Hypothetical Syllogism) and Quantifiers ($\forall, \exists$).

## Commit plan (minimum)
1. `feat(ch14): add 14.1 sets lesson`
2. `feat(ch14): add 14.2 propositional logic lesson`
3. `feat(ch14): add MCQ bank`
4. `feat(ch14): add written questions and rubrics`
5. `test(ch14): verify visualizer logic and register lessons`

## Done when
- [ ] All 2 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `40-chapter-15-web-technology`
