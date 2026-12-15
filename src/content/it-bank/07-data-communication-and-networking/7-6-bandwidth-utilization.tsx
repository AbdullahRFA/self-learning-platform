import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function BandwidthUtilizationLesson() {
  return (
    <TopicLesson
      title="Bandwidth Utilization"
      definition="Bandwidth utilization combines multiple signals on a shared resource or deliberately spreads a signal across a wider band."
      concept={
        <>
          <p>
            <strong>FDM</strong> assigns users separate frequency bands
            simultaneously, with guard bands reducing overlap.{" "}
            <strong>WDM</strong> is the optical-fiber analogue: separate
            wavelengths share a fiber. <strong>TDM</strong> allocates time
            slots. Synchronous TDM reserves slots even for idle sources;
            statistical TDM assigns slots dynamically to active sources and
            needs addressing/buffering.
          </p>
          <p>
            <strong>Spread spectrum</strong> uses a code or hopping sequence to
            occupy more bandwidth than the minimum data band. FHSS changes
            carrier frequency among channels according to a shared sequence.
            DSSS multiplies data by a faster chip sequence, spreading energy
            over a wider band; a matching code despreads it. These techniques
            can help resist narrowband interference and support code separation,
            with implementation trade-offs.
          </p>
        </>
      }
      headers={["Technique", "Resource split", "Key detail"]}
      rows={[
        ["FDM / WDM", "Frequency / optical wavelength", "Parallel channels"],
        ["Synchronous TDM", "Fixed time slots", "Idle slots may be wasted"],
        [
          "Statistical TDM",
          "Dynamic time slots",
          "Efficient for bursty sources; needs buffering",
        ],
        ["FHSS", "Hops across frequencies", "Shared hopping sequence"],
        ["DSSS", "Spreads with chips", "Receiver correlates matching code"],
      ]}
      diagramTitle="Trace multiplexing a shared link"
      diagram={[
        {
          description: "Separate channels",
          content: (
            <p>FDM/WDM place users in distinct frequency or wavelength bands</p>
          ),
        },
        {
          description: "Share by time",
          content: (
            <p>
              TDM interleaves assigned slots into a repeating or demand-based
              frame
            </p>
          ),
        },
        {
          description: "Spread a signal",
          content: (
            <p>FHSS hops channels; DSSS expands bits into a chip sequence</p>
          ),
        },
      ]}
      problem="A synchronous TDM frame has 8 sources, each slot carries 1 byte, and the frame repeats 1,000 times/s. Find line rate, ignoring framing overhead."
      steps={[
        "Each frame carries 8 × 1 = 8 bytes.",
        "At 1,000 frames/s, that is 8,000 bytes/s.",
        "Convert to bits/s: 8,000 × 8.",
      ]}
      answer="64,000 bit/s (64 kbit/s)."
      code="TDM rate = payload bits per frame × frames per second"
      codeLanguage="text"
      cards={[
        {
          front: "Why can statistical TDM use capacity better?",
          back: "It gives slots to active sources instead of reserving every source a slot each frame.",
        },
        {
          front: "What differs between FHSS and DSSS?",
          back: "FHSS changes carrier channel over time; DSSS spreads each symbol with a chip code.",
        },
      ]}
      tip="Include slot, frame and coding overhead when calculating a real multiplexed line rate."
    />
  );
}
