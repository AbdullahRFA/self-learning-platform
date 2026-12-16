export const written = [
  {
    id: "01-wr-01",
    subtopicSlug: "1-2-central-processing-unit",
    marks: 5,
    question:
      "Describe the fetch–decode–execute cycle and explain the roles of PC, MAR, MDR and IR.",
    modelAnswer:
      "The PC holds the next instruction address. During fetch, its address is copied to the MAR; memory returns the instruction through the MDR, and the instruction is loaded into the IR. The PC is advanced or changed by a branch. The control unit decodes the instruction in the IR, selects operands and control signals, then the ALU or another execution unit performs the operation and writes the result.",
    rubric: [
      { criterion: "Correct fetch sequence and data path", points: 2 },
      { criterion: "Accurate roles of PC, MAR, MDR and IR", points: 2 },
      { criterion: "Decode, execute and next-instruction behavior", points: 1 },
    ],
  },
  {
    id: "01-wr-02",
    subtopicSlug: "1-3-computer-memory",
    marks: 5,
    question:
      "A cache records 720 hits and 80 misses. Calculate its hit and miss ratios. Then distinguish direct and fully associative mapping.",
    modelAnswer:
      "There are 800 accesses. Hit ratio = 720/800 = 0.90 = 90%; miss ratio = 80/800 = 0.10 = 10%. In direct mapping each memory block has exactly one possible cache line, selected by its block number. In fully associative mapping a block can occupy any cache line, and tags are compared across the cache (or its implementation's associative structure).",
    rubric: [
      { criterion: "Total access count and correct hit ratio", points: 2 },
      { criterion: "Correct miss ratio", points: 1 },
      { criterion: "Accurate direct-mapping description", points: 1 },
      { criterion: "Accurate fully associative description", points: 1 },
    ],
  },
];
