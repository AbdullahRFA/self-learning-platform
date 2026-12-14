# Task 46 — Chapter 21: Data Center

**Branch:** `feature/46-chapter-21-data-center`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `45-chapter-20-big-data` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/21-data-center/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** data center layout with power, cooling and redundancy; VM vs container comparison
**Worked example types:** availability and downtime calculation; short questions
**Accuracy rules:** Check tier definitions against the Uptime Institute descriptions.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (21.1 to 21.3)

### 21.1 Data center
File: `21-1-data-center.tsx`
* **Data Center Tiers (Uptime Institute):** Tier I (99.671% uptime), Tier II (99.741%), Tier III (99.982% - Concurrently maintainable), and Tier IV (99.995% - Fault tolerant).
* **Core Infrastructure:** Power redundancy (UPS, Dual power feeds, Diesel generators), Cooling systems (Hot Aisle / Cold Aisle containment, PUE - Power Usage Effectiveness), Fire suppression (FM-200 / Novec 1230), Physical biometric access control, and SAN vs. NAS storage.

### 21.2 Virtual Machine (VM)
File: `21-2-virtual-machine-vm.tsx`
* **VM Operations & Management:** Live Migration (vMotion), Snapshots, Cloning, High Availability (HA), and Resource allocation (vCPU, vRAM).

### 21.3 Short Questions
File: `21-3-short-questions.tsx`
* **Bank Data Center Viva & Written Q&A:** Primary Data Center vs. Disaster Recovery Site (DRS) synchronization (Synchronous vs. Asynchronous replication), Tier-IV Data Center in Bangladesh (Kaliakoir Hi-Tech Park), and Redundancy concepts.

## Commit plan (minimum)
1. `feat(ch21): add 21.1 data center lesson`
2. `feat(ch21): add 21.2 virtual machine (vm) lesson`
3. `feat(ch21): add 21.3 short questions lesson`
4. `feat(ch21): add MCQ bank`
5. `feat(ch21): add written questions and rubrics`
6. `test(ch21): verify visualizer logic and register lessons`

## Done when
- [ ] All 3 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `47-chapter-22-compiler-design`
