import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { BooleanPlayground } from "./visualizers";

export default function BooleanAlgebraLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Boolean algebra">
              An algebra over binary values 0 and 1, where variables are
              combined with logical operations. Here + means OR, multiplication
              means AND, and a bar means NOT.
            </Definition>
            <ComparisonTable
              caption="Core Boolean laws"
              headers={["Law", "OR / AND forms"]}
              rows={[
                ["Commutative", "A+B=B+A; AB=BA"],
                ["Associative", "(A+B)+C=A+(B+C); (AB)C=A(BC)"],
                ["Distributive", "A(B+C)=AB+AC; A+BC=(A+B)(A+C)"],
                ["Identity and null", "A+0=A; A·1=A; A+1=1; A·0=0"],
                ["Idempotent and complement", "A+A=A; AA=A; A+A̅=1; AA̅=0"],
                ["Absorption", "A+AB=A; A(A+B)=A"],
                ["De Morgan", "(AB)̅=A̅+B̅; (A+B)̅=A̅B̅"],
              ]}
            />
            <p>
              <strong>Canonical SOP</strong> is an OR of minterms, each
              containing every variable once; it lists rows where F=1.{" "}
              <strong>Canonical POS</strong> is an AND of maxterms and lists
              rows where F=0. A minterm is 1 for exactly one input row; a
              maxterm is 0 for exactly one row. Algebraic simplification uses
              identities to reduce literals or gates.
            </p>
            <ExamTip>
              In De Morgan transformations, complement every variable and swap
              AND with OR (and vice versa).
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <LazyVisualizer
              title="Boolean simplification"
              steps={[
                {
                  description: "Factor the common literal.",
                  content: <p>F = AB + AB̅</p>,
                },
                {
                  description: "Apply distributive law.",
                  content: <p>F = A(B + B̅)</p>,
                },
                {
                  description: "Apply complement and identity laws.",
                  content: <p>F = A·1 = A</p>,
                },
              ]}
            />
            <BooleanPlayground />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="Simplify F = A̅B + AB + AB̅. Give canonical SOP minterms for A,B order."
            steps={[
              "Combine A̅B + AB = B(A̅+A)=B.",
              "F = B + AB̅.",
              "Use X + X̅Y = X + Y with X=B: F=B+A.",
              "Truth table is 0 only at A=0,B=0.",
            ]}
            answer="F=A+B; canonical SOP is Σm(1,2,3), and canonical POS is ΠM(0)."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "Which is the correct expansion of (A+B)̅?",
              options: ["A̅B̅", "A̅+B̅", "AB", "A+B"],
              correctIndex: 0,
              hint: "Complement each variable and exchange OR for AND.",
              explanation: "De Morgan's theorem gives (A+B)̅=A̅B̅.",
            }}
          />
        ),
      }}
    />
  );
}
