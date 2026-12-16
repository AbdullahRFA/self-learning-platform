import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { KMapPlayground } from "./visualizers";

export default function KarnaughMapLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Karnaugh map">
              A K-map is a Gray-ordered grid that places truth-table minterms so
              adjacent cells differ in one variable. Combining adjacent 1s
              removes changing variables and yields a simpler SOP.
            </Definition>
            <ComparisonTable
              caption="K-map sizes"
              headers={["Variables", "Cells", "Use"]}
              rows={[
                ["2", "2×2", "Four minterms"],
                ["3", "2×4", "Eight minterms"],
                ["4", "4×4", "Sixteen minterms"],
              ]}
            />
            <p>
              Group 1s in rectangles containing 1, 2, 4, or 8 cells (pairs,
              quads, octets); use the largest useful groups and cover every
              required 1. Groups may overlap. Opposite edges are adjacent
              (“rolling” or wrap-around). Gray order along axes is 00, 01, 11,
              10, not ordinary binary order. Treat X don&apos;t-care cells as
              either 0 or 1 when that gives larger groups; they need not be
              covered.
            </p>
            <ExamTip>
              Each doubling of a group removes one changing variable. A group
              spanning all values of a variable eliminates it from that product
              term.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <LazyVisualizer
              title="K-map grouping rules"
              steps={[
                {
                  description: "Place minterms in Gray order.",
                  content: (
                    <p>
                      For four variables, arrange AB rows and CD columns as 00,
                      01, 11, 10.
                    </p>
                  ),
                },
                {
                  description: "Form largest power-of-two groups of 1s.",
                  content: (
                    <p>
                      Pairs, quads and octets are legal; overlap is allowed.
                    </p>
                  ),
                },
                {
                  description:
                    "Use edge adjacency and useful don&apos;t-cares.",
                  content: (
                    <p>
                      Left and right edges touch; top and bottom edges touch.
                    </p>
                  ),
                },
              ]}
            />
            <KMapPlayground />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="Minimize F(A,B,C,D)=Σm(0,2,8,10) with d(1,3)."
            steps={[
              "Minterms 0,2,8,10 occupy corners in Gray-ordered map.",
              "They are adjacent through edge wrap and form a four-cell group.",
              "Across these cells, B=0 and D=0 stay fixed; A and C vary.",
              "The don&apos;t-cares are unnecessary.",
            ]}
            answer="F = B̅D̅. Don't-cares may be used but do not have to be."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "Which group size is valid in a K-map?",
              options: [
                "Eight adjacent cells",
                "Six adjacent cells",
                "Three adjacent cells",
                "Five adjacent cells",
              ],
              correctIndex: 0,
              hint: "Group sizes are powers of two.",
              explanation:
                "Legal rectangular groups contain 1, 2, 4, 8, or (for sufficiently large maps) 16 cells.",
            }}
          />
        ),
      }}
    />
  );
}
