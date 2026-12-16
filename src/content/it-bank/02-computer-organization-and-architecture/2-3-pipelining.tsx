import { TopicLesson } from "../03-c-programming/topic-lesson";
import { pipelineClockPeriod, pipelineMetrics } from "./architecture-logic";

export default function PipeliningLesson() {
  const metrics = pipelineMetrics(5, 20);
  const clockPeriod = pipelineClockPeriod([6, 8, 7, 5, 4], 1);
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
        { description: "Five-stage timing grid", content: <div className="overflow-x-auto"><table className="min-w-[38rem] border-collapse text-center text-sm"><caption className="mb-2 text-left">Independent instructions: one stage advances each cycle</caption><thead><tr>{["Instruction", "C1", "C2", "C3", "C4", "C5", "C6", "C7"].map((cell) => <th className="border border-border p-2" key={cell}>{cell}</th>)}</tr></thead><tbody>{[["I1", "IF", "ID", "EX", "MEM", "WB", "", ""], ["I2", "", "IF", "ID", "EX", "MEM", "WB", ""], ["I3", "", "", "IF", "ID", "EX", "MEM", "WB"]].map((row) => <tr key={row[0]}>{row.map((cell, index) => <td className="border border-border p-2" key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody></table></div> },
        { description: "Load-use dependency inserts a bubble", content: <div className="overflow-x-auto"><p className="mb-2">I1 loads R1; I2 immediately uses R1. This example assumes data is available after MEM and can be forwarded to EX.</p><table className="min-w-[38rem] border-collapse text-center text-sm"><thead><tr>{["Instruction", "C1", "C2", "C3", "C4", "C5", "C6", "C7"].map((cell) => <th className="border border-border p-2" key={cell}>{cell}</th>)}</tr></thead><tbody>{[["LOAD", "IF", "ID", "EX", "MEM", "WB", "", ""], ["USE", "", "IF", "ID", "ID / stall", "EX", "MEM", "WB"]].map((row) => <tr key={row[0]}>{row.map((cell, index) => <td className="border border-border p-2" key={`${row[0]}-${index}`}>{cell}</td>)}</tr>)}</tbody></table></div> },
        { description: "Forwarding bypasses register write-back", content: <p>When I1 computes a result in EX at cycle 3 and I2 needs it in EX at cycle 4, a forwarding path can send the value from a later pipeline register directly to I2. The register file need not be written and reread first. A load-use value arrives later, so this example still needs one bubble.</p> },
        { description: "Fill, steady flow, and drain", content: <p>The first result appears after the k-stage fill. With no stalls, one instruction completes each following cycle; after the last fetch, the remaining instructions drain through MEM and WB.</p> },
      ]}
      problem="A five-stage pipeline executes 20 instructions. Assume equal stage durations, no hazards or stalls, one instruction launched per cycle, and a non-pipelined instruction takes five stage times. Find pipeline cycles, ideal cycle-count speedup, and efficiency. Separately, if the slowest combinational stage delay is 8 ns and latch overhead is 1 ns, find the minimum clock period and elapsed-time speedup, assuming the serial baseline uses 8 ns per stage."
      steps={[`Pipeline cycles = k+n−1 = ${5}+${20}−1 = ${metrics.pipelineCycles} cycles; non-pipelined cycles = kn = ${metrics.serialCycles}.`, `Ideal cycle-count speedup = ${metrics.serialCycles}/${metrics.pipelineCycles} ≈ ${metrics.speedup.toFixed(2)}. Efficiency = S/k = ${metrics.efficiency.toFixed(3)}, or ${(metrics.efficiency * 100).toFixed(1)}%.`, `Clock period = max stage delay + latch overhead = 8+1 = ${clockPeriod} ns, assuming the 1 ns accounts for all required latch timing overhead and no separate skew term is given.`, `Elapsed time: serial = 5×20×8 = 800 ns; pipeline = ${metrics.pipelineCycles}×${clockPeriod} = ${metrics.pipelineCycles * clockPeriod} ns. Time-based speedup = 800/${metrics.pipelineCycles * clockPeriod} ≈ ${(800 / (metrics.pipelineCycles * clockPeriod)).toFixed(2)}. Ideal steady-state throughput = 1/(${clockPeriod} ns) ≈ ${(1000 / clockPeriod).toFixed(1)} million instructions/s.`]}
      answer={`${metrics.pipelineCycles} pipeline cycles; ideal cycle-count speedup ≈ ${metrics.speedup.toFixed(2)}; efficiency ≈ ${(metrics.efficiency * 100).toFixed(1)}%; Tclk = ${clockPeriod} ns; elapsed-time speedup with latch overhead ≈ ${(800 / (metrics.pipelineCycles * clockPeriod)).toFixed(2)}.`}
      code="Tpipe = (k + n − 1) × Tclk\nTnonpipe = k × n × Tstage\nIdeal S = kn / (k+n−1) when Tclk = Tstage and there are no stalls\nActual time-based S = Tnonpipe / Tpipe\nE = ideal S/k = n/(k+n−1)\nTclk ≥ max(stage combinational delay) + latch overhead"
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
