# Task 41 — Chapter 16: Internet of Things (IoT)

**Branch:** `feature/41-chapter-16-internet-of-things`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `40-chapter-15-web-technology` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/16-internet-of-things/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** IoT layered architecture; sensor to cloud data flow
**Worked example types:** protocol comparison (for example MQTT vs HTTP) and application design questions
**Accuracy rules:** Verify protocol and standard facts.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (16.1 to 16.2)

### 16.1 IoT
File: `16-1-iot.tsx`
* **IoT Architecture & Ecosystem:** Perception/Sensing Layer (Sensors & Actuators), Network/Gateway Layer, Edge/Fog Computing Layer, and Application Layer.
* **IoT Communication Protocols:** MQTT (Publish/Subscribe broker model), CoAP, Zigbee, LoRaWAN, Bluetooth Low Energy (BLE), and RFID/NFC.

### 16.2 Challenges in IoT
File: `16-2-challenges-in-iot.tsx`
* **Key Bottlenecks:** Device security & lack of encryption, Interoperability & standardization issues, Scalability (IPv6 necessity), Power consumption, and Data privacy regulations.

## Commit plan (minimum)
1. `feat(ch16): add 16.1 iot lesson`
2. `feat(ch16): add 16.2 challenges in iot lesson`
3. `feat(ch16): add MCQ bank`
4. `feat(ch16): add written questions and rubrics`
5. `test(ch16): verify visualizer logic and register lessons`

## Done when
- [ ] All 2 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `42-chapter-17-cyber-security`
