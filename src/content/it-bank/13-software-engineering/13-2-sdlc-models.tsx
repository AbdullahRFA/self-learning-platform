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
            <Definition term="SDLC">
              The software development life cycle organizes work from needs and
              planning through design, implementation, testing, deployment and
              maintenance.
            </Definition>
            <Definition term="Waterfall and V-model">
              Waterfall sequences major phases with limited planned
              backtracking. The V-model pairs development artifacts with
              corresponding test levels, making test planning visible early.
            </Definition>
            <Definition term="Incremental and iterative">
              Incremental development delivers usable slices; iterative
              development revisits and improves a solution. A project can be
              both.
            </Definition>
            <Definition term="Prototyping and Spiral">
              A prototype explores or clarifies requirements. The Spiral model
              repeats risk-focused cycles: objectives, risk analysis,
              development/validation, and planning.
            </Definition>
            <Definition term="Agile, Scrum, Kanban, XP">
              Agile is a family of adaptive approaches. Scrum uses timeboxed
              Sprints, a Product Backlog, Sprint Backlog, Product Owner and
              Scrum Master; a Daily Scrum inspects progress toward the Sprint
              Goal. Kanban visualizes flow and limits work in progress. XP
              emphasizes engineering practices such as frequent testing and pair
              programming.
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
                "Waterfall: Requirements → Design → Build → Test → Deploy. Spiral: Objectives → Risk analysis → Develop/validate → Plan next cycle."
              }
            >
              Diagram: Waterfall: Requirements → Design → Build → Test → Deploy.
              Spiral: Objectives → Risk analysis → Develop/validate → Plan next
              cycle.
            </p>
            <LazyVisualizer
              title={"SDLC Models concept map"}
              steps={[
                {
                  description:
                    "Waterfall: Requirements → Design → Build → Test → Deploy. Spiral: Objectives → Risk analysis → Develop/validate → Plan next cycle.",
                  content: (
                    <p>
                      Waterfall: Requirements → Design → Build → Test → Deploy.
                      Spiral: Objectives → Risk analysis → Develop/validate →
                      Plan next cycle.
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
              "A bank must replace stable payroll software with fixed legal requirements, while a new mobile wallet has uncertain user needs. Suggest an approach for each."
            }
            steps={[
              "A V-model or sequential plan may suit stable, traceable requirements and rigorous verification.",
              "Iterative prototyping or Agile can gather feedback for the uncertain wallet; manage regulatory risks explicitly.",
            ]}
            answer={
              "A V-model or sequential plan may suit stable, traceable requirements and rigorous verification."
            }
          />
        ),
        practice: (
          <>
            <p>Try before revealing the explanation.</p>
            <SelfCheckMcq
              item={{
                question:
                  "In Scrum, work is selected from a Product Backlog into which artifact for a Sprint?",
                options: [
                  "Apply the relevant definition and reason from the scenario",
                  "Choose a term based only on popularity",
                  "Treat every practice as a universal standard",
                  "Ignore the stated conditions",
                ],
                correctIndex: 0,
                hint: "The Sprint Backlog contains the Sprint Goal, selected Product Backlog items and plan for delivery.",
                explanation:
                  "The Sprint Backlog contains the Sprint Goal, selected Product Backlog items and plan for delivery. Product Backlog is the ordered product-level work list.",
              }}
            />
          </>
        ),
      }}
    />
  );
}
