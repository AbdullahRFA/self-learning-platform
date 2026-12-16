export const written = [
  {
    id: "08-wr-01",
    subtopicSlug: "8-1-telecommunication",
    marks: 5 as const,
    question: "Describe the roles of MS, BTS, BSC, MSC, HLR and VLR in a cellular call, in sequence where applicable.",
    modelAnswer: "The MS is the subscriber handset/SIM. It communicates by radio with a BTS. A BSC manages radio resources for its BTSs and forwards traffic/control toward an MSC. The MSC switches calls and coordinates mobility. The HLR holds the subscriber's home profile and services, while the VLR temporarily holds relevant data for subscribers currently visiting the MSC area. A simplified path is MS → BTS → BSC → MSC, with HLR/VLR lookups as needed.",
    rubric: [{ criterion: "Defines MS and BTS roles", points: 1 }, { criterion: "Explains BSC radio-resource role", points: 1 }, { criterion: "Explains MSC switching role", points: 1 }, { criterion: "Distinguishes HLR home data from VLR temporary data", points: 2 }],
  },
  {
    id: "08-wr-02",
    subtopicSlug: "8-1-telecommunication",
    marks: 5 as const,
    question: "Compare hard and soft handoff, and state one role of frequency reuse and cell splitting.",
    modelAnswer: "Hard handoff is break-before-make: the old link ends before the new one is established. Soft handoff is make-before-break: overlapping links are maintained briefly, often in CDMA systems. Frequency reuse assigns the same channels to sufficiently separated cells to raise capacity while controlling interference. Cell splitting creates smaller cells in busy areas to permit more spatial reuse, at the cost of additional sites and handovers.",
    rubric: [{ criterion: "Correct hard handoff definition", points: 1 }, { criterion: "Correct soft handoff definition", points: 1 }, { criterion: "Explains frequency reuse", points: 1 }, { criterion: "Explains cell splitting and trade-off", points: 2 }],
  },
  {
    id: "08-wr-03",
    subtopicSlug: "8-1-telecommunication",
    marks: 10 as const,
    question: "Trace the development from 1G to 5G, including FDMA, TDMA, CDMA, GSM, GPRS/EDGE, UMTS, LTE/OFDMA and 5G NR features.",
    modelAnswer: "1G systems carried analog voice and commonly separated users by FDMA. 2G introduced digital cellular service; GSM uses TDMA time slots on frequency carriers, while CDMA is another multiple-access family. GPRS added packet data to GSM and EDGE improved GSM-family data rates. UMTS is a 3G family technology using wideband CDMA radio access. LTE is 4G: the downlink uses OFDMA, dividing an orthogonal subcarrier grid among users (the uplink uses SC-FDMA). 5G NR supports multiple frequency ranges and flexible radio operation. Massive MIMO supports beamforming and spatial streams; mmWave can offer broad bandwidth with shorter, blockage-sensitive coverage; network slicing creates logically separated service networks on shared infrastructure.",
    rubric: [{ criterion: "1G analog and FDMA", points: 1 }, { criterion: "2G digital, GSM/TDMA and CDMA", points: 2 }, { criterion: "GPRS and EDGE distinction", points: 1 }, { criterion: "UMTS and 3G", points: 1 }, { criterion: "LTE/4G with OFDMA downlink", points: 2 }, { criterion: "5G NR plus Massive MIMO, mmWave and slicing", points: 3 }],
  },
  {
    id: "08-wr-04",
    subtopicSlug: "8-2-internal-backbone",
    marks: 10 as const,
    question: "Explain optical backbone transport, DWDM, submarine cable connectivity in Bangladesh, ISP tiers and the purpose of BDIX. A system carries 32 wavelengths at 100 Gbit/s: calculate ideal aggregate capacity.",
    modelAnswer: "An optical fiber backbone transports high-volume traffic using light. SONET/SDH provide synchronous framing and transport hierarchies; DWDM carries multiple wavelength channels over one fiber. Submarine cables extend fiber routes between landing stations and countries. Bangladesh has landing connectivity through SEA-ME-WE 4 at Cox's Bazar and SEA-ME-WE 5 at Kuakata. BSCPLC is implementing SEA-ME-WE 6; its FY2024–25 annual report documents cable installation at Cox's Bazar, and the October 2026 government update planned commercial service for early 2027. Tier 1 providers commonly achieve global reach through settlement-free peering; Tier 2 combines peering with paid transit; Tier 3 commonly buys upstream transit. BDIX is an IXP where networks exchange traffic locally. Capacity = 32 × 100 Gbit/s = 3,200 Gbit/s = 3.2 Tbit/s before overhead and protection.",
    rubric: [{ criterion: "Explains fiber backbone and SONET/SDH", points: 2 }, { criterion: "Explains DWDM wavelength multiplexing", points: 1 }, { criterion: "Correct SMW4/SMW5 Bangladesh landing context and SMW6 caveat", points: 2 }, { criterion: "Distinguishes Tier 1, Tier 2 and Tier 3", points: 2 }, { criterion: "Defines BDIX/IXP purpose", points: 1 }, { criterion: "Correct multiplication, units and ideal-capacity caveat", points: 2 }],
  },
];
