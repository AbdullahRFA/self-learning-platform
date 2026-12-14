# Task 33 — Chapter 08: Telecommunication

**Branch:** `feature/33-chapter-08-telecommunication`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `32-chapter-04-object-oriented-programming` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/08-telecommunication/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** telecom backbone and network layer diagram; signal path between subscriber and core
**Worked example types:** conceptual and comparison questions with short calculations where relevant
**Accuracy rules:** Telecom technology changes: verify generation and backbone facts and note Bangladesh-specific facts only if verified.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (8.1 to 8.2)

### 8.1 Telecommunication
File: `8-1-telecommunication.tsx`
* **Telecom System Fundamentals:** PSTN, Cellular Network Architecture (MS, BTS, BSC, MSC, HLR, VLR), Frequency Reuse & Cell Splitting, and Handoff/Handover types (Hard vs. Soft handoff).
* **Wireless Generations (1G to 5G):** FDMA, TDMA, CDMA, GSM, GPRS, EDGE, UMTS (3G), LTE (4G - OFDMA), and 5G NR (mmWave, Massive MIMO, Network Slicing).

### 8.2 Internal Backbone
File: `8-2-internal-backbone.tsx`
* **Core Telecom Infrastructure:** Optical Fiber Backbone (SONET/SDH, DWDM), Submarine Communications Cables (SEA-ME-WE 4, SEA-ME-WE 5, SEA-ME-WE 6 in Bangladesh context), ISP Tier-1/Tier-2/Tier-3 hierarchy, and IXP (Internet Exchange Point / BDIX).

## Commit plan (minimum)
1. `feat(ch08): add 8.1 telecommunication lesson`
2. `feat(ch08): add 8.2 internal backbone lesson`
3. `feat(ch08): add MCQ bank`
4. `feat(ch08): add written questions and rubrics`
5. `test(ch08): verify visualizer logic and register lessons`

## Done when
- [ ] All 2 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `34-chapter-10-basic-linux`
