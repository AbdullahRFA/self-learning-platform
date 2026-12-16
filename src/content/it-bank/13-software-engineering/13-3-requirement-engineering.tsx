import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function Lesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Feasibility study">
              Assesses whether a proposed system is viable, considering
              technical, economic, legal, operational and schedule constraints.
            </Definition>
            <Definition term="Elicitation">
              Discovers stakeholder needs through interviews, observation,
              workshops/JAD, document study and prototypes. JAD brings
              stakeholders and facilitators together in structured sessions.
            </Definition>
            <Definition term="Analysis and validation">
              Analysis resolves conflicts, prioritizes needs and models
              behavior. Validation checks that requirements represent
              stakeholder needs and are clear, consistent, complete, feasible
              and verifiable.
            </Definition>
            <Definition term="SRS">
              A Software Requirements Specification documents externally
              observable services, interfaces, constraints and quality
              requirements. IEEE 830-1998 is a historical recommended practice;
              modern projects may use other standards and formats.
            </Definition>
            <Definition term="Use case model">
              Actors represent external roles or systems; use cases describe
              goals they pursue. A use case diagram shows scope and
              relationships, while detailed scenarios describe interaction
              flows.
            </Definition>
            <ComparisonTable
              caption="Exam distinction"
              headers={["Term", "Meaning"]}
              rows={[
                ["Definition", "Use the standard meaning stated above"],
                [
                  "Practice",
                  "A commonly recommended approach; context matters",
                ],
              ]}
            />
            <ExamTip>
              Separate formal definitions from advice about what teams commonly
              do.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <p
              role="img"
              aria-label={
                "Need → elicitation → analysis → SRS → validation; feedback can return the team to earlier steps."
              }
            >
              Diagram: Need → elicitation → analysis → SRS → validation;
              feedback can return the team to earlier steps.
            </p>
            <LazyVisualizer
              title={"Requirement Engineering concept map"}
              steps={[
                {
                  description:
                    "Need → elicitation → analysis → SRS → validation; feedback can return the team to earlier steps.",
                  content: (
                    <p>
                      Need → elicitation → analysis → SRS → validation; feedback
                      can return the team to earlier steps.
                    </p>
                  ),
                },
                {
                  description: "Apply the idea to the worked scenario.",
                  content: <p>Apply the idea to the worked scenario.</p>,
                },
                {
                  description: "Check the distinction in practice.",
                  content: <p>Check the distinction in practice.</p>,
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem={
              "For “the system shall show account balance quickly,” rewrite this as a testable quality requirement."
            }
            steps={[
              "Specify a threshold and measurement condition, e.g., for 95% of requests under 1,000 concurrent users, display the balance within 2 seconds.",
              "A measurable condition supports verification.",
            ]}
            answer={
              "Specify a threshold and measurement condition, e.g., for 95% of requests under 1,000 concurrent users, display the balance within 2 seconds."
            }
          />
        ),
        practice: (
          <>
            <p>Try before revealing the explanation.</p>
            <SelfCheckMcq
              item={{
                question:
                  "A customer says “make transfers easy.” Name two elicitation methods and one validation check.",
                options: [
                  "Apply the relevant definition and reason from the scenario",
                  "Choose a term based only on popularity",
                  "Treat every practice as a universal standard",
                  "Ignore the stated conditions",
                ],
                correctIndex: 0,
                hint: "Interview customers and run a JAD workshop or prototype session.",
                explanation:
                  "Interview customers and run a JAD workshop or prototype session. Validate a transfer scenario with stakeholders and check clarity, feasibility and testability.",
              }}
            />
          </>
        ),
      }}
    />
  );
}
