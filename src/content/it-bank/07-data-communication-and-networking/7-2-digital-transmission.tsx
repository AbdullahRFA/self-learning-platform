import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function DigitalTransmissionLesson() {
  return (
    <TopicLesson
      title="Digital Transmission"
      definition="Digital transmission represents information as discrete symbols carried over a channel; conversion may map digital data to digital signals or sample analog signals."
      concept={
        <>
          <p>
            <strong>Bit rate</strong> counts bits/s; <strong>baud rate</strong>{" "}
            counts symbols/s. If each symbol carries N signal elements and each
            element encodes r bits, S = c × N × (1/r), where c is baud and r is
            bits per data element. Nyquist for a noiseless channel: maximum bit
            rate = 2B log₂L. Shannon for a noisy channel: C = B log₂(1 + SNR),
            with SNR as a linear ratio, not dB.
          </p>
          <p>
            <strong>PCM</strong> samples at fₛ ≥ 2fmax, quantizes each sample to
            a finite level, then encodes the level as bits. Delta modulation
            sends the direction of change and can suffer slope-overload and
            granular noise. Parallel sends multiple bits on separate lines;
            serial sends bits sequentially. Serial can be asynchronous
            (start/stop framing), synchronous (shared timing and frames), or
            isochronous (bounded timing for streams).
          </p>
        </>
      }
      headers={["Method", "Rule", "Use / limitation"]}
      rows={[
        ["Nyquist", "2B log₂L", "Noiseless upper bound"],
        ["Shannon", "B log₂(1+SNR)", "Noisy-channel capacity"],
        [
          "PCM",
          "Sample → quantize → encode",
          "Quality rises with sample/quantization resolution",
        ],
        [
          "Delta modulation",
          "Encode up/down step",
          "Simple; tracking slope is limited",
        ],
        [
          "Serial / parallel",
          "One line / several lines",
          "Serial avoids inter-wire skew over distance",
        ],
      ]}
      diagramTitle="PCM conversion steps"
      diagram={[
        {
          description: "Sample",
          content: (
            <p>Measure analog amplitude at regular intervals: fₛ ≥ 2fmax</p>
          ),
        },
        {
          description: "Quantize",
          content: <p>Map each measurement to the nearest permitted level</p>,
        },
        {
          description: "Encode",
          content: <p>Write the level number as a binary codeword</p>,
        },
      ]}
      problem="A channel has B = 3 kHz and linear SNR = 31. Find Shannon capacity."
      steps={[
        "C = B log₂(1 + SNR).",
        "1 + 31 = 32 and log₂32 = 5.",
        "C = 3,000 × 5 bit/s.",
      ]}
      answer="15 kbit/s theoretical capacity."
      code="PCM order: Sampling → Quantization → Encoding"
      codeLanguage="text"
      cards={[
        {
          front: "What is the Nyquist sampling condition?",
          back: "fₛ must be at least twice the highest signal frequency.",
        },
        {
          front: "How do asynchronous and synchronous serial differ?",
          back: "Asynchronous uses start/stop bits per unit; synchronous groups data under shared timing.",
        },
      ]}
      tip="Convert SNR from dB to linear before applying Shannon: SNRlinear = 10^(SNRdB/10)."
    />
  );
}
