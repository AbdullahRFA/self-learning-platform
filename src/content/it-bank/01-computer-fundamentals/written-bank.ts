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
  {
    id: "01-wr-03",
    subtopicSlug: "1-7-file-system",
    marks: 10,
    question: "Compare contiguous, linked and indexed file allocation. Explain access behavior and fragmentation trade-offs, and identify the role of an inode.",
    modelAnswer: "Contiguous allocation stores a file in consecutive blocks and is fast for sequential and direct access, but can suffer external fragmentation and makes file growth difficult. Linked allocation stores blocks anywhere and links each to the next; it avoids external fragmentation and grows easily, but random access is slow because links must be followed. Indexed allocation keeps block addresses in an index, enabling direct access without requiring contiguous storage, at the cost of index space and access overhead. In Unix-like systems an inode holds metadata and references to a file's data blocks; directory entries map names to inode numbers.",
    rubric: [
      { criterion: "Contiguous method and benefits", points: 2 },
      { criterion: "Contiguous fragmentation/growth limitation", points: 1 },
      { criterion: "Linked method and access trade-off", points: 2 },
      { criterion: "Indexed method and index overhead", points: 2 },
      { criterion: "Accurate inode role", points: 2 },
      { criterion: "Clear comparison of fragmentation/access", points: 1 },
    ],
  },
  {
    id: "01-wr-04",
    subtopicSlug: "1-10-microsoft-excel",
    marks: 10,
    question: "Explain relative, absolute and mixed Excel references. Then describe VLOOKUP and INDEX-MATCH, and calculate the role of PMT, NPV and IRR in financial analysis.",
    modelAnswer: "A relative reference such as A1 adjusts row and column when copied; an absolute reference such as $A$1 locks both; mixed $A1 locks the column and A$1 locks the row. VLOOKUP searches the first table column and returns a value from a numbered column; FALSE requests exact match. INDEX-MATCH locates a position with MATCH and returns a corresponding value with INDEX, allowing flexible lookup direction. PMT computes a constant periodic payment from rate, periods and present value, using consistent period units. NPV discounts future periodic cash flows, with time-zero cash flow handled separately. IRR estimates the periodic rate that makes a series' NPV zero.",
    rubric: [
      { criterion: "Relative and absolute references", points: 2 },
      { criterion: "Mixed reference behavior", points: 1 },
      { criterion: "VLOOKUP direction and exact-match behavior", points: 2 },
      { criterion: "INDEX-MATCH roles and flexibility", points: 2 },
      { criterion: "PMT purpose and period consistency", points: 1 },
      { criterion: "NPV timing and IRR purpose", points: 2 },
    ],
  },
];
