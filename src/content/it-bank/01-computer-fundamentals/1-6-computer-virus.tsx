import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function ComputerVirusLesson() {
  return (
    <TopicLesson
      title="Computer Virus"
      definition="Malware is software or code intended to disrupt, damage, spy on, or gain unauthorized access to a system. A virus is malware that attaches to a host file or boot area and replicates when that host runs."
      concept={
        <>
          <p>
            <strong>Taxonomy.</strong> A worm self-replicates across systems
            without a host file; a Trojan disguises malicious behavior as
            legitimate software; ransomware blocks access or encrypts data for
            extortion; spyware secretly collects information; adware displays
            unwanted advertising; a rootkit hides privileged malicious access; a
            keylogger records keystrokes; a logic bomb activates when a
            condition or time is met.
          </p>
          <p>
            <strong>Infection mechanisms.</strong> A boot-sector virus targets
            startup records; a macro virus uses document application macros; a
            file infector attaches to executable files; a polymorphic virus
            changes its detectable code pattern while retaining behavior. These
            describe spread or evasion methods, not mutually exclusive malware
            families.
          </p>
          <p>
            <strong>Defence and response.</strong> Signature detection matches
            known patterns; heuristic detection flags suspicious traits and may
            produce false positives. Quarantine isolates a suspicious file.
            Sandbox analysis runs it in a controlled environment. Patch
            management applies tested security updates to reduce known
            vulnerabilities. Back up important data and isolate a suspected
            infected device before remediation.
          </p>
        </>
      }
      headers={["Term", "How it behaves", "Exam distinction"]}
      rows={[
        [
          "Virus",
          "Needs a host and execution",
          "Attaches to file or boot area",
        ],
        ["Worm", "Replicates across networks", "Does not need a host file"],
        [
          "Trojan",
          "Pretends to be legitimate",
          "Not defined by self-replication",
        ],
        [
          "Ransomware / spyware",
          "Extorts access / secretly collects data",
          "Payload or purpose",
        ],
        [
          "Signature / heuristic",
          "Known pattern / suspicious traits",
          "Known versus previously unseen",
        ],
        [
          "Quarantine / sandbox",
          "Isolate file / safely observe execution",
          "Containment versus analysis",
        ],
      ]}
      diagramTitle="Malware response path"
      diagram={[
        {
          description: "Detect a suspicious file",
          content: (
            <p>Signature match or heuristic alert → treat as untrusted.</p>
          ),
        },
        {
          description: "Contain",
          content: (
            <p>
              Quarantine isolates the file; disconnect an affected host if
              spread is suspected.
            </p>
          ),
        },
        {
          description: "Analyze",
          content: (
            <p>
              Sandbox observation can reveal behavior without allowing ordinary
              system access.
            </p>
          ),
        },
        {
          description: "Recover and prevent",
          content: (
            <p>
              Remove or restore safely, apply patches, and verify backups and
              protections.
            </p>
          ),
        },
      ]}
      problem="An email attachment encrypts a user's files after execution and demands payment. Classify its payload and name two immediate defensive actions."
      steps={[
        "The access-blocking and extortion behavior identifies ransomware.",
        "Disconnect the affected system from networks to limit spread; do not open more attachments.",
        "Use incident-response procedures, preserve evidence, and restore from verified clean backups after remediation.",
      ]}
      answer="Ransomware. Isolate the affected device and follow incident response, including restoration from a verified clean backup."
      code={
        "Known signature → match known pattern\nHeuristic rule → flag suspicious behavior\nQuarantine → isolate | Sandbox → observe safely"
      }
      cards={[
        {
          front: "Does a worm need a host file?",
          back: "No. A worm can self-replicate between systems without attaching to a host file.",
        },
        {
          front: "How do signatures differ from heuristics?",
          back: "Signatures detect known patterns; heuristics infer suspicious traits and can catch unknown variants, with possible false positives.",
        },
        {
          front: "Quarantine or sandbox?",
          back: "Quarantine isolates a file; sandboxing runs it in a controlled environment for observation.",
        },
      ]}
      tip="A virus is a specific host-dependent malware type. Malware is the broader category; not every malware program is a virus."
    />
  );
}
