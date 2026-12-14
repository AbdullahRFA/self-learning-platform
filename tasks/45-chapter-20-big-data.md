# Task 45 — Chapter 20: Big Data

**Branch:** `feature/45-chapter-20-big-data`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `44-chapter-19-information-security` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/20-big-data/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** the Vs of big data; MapReduce word count flow; data mining process
**Worked example types:** MapReduce trace; support and confidence calculations
**Accuracy rules:** Verify tool names and roles.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (20.1 to 20.2)

### 20.1 Big Data
File: `20-1-big-data.tsx`
* **The 5 Vs of Big Data:** Volume, Velocity, Variety, Veracity, and Value.
* **Big Data Ecosystem:** Apache Hadoop (HDFS - NameNode & DataNode, MapReduce, YARN), Apache Spark (In-memory processing), and Data Warehouse vs. Data Lake.

### 20.2 Data Mining
File: `20-2-data-mining.tsx`
* **KDD (Knowledge Discovery in Databases) & Techniques:** Data Cleaning, Integration, Transformation; Classification, Clustering (K-Means), Association Rule Mining (Apriori algorithm - Support & Confidence), and Anomaly/Fraud Detection in Banking.

## Commit plan (minimum)
1. `feat(ch20): add 20.1 big data lesson`
2. `feat(ch20): add 20.2 data mining lesson`
3. `feat(ch20): add MCQ bank`
4. `feat(ch20): add written questions and rubrics`
5. `test(ch20): verify visualizer logic and register lessons`

## Done when
- [ ] All 2 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `46-chapter-21-data-center`
