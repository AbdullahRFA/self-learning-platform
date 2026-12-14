# Task 31 — Chapter 02: Computer Organization & Architecture

**Branch:** `feature/31-chapter-02-computer-organization-and-architecture`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `30-chapter-01-computer-fundamentals-part-2` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/02-computer-organization-and-architecture/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** 5-stage pipeline timing diagram with stalls and forwarding; hazard detector for an instruction list; addressing mode effective-address explorer; interrupt handling sequence
**Worked example types:** pipeline speedup, throughput and efficiency; clock period with latch delay; classifying RAW/WAR/WAW; effective address calculation
**Accuracy rules:** State the assumptions behind every pipeline formula.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (2.1 to 2.5)

### 2.1 Computer Architecture
File: `2-1-computer-architecture.tsx`
* **Von Neumann vs. Harvard Architecture:** Shared vs. separate instruction/data memory, Von Neumann bottleneck, and modern Modified Harvard architecture.
* **ISA Design Philosophies:** CISC vs. RISC architectures (instruction length, addressing modes, register count, pipelining efficiency).
* **Flynn's Taxonomy:** SISD, SIMD, MISD, and MIMD parallel architectures.
* **Addressing Modes:** Immediate, Direct, Indirect, Register, Register Indirect, Indexed, and Relative Addressing (calculating effective address).

### 2.2 Registers in Computer Architecture
File: `2-2-registers-in-computer-architecture.tsx`
* **Special-Purpose Registers:** Program Counter (PC), Instruction Register (IR), Memory Address Register (MAR), Memory Data/Buffer Register (MDR/MBR), Accumulator (AC), and Stack Pointer (SP).
* **Flag / Status Register (PSW):** Zero (Z), Carry (C), Sign (S), Overflow (V), Parity (P), and Auxiliary Carry (AC) flags.

### 2.3 Pipelining
File: `2-3-pipelining.tsx`
* **Instruction Pipelining Stages:** IF (Instruction Fetch), ID (Instruction Decode), EX (Execute), MEM (Memory Access), and WB (Write Back).
* **Pipeline Performance Math (High-Yield Written Topic):** Speedup factor $S = \frac{k \cdot n}{k + n - 1}$, Throughput, Efficiency, and Clock cycle time calculation with latch delays.

### 2.4 Data Hazards
File: `2-4-data-hazards.tsx`
* **Types of Pipeline Hazards:** Structural Hazards (hardware resource conflicts), Data Hazards, and Control/Branch Hazards.
* **Data Hazard Classifications:** RAW (Read After Write - True Dependency), WAR (Write After Read - Anti-Dependency), and WAW (Write After Write - Output Dependency).
* **Hazard Resolution Techniques:** Operand Forwarding (Bypassing), Pipeline Stalling (Bubbles), Instruction Scheduling, Delayed Branching, and Dynamic Branch Prediction.

### 2.5 Interrupts
File: `2-5-interrupts.tsx`
* **Interrupt Types:** Hardware Interrupts (Maskable vs. Non-Maskable/NMI) vs. Software Interrupts (Traps/Exceptions, System calls).
* **Interrupt Handling Mechanism:** Interrupt Service Routine (ISR), Interrupt Vector Table (IVT), saving CPU state onto the stack, and Daisy Chain / Priority Interrupt Controller (8259 PIC).
* **I/O Transfer Techniques:** Programmed I/O, Interrupt-Driven I/O, and Direct Memory Access (DMA - Cycle Stealing vs. Burst Mode).

## Commit plan (minimum)
1. `feat(ch02): add 2.1 computer architecture lesson`
2. `feat(ch02): add 2.2 registers in computer architecture lesson`
3. `feat(ch02): add 2.3 pipelining lesson`
4. `feat(ch02): add 2.4 data hazards lesson`
5. `feat(ch02): add 2.5 interrupts lesson`
6. `feat(ch02): add MCQ bank`
7. `feat(ch02): add written questions and rubrics`
8. `test(ch02): verify visualizer logic and register lessons`

## Done when
- [ ] All 5 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `32-chapter-04-object-oriented-programming`
