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
            <Definition term="Verification and validation">
              Verification asks whether work products meet specified
              requirements (“built right?”); validation asks whether the product
              meets user needs (“right product?”). Static testing examines
              artifacts without executing code; dynamic testing executes
              software.
            </Definition>
            <Definition term="Reviews">
              A walkthrough is commonly author-led and discussion-oriented. An
              inspection is a more formal, role-based review with defined
              criteria and recorded findings. Practices vary by organization.
            </Definition>
            <Definition term="Testing levels">
              Unit tests focus on components; integration tests examine
              interfaces; system tests evaluate the integrated system;
              acceptance tests determine readiness for users or customers. Alpha
              testing is typically conducted at the developer site with selected
              users; beta testing is field use by users in a real environment.
            </Definition>
            <Definition term="Integration strategies">
              Top-down integrates from high-level modules using stubs; bottom-up
              starts with low-level modules using drivers; big-bang joins many
              modules at once; sandwich combines top-down and bottom-up.
            </Definition>
            <Definition term="Black-box techniques">
              Equivalence partitioning selects representatives from groups
              expected to behave alike. Boundary value analysis targets edges.
              Decision tables cover combinations of conditions and actions.
            </Definition>
            <Definition term="White-box coverage">
              Statement coverage measures executed statements; branch/decision
              coverage measures decision outcomes; path coverage targets
              execution paths and can be infeasible or unbounded with loops.
              Cyclomatic complexity estimates independent paths: V(G)=E−N+2P for
              graph edges E, nodes N and connected components P.
            </Definition>
            <Definition term="Regression, smoke, sanity">
              Regression tests check that changes have not damaged existing
              behavior. Smoke tests are broad, shallow build checks; sanity
              tests are narrower checks around a change. Usage varies across
              teams.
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
                "Unit → Integration → System → Acceptance. Integration strategy and test technique are separate choices."
              }
            >
              Diagram: Unit → Integration → System → Acceptance. Integration
              strategy and test technique are separate choices.
            </p>
            <LazyVisualizer
              title={"Software Testing concept map"}
              steps={[
                {
                  description:
                    "Unit → Integration → System → Acceptance. Integration strategy and test technique are separate choices.",
                  content: (
                    <p>
                      Unit → Integration → System → Acceptance. Integration
                      strategy and test technique are separate choices.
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
              "A control-flow graph has E=8 edges, N=7 nodes and P=1 connected component. Find V(G)."
            }
            steps={[
              "V(G)=E−N+2P=8−7+2(1).",
              "The result is 3 independent paths.",
            ]}
            answer={"V(G)=E−N+2P=8−7+2(1)."}
          />
        ),
        practice: (
          <>
            <p>Try before revealing the explanation.</p>
            <SelfCheckMcq
              item={{
                question:
                  "An input accepts integers 10 through 50 inclusive. Give equivalence classes and boundary-focused values.",
                options: [
                  "Apply the relevant definition and reason from the scenario",
                  "Choose a term based only on popularity",
                  "Treat every practice as a universal standard",
                  "Ignore the stated conditions",
                ],
                correctIndex: 0,
                hint: "Valid class: 10–50; invalid classes: below 10 and above 50.",
                explanation:
                  "Valid class: 10–50; invalid classes: below 10 and above 50. Boundary set: 9, 10, 11, 49, 50, 51.",
              }}
            />
          </>
        ),
      }}
    />
  );
}
