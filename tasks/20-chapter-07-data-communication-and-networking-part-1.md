# Task 20 — Chapter 07: Data Communication & Computer Networking (part 1 of 3)

**Branch:** `feature/20-chapter-07-data-communication-and-networking-part-1`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `19-chapter-06-database-management-system-part-2` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/07-data-communication-and-networking/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

This chapter is split. Create the chapter folder, `index.ts` (with `contentComplete: false`), both banks and the loader entry now.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** OSI encapsulation; line coding waveform drawer; TCP three-way handshake; subnetting calculator with binary view; CRC and Hamming code step-through; topology diagrams; sliding window; routing table walk-through
**Worked example types:** IPv4 subnetting and VLSM; Nyquist and Shannon capacity; transmission and propagation delay; CRC and Hamming; routing calculations
**Accuracy rules:** Unit-test subnetting, CRC and Hamming logic. Check protocol ports and behaviour against current standards.

**Question banks**
- MCQs: at least 35 new ones in this part (5 per sub-topic)
- Written: at least 2 new questions in this part
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (7.1 to 7.7)

### 7.1 Data Communication
File: `7-1-data-communication.tsx`
* **Core Components & Data Flow:** Sender, Receiver, Message, Medium, Protocol; Transmission Modes: Simplex, Half-Duplex, and Full-Duplex.
* **Performance Metrics:** Bandwidth (Hz vs. bps), Throughput, Latency/Delay (Propagation, Transmission, Queuing, Processing delay), and Jitter.

### 7.2 Digital Transmission
File: `7-2-digital-transmission.tsx`
* **Digital-to-Digital Conversion:** Bit rate vs. Baud rate ($S = c \times N \times \frac{1}{r}$), Nyquist Bit Rate ($BitRate = 2 \times B \times \log_2 L$), and Shannon Capacity ($C = B \log_2 (1 + SNR)$ — frequent math problem).
* **Analog-to-Digital Conversion:** Pulse Code Modulation (PCM) — Sampling (Nyquist Theorem: $f_s \ge 2 f_{max}$), Quantization, and Encoding; Delta Modulation.
* **Transmission Modes:** Parallel vs. Serial Transmission (Asynchronous, Synchronous, Isochronous).

### 7.3 Line coding
File: `7-3-line-coding.tsx`
* **Line Coding Schemes:** Unipolar (NRZ), Polar (NRZ-L, NRZ-I, RZ, Manchester, Differential Manchester), Bipolar (AMI, Pseudoternary), and Block Coding (`4B/5B`, `8B/10B`).
* **Key Characteristics:** Self-synchronization, DC component elimination, and Baseline wandering.

### 7.4 Modulation and Demodulation
File: `7-4-modulation-and-demodulation.tsx`
* **Digital-to-Analog Modulation:** Amplitude Shift Keying (ASK), Frequency Shift Keying (FSK), Phase Shift Keying (PSK - BPSK, QPSK), and Quadrature Amplitude Modulation (QAM).
* **Constellation Diagrams:** Calculating bits per baud ($\log_2 M$) for QAM-16, QAM-64, and QAM-256.

### 7.5 Analog Transmission
File: `7-5-analog-transmission.tsx`
* **Analog-to-Analog Modulation:** Amplitude Modulation (AM), Frequency Modulation (FM), and Phase Modulation (PM) — bandwidth formulas and noise immunity comparison.

### 7.6 Bandwidth Utilization
File: `7-6-bandwidth-utilization.tsx`
* **Multiplexing Techniques:** Frequency Division Multiplexing (FDM), Wavelength Division Multiplexing (WDM), and Time Division Multiplexing (Synchronous TDM vs. Statistical TDM).
* **Spread Spectrum:** Frequency Hopping Spread Spectrum (FHSS) and Direct Sequence Spread Spectrum (DSSS).

### 7.7 Transmission Media
File: `7-7-transmission-media.tsx`
* **Guided Media:** Twisted Pair Cable (UTP vs. STP, Cat5e, Cat6, Cat6a, T568A/T568B straight-through vs. crossover wiring), Coaxial Cable, and Fiber-Optic Cable (Single-mode vs. Multi-mode, Total Internal Reflection, Core/Cladding).
* **Unguided (Wireless) Media:** Radio Waves, Microwaves (Terrestrial & Satellite — GEO, MEO, LEO orbits), and Infrared.
* **Transmission Impairments:** Attenuation (Decibel $dB$ calculations), Distortion, and Noise (Thermal, Induced, Crosstalk, Impulse).

## Commit plan (minimum)
1. `feat(ch07): add 7.1 data communication lesson`
2. `feat(ch07): add 7.2 digital transmission lesson`
3. `feat(ch07): add 7.3 line coding lesson`
4. `feat(ch07): add 7.4 modulation and demodulation lesson`
5. `feat(ch07): add 7.5 analog transmission lesson`
6. `feat(ch07): add 7.6 bandwidth utilization lesson`
7. `feat(ch07): add 7.7 transmission media lesson`
8. `feat(ch07): add MCQ bank`
9. `feat(ch07): add written questions and rubrics`
10. `test(ch07): verify visualizer logic and register lessons`

## Done when
- [ ] All 7 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `21-chapter-07-data-communication-and-networking-part-2`
