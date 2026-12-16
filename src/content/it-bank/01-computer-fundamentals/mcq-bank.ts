const topics = [
  "1-1-computer-generation-and-types",
  "1-2-central-processing-unit",
  "1-3-computer-memory",
  "1-4-computer-hardware-component",
  "1-5-computer-software",
] as const;

const questions = [
  [
    "Which technology is associated with third-generation computers?",
    ["Vacuum tubes", "Transistors", "Integrated circuits", "Microprocessors"],
    2,
    "Third-generation systems are associated with integrated circuits.",
  ],
  [
    "Which is a landmark mainframe family introduced in the third-generation era?",
    ["IBM System/360", "ENIAC", "Cray-1", "Raspberry Pi"],
    0,
    "IBM System/360 is a landmark compatible mainframe family.",
  ],
  [
    "Which computer class is designed for high-volume transaction processing?",
    ["Mainframe", "Analog computer", "Microcomputer", "Workstation"],
    0,
    "Mainframes emphasize reliable high-volume I/O and transaction workloads.",
  ],
  [
    "A continuously varying physical quantity is most directly represented by a(n)",
    ["Analog computer", "Digital computer", "Mainframe", "Microcomputer"],
    0,
    "Analog systems represent continuously varying values.",
  ],
  [
    "A supercomputer's floating-point performance is commonly reported in",
    ["FLOPS", "CPI", "RPM", "DPI"],
    0,
    "FLOPS means floating-point operations per second.",
  ],
  [
    "Which CPU component performs arithmetic and logical operations?",
    ["ALU", "MAR", "PC", "MDR"],
    0,
    "The Arithmetic Logic Unit performs arithmetic and logical operations.",
  ],
  [
    "Which register normally holds the address of the next instruction?",
    ["IR", "PC", "MDR", "Accumulator only"],
    1,
    "The Program Counter tracks the next instruction address.",
  ],
  [
    "Which register holds a memory address during a memory access?",
    ["MDR", "IR", "MAR", "CPI"],
    2,
    "The Memory Address Register carries the address.",
  ],
  [
    "A CPU executes 2 billion instructions at CPI 2 and 2 GHz. Ignoring stalls, its time is",
    ["0.5 s", "1 s", "2 s", "4 s"],
    2,
    "Cycles = 2×10⁹×2 = 4×10⁹; dividing by 2×10⁹ cycles/s gives 2 seconds.",
  ],
  [
    "Hyper-threading is best described as",
    [
      "Two independent physical processors",
      "Multiple thread contexts sharing one physical core's resources",
      "A cache replacement policy",
      "A clock-rate unit",
    ],
    1,
    "SMT exposes multiple hardware threads on a physical core; it does not create another physical core.",
  ],
  [
    "Which memory technology commonly uses capacitors and requires refresh?",
    ["SRAM", "DRAM", "EPROM", "NAND only"],
    1,
    "DRAM stores charge in capacitors that must be refreshed.",
  ],
  [
    "A cache has 90 hits in 120 accesses. Its hit ratio is",
    ["25%", "60%", "75%", "90%"],
    2,
    "90/120 = 0.75 or 75%.",
  ],
  [
    "Which cache mapping gives each memory block exactly one possible cache line?",
    ["Fully associative", "Direct", "Set-associative", "Hashed virtual"],
    1,
    "Direct mapping selects one line from the block number and line count.",
  ],
  [
    "With an 8-bit byte-address bus, the addressable space is",
    ["8 bytes", "64 bytes", "128 bytes", "256 bytes"],
    3,
    "There are 2⁸ distinct byte addresses, or 256 bytes.",
  ],
  [
    "Which locality means nearby addresses are likely to be accessed?",
    ["Temporal", "Spatial", "Volatile", "Associative"],
    1,
    "Spatial locality concerns nearby memory locations.",
  ],
  [
    "Which reader is designed for magnetic characters on bank cheques?",
    ["OMR", "OCR", "MICR", "QR scanner"],
    2,
    "MICR reads characters printed with magnetic ink.",
  ],
  [
    "Which motherboard architecture is considered legacy in modern PCs?",
    ["Northbridge/Southbridge", "PCIe", "UEFI", "NVMe"],
    0,
    "Modern platforms integrate many former northbridge functions; the split chipset architecture is legacy.",
  ],
  [
    "USB-C identifies primarily the",
    [
      "Maximum transfer rate",
      "Connector shape",
      "Thunderbolt version",
      "Power level",
    ],
    1,
    "USB-C is a connector form factor; capability depends on supported standards and equipment.",
  ],
  [
    "Which is a non-impact printer?",
    ["Dot-matrix", "Daisy-wheel", "Laser", "Line printer"],
    2,
    "Laser printers create output without striking the paper.",
  ],
  [
    "NVMe storage is commonly connected through",
    ["PCIe", "RJ-45", "HDMI", "OMR"],
    0,
    "NVMe is a protocol commonly carried over PCI Express.",
  ],
  [
    "Which translator converts assembly mnemonics to machine code?",
    ["Interpreter", "Assembler", "Linker", "Debugger"],
    1,
    "An assembler translates assembly language into machine code/object code.",
  ],
  [
    "Which statement about freeware is correct?",
    [
      "It must provide source code",
      "It is free of charge but may be proprietary",
      "It is always SaaS",
      "It is a GPL version",
    ],
    1,
    "Freeware refers to no-cost availability, not necessarily source freedoms.",
  ],
  [
    "Which software manages processes and memory and provides services to programs?",
    ["Operating system", "Assembler", "Firmware only", "Spreadsheet"],
    0,
    "An operating system manages system resources and provides program services.",
  ],
  [
    "Which storage medium is most directly associated with firmware?",
    [
      "Nonvolatile memory",
      "CPU cache only",
      "Volatile DRAM only",
      "Optical sensor",
    ],
    0,
    "Firmware is retained in nonvolatile storage so it is available at device startup.",
  ],
  [
    "What is characteristic of GPL family licences?",
    [
      "They prohibit studying source",
      "They use copyleft conditions for covered redistribution",
      "They mean the software must be hosted",
      "They mean no-cost only",
    ],
    1,
    "GPL licences grant freedoms with copyleft obligations for covered redistribution; details depend on version and context.",
  ],
] as const;

export const mcqs = questions.map(
  ([question, options, correctIndex, explanation], index) => ({
    id: `01-mcq-${String(index + 1).padStart(3, "0")}`,
    subtopicSlug: topics[Math.floor(index / 5)]!,
    question,
    options: [...options],
    correctIndex,
    explanation,
    difficulty: index % 5 === 4 ? ("medium" as const) : ("easy" as const),
  }),
);
