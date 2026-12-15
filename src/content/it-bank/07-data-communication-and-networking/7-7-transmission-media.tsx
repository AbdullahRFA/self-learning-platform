import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function TransmissionMediaLesson() {
  return (
    <TopicLesson
      title="Transmission Media"
      definition="A transmission medium is the physical path or wireless space through which a signal travels."
      concept={
        <>
          <p>
            <strong>Guided media:</strong> UTP twists pairs to reduce
            interference; STP adds shielding. Cat5e commonly supports 1 Gb/s to
            100 m; Cat6 supports 1 Gb/s to 100 m and 10 Gb/s commonly to 55 m
            (distance depends on alien-crosstalk performance); Cat6a supports 10
            Gb/s to 100 m. T568A places green pairs on pins 1–2 and orange on
            3–6; T568B swaps those pair positions. Same standard at both ends is
            straight-through; opposite standards make crossover. Coax has a
            central conductor, dielectric and shield. Fiber guides light in a
            core surrounded by lower-index cladding by total internal
            reflection. Single-mode has a very small core for long reach;
            multimode has a larger core and more modal dispersion.
          </p>
          <p>
            <strong>Unguided media:</strong> radio can diffract and travel
            non-line-of-sight; microwave is directional and often line-of-sight,
            used terrestrially and by satellite. GEO is about 35,786 km above
            the equator with ~24-hour orbit; MEO lies between LEO and GEO; LEO
            is lower with shorter path delay and moving coverage. Infrared is
            short-range and generally does not pass through walls.
          </p>
          <p>
            <strong>Impairments:</strong> attenuation reduces signal power;
            distortion changes signal shape; thermal noise arises from random
            electron motion, induced noise from external sources, crosstalk from
            adjacent circuits, and impulse noise from short high-energy events.
          </p>
        </>
      }
      headers={["Medium", "Strength", "Constraint"]}
      rows={[
        [
          "Twisted pair",
          "Low cost, easy termination",
          "More EMI/attenuation than fiber",
        ],
        ["Coax", "Shielded, robust", "Bulkier than pair"],
        [
          "Fiber",
          "High capacity, immune to EMI",
          "Optical termination and equipment",
        ],
        [
          "Radio / microwave / infrared",
          "Wireless mobility",
          "Range, obstacles and interference vary",
        ],
      ]}
      diagramTitle="Follow light through fiber"
      diagram={[
        {
          description: "Launch",
          content: <p>Light enters the higher-index core</p>,
        },
        {
          description: "Guide",
          content: (
            <p>
              Core/cladding boundary reflects light when incidence exceeds the
              critical angle
            </p>
          ),
        },
        {
          description: "Receive",
          content: (
            <p>
              Photodetector converts received optical pulses back to an
              electrical signal
            </p>
          ),
        },
      ]}
      problem="A link's received power is 1 mW and its transmitted power is 100 mW. Find power loss in dB."
      steps={[
        "For power ratio: loss = 10 log₁₀(Pin/Pout).",
        "Ratio = 100/1 = 100.",
        "10 log₁₀(100) = 20 dB.",
      ]}
      answer="20 dB attenuation."
      code="Power gain (dB) = 10 log₁₀(Pout/Pin)"
      codeLanguage="text"
      cards={[
        {
          front: "What causes crosstalk?",
          back: "Unwanted coupling from a nearby signal path.",
        },
        {
          front: "How do T568A/B ends determine cable type?",
          back: "Matching pinouts make straight-through; A at one end and B at the other makes crossover.",
        },
      ]}
      tip="For power ratios use 10 log₁₀; for voltage ratios use 20 log₁₀ only when impedances match."
    />
  );
}
