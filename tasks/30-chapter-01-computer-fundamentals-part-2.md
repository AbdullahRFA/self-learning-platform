# Task 30 — Chapter 01: Computer Fundamentals (part 2 of 2)

**Branch:** `feature/30-chapter-01-computer-fundamentals-part-2`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `29-chapter-01-computer-fundamentals-part-1` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/01-computer-fundamentals/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

The chapter folder already exists from earlier parts. Extend `index.ts` and the banks; never change existing question IDs. This is the last part: set `contentComplete: true`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** memory hierarchy pyramid; cache mapping simulator (direct, associative, set-associative) with hit/miss; fetch-decode-execute overview; HDD geometry; file allocation methods; Excel reference copying demo
**Worked example types:** cache address bit breakdown and hit ratio; addressable memory from address bus width; disk access time; EMI with PMT; VLOOKUP and INDEX-MATCH problems
**Accuracy rules:** Northbridge/Southbridge is legacy architecture: say so. Check shortcut keys and Excel behaviour against Microsoft documentation.

**Question banks**
- MCQs: at least 25 new ones in this part (5 per sub-topic); the whole chapter needs at least 50
- Written: at least 2 new questions in this part; the whole chapter needs at least two 5-mark and two 10-mark
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (1.6 to 1.10)

### 1.6 Computer Virus
File: `1-6-computer-virus.tsx`
* **Malware Taxonomy:** Virus, Worm, Trojan Horse, Ransomware, Spyware, Adware, Rootkits, Keyloggers, and Logic Bombs.
* **Infection Mechanisms:** Boot Sector Virus, Macro Virus, Polymorphic Virus, and File Infector Virus.
* **Prevention & Remediation:** Signature-based vs. Heuristic Antivirus detection, Quarantine, Sandbox analysis, and Patch management.

### 1.7 File System
File: `1-7-file-system.tsx`
* **File System Architectures:** FAT16, FAT32, exFAT, NTFS (Master File Table, Journaling, File permissions, Encryption), and Linux file systems (ext3, ext4, XFS).
* **File Allocation Methods:** Contiguous Allocation, Linked Allocation, and Indexed Allocation (Inodes) — advantages, fragmentation issues, and access speeds.
* **Directory Structures:** Single-level, Two-level, Tree-structured, and Acyclic-Graph directories.

### 1.8 Computer Bus
File: `1-8-computer-bus.tsx`
* **System Bus Architecture:** Data Bus (bidirectional, determines word size), Address Bus (unidirectional, determines maximum addressable memory $2^n$), and Control Bus (Read/Write, Interrupt, Clock signals).
* **Bus Arbitration & Standards:** Daisy Chaining, Polling, PCI Express (PCIe), ISA, and USB bus protocols.

### 1.9 Computer Keyboard Shortcut Keys
File: `1-9-computer-keyboard-shortcut-keys.tsx`
* **Windows OS & Explorer Shortcuts:** `Win + L`, `Win + D`, `Win + E`, `Win + R`, `Ctrl + Shift + Esc`, `Alt + Tab`, `Shift + Delete`.
* **MS Word & Browser Power Shortcuts:** `Ctrl + Shift + N`, `Ctrl + H`, `Ctrl + K`, `Ctrl + [ / ]`, `Ctrl + Shift + T` (reopen closed tab), `Ctrl + F5` (hard refresh).

### 1.10 Microsoft Excel
File: `1-10-microsoft-excel.tsx`
* **Cell Referencing:** Relative (`A1`), Absolute (`$A$1`), and Mixed (`$A1` / `A$1`) referencing.
* **Must-Know Excel Functions for Bank Exams:** `VLOOKUP`, `HLOOKUP`, `INDEX-MATCH`, `IF`, `SUMIF` / `SUMIFS`, `COUNTIF` / `COUNTIFS`, `PMT` (Loan EMI calculation), `NPV`, and `IRR`.
* **Data Analysis Tools:** Pivot Tables, Conditional Formatting, Data Validation, Macros (VBA basics), and Common Excel Errors (`#N/A`, `#VALUE!`, `#REF!`, `#DIV/0!`, `#NAME?`).

## Commit plan (minimum)
1. `feat(ch01): add 1.6 computer virus lesson`
2. `feat(ch01): add 1.7 file system lesson`
3. `feat(ch01): add 1.8 computer bus lesson`
4. `feat(ch01): add 1.9 computer keyboard shortcut keys lesson`
5. `feat(ch01): add 1.10 microsoft excel lesson`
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

**Next task:** `31-chapter-02-computer-organization-and-architecture`
