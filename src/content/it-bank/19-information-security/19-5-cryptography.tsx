import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function Lesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Cryptography">
              Substitution ciphers replace symbols: Caesar shifts letters by a
              fixed amount; Playfair encrypts letter pairs using a 5×5 key
              square. Transposition ciphers reorder positions without changing
              the symbols. These classical methods are educational, not secure
              for modern use. A stream cipher combines plaintext with a
              keystream; a block cipher transforms fixed-size blocks. ECB
              encrypts equal blocks identically and reveals patterns. CBC chains
              blocks using an IV; secure use requires correct IV handling and
              authentication, typically via modern authenticated encryption.
            </Definition>
            <p>
              TLS (the successor to SSL) establishes an authenticated secure
              channel. In a simplified TLS 1.3 handshake, client and server
              negotiate parameters, authenticate the server with a certificate,
              derive shared traffic keys, then exchange protected application
              data. Exact handshake messages vary by version and options.
            </p>
            <ComparisonTable
              caption="Key distinctions"
              headers={["Term", "Meaning"]}
              rows={[
                ["Substitution", "Replaces symbols"],
                ["Transposition", "Reorders symbols"],
                ["Block / stream", "Fixed-size blocks / keystream units"],
              ]}
            />
            <ExamTip>
              Use the observed behavior and the control&apos;s role to
              distinguish similar security terms.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <p>
              <strong>Diagram:</strong> TLS channel setup: Interactive sequence
              shown below.
            </p>
            <LazyVisualizer
              title="TLS channel setup"
              steps={[
                {
                  description:
                    "Client offers supported TLS versions and cipher suites.",
                  content: (
                    <p>
                      Client offers supported TLS versions and cipher suites.
                    </p>
                  ),
                },
                {
                  description:
                    "Server selects parameters and presents certificate evidence.",
                  content: (
                    <p>
                      Server selects parameters and presents certificate
                      evidence.
                    </p>
                  ),
                },
                {
                  description:
                    "Peers establish shared traffic keys and confirm handshake integrity.",
                  content: (
                    <p>
                      Peers establish shared traffic keys and confirm handshake
                      integrity.
                    </p>
                  ),
                },
                {
                  description:
                    "Application data travels encrypted and integrity-protected.",
                  content: (
                    <p>
                      Application data travels encrypted and
                      integrity-protected.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="A 128-bit key contains 2^128 possible bit strings. A cryptographic hash has no decryption key and maps arbitrary input to a fixed-length digest; it is not encryption. For a file, compare a trusted digest to detect changes, but use a MAC or digital signature when authenticity is required."
            steps={[
              "A hash produces a fixed-length digest.",
              "Encryption uses a key to transform data reversibly for authorized key holders.",
              "Use a MAC or signature if authenticity is required.",
            ]}
            answer="A hash is not decryption-based encryption; it is a one-way digest function."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question:
                "Which cipher mode leaks repeated-block patterns when identical plaintext blocks occur?",
              options: ["ECB", "CBC", "Stream cipher", "Playfair"],
              correctIndex: 0,
              hint: "It encrypts each block independently.",
              explanation:
                "ECB maps identical plaintext blocks to identical ciphertext blocks under the same key.",
            }}
          />
        ),
      }}
    />
  );
}
