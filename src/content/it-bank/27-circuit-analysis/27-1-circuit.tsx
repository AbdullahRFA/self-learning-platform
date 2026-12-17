import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { CircuitCalculator } from "./circuit-calculator";

export default function CircuitLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Ohm's law">For a linear resistor at fixed physical conditions, voltage V equals current I times resistance R: V = IR.</Definition>
      <ComparisonTable caption="Passive element combinations" headers={["Element", "Series", "Parallel"]} rows={[
        ["Resistor", "Rₜ = ΣR", "1/Rₜ = Σ(1/R)"],
        ["Capacitor", "1/Cₜ = Σ(1/C)", "Cₜ = ΣC"],
        ["Inductor (uncoupled)", "Lₜ = ΣL", "1/Lₜ = Σ(1/L)"],
      ]} />
      <p>Voltage division in a series path: Vₖ = VₛRₖ/ΣR. Current division between two parallel branches: I₁ = IₜR₂/(R₁+R₂). These forms assume ideal elements and the stated topology.</p>
      <Definition term="KCL and KVL">Kirchhoff&apos;s Current Law says the algebraic sum of currents at a node is zero (charge conservation). Kirchhoff&apos;s Voltage Law says the signed sum of voltages around a closed loop is zero (energy conservation).</Definition>
      <ComparisonTable caption="Circuit solution methods and source equivalents" headers={["Method", "Core operation", "Useful for"]} rows={[
        ["Nodal", "Apply KCL; solve node voltages", "Networks with fewer essential nodes"],
        ["Mesh", "Apply KVL; solve loop currents", "Planar networks with fewer meshes"],
        ["Thevenin", "Vth open-circuit; Rth seen at terminals", "One load varied"],
        ["Norton", "In short-circuit; Rn = Rth", "Parallel load calculations"],
        ["Superposition", "Sum each independent source contribution", "Linear circuits with multiple sources"],
      ]} />
      <p>For resistance seen at terminals in a linear circuit, deactivate independent ideal voltage sources by shorting them and independent ideal current sources by opening them. Keep dependent sources active. Superposition applies to voltage and current, not directly to power.</p>
      <ExamTip>Choose reference directions first. A negative solved current or voltage means the actual direction or polarity is opposite your choice.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> a 12 V source drives two series resistors; the midpoint voltage follows the divider rule.</p>
      <svg role="img" aria-label="12 volt source connected in series with R1 and R2, with midpoint output" viewBox="0 0 460 130" className="w-full rounded-xl border border-border"><title>Series voltage divider</title><path d="M35 65h70m35 0h45m45 0h45m45 0h100M105 45v40m125-30v40m125-40v40" fill="none" stroke="currentColor" strokeWidth="2"/><rect x="110" y="48" width="60" height="34" fill="var(--background)" stroke="currentColor"/><rect x="235" y="48" width="60" height="34" fill="var(--background)" stroke="currentColor"/><text x="121" y="70" fontSize="14">R1</text><text x="246" y="70" fontSize="14">R2</text><text x="20" y="56" fontSize="13">12 V</text><text x="178" y="48" fontSize="12">Vout</text></svg>
      <CircuitCalculator />
      <LazyVisualizer title="KCL, KVL, and equivalent circuit workflow" steps={[
        { description: "Choose node and loop references", content: <p>Mark ground, node-voltage polarities, branch-current directions, and loop traversal directions.</p> },
        { description: "Write conservation equations", content: <p>At each independent node use KCL; around each independent loop use KVL. Ohm&apos;s law relates element voltage and current.</p> },
        { description: "Reduce or solve", content: <p>Use nodal or mesh simultaneous equations. For a selected load, replace the linear network by its Thevenin or Norton equivalent.</p> },
      ]} />
    </>,
    workedExamples: <>
      <WorkedExample problem="A 12 V source feeds 2 Ω and 4 Ω in series. Find current and the voltage across 4 Ω." steps={["KVL: 12 − 2I − 4I = 0.", "Thus I = 12/6 = 2 A.", "The 4 Ω drop is IR = 2 × 4 = 8 V; the remaining 4 V is across 2 Ω." ]} answer="I = 2 A; V₄Ω = 8 V. Check: 8 V + 4 V = 12 V." />
      <WorkedExample problem="At a node, 5 A enters and 2 A and 1 A leave. Find the fourth branch current, assuming it leaves." steps={["Apply KCL: incoming current equals outgoing current.", "5 = 2 + 1 + I₄, so I₄ = 2 A." ]} answer="2 A leaving the node." />
      <WorkedExample problem="A 10 V source with series 2 Ω resistance feeds a 3 Ω load. Find Thevenin values at the load terminals and load current." steps={["With the load removed, open-circuit voltage is Vth = 10 V.", "Deactivate the ideal voltage source (short it): Rth = 2 Ω.", "Reconnect 3 Ω: I = 10/(2+3) = 2 A. Norton current is Vth/Rth = 5 A." ]} answer="Vth = 10 V, Rth = 2 Ω, load current = 2 A; equivalent Norton source = 5 A in parallel with 2 Ω." />
      <WorkedExample problem="Nodal analysis: a node is connected to 10 V through 2 kΩ and to ground through 3 kΩ. Find node voltage and branch currents." steps={["KCL at the node: (V−10)/2 kΩ + V/3 kΩ = 0.","Multiply through by 6 kΩ: 3(V−10)+2V=0, so V=6 V.","Current from the source is (10−6)/2 kΩ=2 mA; current to ground is 6/3 kΩ=2 mA, confirming KCL."]} answer="Node voltage = 6 V; both branch currents are 2 mA." />
      <WorkedExample problem="Mesh analysis gives the simultaneous equations 3I₁−I₂=5 and −I₁+2I₂=0 (A). Find both clockwise mesh currents." steps={["From the second equation, I₁=2I₂.","Substitute into the first: 6I₂−I₂=5, so I₂=1 A.","Then I₁=2 A. A shared branch current is the algebraic difference of the mesh currents, using their chosen directions."]} answer="I₁=2 A and I₂=1 A." />
      <WorkedExample problem="A node connects through 2 Ω to 10 V, through 2 Ω to an independent 6 V source, and through 4 Ω to ground. Find its voltage by superposition." steps={["Keep 10 V active and short the 6 V source: the resistance to ground is 2 Ω ∥ 4 Ω = 4/3 Ω, so its node contribution is 10×(4/3)/(2+4/3)=4 V.","Keep 6 V active and short the 10 V source: again the resistance to ground is 4/3 Ω, so the contribution is 6×(4/3)/(2+4/3)=2.4 V.","Add voltage contributions: Vnode=4+2.4=6.4 V. Check with KCL: (V−10)/2 +(V−6)/2 +V/4=0 gives V=6.4 V."]} answer="6.4 V. The independent source contributions add algebraically." />
      <p>For superposition, calculate a desired branch voltage/current with one independent source active at a time, deactivate the others using the rules above, then algebraically add contributions.</p>
    </>,
    practice: <SelfCheckMcq item={{ question: "A 6 Ω and 3 Ω resistor are in parallel across 12 V. What is the total current?", options: ["2 A", "4 A", "6 A", "12 A"], correctIndex: 2, hint: "Find equivalent resistance first, then apply Ohm's law.", explanation: "1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω and I = 12/2 = 6 A." }} />,
  }} />;
}
