# Task 44 — Chapter 19: Information Security

**Branch:** `feature/44-chapter-19-information-security`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `43-chapter-18-cloud-computing` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/19-information-security/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** CIA triad explorer; network with firewall, IDS/IPS placement
**Worked example types:** key and hash concept problems; identifying attacks from symptoms
**Accuracy rules:** Defensive explanations only. Avoid repeating chapter 17; cross-link to it.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (19.1 to 19.5)

### 19.1 Information Security
File: `19-1-information-security.tsx`
* **InfoSec Governance & Risk:** ISO/IEC 27001 standards, Risk Management (Threat, Vulnerability, Risk, Exploit), Business Continuity Plan (BCP), Disaster Recovery Plan (DRP), RPO (Recovery Point Objective), and RTO (Recovery Time Objective).

### 19.2 Network Attacks
File: `19-2-network-attacks.tsx`
* **Network-Level Threats:** Packet Sniffing, ARP Spoofing/Poisoning, MAC Flooding, IP Spoofing, Replay Attacks, and Rogue Access Points (Evil Twin).

### 19.3 Different types of malwares
File: `19-3-different-types-of-malwares.tsx`
* **Malware Analysis & Behavior:** Ransomware (Crypto vs. Locker), Fileless Malware, Botnets (Command & Control servers), Backdoors, and Dropper/Loader payloads.

### 19.4 Network Infrastructure devices
File: `19-4-network-infrastructure-devices.tsx`
* **Security Appliances:**
  * **Firewall:** Packet Filtering, Stateful Inspection, Proxy/Application-level Gateway, and Next-Generation Firewall (NGFW).
  * **IDS vs. IPS:** Intrusion Detection System (passive alerting) vs. Intrusion Prevention System (active inline blocking); Signature-based vs. Anomaly-based detection.
  * **DMZ (Demilitarized Zone), WAF (Web Application Firewall), Proxy Server, and Load Balancer.**

### 19.5 Cryptography
File: `19-5-cryptography.tsx`
* **Classical & Modern Ciphers:** Substitution Ciphers (Caesar Cipher, Playfair), Transposition Ciphers, Stream Ciphers vs. Block Ciphers (ECB, CBC modes), and SSL/TLS protocol handshake.

## Commit plan (minimum)
1. `feat(ch19): add 19.1 information security lesson`
2. `feat(ch19): add 19.2 network attacks lesson`
3. `feat(ch19): add 19.3 different types of malwares lesson`
4. `feat(ch19): add 19.4 network infrastructure devices lesson`
5. `feat(ch19): add 19.5 cryptography lesson`
6. `feat(ch19): add MCQ bank`
7. `feat(ch19): add written questions and rubrics`
8. `test(ch19): verify visualizer logic and register lessons`

## Done when
- [ ] All 5 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `45-chapter-20-big-data`
