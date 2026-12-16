import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function CpuLesson() {
  return (
    <TopicLesson
      title="Central Processing Unit"
      definition="The CPU executes program instructions by coordinating arithmetic, logic, control and fast internal storage."
      concept={
        <>
          <p>
            <strong>Components.</strong> The ALU performs integer arithmetic,
            comparisons and logical operations. The Control Unit (CU) decodes
            instructions and issues control signals. A hardwired CU uses fixed
            logic and is fast but difficult to change; a microprogrammed CU
            sequences microinstructions stored in control memory and is easier
            to revise. Registers are small, fast storage locations inside or
            near the CPU.
          </p>
          <p>
            <strong>Fetch–decode–execute.</strong> The Program Counter (PC)
            holds the next instruction address. The CPU copies it to the Memory
            Address Register (MAR), reads memory through the Memory Data
            Register (MDR), and places the instruction in the Instruction
            Register (IR). The PC advances (or changes on a branch), the CU
            decodes the IR, then the ALU or another unit performs the operation
            and writes a result.
          </p>
          <p>
            <strong>Performance.</strong> Clock rate in GHz is cycles per
            second, not instructions per second. CPU time ≈ instruction count ×
            CPI ÷ clock rate. CPI is average cycles per instruction; MIPS is
            millions of instructions per second and MFLOPS is millions of
            floating-point operations per second. Results depend on workload and
            are not interchangeable. Multiple cores provide separate execution
            resources. Hyper-threading/SMT lets one physical core maintain
            multiple architectural threads to use resources more effectively; it
            is not equivalent to adding physical cores.
          </p>
        </>
      }
      headers={["Term", "Meaning", "Exam distinction"]}
      rows={[
        ["ALU", "Arithmetic and logic", "Executes operations"],
        [
          "CU",
          "Decode and control signals",
          "Hardwired fixed logic / microprogrammed control store",
        ],
        [
          "PC / IR",
          "Next address / current instruction",
          "PC changes during sequencing; IR holds fetched instruction",
        ],
        [
          "MAR / MDR",
          "Memory address / transferred data",
          "Address versus data",
        ],
        [
          "Core / hardware thread",
          "Physical execution resources / scheduled thread context",
          "SMT shares a core's resources",
        ],
      ]}
      diagramTitle="Fetch, decode and execute"
      diagram={[
        {
          description: "Fetch address",
          content: <p>PC → MAR → memory read → MDR → IR</p>,
        },
        {
          description: "Decode instruction",
          content: (
            <p>
              Control Unit interprets IR fields and selects operands/control
              signals.
            </p>
          ),
        },
        {
          description: "Execute and write back",
          content: (
            <p>
              ALU or execution unit computes; result is written to a register or
              memory.
            </p>
          ),
        },
        {
          description: "Select next instruction",
          content: <p>PC advances, or a branch updates it.</p>,
        },
      ]}
      problem="A CPU executes 2×10⁹ instructions at an average CPI of 1.5 and a clock rate of 3 GHz. Estimate CPU time."
      steps={[
        "Use CPU time = instruction count × CPI ÷ clock rate.",
        "2×10⁹ × 1.5 = 3×10⁹ cycles.",
        "3×10⁹ cycles ÷ 3×10⁹ cycles/s = 1 s.",
      ]}
      answer="Approximately 1 second, ignoring memory stalls and other overhead not reflected in the stated average CPI."
      code={
        "PC → MAR → memory → MDR → IR\nCU decodes IR; ALU executes\nPC ← next sequential or branch address"
      }
      cards={[
        {
          front: "What does the PC contain?",
          back: "The address of the next instruction to fetch.",
        },
        {
          front: "How do MAR and MDR differ?",
          back: "MAR holds a memory address; MDR holds data being transferred.",
        },
        {
          front: "Does SMT double physical core count?",
          back: "No. It exposes multiple hardware thread contexts sharing one physical core's resources.",
        },
      ]}
      tip="GHz is a clock frequency. It does not alone establish which processor is faster; instruction count, CPI, memory effects and workload matter."
    />
  );
}
