import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function TransistorLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Bipolar junction transistor (BJT)">A three-terminal current-controlled semiconductor device. In an NPN device operating in forward-active mode, a small base current controls a larger collector current; approximately IC = βIB, subject to device and circuit limits.</Definition>
      <ComparisonTable caption="BJT configurations" headers={["Configuration", "Common terminal", "Input/output", "Typical property"]} rows={[
        ["Common base (CB)", "Base", "Emitter / collector", "Low input resistance; current gain below 1; voltage gain can be high"],
        ["Common emitter (CE)", "Emitter", "Base / collector", "High voltage and current gain; output is inverted"],
        ["Common collector (CC)", "Collector", "Base / emitter", "Voltage gain near 1; high input and low output resistance; emitter follower"],
      ]} />
      <Definition term="Bias and Q-point">Biasing establishes steady DC conditions. The quiescent point (Q-point) is the no-signal collector current ICQ and collector-emitter voltage VCEQ; it should lie in the active region for approximately linear amplification.</Definition>
      <p>For a simple fixed-base-bias CE circuit, IB ≈ (VCC − VBE)/RB, IC ≈ βIB (limited by the load line), and VCE = VCC − ICRC. Silicon VBE is often approximated as 0.7 V for basic calculations, not a universal constant.</p>
      <ComparisonTable caption="Operating regions and use" headers={["Region", "Junction condition (NPN simplified)", "Use"]} rows={[
        ["Cutoff", "Base-emitter not forward biased; IC ≈ 0", "Switch OFF"],
        ["Active", "BE forward, BC reverse biased", "Amplification"],
        ["Saturation", "Both junctions forward biased; VCE small", "Switch ON"],
      ]} />
      <ExamTip>For a switch, design the base drive to reach saturation under load. For an amplifier, keep the signal swing around the Q-point inside the active region.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> the DC load line bounds the CE collector operating point; changing base bias moves Q along the line.</p>
      <svg role="img" aria-label="Collector current versus collector-emitter voltage load line with cutoff, Q point, and saturation" viewBox="0 0 440 240" className="w-full max-w-xl rounded-xl border border-border"><title>Transistor load line and Q point</title><path d="M55 20v180h345M65 35 380 190" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M55 35h12M380 190v12" stroke="currentColor"/><circle cx="220" cy="112" r="7" fill="currentColor"/><text x="225" y="105" fontSize="14">Q (ICQ, VCEQ)</text><text x="8" y="35" fontSize="13">IC</text><text x="360" y="225" fontSize="13">VCE</text><text x="65" y="220" fontSize="12">saturation</text><text x="320" y="176" fontSize="12">cutoff</text></svg>
      <LazyVisualizer title="Estimate the Q-point from a load line" steps={[
        { description: "Find cutoff intercept", content: <p>Set IC = 0. Then VCE = VCC, the horizontal-axis intercept.</p> },
        { description: "Find saturation intercept", content: <p>Set VCE ≈ 0. Then IC ≈ VCC/RC, the vertical-axis intercept for the simple resistive load.</p> },
        { description: "Apply base bias", content: <p>Estimate IC ≈ βIB and locate Q on the line. If the estimate exceeds the line limit, the transistor saturates.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="A CE switch uses VCC = 10 V, RC = 1 kΩ, RB = 20 kΩ, β = 100, and VBE ≈ 0.7 V. Estimate the base drive and determine whether the ideal active-region prediction is feasible." steps={["IB = (10 − 0.7)/20,000 = 0.000465 A = 0.465 mA.","Active prediction: IC = 100 × 0.465 mA = 46.5 mA.","The load permits at most approximately VCC/RC = 10 mA at VCE ≈ 0. The 46.5 mA prediction exceeds this, so the transistor is driven into saturation; actual current is load-limited." ]} answer="IB ≈ 0.465 mA; the transistor operates as an ON switch in saturation, with load current near 10 mA (idealized)." />,
    practice: <SelfCheckMcq item={{ question: "Which BJT configuration is commonly used as an emitter follower?", options: ["Common base", "Common emitter", "Common collector", "Common gate"], correctIndex: 2, hint: "Its collector is the terminal common to input and output.", explanation: "The common-collector circuit takes output from the emitter and is called an emitter follower; voltage gain is near one." }} />,
  }} />;
}
