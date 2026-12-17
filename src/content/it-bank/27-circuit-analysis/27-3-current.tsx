import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { bridgeAverageIdeal, rmsSine } from "./calculations";

export default function CurrentLesson() {
  return <LessonLayout sections={{
    concept: <>
      <ComparisonTable caption="DC and AC" headers={["Property", "Direct current", "Alternating current"]} rows={[
        ["Direction", "Unidirectional; magnitude may vary", "Periodically reverses direction"],
        ["Frequency", "Steady DC has 0 Hz", "Cycles per second, measured in hertz"],
        ["Peak-to-peak", "Maximum minus minimum value", "For a sine wave, Vpp = 2Vm"],
        ["RMS", "For constant DC, equals its value", "Equivalent heating value; sine Vrms = Vm/√2"],
      ]} />
      <Definition term="Power factor">For sinusoidal AC, power factor = cos φ = real power / apparent power, where φ is the phase angle between voltage and current. A resistive load has unity power factor; reactive loads can have lower values.</Definition>
      <Definition term="PN junction diode">A two-terminal semiconductor junction. Forward bias (P side positive relative to N) allows substantial current after its knee region; reverse bias normally permits only small leakage until breakdown.</Definition>
      <ComparisonTable caption="Rectifier and regulator roles" headers={["Circuit", "Operation", "Ideal output note"]} rows={[
        ["Half-wave rectifier", "One diode passes one polarity", "Pulsating DC; ripple frequency f"],
        ["Full-wave bridge", "Four diodes route both half-cycles", "Pulsating DC; ripple frequency 2f; two diode drops in conduction"],
        ["Zener regulator", "Reverse-biased Zener operates in breakdown with series resistance", "Approximately regulated load voltage near VZ within current limits"],
      ]} />
      <p>A practical Zener regulator needs a series resistor to limit current; verify IZ remains between the datasheet minimum regulation current and maximum power/current limits while also supplying load current.</p>
      <ExamTip>RMS is not the arithmetic average of an AC sine wave. The full-cycle signed average of a pure sine is zero, while RMS captures its heating effect.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> an idealized bridge flips the negative half-cycles upward. A practical output has diode drops and ripple.</p>
      <svg role="img" aria-label="Input sine wave and full-wave rectified waveform with both half cycles positive" viewBox="0 0 460 190" className="w-full rounded-xl border border-border"><title>Full-wave bridge rectifier waveform</title><path d="M35 45h390M35 140h390" stroke="currentColor" opacity=".35"/><path d="M35 45c25-45 50-45 75 0s50 45 75 0 50-45 75 0 50 45 75 0 50-45 75 0" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M35 140c25-45 50-45 75 0s50-45 75 0 50-45 75 0 50-45 75 0 50-45 75 0" fill="none" stroke="currentColor" strokeWidth="2"/><text x="8" y="18" fontSize="13">Vin</text><text x="8" y="112" fontSize="13">Vout</text><text x="385" y="175" fontSize="12">time</text></svg>
      <LazyVisualizer title="Diode and rectifier conduction" steps={[
        { description: "Positive input half-cycle", content: <p>One bridge diode pair conducts and sends current through the load in the chosen direction.</p> },
        { description: "Negative input half-cycle", content: <p>The other pair conducts; load current still flows in the same direction, producing full-wave pulsating DC.</p> },
        { description: "Filter and regulate", content: <p>A capacitor can reduce ripple. A properly designed reverse-biased Zener with a series resistor can stabilize voltage over a specified current range.</p> },
      ]} />
    </>,
    workedExamples: <>
      <WorkedExample problem="A sinusoidal source has peak voltage 170 V. Find RMS voltage and peak-to-peak voltage." steps={["Vrms = Vm/√2 = 170/1.4142 ≈ 120.2 V.","Vpp = 2Vm = 340 V." ]} answer="Vrms ≈ 120.2 V; Vpp = 340 V." />
      <WorkedExample problem="An ideal full-wave bridge is supplied by a 50 Hz sine wave with Vm = 20 V. Find average output and ripple frequency." steps={["For the full-wave rectified sine, average = 2Vm/π = 40/3.1416 ≈ 12.73 V.","Both half cycles produce pulses, so ripple frequency = 2f = 100 Hz." ]} answer={`Average ≈ ${bridgeAverageIdeal(20).toFixed(2)} V; ripple = 100 Hz. This ignores diode drops and filtering.`} />
      <WorkedExample problem="For a sine voltage and current with phase angle 60°, what is power factor?" steps={["PF = cos φ.","cos 60° = 0.5." ]} answer="Power factor = 0.5 (the sign/leading or lagging description depends on the load)." />
    </>,
    practice: <SelfCheckMcq item={{ question: "A sine wave has a peak voltage of 14.14 V. Its RMS voltage is approximately", options: ["7.07 V", "10 V", "14.14 V", "28.28 V"], correctIndex: 1, hint: "Divide peak voltage by √2.", explanation: `Vrms = 14.14/√2 ≈ ${rmsSine(14.14).toFixed(2)} V, which is approximately 10 V.` }} />,
  }} />;
}
