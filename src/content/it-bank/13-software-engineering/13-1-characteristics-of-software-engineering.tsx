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
            <Definition term="Software engineering">
              A disciplined, systematic and measurable approach to developing,
              operating and maintaining software.
            </Definition>
            <Definition term="Software crisis">
              The recurring difficulty of delivering complex software within
              planned cost and time while meeting user needs, quality and
              maintainability expectations.
            </Definition>
            <Definition term="Software wear-out">
              Hardware components can physically wear out, producing an
              increasing late-life failure rate. Software does not physically
              wear; failures usually arise from latent defects, changes, or
              changing environments. Patches can add complexity and introduce
              faults.
            </Definition>
            <Definition term="Functional requirement">
              A service or behavior the system must provide, such as
              transferring funds or generating a statement.
            </Definition>
            <Definition term="Non-functional requirement">
              A quality constraint or operating condition. Reliability concerns
              failure-free operation; availability is the proportion of time a
              service is usable; maintainability is ease of modification;
              scalability is ability to handle growth; security protects
              confidentiality, integrity and availability.
            </Definition>
            <Definition term="Cohesion and coupling">
              Cohesion describes how closely a module’s responsibilities belong
              together; coupling describes dependency between modules. High
              cohesion and low coupling are widely recommended design goals, not
              formal pass/fail definitions.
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
                "Hardware failure rate often has a bathtub curve; software has no physical wear-out phase."
              }
            >
              Diagram: Hardware failure rate often has a bathtub curve; software
              has no physical wear-out phase.
            </p>
            <LazyVisualizer
              title={"Characteristics of Software Engineering concept map"}
              steps={[
                {
                  description:
                    "Hardware failure rate often has a bathtub curve; software has no physical wear-out phase.",
                  content: (
                    <p>
                      Hardware failure rate often has a bathtub curve; software
                      has no physical wear-out phase.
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
              "A service must respond within two seconds for 95% of requests and process payments. Classify each requirement."
            }
            steps={[
              "The response-time target is non-functional (performance); payment processing is functional behavior.",
              "The percentage makes a quality target measurable.",
            ]}
            answer={
              "The response-time target is non-functional (performance); payment processing is functional behavior."
            }
          />
        ),
        practice: (
          <>
            <p>Try before revealing the explanation.</p>
            <SelfCheckMcq
              item={{
                question:
                  "A module handles account validation, payment posting, email formatting, and report rendering. What design change improves cohesion?",
                options: [
                  "Apply the relevant definition and reason from the scenario",
                  "Choose a term based only on popularity",
                  "Treat every practice as a universal standard",
                  "Ignore the stated conditions",
                ],
                correctIndex: 0,
                hint: "Group related responsibilities into focused modules and reduce cross-module dependencies.",
                explanation:
                  "Group related responsibilities into focused modules and reduce cross-module dependencies. Aim for high cohesion and low coupling.",
              }}
            />
          </>
        ),
      }}
    />
  );
}
