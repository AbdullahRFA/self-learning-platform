import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function DataHazardsLesson() {
  return (
    <TopicLesson
      title="Data Hazards"
      definition="A pipeline hazard is a condition that prevents the next instruction from executing in its intended clock cycle."
      concept={
        <>
          <p><strong>Three hazard classes.</strong> Structural hazards arise when overlapping instructions need the same limited hardware resource. Data hazards arise from dependencies between instructions. Control/branch hazards arise when the next instruction address depends on a branch or other control decision.</p>
          <p><strong>Dependency names.</strong> RAW (Read After Write) is a true dependency: a later instruction reads a value before an earlier instruction writes it. WAR (Write After Read) is an anti-dependency: a later write must not happen before an earlier read. WAW (Write After Write) is an output dependency: writes to the same destination must remain in the correct order. In a simple in-order five-stage pipeline with reads in ID and writes in WB, RAW is the common data hazard; WAR and WAW generally require out-of-order execution or differing timing/resources to manifest.</p>
          <p><strong>Resolution.</strong> Forwarding/bypassing routes a produced value directly to a dependent stage. A stall inserts a bubble until a value/resource is ready. Instruction scheduling moves independent work between dependent instructions. Delayed branching defines one or more following instruction slots that execute regardless of branch outcome (where the ISA supports it). Dynamic branch prediction guesses direction/target and recovers by flushing incorrect-path instructions.</p>
        </>
      }
      headers={["Hazard/dependency", "Cause", "Common response"]}
      rows={[
        ["Structural", "Two stages need one resource", "Duplicate resource, schedule, or stall"],
        ["RAW", "Read needs earlier produced value", "Forward/bypass or stall"],
        ["WAR", "Later write could overtake earlier read", "Preserve ordering; register renaming in dynamic designs"],
        ["WAW", "Later write could overtake earlier write", "Preserve ordering; register renaming in dynamic designs"],
        ["Control / branch", "Next PC depends on unresolved decision", "Predict, delay slot, or stall/flush"],
      ]}
      diagramTitle="Hazard detector for an instruction list"
      diagram={[
        { description: "Read producer", content: <p>I1: <code>ADD R1, R2, R3</code> reads R2/R3 and writes R1.</p> },
        { description: "Detect RAW and forward", content: <p>I2: <code>SUB R4, R1, R5</code> reads R1 before I1 writes it: RAW. Forward I1&apos;s result to I2&apos;s EX input when timing permits.</p> },
        { description: "Classify ordering dependencies", content: <p>I3: <code>ADD R1, R6, R7</code> writes R1 again. I1→I3 is WAW; I2 reads R1 before I3 writes it, so I2→I3 is WAR.</p> },
        { description: "Resolve a load-use case", content: <p>For <code>LOAD R1, [R2]</code> followed immediately by a use of R1, data may arrive after the next EX input deadline; insert a bubble if forwarding cannot meet it.</p> },
        { description: "Control hazard", content: <p>A conditional branch changes the fetch path. Prediction allows fetch to continue; a wrong prediction flushes younger wrong-path instructions.</p> },
      ]}
      problem="Classify dependencies in: I1: R1 ← R2 + R3; I2: R4 ← R1 + R5; I3: R1 ← R6 + R7. State a likely resolution for the I1-to-I2 dependency in a five-stage pipeline."
      steps={["I2 reads R1, which I1 writes: I1→I2 is RAW (true dependency).", "I2 reads R1 before I3 writes R1: I2→I3 is WAR (anti-dependency).", "I1 and I3 both write R1: I1→I3 is WAW (output dependency).", "Forward I1's result to I2 if available at its EX stage; otherwise stall until the value is ready. In a simple in-order pipeline, WAR/WAW do not normally cause execution hazards."]}
      answer="I1→I2 RAW; I2→I3 WAR; I1→I3 WAW. Forward for RAW where timing allows; otherwise stall."
      code="Structural: shared resource conflict\nData: RAW (true), WAR (anti), WAW (output)\nControl: branch/next-PC uncertainty\nMitigations: forwarding, bubble/stall, scheduling, delayed branch, prediction"
      codeLanguage="text"
      cards={[
        { front: "Which dependency is a true dependency?", back: "RAW: the later instruction reads a value produced by the earlier instruction." },
        { front: "Can forwarding remove every RAW stall?", back: "No. A load-use value may not be ready by the consumer's stage deadline, so a bubble may still be required." },
        { front: "Where do WAR and WAW commonly arise?", back: "They matter in pipelines with reordered or overlapping reads/writes; register renaming can remove name dependencies." },
        { front: "What happens after a branch misprediction?", back: "Wrong-path younger instructions are discarded/flushed and fetching restarts at the corrected target." },
      ]}
      tip="For a dependency question, list source and destination registers first; then distinguish a value dependency (RAW) from name-order dependencies (WAR/WAW)."
    />
  );
}
