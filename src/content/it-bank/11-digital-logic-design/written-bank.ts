export const written = [
  {
    id: "11-wr-01",
    subtopicSlug: "11-1-number-system",
    marks: 5,
    question:
      "Convert (3A.8)₁₆ to decimal and represent −10 using 8-bit two's complement. State the signed range and overflow rule.",
    modelAnswer:
      "3A.8₁₆ = 3×16 + 10 + 8/16 = 58.5₁₀. For −10, write +10 as 00001010, invert to 11110101 and add one: 11110110. An 8-bit two's-complement value ranges from −128 to 127. Overflow occurs when same-sign operands produce an opposite-sign result.",
    rubric: [
      { criterion: "Correct radix expansion and 58.5 result", points: 2 },
      { criterion: "Correct two's-complement encoding", points: 1 },
      { criterion: "Correct range", points: 1 },
      { criterion: "Correct overflow condition", points: 1 },
    ],
  },
  {
    id: "11-wr-02",
    subtopicSlug: "11-5-logic-gates",
    marks: 5,
    question:
      "Show how to realize NOT, AND and OR using NAND gates only, then express F=A+B as a NAND-only circuit.",
    modelAnswer:
      "NOT A = A NAND A. AND: first form N=A NAND B, then N NAND N = AB. OR: (A NAND A) NAND (B NAND B) = A+B by De Morgan. Thus F=A+B is (A NAND A) NAND (B NAND B).",
    rubric: [
      { criterion: "NAND inverter", points: 1 },
      { criterion: "NAND-only AND", points: 1 },
      { criterion: "NAND-only OR with De Morgan", points: 2 },
      { criterion: "Correct final F network", points: 1 },
    ],
  },
  {
    id: "11-wr-03",
    subtopicSlug: "11-6-binary-adder",
    marks: 10,
    question: "Design a full-adder stage from its truth behavior. State the Sum and Carry equations, calculate the outputs for A=1, B=1, Cin=0, and compare ripple-carry with carry look-ahead adders.",
    modelAnswer: "A full adder adds A, B and Cin. Sum=A⊕B⊕Cin. Cout=AB+Cin(A⊕B), equivalently the majority function. For 1,1,0, Sum=0 and Cout=1. A ripple-carry adder chains stages so each carry waits for the prior stage; it is simple but delay grows with width. A carry look-ahead adder uses generate Gᵢ=AᵢBᵢ and propagate Pᵢ=Aᵢ⊕Bᵢ to compute carries in parallel, trading more logic and wiring for speed.",
    rubric: [
      { criterion: "Correct Sum equation", points: 2 },
      { criterion: "Correct Carry equation or majority description", points: 2 },
      { criterion: "Correct evaluated outputs", points: 2 },
      { criterion: "Ripple carry operation and limitation", points: 2 },
      { criterion: "Carry look-ahead method and trade-off", points: 2 },
    ],
  },
  {
    id: "11-wr-04",
    subtopicSlug: "11-10-register-and-counter",
    marks: 10,
    question: "Compare SISO, SIPO, PISO and PIPO registers. Then determine the minimum flip-flop count for a MOD-12 counter and compare asynchronous ripple and synchronous counter clocking.",
    modelAnswer: "SISO accepts serial data and produces serial data; SIPO accepts serial and exposes parallel outputs; PISO loads parallel data and shifts serially; PIPO loads and reads a word in parallel. For MOD-12, choose the smallest n such that 2ⁿ≥12: n=4 because 8<12≤16. A ripple counter clocks each later stage from the preceding stage output, so propagation delay accumulates. A synchronous counter clocks all stages together and uses combinational next-state logic, reducing interstage ripple delay at the cost of additional logic.",
    rubric: [
      { criterion: "Correct SISO operation", points: 1 },
      { criterion: "Correct SIPO operation", points: 1 },
      { criterion: "Correct PISO operation", points: 1 },
      { criterion: "Correct PIPO operation", points: 1 },
      { criterion: "MOD-N condition and four flip-flop calculation", points: 2 },
      { criterion: "Ripple clocking and delay", points: 2 },
      { criterion: "Synchronous clocking and comparison", points: 2 },
    ],
  },
];
