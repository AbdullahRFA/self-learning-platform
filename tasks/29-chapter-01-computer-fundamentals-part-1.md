# Task 29 — Chapter 01: Computer Fundamentals (part 1 of 2)

**Branch:** `feature/29-chapter-01-computer-fundamentals-part-1`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `28-mistake-notebook` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/01-computer-fundamentals/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

This chapter is split. Create the chapter folder, `index.ts` (with `contentComplete: false`), both banks and the loader entry now.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** memory hierarchy pyramid; cache mapping simulator (direct, associative, set-associative) with hit/miss; fetch-decode-execute overview; HDD geometry; file allocation methods; Excel reference copying demo
**Worked example types:** cache address bit breakdown and hit ratio; addressable memory from address bus width; disk access time; EMI with PMT; VLOOKUP and INDEX-MATCH problems
**Accuracy rules:** Northbridge/Southbridge is legacy architecture: say so. Check shortcut keys and Excel behaviour against Microsoft documentation.

**Question banks**
- MCQs: at least 25 new ones in this part (5 per sub-topic)
- Written: at least 2 new questions in this part
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (1.1 to 1.5)

### 1.1 Computer Generation & Types
File: `1-1-computer-generation-and-types.tsx`
* **Generations of Computers (1st to 5th):** Core switching technology (Vacuum Tubes, Transistors, ICs, Microprocessors/VLSI, AI/ULSI), programming languages used, memory types, and key examples (ENIAC, UNIVAC, IBM 360).
* **Classification by Size & Processing Power:** Supercomputers (FLOPS, Cray, Summit), Mainframes (Banking transaction processing), Minicomputers, Microcomputers, and Workstations.
* **Classification by Data Handling:** Analog, Digital, and Hybrid computers with real-world banking/industrial applications.

### 1.2 Central Processing Unit
File: `1-2-central-processing-unit.tsx`
* **CPU Architecture & Components:** Arithmetic Logic Unit (ALU), Control Unit (CU - Hardwired vs. Microprogrammed), and Memory Unit (Registers).
* **Instruction Execution Cycle (Fetch-Decode-Execute):** Role of Program Counter (PC), Instruction Register (IR), Memory Address Register (MAR), and Memory Data Register (MDR).
* **CPU Performance Metrics:** Clock speed (GHz), CPI (Cycles Per Instruction), MIPS, MFLOPS, and Multi-core vs. Hyper-threading architectures.

### 1.3 Computer Memory
File: `1-3-computer-memory.tsx`
* **Memory Hierarchy:** Speed, cost per bit, capacity, and volatility pyramid (Registers $\rightarrow$ Cache $\rightarrow$ Main Memory $\rightarrow$ Secondary Storage).
* **Primary Memory:** SRAM vs. DRAM (refresh cycles, flip-flops vs. capacitors), SDRAM, DDR4/DDR5; ROM types (PROM, EPROM, EEPROM, Flash Memory).
* **Cache Memory (L1, L2, L3):** Spatial and Temporal Locality of Reference; Cache Mapping Techniques (Direct, Fully Associative, Set-Associative) and Cache Hit/Miss Ratio calculations (Frequently asked in BIBM written exams).
* **Secondary & Optical Storage:** HDD structure (Tracks, Sectors, Cylinders, Seek time, Rotational latency), SSD (NAND Flash, Wear leveling), RAID basics, and Optical disks (CD/DVD/Blu-ray).

### 1.4 Computer Hardware Component
File: `1-4-computer-hardware-component.tsx`
* **Motherboard & Chipsets:** Northbridge vs. Southbridge architecture, BIOS vs. UEFI, CMOS battery, and POST (Power-On Self-Test).
* **Input & Output Devices:** OCR, OMR, MICR (Magnetic Ink Character Recognition - crucial for Bank Cheque processing), Barcode/QR scanners, POS terminals, and Impact vs. Non-impact printers.
* **Ports & Interfaces:** USB standards (USB 3.x, Type-C, Thunderbolt), HDMI, DisplayPort, RJ-45, and SATA vs. NVMe PCIe lanes.

### 1.5 Computer Software
File: `1-5-computer-software.tsx`
* **System Software:** Operating Systems, Device Drivers, Firmware, and Utility Programs (Disk Defragmenter, Disk Cleanup, Backup tools).
* **Language Translators:** Differences and working mechanisms of Compiler, Interpreter, and Assembler.
* **Application Software & Licensing:** Proprietary vs. Open-Source Software (FOSS), Freeware, Shareware, SaaS, and General Public License (GPL).

## Commit plan (minimum)
1. `feat(ch01): add 1.1 computer generation & types lesson`
2. `feat(ch01): add 1.2 central processing unit lesson`
3. `feat(ch01): add 1.3 computer memory lesson`
4. `feat(ch01): add 1.4 computer hardware component lesson`
5. `feat(ch01): add 1.5 computer software lesson`
6. `feat(ch01): add MCQ bank`
7. `feat(ch01): add written questions and rubrics`
8. `test(ch01): verify visualizer logic and register lessons`

## Done when
- [ ] All 5 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `30-chapter-01-computer-fundamentals-part-2`
