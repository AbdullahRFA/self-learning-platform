import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function RegistersLesson() {
  return (
    <TopicLesson
      title="Registers in Computer Architecture"
      definition="A register is a small, fast storage location inside the CPU used to hold addresses, instructions, operands, intermediate results, or status information."
      concept={
        <>
          <p><strong>Special-purpose registers.</strong> The PC (Program Counter) holds the address of the next instruction to fetch. The IR (Instruction Register) holds the current instruction being decoded or executed. MAR (Memory Address Register) carries the address for a memory operation. MDR/MBR (Memory Data/Buffer Register) holds data read from memory or data to be written. AC (Accumulator) holds an ALU operand/result in accumulator-oriented designs. SP (Stack Pointer) identifies the current top of stack; whether it points to the occupied item or next free slot is convention-dependent.</p>
          <p><strong>PSW / status register.</strong> The Program Status Word stores condition flags and control state. Z is set when a result is zero. C records carry out or borrow according to the ISA convention. S/N reflects the sign bit of a signed result. V indicates signed overflow. P commonly records even or odd parity of a result byte. Auxiliary carry (AC) records carry between the low-order nibbles, often bit 3 to bit 4, for decimal-adjust operations. The acronym AC can therefore mean Accumulator or Auxiliary Carry depending on context.</p>
          <p>Flags describe the result of an operation; they do not all mean the same thing. For unsigned arithmetic, carry is useful for overflow beyond the word width. For two&apos;s-complement signed arithmetic, use V: adding two same-sign values and obtaining the opposite sign indicates overflow.</p>
        </>
      }
      headers={["Register", "Typical role", "Exam distinction"]}
      rows={[
        ["PC", "Address of next instruction", "Control-flow register; branch changes it"],
        ["IR", "Current instruction", "Contains instruction bits, not its memory address"],
        ["MAR", "Address for memory access", "Address goes to memory"],
        ["MDR / MBR", "Data moving to/from memory", "Contains data or instruction word read"],
        ["AC", "Operand/result in accumulator design", "A data register"],
        ["SP", "Top-of-stack tracking", "Stack convention defines exact pointer position"],
        ["PSW flags", "Condition/control state", "Z, C, S, V, P and auxiliary carry have distinct meanings"],
      ]}
      diagramTitle="Instruction fetch and register transfer"
      diagram={[
        { description: "Place address in MAR", content: <p>MAR ← PC. The address bus now identifies the instruction location.</p> },
        { description: "Read instruction into MDR", content: <p>Memory read returns the instruction word: MDR ← M[MAR].</p> },
        { description: "Load IR and advance PC", content: <p>IR ← MDR; PC ← next instruction address (increment depends on instruction size/addressing).</p> },
        { description: "Execute and set flags", content: <p>ALU writes a result to AC or another destination; PSW flags update according to the instruction.</p> },
      ]}
      problem="An 8-bit ALU adds 1111 1111₂ and 0000 0001₂. Give the 8-bit result and state Z and unsigned C."
      steps={["The full sum is 1 0000 0000₂.", "Keep the low eight bits: 0000 0000₂.", "The result is zero, so Z = 1; a ninth carry bit was produced, so unsigned C = 1 (assuming the ISA's C flag records carry-out)."]}
      answer="8-bit result = 0000 0000₂; Z = 1 and C = 1."
      code="MAR ← PC\nMDR ← M[MAR]\nIR ← MDR\nPC ← next instruction address\nALU result → destination register; PSW ← updated flags"
      codeLanguage="text"
      cards={[
        { front: "Which register holds the address sent to memory?", back: "MAR, the Memory Address Register." },
        { front: "What is the difference between IR and MDR?", back: "IR holds the current instruction for decoding/execution; MDR is the data/instruction word currently transferred to or from memory." },
        { front: "When is signed overflow V set?", back: "When a signed operation's mathematical result cannot fit in the signed word width; for addition, same-sign operands yielding opposite-sign result." },
        { front: "Does C always mean the same thing for subtraction?", back: "No. Carry/borrow interpretation depends on the ISA's subtraction convention." },
      ]}
      tip="For flags, state the operation width and the processor convention. Carry and signed overflow are different conditions."
    />
  );
}
