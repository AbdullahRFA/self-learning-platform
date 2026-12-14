# Task 37 — Chapter 12: Microprocessor & Assembly Language

**Branch:** `feature/37-chapter-12-microprocessor-and-assembly-language`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `36-chapter-11-digital-logic-design-part-2` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/12-microprocessor-and-assembly-language/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** 8085/8086 block diagram; register and flag changes while stepping through instructions; segment:offset address calculator
**Worked example types:** physical address calculation; short assembly traces; 8085 vs 8086 comparison
**Accuracy rules:** Check instruction and flag behaviour against the processor manuals.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (12.1 to 12.4)

### 12.1 Microprocessor
File: `12-1-microprocessor.tsx`
* **Microprocessor Basics:** Microprocessor vs. Microcontroller; Word length, Clock frequency, Bus width, and Embedded systems overview.

### 12.2 Microprocessor Classification
File: `12-2-microprocessor-classification.tsx`
* **Evolution & Categories:** 4-bit (Intel 4004), 8-bit (8085), 16-bit (8086), 32-bit (80386/Pentium), and 64-bit (x86-64, ARM) processors; CISC vs. RISC microprocessors.

### 12.3 8085 & 8086 Microprocessor
File: `12-3-8085-and-8086-microprocessor.tsx`
* **Intel 8085 Architecture:** 8-bit data bus, 16-bit address bus (64 KB memory), Registers (A, B, C, D, E, H, L, SP, PC), 5 Flags, and Hardware interrupts (`TRAP`, `RST 7.5`, `6.5`, `5.5`, `INTR`).
* **Intel 8086 Architecture:** 16-bit data bus, 20-bit address bus (1 MB memory), **BIU (Bus Interface Unit)** & **EU (Execution Unit)** pipelining, Segment Registers (`CS`, `DS`, `SS`, `ES`), and **20-bit Physical Address Calculation** ($\text{Segment Address} \times 10_{16} + \text{Offset}$).

### 12.4 Assembly Language
File: `12-4-assembly-language.tsx`
* **8086 Assembly Instructions:** Data transfer (`MOV`, `PUSH`, `POP`, `LEA`), Arithmetic (`ADD`, `SUB`, `MUL`, `DIV`, `INC`, `DEC`), Logical (`AND`, `OR`, `XOR`, `SHL`, `SHR`), and Branching (`JMP`, `JE`, `JNE`, `LOOP`, `INT 21H`).

## Commit plan (minimum)
1. `feat(ch12): add 12.1 microprocessor lesson`
2. `feat(ch12): add 12.2 microprocessor classification lesson`
3. `feat(ch12): add 12.3 8085 & 8086 microprocessor lesson`
4. `feat(ch12): add 12.4 assembly language lesson`
5. `feat(ch12): add MCQ bank`
6. `feat(ch12): add written questions and rubrics`
7. `test(ch12): verify visualizer logic and register lessons`

## Done when
- [ ] All 4 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `38-chapter-13-software-engineering`
