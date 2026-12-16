import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function ComputerGenerationLesson() {
  return (
    <TopicLesson
      title="Computer Generation & Types"
      definition="A computer generation is a broad historical grouping based on dominant electronic technology and its resulting programming, memory and scale."
      concept={
        <>
          <p>
            <strong>Generations.</strong> First (1940s–mid-1950s) used vacuum
            tubes, machine language, magnetic drums and punched media; ENIAC and
            UNIVAC I are examples. Second (mid-1950s–mid-1960s) used
            transistors, assembly and early high-level languages such as
            FORTRAN/COBOL, with magnetic-core memory. Third (mid-1960s–early
            1970s) used integrated circuits (ICs), operating systems and
            multiprogramming, with core memory; IBM System/360 is a landmark
            family. Fourth (from the 1970s) used microprocessors and VLSI,
            semiconductor RAM/ROM and personal computers, commonly programmed in
            languages such as C. Fifth is an educational label for ULSI-era
            systems emphasizing parallel processing, natural-language interfaces
            and AI; boundaries and labels vary by textbook.
          </p>
          <p>
            <strong>By scale.</strong> Supercomputers optimize highly parallel
            scientific workloads and are compared using FLOPS (floating-point
            operations per second); Cray systems and Summit, Oak Ridge’s retired
            200-petaflop system, are examples. Mainframes emphasize reliable
            high-volume I/O, security and transaction throughput, making them
            suitable for banking. Minicomputer is a historical midrange class.
            Microcomputers use a microprocessor for personal/embedded use.
            Workstations are powerful single-user systems for engineering,
            graphics or scientific work.
          </p>
          <p>
            <strong>By data handling.</strong> Analog systems represent
            continuously varying quantities (for example, an analog sensor
            measuring pressure); digital systems process discrete values,
            usually binary (bank ledgers and ATMs); hybrid systems combine
            analog measurement with digital control (industrial process
            monitoring).
          </p>
        </>
      }
      headers={["Classification", "Representation / scale", "Typical use"]}
      rows={[
        [
          "Supercomputer",
          "Very high parallel FLOPS",
          "Weather and scientific simulation",
        ],
        [
          "Mainframe",
          "High-volume reliable transactions",
          "Core banking and batch processing",
        ],
        [
          "Minicomputer",
          "Historical departmental multi-user",
          "Legacy institutional computing",
        ],
        [
          "Microcomputer / workstation",
          "Personal / high-performance single user",
          "Office / CAD and research",
        ],
        [
          "Analog / digital / hybrid",
          "Continuous / discrete / combined",
          "Sensors / banking / process control",
        ],
      ]}
      diagramTitle="Classify a computer"
      diagram={[
        {
          description: "Choose the basis of classification",
          content: (
            <p>
              Technology generation · processing scale · data representation
            </p>
          ),
        },
        {
          description: "By scale, compare workload and service",
          content: (
            <p>
              Scientific parallel workload → supercomputer; high-volume
              transactions → mainframe
            </p>
          ),
        },
        {
          description: "By data handling, inspect the signal",
          content: (
            <p>
              Continuous → analog · discrete binary → digital · both → hybrid
            </p>
          ),
        },
      ]}
      problem="A bank processes millions of account transactions with strong I/O and reliability needs. Which class best fits, and why?"
      steps={[
        "The workload is transaction processing rather than one scientific calculation.",
        "Mainframes are designed for high-volume, reliable input/output and transaction throughput.",
      ]}
      answer="A mainframe is the best classification; the label describes workload capability, not a guarantee that every bank uses one particular vendor."
      code={
        "continuous sensor → analog measurement\nbinary account record → digital processing\nsensor + digital controller → hybrid system"
      }
      cards={[
        {
          front: "What is the key third-generation technology?",
          back: "Integrated circuits (ICs).",
        },
        {
          front: "How are supercomputer rates commonly expressed?",
          back: "FLOPS, floating-point operations per second.",
        },
        {
          front: "What distinguishes a hybrid computer?",
          back: "It combines analog measurement with digital processing or control.",
        },
      ]}
      tip="Generation boundaries are approximate. Northbridge/Southbridge is a separate legacy PC chipset architecture, not a generation marker."
    />
  );
}
