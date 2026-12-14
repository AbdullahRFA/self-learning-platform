# Task 52 — Chapter 27: Circuit Analysis

**Branch:** `feature/52-chapter-27-circuit-analysis`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `51-chapter-26-e-commerce-and-digital-marketing` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/27-circuit-analysis/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** simple circuit calculator (series/parallel, divider); rectifier waveforms; transistor load line and Q-point
**Worked example types:** KCL, KVL, nodal, mesh, Thevenin, Norton, superposition; RMS values
**Accuracy rules:** Unit-test calculators and check every numeric answer twice.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (27.1 to 27.3)

### 27.1 Circuit
File: `27-1-circuit.tsx`
* **Fundamental Circuit Laws & Theorems:** Ohm's Law ($V = IR$), Series & Parallel Resistor/Capacitor/Inductor combinations, Voltage & Current Divider Rules, **Kirchhoff's Current Law (KCL)** & **Kirchhoff's Voltage Law (KVL)**, Nodal & Mesh Analysis, Thevenin's, Norton's, and Superposition Theorems (Frequently asked in AME exams).

### 27.2 Transistor
File: `27-2-transistor.tsx`
* **Transistor Configurations & Biasing:** Common Base (CB), Common Emitter (CE), and Common Collector (CC) configurations; Q-point (Operating point) and Transistor as a Switch/Amplifier.

### 27.3 Current
File: `27-3-current.tsx`
* **AC vs. DC & Rectifiers:** Direct Current vs. Alternating Current (Frequency, RMS value $V_{rms} = \frac{V_m}{\sqrt{2}}$, Peak-to-Peak, Power Factor); PN Junction Diode (Forward/Reverse bias), Half-Wave & Full-Wave Bridge Rectifiers, and Zener Diode as a Voltage Regulator.

## Commit plan (minimum)
1. `feat(ch27): add 27.1 circuit lesson`
2. `feat(ch27): add 27.2 transistor lesson`
3. `feat(ch27): add 27.3 current lesson`
4. `feat(ch27): add MCQ bank`
5. `feat(ch27): add written questions and rubrics`
6. `test(ch27): verify visualizer logic and register lessons`

## Done when
- [ ] All 3 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `53-chapter-28-miscellaneous`
