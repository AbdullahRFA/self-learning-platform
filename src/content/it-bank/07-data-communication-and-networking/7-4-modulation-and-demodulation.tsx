import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function ModulationLesson() {
  return (
    <TopicLesson
      title="Modulation and Demodulation"
      definition="Modulation changes a carrier signal according to information; demodulation recovers the information at the receiver."
      concept={
        <>
          <p>
            Digital-to-analog schemes encode bits by varying a sinusoidal
            carrier. <strong>ASK</strong> varies amplitude, <strong>FSK</strong>{" "}
            varies frequency, and <strong>PSK</strong> varies phase. BPSK has
            two phases and carries one bit/symbol; QPSK has four phase states
            and carries two bits/symbol. <strong>QAM</strong> varies both
            amplitude and phase, arranging symbols as points in an in-phase (I)
            and quadrature (Q) constellation.
          </p>
          <p>
            For M distinct symbols, bits per baud = log₂M when M is a power of
            two. Thus 16-QAM carries 4 bits/symbol, 64-QAM carries 6, and
            256-QAM carries 8. Higher-order constellations increase spectral
            efficiency but require a cleaner signal and more accurate receiver.
          </p>
        </>
      }
      headers={["Scheme", "Carrier property changed", "Typical trade-off"]}
      rows={[
        ["ASK", "Amplitude", "Simple; amplitude noise affects it"],
        ["FSK", "Frequency", "Distinct frequencies; bandwidth use"],
        ["BPSK / QPSK", "Phase", "Robust; 1 / 2 bits per symbol"],
        ["M-QAM", "Amplitude and phase", "High bits/symbol; needs higher SNR"],
      ]}
      diagramTitle="Read a QAM constellation"
      diagram={[
        {
          description: "Axes",
          content: (
            <p>
              Horizontal I and vertical Q axes represent orthogonal carrier
              components
            </p>
          ),
        },
        {
          description: "Symbols",
          content: (
            <p>
              Each point is a distinct amplitude/phase combination; 16 points
              encode 4 bits
            </p>
          ),
        },
        {
          description: "Decode",
          content: (
            <p>
              Receiver selects the nearest valid point after detecting the
              received signal
            </p>
          ),
        },
      ]}
      problem="How many bits per baud does 64-QAM carry?"
      steps={[
        "M = 64 distinct constellation points.",
        "Bits per symbol = log₂64.",
        "2⁶ = 64.",
      ]}
      answer="6 bits per baud (6 bits per symbol)."
      code="bits per symbol = log₂(M)"
      codeLanguage="text"
      cards={[
        {
          front: "What changes in FSK?",
          back: "The carrier frequency changes between symbols.",
        },
        {
          front: "Why does high-order QAM need a better channel?",
          back: "Constellation points are closer, so noise more easily causes symbol errors.",
        },
      ]}
      tip="Baud counts symbols. Multiply baud by bits per symbol for an ideal uncoded bit rate."
    />
  );
}
