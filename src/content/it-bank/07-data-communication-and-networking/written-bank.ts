export const written = [
  {
    id: "07-wr-01",
    subtopicSlug: "7-1-data-communication",
    marks: 5,
    question:
      "A 2,000-byte packet crosses a 4 Mbit/s link over a 600 km path. Assume propagation speed is 2×10⁸ m/s and ignore processing and queuing. Calculate transmission and propagation delays, then state the total one-way delay.",
    modelAnswer:
      "Transmission delay = (2,000×8)/(4×10⁶) = 0.004 s = 4 ms. Propagation delay = 600,000/(2×10⁸) = 0.003 s = 3 ms. Total one-way delay = 4+3 = 7 ms.",
    rubric: [
      {
        criterion: "Convert packet length and calculate transmission delay",
        points: 2,
      },
      {
        criterion: "Calculate propagation delay with consistent units",
        points: 2,
      },
      { criterion: "Add delays and state total", points: 1 },
    ],
  },
  {
    id: "07-wr-02",
    subtopicSlug: "7-2-digital-transmission",
    marks: 5,
    question:
      "A noisy channel has bandwidth 4 kHz and SNR 15 (linear). Calculate Shannon capacity. Then state the minimum PCM sampling rate for an analog message whose highest frequency is 3.4 kHz.",
    modelAnswer:
      "Shannon capacity C=B log₂(1+SNR)=4,000 log₂16=4,000×4=16,000 bit/s (16 kbit/s). The Nyquist sampling condition is fₛ≥2fmax, so fₛ≥6.8 ksample/s.",
    rubric: [
      { criterion: "Substitute Shannon formula and linear SNR", points: 2 },
      { criterion: "Evaluate logarithm and capacity", points: 1 },
      { criterion: "Apply twice-maximum-frequency sampling rule", points: 2 },
    ],
  },
  {
    id: "07-wr-03",
    subtopicSlug: "7-9-topology",
    marks: 5,
    question: "A campus requires a full mesh among 7 core sites. Calculate the number of links and state one benefit and one cost of this topology.",
    modelAnswer: "Links = n(n−1)/2 = 7×6/2 = 21. Multiple direct paths provide high fault tolerance; the 21 links require substantial cabling and port cost.",
    rubric: [{ criterion: "State the full-mesh formula", points: 1 }, { criterion: "Calculate 21 links", points: 2 }, { criterion: "Identify a valid resilience benefit", points: 1 }, { criterion: "Identify cost or complexity trade-off", points: 1 }],
  },
  {
    id: "07-wr-04",
    subtopicSlug: "7-12-network-models",
    marks: 5,
    question: "Describe encapsulation from an application through Ethernet and name the PDU at the Transport, Network, Data Link, and Physical layers.",
    modelAnswer: "The application creates data. Transport adds its header to form a TCP segment (or UDP datagram); Network adds an IP header to form a packet; Data Link adds a frame header/trailer to form a frame; Physical transmits bits. The receiver removes these headers in reverse order.",
    rubric: [{ criterion: "Correct top-down encapsulation order", points: 1 }, { criterion: "Transport PDU", points: 1 }, { criterion: "Network and Data Link PDUs", points: 2 }, { criterion: "Physical bits and reverse decapsulation", points: 1 }],
  },
  {
    id: "07-wr-05",
    subtopicSlug: "7-14-ip-addressing",
    marks: 10,
    question: "A company receives 192.168.40.0/24 and needs LANs for 100, 50, and 20 hosts. Using VLSM, assign aligned subnets in descending host requirement. For each subnet, state prefix, network, first and last usable addresses, and broadcast. State how many /24 subnets would result if split uniformly into /26 blocks.",
    modelAnswer: "Allocate 100 hosts: /25 (126 usable), 192.168.40.0/25; hosts .1–.126; broadcast .127. Allocate 50 hosts: /26 (62 usable), 192.168.40.128/26; hosts .129–.190; broadcast .191. Allocate 20 hosts: /27 (30 usable), 192.168.40.192/27; hosts .193–.222; broadcast .223. The remaining .224/27 stays available. A /24 split into /26 borrows two bits and yields 2²=4 subnets.",
    rubric: [
      { criterion: "Choose /25 for 100 hosts and give correct range", points: 3 },
      { criterion: "Choose /26 for 50 hosts and give correct aligned range", points: 3 },
      { criterion: "Choose /27 for 20 hosts and give correct range", points: 2 },
      { criterion: "Calculate four uniform /26 subnets", points: 2 },
    ],
  },
  {
    id: "07-wr-06",
    subtopicSlug: "7-15-error-detection-and-correction",
    marks: 10,
    question: "For data 1101 and CRC generator 1011, show the appended-zero division and transmitted codeword. Then encode 1011 using even-parity Hamming (7,4), and explain how a single flipped bit at position 6 is located.",
    modelAnswer: "The generator has degree 3, so append three zeroes: 1101000. Modulo-2 XOR division by 1011 gives remainder 001, so transmit 1101001. For Hamming (7,4), parity positions are 1,2,4 and data 1011 occupies positions 3,5,6,7. p1=1⊕0⊕1=0; p2=1⊕1⊕1=1; p4=0⊕1⊕1=0. The codeword is 0110011. If bit 6 flips, checks p2 and p4 fail while p1 passes, giving syndrome 110₂=6; flip position 6 to correct it.",
    rubric: [
      { criterion: "Append three zeroes and show CRC division setup", points: 2 },
      { criterion: "Correct CRC remainder and transmitted codeword", points: 2 },
      { criterion: "Place Hamming data and calculate all parity bits", points: 3 },
      { criterion: "Give codeword and explain syndrome 6 correction", points: 3 },
    ],
  },
];
