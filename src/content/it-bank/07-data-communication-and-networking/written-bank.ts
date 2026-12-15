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
];
