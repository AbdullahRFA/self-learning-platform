import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function DataCommunicationLesson() {
  return (
    <TopicLesson
      title="Data Communication"
      definition="Data communication is the exchange of data between devices through a transmission medium according to agreed rules called protocols."
      concept={
        <>
          <p>
            <strong>Five components:</strong> sender creates data; receiver
            accepts it; message is the information; medium carries its signal;
            protocol defines format, timing and error handling. Data flows from
            sender through an encoder and medium to a receiver that decodes it.
          </p>
          <p>
            <strong>Performance:</strong> bandwidth in hertz (Hz) is a frequency
            range; bandwidth in bits per second (bps) is a nominal data rate.
            Throughput is the achieved useful rate. Latency is end-to-end delay;
            propagation depends on distance and signal speed, transmission on
            message size and link rate, queuing on waiting, and processing on
            device work. Jitter is variation in packet delay.
          </p>
        </>
      }
      headers={["Mode / metric", "Meaning", "Example or relation"]}
      rows={[
        ["Simplex", "One-way only", "Broadcast TV"],
        ["Half-duplex", "Both ways, one at a time", "Walkie-talkie"],
        ["Full-duplex", "Both ways simultaneously", "Telephone"],
        ["Transmission delay", "Bits ÷ link rate", "L/R"],
        ["Propagation delay", "Distance ÷ propagation speed", "d/v"],
        [
          "Throughput / jitter",
          "Useful achieved rate / delay variation",
          "Measured over time",
        ],
      ]}
      diagramTitle="Follow a message across a link"
      diagram={[
        {
          description: "Create and send",
          content: <p>Sender → message + protocol</p>,
        },
        {
          description: "Carry the signal",
          content: <p>Medium introduces propagation, noise and queueing</p>,
        },
        {
          description: "Receive",
          content: <p>Receiver checks protocol and reconstructs message</p>,
        },
      ]}
      problem="A 1,200-byte packet crosses a 2 Mbit/s link. Find transmission delay, ignoring other delays."
      steps={[
        "Convert bytes: 1,200 × 8 = 9,600 bits.",
        "Transmission delay = L/R = 9,600 / 2,000,000 seconds.",
        "Convert to milliseconds.",
      ]}
      answer="4.8 ms. Propagation and queueing delays are additional."
      code="Total delay = processing + queuing + transmission + propagation"
      codeLanguage="text"
      cards={[
        {
          front: "What is jitter?",
          back: "Variation in packet delay over time.",
        },
        {
          front: "Hz bandwidth vs bps bandwidth?",
          back: "Hz measures frequency span; bps expresses data rate capacity.",
        },
      ]}
      tip="Do not equate bandwidth with throughput: throughput is the rate actually achieved."
    />
  );
}
