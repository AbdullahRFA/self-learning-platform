import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
export default function AgentEnvironment() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Intelligent agent">
              An agent perceives its environment through sensors and affects it
              through actuators. A rational agent selects actions expected to
              maximize its performance measure given its percept history and
              knowledge.
            </Definition>
            <ComparisonTable
              caption="PEAS for an automated bank cash machine"
              headers={["PEAS part", "Example"]}
              rows={[
                [
                  "Performance measure",
                  "Correct transactions, security, availability, short queues",
                ],
                [
                  "Environment",
                  "Customer, account system, cash hardware, network",
                ],
                [
                  "Actuators",
                  "Dispense cash, print receipt, display prompts, retain card",
                ],
                [
                  "Sensors",
                  "Card reader, keypad, cash-level sensor, network replies",
                ],
              ]}
            />
            <ComparisonTable
              caption="Agent architectures"
              headers={["Type", "Action basis"]}
              rows={[
                ["Simple reflex", "Current percept and condition-action rule"],
                [
                  "Model-based reflex",
                  "Current percept plus internal state/model",
                ],
                ["Goal-based", "Actions that move toward a stated goal"],
                [
                  "Utility-based",
                  "Preference score across outcomes and trade-offs",
                ],
                ["Learning", "Improves behavior using experience and feedback"],
              ]}
            />
            <ComparisonTable
              caption="Environment properties"
              headers={["Property", "Meaning"]}
              rows={[
                [
                  "Observable",
                  "Current percept fully reveals relevant state; otherwise partially observable",
                ],
                [
                  "Deterministic",
                  "Action and state determine next state; otherwise stochastic",
                ],
                ["Episodic", "Each decision independent; otherwise sequential"],
                ["Static", "No change while deliberating; otherwise dynamic"],
                [
                  "Discrete",
                  "States/actions/time have distinct values; otherwise continuous",
                ],
              ]}
            />
            <ExamTip>
              Properties are independent axes. A bank ATM can be partially
              observable, stochastic due to network faults, sequential, dynamic,
              and mostly discrete.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <p>
              <strong>Diagram:</strong> the agent closes a loop: environment
              state reaches sensors; chosen actions return through actuators.
            </p>
            <svg
              role="img"
              aria-label="Agent senses environment and acts on it"
              viewBox="0 0 360 140"
              className="w-full max-w-xl border border-border rounded-xl"
            >
              <title>Agent environment loop</title>
              <rect
                x="24"
                y="45"
                width="110"
                height="50"
                rx="9"
                fill="none"
                stroke="currentColor"
              />
              <text x="43" y="74">
                Environment
              </text>
              <rect
                x="226"
                y="45"
                width="110"
                height="50"
                rx="9"
                fill="none"
                stroke="currentColor"
              />
              <text x="260" y="74">
                Agent
              </text>
              <path
                d="M134 55H226M226 85H134"
                stroke="currentColor"
                fill="none"
                markerEnd="url(#arrow)"
              />
              <text x="155" y="47" fontSize="11">
                percepts / sensors
              </text>
              <text x="157" y="108" fontSize="11">
                actions / actuators
              </text>
              <defs>
                <marker
                  id="arrow"
                  markerWidth="6"
                  markerHeight="6"
                  refX="5"
                  refY="3"
                  orient="auto"
                >
                  <path d="M0 0L6 3L0 6" fill="currentColor" />
                </marker>
              </defs>
            </svg>
            <LazyVisualizer
              title="Agent decision cycle"
              steps={[
                {
                  description: "Sensors receive a percept",
                  content: (
                    <p>
                      The ATM reads a card, keypad entry, and replies from the
                      account service.
                    </p>
                  ),
                },
                {
                  description: "Agent updates internal state",
                  content: (
                    <p>
                      A model-based agent remembers that a PIN has been entered
                      and a withdrawal request is pending.
                    </p>
                  ),
                },
                {
                  description: "Agent selects an action",
                  content: (
                    <p>
                      A goal-based policy seeks a valid transaction; a
                      utility-based policy can also weigh speed, security, and
                      failure risk.
                    </p>
                  ),
                },
                {
                  description: "Actuators affect the environment",
                  content: (
                    <p>
                      The machine dispenses cash or displays an error, then new
                      percepts begin the next cycle.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="Classify an ATM as discrete or continuous and identify one sensor and one actuator."
            steps={[
              "Inputs such as PIN digits and transaction choices are distinct symbols; the interaction is mostly discrete.",
              "A card reader senses card data; the cash dispenser acts on the environment.",
            ]}
            answer="Mostly discrete; sensor: card reader; actuator: cash dispenser."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question:
                "Which agent type evaluates how desirable different outcomes are?",
              options: [
                "Simple reflex",
                "Model-based reflex",
                "Goal-based",
                "Utility-based",
              ],
              correctIndex: 3,
              hint: "Look for explicit preference scores over outcomes.",
              explanation:
                "A utility-based agent uses a utility function to compare outcomes and trade-offs.",
            }}
          />
        ),
      }}
    />
  );
}
