# Task 54 — Chapter 29: ICT in Banking Sector

**Branch:** `feature/54-chapter-29-ict-in-banking-sector`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `53-chapter-28-miscellaneous` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/29-ict-in-banking-sector/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** interbank transfer flows (NPSB, BEFTN, RTGS, BACPS); ATM authorization between acquirer, network and issuer; ISO 8583 message anatomy; agent banking flow
**Worked example types:** choosing the right payment rail for a scenario; transaction flow ordering
**Accuracy rules:** IMPORTANT: payment systems change. Verify every Bangladesh fact against Bangladesh Bank or a reputable recent source, show a "last verified" date, and ask me when unsure. Syllabus lists Binimoy as current, but Bangladesh Bank suspended it (announced August 2025): teach it as history and check for its replacement. Do not publish fixed transaction limits or fees without a dated official source.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (29.1 to 29.5)

### 29.1 Introduction
File: `29-1-introduction.tsx`
* **Core Banking Solutions (CBS):** Centralized banking architecture, Finacle, Temenos T24, Flora Bank; **Bangladesh Payment Systems (Must-Know for Bank IT Exams):**
  * **NPSB** (National Payment Switch Bangladesh)
  * **BEFTN** (Bangladesh Electronic Funds Transfer Network)
  * **RTGS** (Real-Time Gross Settlement)
  * **BACPS** (Bangladesh Automated Cheque Processing System — MICR)
  * **BACH** (Bangladesh Automated Clearing House)
  * **Binimoy** (Interoperable Digital Transaction Platform) & **Bangla QR**.
* **International Financial Messaging:** **SWIFT** (Society for Worldwide Interbank Financial Telecommunication) network & BIC codes.

### 29.2 ATM Card
File: `29-2-atm-card.tsx`
* **Card & ATM Technology:** Magnetic Stripe vs. EMV Chip Cards (Dynamic cryptogram security), Debit/Credit/Prepaid cards, CVV/CVC, PCI-DSS compliance, ATM components, and Transaction authorization flow (Issuer Bank, Acquirer Bank, Card Network - Visa/Mastercard/NexusPay).

### 29.3 Bitcoin
File: `29-3-bitcoin.tsx`
* **Cryptocurrency & CBDC:** Bitcoin decentralized network, Mining, Public/Private Wallet keys, Double-spending prevention, and Central Bank Digital Currency (CBDC) concepts.

### 29.4 Switching Software
File: `29-4-switching-software.tsx`
* **Payment Switching Architecture:** ISO 8583 Financial Transaction Card Originated Messages standard, ATM/POS Transaction Switching, Routing to Core Banking System, and Reconciliation/Settlement.

### 29.5 Agent Banking
File: `29-5-agent-banking.tsx`
* **Financial Inclusion Technology:** Biometric (Fingerprint) authentication, POS terminals, Real-time CBS integration, Agent liquidity/float management, and Mobile Financial Services (MFS - bKash, Nagad, Rocket) interoperability.

## Commit plan (minimum)
1. `feat(ch29): add 29.1 introduction lesson`
2. `feat(ch29): add 29.2 atm card lesson`
3. `feat(ch29): add 29.3 bitcoin lesson`
4. `feat(ch29): add 29.4 switching software lesson`
5. `feat(ch29): add 29.5 agent banking lesson`
6. `feat(ch29): add MCQ bank`
7. `feat(ch29): add written questions and rubrics`
8. `test(ch29): verify visualizer logic and register lessons`

## Done when
- [ ] All 5 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `55-chapter-30-numerical-analysis`
