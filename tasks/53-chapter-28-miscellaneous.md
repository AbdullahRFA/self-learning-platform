# Task 53 — Chapter 28: Miscellaneous

**Branch:** `feature/53-chapter-28-miscellaneous`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `52-chapter-27-circuit-analysis` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/28-miscellaneous/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** data science lifecycle and ETL pipeline; hash-linked blocks and Merkle tree
**Worked example types:** Merkle root concept walk-through; PoW vs PoS comparison
**Accuracy rules:** Sub-topic 28.2 includes data mining and blockchain: cross-link chapters 20 and 29.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (28.1 to 28.2)

### 28.1 Data Science
File: `28-1-data-science.tsx`
* **Data Science Lifecycle:** Data Collection, Data Wrangling/Cleaning, Exploratory Data Analysis (EDA), Feature Engineering, Model Building, Evaluation, and Deployment; ETL (Extract, Transform, Load) pipelines.

### 28.2 Data Mining & Blockchain and Bitcoin
File: `28-2-data-mining-and-blockchain-and-bitcoin.tsx`
* **Blockchain Architecture:** Distributed Ledger Technology (DLT), Cryptographic Hash Linking (SHA-256), Merkle Trees, Immutability, Consensus Mechanisms (Proof of Work - PoW vs. Proof of Stake - PoS), Smart Contracts, and Public vs. Private/Permissioned Blockchains.

## Commit plan (minimum)
1. `feat(ch28): add 28.1 data science lesson`
2. `feat(ch28): add 28.2 data mining & blockchain and bitcoin lesson`
3. `feat(ch28): add MCQ bank`
4. `feat(ch28): add written questions and rubrics`
5. `test(ch28): verify visualizer logic and register lessons`

## Done when
- [ ] All 2 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `54-chapter-29-ict-in-banking-sector`
