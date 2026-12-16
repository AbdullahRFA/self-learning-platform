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
            <Definition term="Verification vs validation">
              Verification checks conformance to specified requirements;
              validation checks suitability for stakeholder needs. Static
              reviews can support verification; dynamic tests can support both.
            </Definition>
            <Definition term="Alpha vs beta">
              Alpha testing is generally controlled by the developer
              organization; beta testing is performed by selected users in a
              real or near-real user environment. Exact practices vary.
            </Definition>
            <Definition term="Black-box vs white-box">
              Black-box tests derive cases from specified behavior without
              relying on internal structure; white-box tests use code/control
              structure to guide coverage.
            </Definition>
            <Definition term="Cohesion vs coupling">
              Cohesion is relatedness within one module; coupling is dependency
              between modules. A common design objective is high cohesion with
              low coupling.
            </Definition>
            <Definition term="Agile vs Waterfall">
              Agile approaches emphasize frequent feedback and adaptation;
              Waterfall organizes work in sequential phases. Both require
              planning, testing and suitable governance.
            </Definition>
            <Definition term="Functional vs non-functional">
              Functional requirements specify services or behavior;
              non-functional requirements specify qualities, constraints or
              operating conditions.
            </Definition>
            <Definition term="Smoke vs sanity">
              Smoke testing broadly checks whether a build is stable enough for
              further testing; sanity testing narrowly checks a change or fix.
              Teams may use these terms differently.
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
                "Compare by purpose, scope and timing; avoid treating common practice labels as universal laws."
              }
            >
              Diagram: Compare by purpose, scope and timing; avoid treating
              common practice labels as universal laws.
            </p>
            <LazyVisualizer
              title={"Some Differences in Software Engineering concept map"}
              steps={[
                {
                  description:
                    "Compare by purpose, scope and timing; avoid treating common practice labels as universal laws.",
                  content: (
                    <p>
                      Compare by purpose, scope and timing; avoid treating
                      common practice labels as universal laws.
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
              "A reviewer inspects requirements against the approved SRS before execution. Is this verification or validation?"
            }
            steps={[
              "This is verification: checking a work product against a specified reference.",
              "Stakeholder acceptance against real needs would be validation.",
            ]}
            answer={
              "This is verification: checking a work product against a specified reference."
            }
          />
        ),
        practice: (
          <>
            <p>Try before revealing the explanation.</p>
            <SelfCheckMcq
              item={{
                question:
                  "A candidate says, “Agile has no documentation and Waterfall has no feedback.” Correct the comparison.",
                options: [
                  "Apply the relevant definition and reason from the scenario",
                  "Choose a term based only on popularity",
                  "Treat every practice as a universal standard",
                  "Ignore the stated conditions",
                ],
                correctIndex: 0,
                hint: "Both claims are overgeneralizations. Agile allows useful documentation; sequential plans can include review and change control.",
                explanation:
                  "Both claims are overgeneralizations. Agile allows useful documentation; sequential plans can include review and change control. Compare tendencies and process structure rather than absolute claims.",
              }}
            />
          </>
        ),
      }}
    />
  );
}
