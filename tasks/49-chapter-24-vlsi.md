# Task 49 — Chapter 24: VLSI

**Branch:** `feature/49-chapter-24-vlsi`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `48-chapter-23-automata-theory` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/24-vlsi/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** CMOS inverter switching; BJT operating regions
**Worked example types:** BJT current gain calculations; CMOS comparison questions
**Accuracy rules:** Keep the physics consistent with chapter 27 and cross-link.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (24.1 to 24.2)

### 24.1 VLSI (Very Large-Scale Integration)
File: `24-1-vlsi-very-large-scale-integration.tsx`
* **IC Integration Scales & CMOS:** SSI, MSI, LSI, VLSI, ULSI; Moore's Law; CMOS (Complementary MOS - NMOS + PMOS) inverter operation, low static power consumption, and VLSI Design Flow (Y-Chart).

### 24.2 Bipolar Junction Transistor
File: `24-2-bipolar-junction-transistor.tsx`
* **BJT Fundamentals:** NPN and PNP transistor structures, Regions of operation (Active, Cutoff, Saturation), Current gain ($\alpha$ and $\beta = \frac{I_C}{I_B}$), and BJT vs. MOSFET comparison.

## Commit plan (minimum)
1. `feat(ch24): add 24.1 vlsi (very large-scale integration) lesson`
2. `feat(ch24): add 24.2 bipolar junction transistor lesson`
3. `feat(ch24): add MCQ bank`
4. `feat(ch24): add written questions and rubrics`
5. `test(ch24): verify visualizer logic and register lessons`

## Done when
- [ ] All 2 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `50-chapter-25-artificial-intelligence`
