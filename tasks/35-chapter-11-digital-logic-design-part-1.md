# Task 35 — Chapter 11: Digital Electronics / Digital System / Digital Logic Design (part 1 of 2)

**Branch:** `feature/35-chapter-11-digital-logic-design-part-1`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `34-chapter-10-basic-linux` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/11-digital-logic-design/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

This chapter is split. Create the chapter folder, `index.ts` (with `contentComplete: false`), both banks and the loader entry now.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** number base converter with steps; K-map grouping; logic gate and truth table playground; adder, multiplexer, encoder/decoder; flip-flop timing; register and counter
**Worked example types:** base conversion and complements; Boolean simplification; K-map with don't-cares; adder and MUX design; counter sequences
**Accuracy rules:** Unit-test conversion and simplification logic.

**Question banks**
- MCQs: at least 25 new ones in this part (5 per sub-topic)
- Written: at least 2 new questions in this part
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (11.1 to 11.5)

### 11.1 Number System
File: `11-1-number-system.tsx`
* **Radix Conversions:** Binary, Octal, Decimal, and Hexadecimal inter-conversions (including fractional parts).
* **Signed Number Representations:** Sign-Magnitude, 1's Complement, and 2's Complement arithmetic (addition, subtraction, and overflow detection).

### 11.2 Binary Codes
File: `11-2-binary-codes.tsx`
* **Weighted & Non-Weighted Codes:** BCD (8421), Excess-3 Code, Gray Code (Binary-to-Gray and Gray-to-Binary conversion), ASCII, and Unicode (UTF-8, UTF-16).

### 11.3 Boolean Algebra
File: `11-3-boolean-algebra.tsx`
* **Boolean Laws & Theorems:** Commutative, Associative, Distributive, Identity, Null, Idempotent, Absorption, and **De Morgan's Theorems** ($\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$).
* **Canonical Forms:** Sum of Products (SOP / Minterms) and Product of Sums (POS / Maxterms); Algebraic expression simplification.

### 11.4 Karnaugh Map
File: `11-4-karnaugh-map.tsx`
* **K-Map Minimization:** 2-variable, 3-variable, and 4-variable K-Maps; Grouping rules (Octets, Quads, Pairs), Overlapping groups, Rolling the map, and Don't-Care (`X`) conditions.

### 11.5 Logic Gates
File: `11-5-logic-gates.tsx`
* **Basic, Universal & Derived Gates:** AND, OR, NOT, XOR, XNOR; **Universal Gates (NAND & NOR)** — implementing any Boolean function or basic gate using only NAND or only NOR gates (classic written question).

## Commit plan (minimum)
1. `feat(ch11): add 11.1 number system lesson`
2. `feat(ch11): add 11.2 binary codes lesson`
3. `feat(ch11): add 11.3 boolean algebra lesson`
4. `feat(ch11): add 11.4 karnaugh map lesson`
5. `feat(ch11): add 11.5 logic gates lesson`
6. `feat(ch11): add MCQ bank`
7. `feat(ch11): add written questions and rubrics`
8. `test(ch11): verify visualizer logic and register lessons`

## Done when
- [ ] All 5 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `36-chapter-11-digital-logic-design-part-2`
