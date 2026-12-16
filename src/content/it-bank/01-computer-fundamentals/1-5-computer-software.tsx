import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function SoftwareLesson() {
  return (
    <TopicLesson
      title="Computer Software"
      definition="Software is the set of instructions and related data that directs a computer to perform tasks."
      concept={
        <>
          <p>
            <strong>System software.</strong> An operating system manages
            resources and provides services; device drivers let the OS
            communicate with hardware; firmware is software stored in
            nonvolatile memory that controls a device; utility programs
            maintain, protect or configure systems. Defragmentation reorganizes
            fragmented HDD files; it is generally unnecessary and can add wear
            on SSDs. Cleanup tools remove selected temporary files; backup tools
            create recoverable copies.
          </p>
          <p>
            <strong>Language translators.</strong> An assembler translates
            assembly mnemonics to machine code. A compiler translates a source
            program (often to object code) before execution, enabling
            diagnostics/optimization and later linking. An interpreter executes
            source or an intermediate representation through a runtime, often
            statement by statement; implementations may combine interpretation
            and compilation. These are broad distinctions, not absolute claims
            that compiled programs are always faster.
          </p>
          <p>
            <strong>Applications and licences.</strong> Application software
            serves user tasks (spreadsheets, banking applications). Proprietary
            software is controlled by its owner under licence terms; FOSS
            provides access to source and freedoms to use, study, modify and
            redistribute subject to its licence. Freeware is available without
            charge but may remain proprietary. Shareware is distributed for
            evaluation or with limited features; terms vary. SaaS provides
            software as a hosted service, usually accessed over a network. The
            GNU GPL is a family of free-software licences with copyleft
            conditions; exact obligations depend on the GPL version and
            use/distribution.
          </p>
        </>
      }
      headers={["Tool / model", "What it does", "Key distinction"]}
      rows={[
        [
          "OS / driver",
          "Resource management / hardware communication",
          "System software",
        ],
        [
          "Firmware / utility",
          "Device control / maintenance",
          "Firmware persists with device; utilities perform support tasks",
        ],
        [
          "Compiler / interpreter",
          "Translate before execution / execute via runtime",
          "Typical models can be combined",
        ],
        [
          "Freeware / FOSS",
          "No-cost availability / source and user freedoms",
          "Price does not determine source rights",
        ],
        [
          "SaaS",
          "Hosted application service",
          "Provider operates application infrastructure",
        ],
      ]}
      diagramTitle="Source code to running program"
      diagram={[
        {
          description: "Write source or assembly",
          content: (
            <p>High-level source → compiler · assembly mnemonics → assembler</p>
          ),
        },
        {
          description: "Translate or interpret",
          content: (
            <p>
              Compiler produces object/machine code; interpreter executes
              through a runtime.
            </p>
          ),
        },
        {
          description: "Link and load",
          content: (
            <p>
              Linker combines required objects/libraries; OS loader starts the
              program.
            </p>
          ),
        },
        {
          description: "Run and support",
          content: (
            <p>
              OS schedules execution; drivers and firmware support hardware.
            </p>
          ),
        },
      ]}
      problem="A C program contains 12,000 instructions and runs in 0.4 seconds. Estimate its MIPS rate."
      steps={[
        "MIPS = instruction count ÷ execution time ÷ 10⁶.",
        "12,000 ÷ 0.4 = 30,000 instructions/s.",
        "30,000 ÷ 1,000,000 = 0.03 MIPS.",
      ]}
      answer="0.03 MIPS (30 thousand instructions per second)."
      code={
        "source code → compiler → object code → linker → executable\nsource / intermediate representation → interpreter runtime\nassembly mnemonics → assembler → machine code"
      }
      cards={[
        {
          front: "What does a device driver do?",
          back: "It enables the operating system to communicate with a particular device.",
        },
        {
          front: "Is freeware necessarily open source?",
          back: "No. Freeware describes price; it can remain proprietary.",
        },
        {
          front: "What is a defining GPL feature?",
          back: "Copyleft terms require covered redistributed derivative works to preserve specified freedoms, subject to the licence version and context.",
        },
      ]}
      tip="Licence terms are legal text and vary by version. For exam classification, distinguish source-code freedoms from price and from hosted delivery model."
    />
  );
}
