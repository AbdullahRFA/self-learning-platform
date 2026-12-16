import { TopicLesson } from "../03-c-programming/topic-lesson";
import { indexedAddress } from "./architecture-logic";

export default function ComputerArchitectureLesson() {
  const indexedEa = indexedAddress(120, 36);
  return (
    <TopicLesson
      title="Computer Architecture"
      definition="Computer architecture describes the programmer-visible organization of a computer, including its instruction set, data paths, memory organization, and execution model."
      concept={
        <>
          <p><strong>Memory organization.</strong> Von Neumann architecture stores instructions and data in one address space and uses shared paths; competing instruction fetches and data transfers create the Von Neumann bottleneck. Harvard architecture uses separate instruction and data memories and paths, allowing simultaneous access. Many processors use a <strong>Modified Harvard</strong> design: separate instruction and data caches close to the CPU, backed by a unified main memory.</p>
          <p><strong>ISA philosophies.</strong> The instruction set architecture (ISA) is the contract between software and processor. CISC traditionally offers varied, sometimes variable-length instructions and many addressing modes; RISC typically uses a simpler regular instruction set, fixed or few instruction lengths, many general-purpose registers, and load/store operations. These are tendencies, not absolute rules: modern processors often translate complex instructions into simpler internal operations.</p>
          <div className="overflow-x-auto"><table className="min-w-[32rem] border-collapse text-sm"><caption className="mb-2 text-left font-medium">Common CISC and RISC design tendencies</caption><thead><tr><th className="border border-border p-2 text-left" scope="col">Feature</th><th className="border border-border p-2 text-left" scope="col">CISC tendency</th><th className="border border-border p-2 text-left" scope="col">RISC tendency</th></tr></thead><tbody>{[["Instruction length", "Often variable", "Often fixed or few regular lengths"], ["Addressing modes", "Many, including complex modes", "Fewer, simpler modes; load/store"], ["Registers", "Historically fewer general-purpose registers", "Typically more general-purpose registers"], ["Pipelining", "Complex decode can complicate stages", "Regular decode often supports efficient pipelines"]].map(([feature, cisc, risc]) => <tr key={feature}><th className="border border-border p-2 text-left" scope="row">{feature}</th><td className="border border-border p-2">{cisc}</td><td className="border border-border p-2">{risc}</td></tr>)}</tbody></table></div>
          <p><strong>Flynn taxonomy.</strong> SISD means one instruction stream on one data stream; SIMD applies one instruction to multiple data elements; MISD applies multiple instruction streams to the same data stream (rare in general-purpose systems); MIMD runs different instruction streams on different data, as in multicore and multiprocessor systems.</p>
          <p><strong>Addressing modes.</strong> Immediate supplies the operand in the instruction; direct names its memory address; indirect names a location containing the effective address (EA); register names a CPU register; register indirect uses a register as the memory address; indexed adds an index register to a base/displacement; relative adds a signed displacement to the PC value specified by the ISA (often the next-instruction PC).</p>
          <p><strong>EA examples:</strong> for <code>LOAD 120</code>, direct EA = 120; if M[120] = 900, indirect EA = 900. For indexed base 400 plus index 24, EA = 424. For relative next-PC 1000 and displacement −16, EA = 984.</p>
        </>
      }
      headers={["Feature", "Von Neumann", "Harvard / Modified Harvard"]}
      rows={[
        ["Instruction/data storage", "Shared address space", "Separate spaces; modified designs may unify main memory"],
        ["Access paths", "Shared path can contend", "Separate paths/caches can permit parallel access"],
        ["Typical trade-off", "Simple, flexible organization", "Higher bandwidth; more design complexity"],
        ["ISA tendency", "CISC: varied encodings/modes", "RISC: regular encoding/load-store; not a strict pairing"],
        ["Flynn class", "Classifies stream parallelism", "SIMD and MIMD are common parallel classes"],
      ]}
      diagramTitle="Addressing mode effective-address explorer"
      diagram={[
        { description: "Immediate and register", content: <p><strong>Immediate:</strong> operand = 25, no memory EA. <strong>Register:</strong> operand is the contents of R3.</p> },
        { description: "Direct and indirect", content: <p><strong>Direct:</strong> EA = 120. <strong>Indirect:</strong> M[120] = 900, so EA = 900.</p> },
        { description: "Register indirect and indexed", content: <p><strong>Register indirect:</strong> R4 = 700, so EA = 700. <strong>Indexed:</strong> base 400 + index 24 = EA 424.</p> },
        { description: "Relative", content: <p>Next instruction PC = 1000; signed displacement = −16; target EA = 1000 − 16 = 984.</p> },
      ]}
      problem="A 16-bit instruction uses indexed addressing with displacement 120 and index register X = 36. Find the effective address. Then classify a system that applies one instruction to eight data elements."
      steps={["Indexed EA = displacement + index register = 120 + 36.", `EA = ${indexedEa} (assuming byte addressing and no additional scaling/base term).`, "One instruction stream over multiple data elements is SIMD."]}
      answer={`Effective address = ${indexedEa}; the parallel class is SIMD.`}
      code="Direct: EA = address_field\nIndirect: EA = M[address_field]\nRegister indirect: EA = R[index]\nIndexed: EA = base/displacement + index\nRelative: EA = specified_PC + sign_extended_displacement"
      codeLanguage="text"
      cards={[
        { front: "What causes the Von Neumann bottleneck?", back: "Instruction fetches and data transfers compete for shared memory access paths." },
        { front: "What is modified Harvard architecture?", back: "A common hybrid with separate instruction/data caches or paths and unified backing memory." },
        { front: "How does RISC commonly aid pipelining?", back: "Regular instruction formats and simpler operations make decode and stage timing more predictable." },
        { front: "What does SIMD mean?", back: "Single Instruction, Multiple Data: one operation is applied across multiple data values." },
        { front: "What is relative EA?", back: "The specified PC basis plus a sign-extended displacement; the exact PC basis is ISA-defined." },
      ]}
      tip="State whether a calculation is byte- or word-addressed, and identify which PC value the ISA uses for relative addressing."
    />
  );
}
