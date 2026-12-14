# Task 21 — Chapter 07: Data Communication & Computer Networking (part 2 of 3)

**Branch:** `feature/21-chapter-07-data-communication-and-networking-part-2`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `20-chapter-07-data-communication-and-networking-part-1` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/07-data-communication-and-networking/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

The chapter folder already exists from earlier parts. Extend `index.ts` and the banks; never change existing question IDs. Do not mark the chapter complete yet.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** OSI encapsulation; line coding waveform drawer; TCP three-way handshake; subnetting calculator with binary view; CRC and Hamming code step-through; topology diagrams; sliding window; routing table walk-through
**Worked example types:** IPv4 subnetting and VLSM; Nyquist and Shannon capacity; transmission and propagation delay; CRC and Hamming; routing calculations
**Accuracy rules:** Unit-test subnetting, CRC and Hamming logic. Check protocol ports and behaviour against current standards.

**Question banks**
- MCQs: at least 30 new ones in this part (5 per sub-topic)
- Written: at least 2 new questions in this part
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (7.8 to 7.13)

### 7.8 Switching
File: `7-8-switching.tsx`
* **Switching Techniques:** Circuit Switching (dedicated path, setup/transfer/teardown), Packet Switching (Datagram approach vs. Virtual-Circuit approach), and Message Switching (Store-and-forward).

### 7.9 Topology
File: `7-9-topology.tsx`
* **Physical & Logical Topologies:** Mesh (number of cables = $\frac{n(n-1)}{2}$), Star, Bus, Ring, Tree, and Hybrid topologies — fault tolerance, scalability, and cost trade-offs.

### 7.10 Computer Network
File: `7-10-computer-network.tsx`
* **Network Classifications by Scale:** PAN, LAN, CAN, MAN, and WAN; Intranet vs. Extranet vs. Internet; Peer-to-Peer vs. Client-Server architectures.

### 7.11 Components of a Computer Network
File: `7-11-components-of-a-computer-network.tsx`
* **Networking Hardware by OSI Layer:**
  * Physical Layer: Repeater, Hub (multiport repeater, single collision/broadcast domain).
  * Data Link Layer: Bridge, Layer-2 Switch (MAC address table, splits collision domains, single broadcast domain), NIC.
  * Network Layer: Router (IP routing table, splits broadcast domains), Layer-3 Switch.
  * Application/Multi-layer: Gateway, Firewall, Access Point (AP), Modem.

### 7.12 Network Models
File: `7-12-network-models.tsx`
* **OSI 7-Layer Reference Model:** Physical, Data Link, Network, Transport, Session, Presentation, Application — exact functions, Protocols, and PDU names (Bits, Frames, Packets, Segments, Data) at every layer.
* **TCP/IP Protocol Suite:** 4-Layer / 5-Layer architecture comparison with OSI; Encapsulation and Decapsulation process.

### 7.13 Congestion Control
File: `7-13-congestion-control.tsx`
* **Flow Control vs. Congestion Control:** Sliding Window Protocol, Go-Back-N ARQ, and Selective Repeat ARQ.
* **TCP Congestion Control Mechanisms:** Slow Start, Congestion Avoidance (AIMD - Additive Increase Multiplicative Decrease), Fast Retransmit, and Fast Recovery; Open-loop vs. Closed-loop (Leaky Bucket & Token Bucket algorithms).

## Commit plan (minimum)
1. `feat(ch07): add 7.8 switching lesson`
2. `feat(ch07): add 7.9 topology lesson`
3. `feat(ch07): add 7.10 computer network lesson`
4. `feat(ch07): add 7.11 components of a computer network lesson`
5. `feat(ch07): add 7.12 network models lesson`
6. `feat(ch07): add 7.13 congestion control lesson`
7. `feat(ch07): add MCQ bank`
8. `feat(ch07): add written questions and rubrics`
9. `test(ch07): verify visualizer logic and register lessons`

## Done when
- [ ] All 6 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `22-chapter-07-data-communication-and-networking-part-3`
