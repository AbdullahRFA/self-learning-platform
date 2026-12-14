# Task 22 — Chapter 07: Data Communication & Computer Networking (part 3 of 3)

**Branch:** `feature/22-chapter-07-data-communication-and-networking-part-3`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `21-chapter-07-data-communication-and-networking-part-2` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/07-data-communication-and-networking/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

The chapter folder already exists from earlier parts. Extend `index.ts` and the banks; never change existing question IDs. This is the last part: set `contentComplete: true`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** OSI encapsulation; line coding waveform drawer; TCP three-way handshake; subnetting calculator with binary view; CRC and Hamming code step-through; topology diagrams; sliding window; routing table walk-through
**Worked example types:** IPv4 subnetting and VLSM; Nyquist and Shannon capacity; transmission and propagation delay; CRC and Hamming; routing calculations
**Accuracy rules:** Unit-test subnetting, CRC and Hamming logic. Check protocol ports and behaviour against current standards.

**Question banks**
- MCQs: at least 30 new ones in this part (5 per sub-topic); the whole chapter needs at least 95
- Written: at least 2 new questions in this part; the whole chapter needs at least two 5-mark and two 10-mark
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (7.14 to 7.19)

### 7.14 IP Addressing
File: `7-14-ip-addressing.tsx`
* **IPv4 Addressing (Guaranteed Written Math):** Dotted-decimal notation, Classful addressing (Classes A, B, C, D, E, Private IP ranges `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, Loopback `127.0.0.0/8`).
* **Subnetting & VLSM (Variable Length Subnet Masking):** CIDR notation (`/n`), calculating Network Address, Broadcast Address, First/Last Usable Host IP, Total Usable Hosts ($2^h - 2$), and Subnets ($2^s$).
* **NAT & PAT:** Network Address Translation, Port Address Translation, and IPv4 exhaustion solutions.
* **IPv6 Addressing:** 128-bit hexadecimal format, zero compression rules, Unicast/Multicast/Anycast, and Dual-Stack / Tunneling transition mechanisms.

### 7.15 Error Detection and Correction
File: `7-15-error-detection-and-correction.tsx`
* **Error Detection Methods:** Single-bit Parity, 2D Parity, Checksum, and Cyclic Redundancy Check (CRC — polynomial binary division worked examples).
* **Error Correction:** Hamming Distance ($d_{min}$ for detecting $s$ errors: $s+1$; for correcting $t$ errors: $2t+1$) and Hamming Code construction.

### 7.16 Protocols
File: `7-16-protocols.tsx`
* **Essential Protocols & Well-Known Port Numbers:**
  * Transport: TCP (3-Way Handshake: `SYN`, `SYN-ACK`, `ACK`, Connection termination) vs. UDP.
  * Application: HTTP (`80`), HTTPS (`443`), FTP (`20, 21`), SSH (`22`), Telnet (`23`), SMTP (`25`), DNS (`53` - Iterative vs. Recursive resolution), DHCP (`67, 68` - DORA process), POP3 (`110`), IMAP (`143`), SNMP (`161, 162`).
  * Network/Link: ARP, RARP, ICMP (`ping`, `traceroute`), IGMP.

### 7.17 Advance Networking (Routing)
File: `7-17-advance-networking-routing.tsx`
* **Routing Algorithms & Protocols:** Static vs. Dynamic Routing; Interior Gateway Protocols (IGP): Distance Vector (**RIP** - Bellman-Ford, hop count max 15) vs. Link State (**OSPF** - Dijkstra, areas, cost metric); Exterior Gateway Protocol (EGP): Path Vector (**BGP**).

### 7.18 Some Others Topics
File: `7-18-some-others-topics.tsx`
* **Modern Network Concepts:** VLAN (Virtual LAN, 802.1Q trunking), VPN (IPsec, SSL/TLS VPN), SDN (Software-Defined Networking - Control plane vs. Data plane), MPLS, and Wi-Fi Standards (802.11a/b/g/n/ac/ax).

### 7.19 Basic Networking Command (Cisco)
File: `7-19-basic-networking-command-cisco.tsx`
* **Cisco IOS Modes & Commands:** User EXEC (`>`), Privileged EXEC (`#`), Global Config (`(config)#`); `show ip interface brief`, `show running-config`, `show ip route`, `ip address`, `no shutdown`, and Windows/Linux diagnostic tools (`ipconfig`/`ifconfig`, `ping`, `tracert`/`traceroute`, `netstat`, `nslookup`).

## Commit plan (minimum)
1. `feat(ch07): add 7.14 ip addressing lesson`
2. `feat(ch07): add 7.15 error detection and correction lesson`
3. `feat(ch07): add 7.16 protocols lesson`
4. `feat(ch07): add 7.17 advance networking (routing) lesson`
5. `feat(ch07): add 7.18 some others topics lesson`
6. `feat(ch07): add 7.19 basic networking command (cisco) lesson`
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

**Next task:** `23-chapter-09-operating-system`
