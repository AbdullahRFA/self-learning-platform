# Task 51 — Chapter 26: E-Commerce & Digital Marketing

**Branch:** `feature/51-chapter-26-e-commerce-and-digital-marketing`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `50-chapter-25-artificial-intelligence` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/26-e-commerce-and-digital-marketing/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** payment gateway transaction flow; EDI exchange through a VAN
**Worked example types:** identifying business models; scenario comparisons
**Accuracy rules:** SET is historical and not in common use: say so. The title mentions Digital Marketing but the syllabus lists no sub-topic for it; do not invent one.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (26.1 to 26.2)

### 26.1 E-Commerce
File: `26-1-e-commerce.tsx`
* **E-Commerce Business Models:** B2B, B2C, C2C, C2B, B2G, and M-Commerce; Digital Payment Gateways, SSL/TLS encryption, and SET (Secure Electronic Transaction) protocol.

### 26.2 Electronic Data Interchange (EDI)
File: `26-2-electronic-data-interchange-edi.tsx`
* **EDI Fundamentals:** Computer-to-computer exchange of standard business documents (Invoices, Purchase Orders), EDI standards (ANSI X12, EDIFACT), Value-Added Networks (VAN), and benefits over paper-based processing.

## Commit plan (minimum)
1. `feat(ch26): add 26.1 e-commerce lesson`
2. `feat(ch26): add 26.2 electronic data interchange (edi) lesson`
3. `feat(ch26): add MCQ bank`
4. `feat(ch26): add written questions and rubrics`
5. `test(ch26): verify visualizer logic and register lessons`

## Done when
- [ ] All 2 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `52-chapter-27-circuit-analysis`
