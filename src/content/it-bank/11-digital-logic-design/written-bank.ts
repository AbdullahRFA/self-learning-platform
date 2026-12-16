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
];
