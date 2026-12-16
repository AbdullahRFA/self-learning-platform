import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function PipeliningLesson() {
  return (
    <TopicLesson
      title="Instruction Pipelining"
      definition="Pipelining overlaps stages of multiple instructions, increasing instruction throughput while each individual instruction still passes through all required stages."
      concept={
        <>
          <p><strong>Five classic stages.</strong> IF fetches an instruction; ID decodes it and reads registers; EX performs an ALU operation or computes an address; MEM accesses data memory; WB writes a result to a register. Pipeline registers (latches) hold stage outputs between clock edges.</p>
          <p><strong>Ideal performance model.</strong> For k stages and n instructions, assuming equal stage time, one instruction enters each cycle, no hazards/stalls/flushes, and no startup/finish overhead beyond the k-stage fill/drain, a non-pipelined execution takes kn cycles and the pipeline takes k+n−1 cycles. Thus ideal speedup S = kn/(k+n−1), and efficiency E = S/k = n/(k+n−1). As n grows, ideal speedup approaches k and efficiency approaches 1. This cycle-count speedup assumes the comparison uses the same stage-time unit; when latch overhead changes pipeline cycle duration, compare elapsed times explicitly.</p>
          <p><strong>Clock period.</strong> For synchronous stages, T<sub>clk</sub> ≥ max(stage combinational delay) + latch overhead (clock-to-Q/setup/skew terms as specified). The cycle time is set by the slowest stage, not the average. Throughput after filling is ideally one instruction per cycle, or 1/T<sub>clk</sub>; actual throughput falls with stalls and bubbles.</p>
        </>
      }
      headers={["Measure", "Formula", "Interpretation / assumptions"]}
      rows={[
        ["Pipelined cycles", "k + n − 1", "Equal stage times; no stalls; one item launched each cycle"],
        ["Non-pipelined cycles", "kn", "Each instruction uses all k stage times serially"],
        ["Ideal speedup", "kn / (k + n − 1)", "Same stage-time unit and no pipeline stalls"],
        ["Efficiency", "S/k = n/(k+n−1)", "Utilization averaged across k stages"],
        ["Clock period", "max(stage delay) + latch delay", "Latch terms follow the timing model given in the question"],
        ["Throughput", "completed instructions / time", "Ideal steady-state rate is 1/Tclk"],
      ]}
      diagramTitle="Five-stage pipeline timing"
      diagram={[
        { description: "Cycle 1: pipeline starts", content: <p>Cycle 1: I1 in IF. The remaining stages are empty while the pipeline fills.</p> },
        { description: "Cycle 2: overlap begins", content: <p>Cycle 2: I1 in ID; I2 in IF. Two instructions occupy different stages at once.</p> },
        { description: "Cycle 3: three stages active", content: <p>Cycle 3: I1 in EX; I2 in ID; I3 in IF.</p> },
        { description: "Cycle 4: four stages active", content: <p>Cycle 4: I1 in MEM; I2 in EX; I3 in ID; I4 in IF.</p> },
        { description: "Cycle 5: steady flow", content: <p>Cycle 5: I1 in WB; I2 in MEM; I3 in EX; I4 in ID; I5 in IF. Without stalls, one instruction completes each cycle after fill.</p> },
      ]}
      problem="A five-stage pipeline executes 20 instructions. Assume equal stage durations, no hazards or stalls, one instruction launched per cycle, and a non-pipelined instruction takes five stage times. Find pipeline cycles, ideal cycle-count speedup, and efficiency. Separately, if the slowest combinational stage delay is 8 ns and latch overhead is 1 ns, find the minimum clock period and elapsed-time speedup, assuming the serial baseline uses 8 ns per stage."
      steps={["Pipeline cycles = k+n−1 = 5+20−1 = 24 cycles; non-pipelined cycles = kn = 100.", "Ideal cycle-count speedup = 100/24 ≈ 4.17. Efficiency = S/k = 4.17/5 ≈ 0.833, or 83.3% (also 20/24).", "Clock period = max stage delay + latch overhead = 8+1 = 9 ns, assuming the 1 ns accounts for all required latch timing overhead and no separate skew term is given.", "Elapsed time: serial = 5×20×8 = 800 ns; pipeline = 24×9 = 216 ns. Time-based speedup = 800/216 ≈ 3.70. Ideal steady-state throughput = 1/(9 ns) ≈ 111.1 million instructions/s."]}
      answer="24 pipeline cycles; ideal cycle-count speedup ≈ 4.17; efficiency ≈ 83.3%; Tclk = 9 ns; elapsed-time speedup with latch overhead ≈ 3.70."
      code="Tpipe = (k + n − 1) × Tclk\nTnonpipe = k × n × Tstage\nS = Tnonpipe / Tpipe = kn / (k+n−1)  [equal stage times, no stalls]\nE = S/k = n/(k+n−1)\nTclk ≥ max(stage combinational delay) + latch overhead"
      codeLanguage="text"
      cards={[
        { front: "What are the five classic stages?", back: "IF, ID, EX, MEM, WB: fetch, decode/register read, execute, memory access, write back." },
        { front: "When is S = kn/(k+n−1) valid?", back: "For equal-duration stages, one launch per cycle, no hazards/stalls/flushes, and serial non-pipelined baseline of k stage times per instruction." },
        { front: "How is pipeline efficiency calculated?", back: "E = S/k = n/(k+n−1) under the ideal speedup assumptions." },
        { front: "What sets the clock period?", back: "The slowest stage's combinational delay plus the latch timing overhead specified by the model." },
      ]}
      tip="Write assumptions before substituting in the ideal speedup formula. If stalls occur, add lost cycles to the pipeline time."
    />
  );
}
