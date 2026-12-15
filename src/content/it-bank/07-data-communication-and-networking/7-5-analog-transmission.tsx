import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function AnalogTransmissionLesson() {
  return (
    <TopicLesson
      title="Analog Transmission"
      definition="Analog modulation varies a carrier continuously in response to an analog message such as voice or music."
      concept={
        <>
          <p>
            <strong>AM</strong> varies carrier amplitude while carrier frequency
            remains nominally fixed. For a single-tone message of maximum
            frequency fₘ, conventional double-sideband AM occupies approximately
            2fₘ bandwidth. <strong>FM</strong> varies instantaneous frequency;
            Carson&apos;s rule estimates bandwidth as B ≈ 2(Δf + fₘ), where Δf is
            peak frequency deviation. <strong>PM</strong> varies carrier phase
            according to the message. For sinusoidal PM with phase sensitivity
            kₚ and message amplitude Aₘ, peak frequency deviation is Δf =
            kₚAₘfₘ; Carson&apos;s rule gives the approximate bandwidth B ≈ 2(Δf +
            fₘ). Its occupied bandwidth therefore depends on modulation index
            and message spectrum.
          </p>
          <p>
            Amplitude noise directly disturbs AM&apos;s information-bearing envelope.
            FM and PM carry information in angle, so they can reject amplitude
            noise with limiting, though they remain vulnerable to noise and
            interference that alter frequency or phase. Wider deviation
            generally improves FM noise performance at a bandwidth cost.
          </p>
        </>
      }
      headers={["Modulation", "Carrier parameter", "Bandwidth / noise"]}
      rows={[
        [
          "AM",
          "Amplitude",
          "≈2fₘ for conventional DSB; amplitude-noise sensitive",
        ],
        [
          "FM",
          "Frequency",
          "Carson ≈2(Δf+fₘ); better amplitude-noise immunity",
        ],
        [
          "PM",
          "Phase",
          "Carson ≈2(Δf+fₘ); angle modulation resists amplitude noise",
        ],
      ]}
      diagramTitle="Compare analog carrier changes"
      diagram={[
        {
          description: "Message",
          content: <p>Low-frequency message signal</p>,
        },
        {
          description: "Modulate",
          content: (
            <p>
              AM changes envelope; FM changes cycle spacing; PM changes phase
              position
            </p>
          ),
        },
        {
          description: "Recover",
          content: (
            <p>
              Detector estimates the corresponding amplitude, frequency or phase
              variation
            </p>
          ),
        },
      ]}
      problem="An FM signal has peak deviation 5 kHz and highest message frequency 3 kHz. Estimate bandwidth using Carson's rule."
      steps={[
        "B ≈ 2(Δf + fₘ).",
        "Substitute 5 kHz and 3 kHz.",
        "B ≈ 2 × 8 kHz.",
      ]}
      answer="Approximately 16 kHz."
      code="Carson's rule: B ≈ 2(Δf + fₘ)"
      codeLanguage="text"
      cards={[
        {
          front: "Which AM parameter carries the message?",
          back: "Carrier amplitude.",
        },
        {
          front: "What does Carson's rule estimate?",
          back: "Approximate FM bandwidth from peak deviation and maximum message frequency.",
        },
      ]}
      tip="Bandwidth formulas are approximations and depend on the modulation type and spectrum assumptions."
    />
  );
}
