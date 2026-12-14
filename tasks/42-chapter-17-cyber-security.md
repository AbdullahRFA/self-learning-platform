# Task 42 — Chapter 17: Cyber Security

**Branch:** `feature/42-chapter-17-cyber-security`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `41-chapter-16-internet-of-things` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/17-cyber-security/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** symmetric vs asymmetric encryption flow; digital signature sign and verify flow; attack sequence diagrams
**Worked example types:** simple cipher and RSA calculations with small numbers; choosing controls for a banking scenario
**Accuracy rules:** Explain attacks from the defender's view with no usable attack code or steps. Mark broken or outdated algorithms.

**Question banks**
- MCQs: at least 30, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (17.1 to 17.6)

### 17.1 Cyber security
File: `17-1-cyber-security.tsx`
* **CIA Triad & Security Principles:** Confidentiality, Integrity, and Availability (plus Non-repudiation and Authenticity); AAA Framework (Authentication, Authorization, Accounting); Multi-Factor Authentication (MFA) and Zero Trust Architecture.

### 17.2 Types of Cyber Attacks
File: `17-2-types-of-cyber-attacks.tsx`
* **Common Attack Vectors:**
  * Phishing, Spear Phishing, Whaling, Vishing, and Smishing.
  * Denial of Service (DoS) & Distributed Denial of Service (DDoS - SYN Flood, Amplification).
  * Man-in-the-Middle (MitM) & Session Hijacking.
  * SQL Injection (SQLi), Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF).
  * Zero-Day Exploit, Brute Force, Credential Stuffing, and DNS Spoofing.

### 17.3 Types of Cyber Attackers
File: `17-3-types-of-cyber-attackers.tsx`
* **Threat Actor Profiles:** White Hat (Ethical Hackers), Black Hat, Grey Hat, Script Kiddies, Hacktivists, State-Sponsored Actors, and Insider Threats; Penetration Testing phases (Reconnaissance, Scanning, Gaining Access, Maintaining Access, Covering Tracks).

### 17.4 Digital Signature
File: `17-4-digital-signature.tsx`
* **Digital Signature Mechanism:** How hashing + asymmetric encryption ensures **Authenticity, Integrity, and Non-repudiation** (Signing with Sender's Private Key, Verifying with Sender's Public Key); Public Key Infrastructure (PKI), Certificate Authority (CA), and X.509 Digital Certificates.

### 17.5 Encryption & Decryption
File: `17-5-encryption-and-decryption.tsx`
* **Cryptographic Paradigms:** Plaintext, Ciphertext, Key; Symmetric Key Cryptography (Single shared key — fast, key distribution challenge) vs. Asymmetric Key Cryptography (Public/Private key pair — solves key distribution, slower); Hybrid Encryption (SSL/TLS handshake).

### 17.6 Algorithms
File: `17-6-algorithms.tsx`
* **Cryptographic Algorithms & Key Sizes:**
  * **Symmetric:** DES (56-bit), 3DES, AES (128, 192, 256-bit).
  * **Asymmetric:** RSA (Prime factorization math — step-by-step $p, q, n, \phi(n), e, d$ calculation frequently asked in written exams), Diffie-Hellman Key Exchange, and ECC (Elliptic Curve Cryptography).
  * **Hashing (One-way):** MD5 (128-bit - broken), SHA-1 (160-bit), SHA-256 / SHA-3; Salting passwords.

## Commit plan (minimum)
1. `feat(ch17): add 17.1 cyber security lesson`
2. `feat(ch17): add 17.2 types of cyber attacks lesson`
3. `feat(ch17): add 17.3 types of cyber attackers lesson`
4. `feat(ch17): add 17.4 digital signature lesson`
5. `feat(ch17): add 17.5 encryption & decryption lesson`
6. `feat(ch17): add 17.6 algorithms lesson`
7. `feat(ch17): add MCQ bank`
8. `feat(ch17): add written questions and rubrics`
9. `test(ch17): verify visualizer logic and register lessons`

## Done when
- [ ] All 6 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `43-chapter-18-cloud-computing`
