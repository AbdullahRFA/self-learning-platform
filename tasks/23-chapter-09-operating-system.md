# Task 23 — Chapter 09: Operating System

**Branch:** `feature/23-chapter-09-operating-system`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `22-chapter-07-data-communication-and-networking-part-3` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/09-operating-system/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** process state diagram; CPU scheduling Gantt chart builder; Banker's algorithm step-through; page replacement simulator; paging address translation; RAID layout; disk scheduling head movement
**Worked example types:** FCFS, SJF, SRTF, priority and round robin tables; safe sequence; page faults; address translation; total head movement
**Accuracy rules:** Unit-test scheduling, Banker's, paging and disk logic. State tie-breaking rules.

**Question banks**
- MCQs: at least 40, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (9.1 to 9.8)

### 9.1 Operating System
File: `9-1-operating-system.tsx`
* **OS Core Functions & Types:** Batch, Multiprogramming, Time-Sharing/Multitasking, Multiprocessing, Real-Time OS (Hard vs. Soft RTOS), and Distributed OS.
* **OS Structures & Kernel:** Monolithic Kernel, Microkernel, Hybrid Kernel, Dual-Mode Operation (User Mode vs. Kernel Mode), and System Calls.

### 9.2 Process
File: `9-2-process.tsx`
* **Process Management:** Program vs. Process; Process Control Block (PCB); Process State Transition Diagram (New, Ready, Running, Waiting/Blocked, Terminated); Context Switching.
* **Threads:** User-level vs. Kernel-level threads, Multithreading models, and Process vs. Thread resource sharing.
* **CPU Scheduling Algorithms (High-Yield Written Calculation):** FCFS, SJF (Non-preemptive), SRTF (Preemptive), Priority Scheduling (Aging to prevent starvation), Round Robin (Time Quantum), and Multilevel Queue — drawing Gantt charts and computing Arrival, Completion, Turnaround ($TAT = CT - AT$), Waiting ($WT = TAT - BT$), and Response times.
* **Process Synchronization:** Race Condition, Critical Section Problem, Mutex Locks, Semaphores (`wait()`/`P` and `signal()`/`V`, Binary vs. Counting), Monitors, and Classic Synchronization Problems (Producer-Consumer, Readers-Writers, Dining Philosophers).

### 9.3 Deadlock
File: `9-3-deadlock.tsx`
* **4 Necessary Conditions (Coffman Conditions):** Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.
* **Deadlock Handling Strategies:**
  * Deadlock Prevention (violating one of the 4 conditions).
  * Deadlock Avoidance: Resource Allocation Graph (RAG) and **Banker's Algorithm** (calculating Need Matrix and Safe Sequence — must-practice written problem).
  * Deadlock Detection and Recovery (Process termination, Resource preemption).

### 9.4 Virtual Memory
File: `9-4-virtual-memory.tsx`
* **Virtual Memory Concepts:** Logical Address vs. Physical Address, Memory Management Unit (MMU), Demand Paging, Page Fault handling steps, and Thrashing (Working Set model).

### 9.5 Paging
File: `9-5-paging.tsx`
* **Memory Allocation & Paging:** Contiguous allocation (First-Fit, Best-Fit, Worst-Fit), Internal vs. External Fragmentation, Paging (Page Table, Translation Lookaside Buffer - TLB, Effective Memory Access Time calculation), and Segmentation.
* **Page Replacement Algorithms (Guaranteed Written Calculation):** FIFO (Belady's Anomaly), Optimal Page Replacement (OPT), and Least Recently Used (LRU) — calculating total page faults and hit ratio for a given reference string.

### 9.6 RAID Structure
File: `9-6-raid-structure.tsx`
* **RAID Levels & Fault Tolerance:** Striping, Mirroring, and Parity — RAID 0, RAID 1, RAID 5, RAID 6, and RAID 10 (1+0) — minimum disks required, usable storage capacity formula, read/write performance, and disk failure tolerance.

### 9.7 DOS Operating System
File: `9-7-dos-operating-system.tsx`
* **MS-DOS Fundamentals:** Single-user, single-tasking CLI architecture, `COMMAND.COM`, `CONFIG.SYS`, `AUTOEXEC.BAT`, Internal vs. External DOS commands (`DIR`, `CD`, `MD`, `RD`, `COPY`, `XCOPY`, `CHKDSK`, `FORMAT`, `ATTRIB`).

### 9.8 Disk Scheduling
File: `9-8-disk-scheduling.tsx`
* **Disk Scheduling Algorithms (High-Yield Calculation):** FCFS, SSTF (Shortest Seek Time First), SCAN (Elevator), C-SCAN (Circular SCAN), LOOK, and C-LOOK — calculating total head movement (in cylinders/tracks).

## Commit plan (minimum)
1. `feat(ch09): add 9.1 operating system lesson`
2. `feat(ch09): add 9.2 process lesson`
3. `feat(ch09): add 9.3 deadlock lesson`
4. `feat(ch09): add 9.4 virtual memory lesson`
5. `feat(ch09): add 9.5 paging lesson`
6. `feat(ch09): add 9.6 raid structure lesson`
7. `feat(ch09): add 9.7 dos operating system lesson`
8. `feat(ch09): add 9.8 disk scheduling lesson`
9. `feat(ch09): add MCQ bank`
10. `feat(ch09): add written questions and rubrics`
11. `test(ch09): verify visualizer logic and register lessons`

## Done when
- [ ] All 8 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `24-mcq-exam-engine`
