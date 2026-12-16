const topics = [
  "2-1-computer-architecture",
  "2-2-registers-in-computer-architecture",
  "2-3-pipelining",
  "2-4-data-hazards",
  "2-5-interrupts",
] as const;

const bank = [
  [
    ["Which feature defines the classic Von Neumann organization?", ["Separate instruction and data memories", "Shared instruction/data memory and path", "No stored instructions", "One ALU per instruction"], 1, "Instructions and data share a memory organization and transfer path, which can create contention."],
    ["A processor with separate instruction and data caches backed by unified main memory is commonly described as", ["Pure SISD", "Modified Harvard", "Pure Harvard only", "MISD"], 1, "Modified Harvard designs separate instruction/data paths or caches while often sharing backing memory."],
    ["Which is a common RISC design tendency?", ["Many irregular variable-length instructions", "Memory-to-memory arithmetic as the only form", "Regular instruction formats and load/store operations", "No general-purpose registers"], 2, "RISC designs commonly use regular encodings and explicit load/store operations, supporting predictable decode."],
    ["One operation applied to a vector of many data elements is which Flynn class?", ["SISD", "SIMD", "MISD", "MIMD"], 1, "SIMD is Single Instruction, Multiple Data."],
    ["Next PC = 500; signed relative displacement = −12. Using next PC as the specified base, what is EA?", ["488", "512", "−12", "500"], 0, "Relative EA = 500 + (−12) = 488, with the question specifying the PC base."],
  ],
  [
    ["Which register normally contains the address of the next instruction?", ["IR", "MAR", "PC", "MDR"], 2, "The Program Counter tracks the next instruction address."],
    ["During a memory read, which register carries the requested address?", ["MAR", "MDR", "AC", "PSW"], 0, "MAR is the Memory Address Register; MDR holds the transferred data."],
    ["Which register holds the instruction currently being decoded/executed?", ["SP", "IR", "PC", "MAR"], 1, "IR contains the current instruction word."],
    ["An 8-bit result is 0000 0000 after arithmetic. Which condition flag must indicate zero?", ["V", "Z", "P only", "AC"], 1, "Z is set when the result is zero."],
    ["Adding two positive signed values produces a negative two's-complement result. Which flag indicates signed overflow?", ["C", "V", "SP", "IR"], 1, "Signed overflow occurs when same-sign operands produce a result with the opposite sign."],
  ],
  [
    ["In the five-stage pipeline, which stage normally writes a result to the register file?", ["IF", "ID", "MEM", "WB"], 3, "WB is the Write Back stage."],
    ["For k stages and n instructions, ideal pipeline cycles with no stalls are", ["kn", "k+n−1", "n−k", "k×(n−1)"], 1, "Under equal stage time and no stalls, fill and drain take k+n−1 cycles."],
    ["For k=4 and n=10, ideal speedup kn/(k+n−1) is", ["40/13 ≈ 3.08", "13/40", "4.00 exactly", "10.00"], 0, "Speedup = 4×10/(4+10−1) = 40/13 ≈ 3.08."],
    ["A pipeline has stage delays 5, 7, 6, 4 ns and latch overhead 1 ns. Under the max-stage-plus-latch model, minimum cycle time is", ["7 ns", "8 ns", "23 ns", "6 ns"], 1, "Cycle time is maximum stage delay 7 ns plus 1 ns latch overhead = 8 ns."],
    ["Under the ideal formula's assumptions, efficiency for k stages and n instructions equals", ["n/(k+n−1)", "k/(kn)", "kn/(k+n)", "(k+n−1)/n"], 0, "Efficiency = speedup/k = n/(k+n−1); assumptions include equal stages and no stalls."],
  ],
  [
    ["A later instruction reads a register before an earlier instruction writes its new value. This is", ["WAR", "WAW", "RAW", "Structural"], 2, "RAW is a true dependency: Read After Write."],
    ["Two instructions need the same single-ported memory in one cycle. This is a", ["Control hazard", "Structural hazard", "WAW dependency", "NMI"], 1, "A structural hazard is a conflict over a limited hardware resource."],
    ["What is the usual purpose of operand forwarding?", ["Route a produced value directly to a dependent stage", "Increase memory capacity", "Change branch target", "Save CPU state on stack"], 0, "Forwarding bypasses a register-file wait by routing a result to the consumer stage."],
    ["In an in-order five-stage pipeline, which dependency is most commonly an actual data hazard?", ["RAW", "WAR only", "WAW only", "None can occur"], 0, "With reads early and writes later in order, RAW is the common dependency hazard; WAR/WAW generally need reordering/timing differences."],
    ["A branch predictor guesses incorrectly. What commonly happens to younger wrong-path instructions?", ["They are committed as normal", "They are flushed and fetch restarts at the corrected path", "They become DMA transfers", "They change the IVT"], 1, "Misprediction recovery discards wrong-path younger instructions and redirects fetch."],
  ],
  [
    ["Which interrupt type is generally not disabled by the ordinary interrupt mask?", ["Maskable hardware interrupt", "Non-maskable interrupt", "Polling request", "DMA burst"], 1, "An NMI is not blocked by the ordinary mask; exact semantics depend on processor."],
    ["What does an Interrupt Vector Table provide?", ["Cache replacement ages", "Mappings from interrupt vectors to handler addresses/descriptors", "DMA block data", "Instruction encodings"], 1, "The vector mechanism identifies the ISR entry for an interrupt."],
    ["Which method makes the CPU repeatedly check a device status flag?", ["Programmed I/O polling", "DMA burst", "Interrupt-driven I/O only", "Cycle stealing"], 0, "Programmed I/O commonly polls and has the CPU perform the transfer."],
    ["In DMA cycle stealing, the controller typically", ["Uses occasional bus cycles, briefly delaying CPU bus access", "Holds the bus permanently", "Executes the ISR itself", "Disables all interrupts"], 0, "Cycle stealing interleaves DMA transfers with CPU activity by taking bus cycles."],
    ["Which device is designed to prioritize and manage multiple interrupt requests in classic PC architecture?", ["8259 PIC", "MDR", "ALU", "IVT register"], 0, "The Intel 8259A Programmable Interrupt Controller handles prioritization/masking of requests."],
  ],
] as const;

export const mcqs = bank.flatMap((questions, topicIndex) =>
  questions.map(([question, options, correctIndex, explanation], questionIndex) => ({
    id: `02-mcq-${String(topicIndex * 5 + questionIndex + 1).padStart(3, "0")}`,
    subtopicSlug: topics[topicIndex]!,
    question,
    options,
    correctIndex,
    explanation,
    difficulty: questionIndex < 2 ? "easy" : questionIndex < 4 ? "medium" : "hard",
  })),
);
