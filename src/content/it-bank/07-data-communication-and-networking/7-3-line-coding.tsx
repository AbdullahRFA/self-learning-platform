import { TopicLesson } from "../03-c-programming/topic-lesson";
import { LineCodeWaveform } from "./line-code-waveform";

export default function LineCodingLesson() {
  return (
    <TopicLesson
      title="Line Coding"
      definition="Line coding maps a bit stream to a digital signal pattern suitable for transmission over a physical link."
      concept={
        <>
          <p>
            <strong>Unipolar NRZ</strong> uses zero and positive voltage. Polar
            schemes use positive and negative levels: NRZ-L assigns level to bit
            value; NRZ-I uses a transition to represent one; RZ returns to zero
            mid-bit; Manchester has a mid-bit transition; Differential
            Manchester always transitions mid-bit and uses or omits a start
            transition for data. State the convention because polarity
            conventions vary.
          </p>
          <p>
            <strong>Bipolar</strong> uses three levels: AMI sends zero as zero
            and alternates polarity for successive ones; pseudoternary
            alternates nonzero pulses for zeros. 4B/5B maps four data bits into
            five-bit code groups; 8B/10B maps eight to ten, adding transition
            opportunities and often disparity control. Self-synchronization
            helps clock recovery. Long constant runs can cause baseline
            wandering; a DC component limits coupling and transformer use.
          </p>
        </>
      }
      headers={["Family", "Examples", "Key feature"]}
      rows={[
        ["Unipolar", "NRZ", "One polarity plus zero"],
        [
          "Polar",
          "NRZ-L, NRZ-I, RZ, Manchester, differential Manchester",
          "Two polarities; Manchester ensures mid-bit transition",
        ],
        [
          "Bipolar",
          "AMI, pseudoternary",
          "Three levels; controlled alternation",
        ],
        ["Block code", "4B/5B, 8B/10B", "Adds bits to constrain patterns"],
      ]}
      diagramTitle="Trace a bit pattern through coding"
      diagram={[
        {
          description: "Input bits",
          content: <p>Example stream: 1 0 1 1 0</p>,
        },
        {
          description: "Choose mapping rule",
          content: (
            <p>
              AMI: first 1 is +V, next 1 is −V, next 1 is +V; zero stays at 0
            </p>
          ),
        },
        {
          description: "Recover clock",
          content: (
            <div className="space-y-3">
              <p>
                Transitions provide timing cues; long constant runs are harder
                to synchronize.
              </p>
              <LineCodeWaveform />
            </div>
          ),
        },
      ]}
      problem="Encode 1 0 1 1 0 using AMI, starting the first 1 at +V."
      steps={[
        "First 1 → +V.",
        "0 → 0 V.",
        "Next 1 → −V; following 1 alternates to +V; final 0 → 0 V.",
      ]}
      answer="+V, 0, −V, +V, 0."
      code="AMI alternates the polarity of successive 1 pulses"
      codeLanguage="text"
      cards={[
        {
          front: "What does self-synchronization mean?",
          back: "Signal transitions provide timing information to keep sender and receiver clocks aligned.",
        },
        {
          front: "What is baseline wandering?",
          back: "A drifting decision reference caused by long runs without transitions.",
        },
      ]}
      tip="Manchester improves clock recovery but uses more signal transitions per bit than NRZ schemes."
    />
  );
}
