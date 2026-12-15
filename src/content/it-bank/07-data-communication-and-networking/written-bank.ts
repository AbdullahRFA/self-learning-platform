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
];
