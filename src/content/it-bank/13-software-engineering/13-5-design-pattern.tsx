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
            <Definition term="UML diagrams">
              Structural diagrams show static organization: class, object,
              component and deployment. Behavioral diagrams show behavior: use
              case, sequence, activity and state machine.
            </Definition>
            <Definition term="Design pattern">
              A named, reusable design description for a recurring problem; it
              is not a code library or guarantee of quality.
            </Definition>
            <Definition term="Creational patterns">
              Singleton restricts a type to one managed instance; Factory Method
              delegates object creation; Abstract Factory creates families of
              related products; Builder separates stepwise construction from
              representation.
            </Definition>
            <Definition term="Structural patterns">
              Adapter translates one interface to another; Decorator adds
              responsibilities by wrapping; Facade offers a simpler subsystem
              interface; Proxy controls access to a subject.
            </Definition>
            <Definition term="Behavioral patterns">
              Observer notifies dependents of state changes; Strategy swaps
              algorithms behind a common interface; Command encapsulates a
              request as an object.
            </Definition>
            <Definition term="MVC">
              Model-View-Controller separates domain state/logic, presentation
              and input/control responsibilities. It is an architectural
              pattern, not one of the original GoF catalog entries.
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
                "Observer: Subject → notifies → Observer A and Observer B. Strategy: Context → uses → interchangeable Strategy."
              }
            >
              Diagram: Observer: Subject → notifies → Observer A and Observer B.
              Strategy: Context → uses → interchangeable Strategy.
            </p>
            <LazyVisualizer
              title={"Design Pattern concept map"}
              steps={[
                {
                  description:
                    "Observer: Subject → notifies → Observer A and Observer B. Strategy: Context → uses → interchangeable Strategy.",
                  content: (
                    <p>
                      Observer: Subject → notifies → Observer A and Observer B.
                      Strategy: Context → uses → interchangeable Strategy.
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
              "A legacy payment API uses pay(amountCents), while the application expects charge(amount). Which pattern fits?"
            }
            steps={[
              "An Adapter can translate the expected interface and units to the legacy API.",
              "The legacy implementation stays behind the adapter boundary.",
            ]}
            answer={
              "An Adapter can translate the expected interface and units to the legacy API."
            }
          />
        ),
        practice: (
          <>
            <p>Try before revealing the explanation.</p>
            <SelfCheckMcq
              item={{
                question:
                  "A notification preference may switch between email and SMS algorithms at runtime. Name a fitting pattern.",
                options: [
                  "Apply the relevant definition and reason from the scenario",
                  "Choose a term based only on popularity",
                  "Treat every practice as a universal standard",
                  "Ignore the stated conditions",
                ],
                correctIndex: 0,
                hint: "Strategy encapsulates alternative algorithms behind a shared interface.",
                explanation:
                  "Strategy encapsulates alternative algorithms behind a shared interface. The context delegates delivery to the selected strategy.",
              }}
            />
          </>
        ),
      }}
    />
  );
}
