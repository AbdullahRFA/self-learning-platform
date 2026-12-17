import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
export default function TuringTest() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Turing Test">
              Alan Turing&apos;s 1950 proposal reframed the question “Can
              machines think?” as an imitation game: a human judge exchanges
              text-only messages with a hidden human and a hidden machine, then
              tries to identify them. If the machine is mistaken for the human
              under the test conditions, it exhibits human-like conversational
              performance in that setting.
            </Definition>
            <ComparisonTable
              caption="Capabilities associated with a conversational system"
              headers={["Capability", "Role"]}
              rows={[
                ["Natural language processing", "Parse and generate language"],
                [
                  "Knowledge representation",
                  "Store facts and relations in usable forms",
                ],
                [
                  "Automated reasoning",
                  "Derive conclusions from represented information",
                ],
                [
                  "Machine learning",
                  "Adapt behavior from examples or feedback",
                ],
              ]}
            />
            <Definition term="Chinese Room argument">
              John Searle&apos;s thought experiment imagines a person who
              follows symbol-manipulation rules to produce convincing Chinese
              replies without understanding Chinese. It argues that syntactic
              symbol processing alone does not establish semantic understanding;
              critics debate whether the whole system might understand.
            </Definition>
            <ExamTip>
              The Turing Test evaluates observable imitation in conversation; it
              does not directly prove consciousness or understanding.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <p>
              <strong>Diagram:</strong> the judge communicates through text and
              cannot directly see either participant.
            </p>
            <svg
              role="img"
              aria-label="Judge exchanges text messages with hidden human and machine"
              viewBox="0 0 360 140"
              className="w-full max-w-xl border border-border rounded-xl"
            >
              <title>Imitation Game</title>
              <rect
                x="130"
                y="12"
                width="100"
                height="38"
                rx="8"
                fill="none"
                stroke="currentColor"
              />
              <text x="160" y="36">
                Judge
              </text>
              <rect
                x="20"
                y="91"
                width="110"
                height="38"
                rx="8"
                fill="none"
                stroke="currentColor"
              />
              <text x="45" y="115">
                Human H
              </text>
              <rect
                x="230"
                y="91"
                width="110"
                height="38"
                rx="8"
                fill="none"
                stroke="currentColor"
              />
              <text x="252" y="115">
                Machine A
              </text>
              <path
                d="M150 50L95 90M210 50L270 90M95 90L150 50M270 90L210 50"
                stroke="currentColor"
                fill="none"
                strokeDasharray="5 4"
              />
              <text x="120" y="75" fontSize="10">
                text only
              </text>
              <text x="228" y="75" fontSize="10">
                text only
              </text>
            </svg>
            <LazyVisualizer
              title="Imitation Game sequence"
              steps={[
                {
                  description: "Participants are hidden",
                  content: (
                    <p>
                      The judge cannot use appearance or voice to distinguish
                      the human and machine.
                    </p>
                  ),
                },
                {
                  description: "Judge asks text questions",
                  content: (
                    <p>
                      Both participants respond through the same text channel.
                    </p>
                  ),
                },
                {
                  description: "Judge makes an identification",
                  content: (
                    <p>
                      The result measures whether the machine&apos;s
                      conversational behavior is distinguishable under this
                      setup.
                    </p>
                  ),
                },
                {
                  description: "Interpret evidence carefully",
                  content: (
                    <p>
                      Performance is evidence about behavior, not a direct proof
                      of consciousness or genuine understanding.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="A chatbot passes a text imitation round by fooling a judge. What conclusion is supported, and what is not established?"
            steps={[
              "The setup tests conversational indistinguishability for that judge and interaction.",
              "It does not directly inspect inner experience or semantic understanding.",
            ]}
            answer="Supported: human-like conversational performance in the test. Not established: consciousness or understanding."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question:
                "Which statement best captures the Chinese Room objection?",
              options: [
                "Text tests cannot involve humans",
                "Correct symbol manipulation alone may not establish understanding",
                "Machines cannot store facts",
                "The judge must see participants",
              ],
              correctIndex: 1,
              hint: "It distinguishes following formal rules from understanding meaning.",
              explanation:
                "The argument says syntactic symbol processing alone does not prove semantic understanding.",
            }}
          />
        ),
      }}
    />
  );
}
