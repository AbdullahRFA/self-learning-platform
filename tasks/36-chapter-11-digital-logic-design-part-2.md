# Task 36 — Chapter 11: Digital Electronics / Digital System / Digital Logic Design (part 2 of 2)

**Branch:** `feature/36-chapter-11-digital-logic-design-part-2`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `35-chapter-11-digital-logic-design-part-1` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/11-digital-logic-design/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

The chapter folder already exists from earlier parts. Extend `index.ts` and the banks; never change existing question IDs. This is the last part: set `contentComplete: true`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** number base converter with steps; K-map grouping; logic gate and truth table playground; adder, multiplexer, encoder/decoder; flip-flop timing; register and counter
**Worked example types:** base conversion and complements; Boolean simplification; K-map with don't-cares; adder and MUX design; counter sequences
**Accuracy rules:** Unit-test conversion and simplification logic.

**Question banks**
- MCQs: at least 25 new ones in this part (5 per sub-topic); the whole chapter needs at least 50
- Written: at least 2 new questions in this part; the whole chapter needs at least two 5-mark and two 10-mark
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (11.6 to 11.10)

### 11.6 Binary Adder
File: `11-6-binary-adder.tsx`
* **Combinational Arithmetic Circuits:** Half Adder ($Sum = A \oplus B$, $Carry = AB$), Full Adder ($Sum = A \oplus B \oplus C_{in}$, $C_{out} = AB + C_{in}(A \oplus B)$), Half/Full Subtractor, and Ripple Carry Adder vs. Carry Look-Ahead Adder.

### 11.7 Multiplexer
File: `11-7-multiplexer.tsx`
* **Data Selectors & Distributors:** Multiplexer (MUX: $2^n : 1$ — 2:1, 4:1, 8:1), Demultiplexer (DEMUX: $1 : 2^n$), and Implementing arbitrary Boolean functions using a Multiplexer.

### 11.8 Flip-Flops
File: `11-8-flip-flops.tsx`
* **Sequential Logic Elements:** Latch vs. Flip-Flop (Level-triggered vs. Edge-triggered); SR Flip-Flop (Invalid state), JK Flip-Flop (Race-around condition & Master-Slave JK), D Flip-Flop (Delay/Data), and T Flip-Flop (Toggle) — Truth tables, Characteristic equations, and Excitation tables.

### 11.9 Encoder & Decoder
File: `11-9-encoder-and-decoder.tsx`
* **Code Converters:** Binary Decoder ($n \times 2^n$, e.g., 2-to-4, 3-to-8), BCD-to-7-Segment Decoder, Binary Encoder ($2^n \times n$), and Priority Encoder.

### 11.10 Register and Counter
File: `11-10-register-and-counter.tsx`
* **Shift Registers:** SISO, SIPO, PISO, and PIPO registers.
* **Counters:** Asynchronous (Ripple) Counter vs. Synchronous Counter; Modulus ($MOD-N$) counters (number of flip-flops required: $2^n \ge N$), Ring Counter, and Johnson Counter.

## Commit plan (minimum)
1. `feat(ch11): add 11.6 binary adder lesson`
2. `feat(ch11): add 11.7 multiplexer lesson`
3. `feat(ch11): add 11.8 flip-flops lesson`
4. `feat(ch11): add 11.9 encoder & decoder lesson`
5. `feat(ch11): add 11.10 register and counter lesson`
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

**Next task:** `37-chapter-12-microprocessor-and-assembly-language`
