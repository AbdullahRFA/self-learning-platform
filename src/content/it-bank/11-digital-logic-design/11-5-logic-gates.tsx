import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { GatePlayground } from "./visualizers";

export default function LogicGatesLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Logic gate">
              A logic gate is a digital circuit that maps one or more binary
              inputs to a binary output according to a Boolean function.
            </Definition>
            <ComparisonTable
              caption="Two-input gate behavior"
              headers={["Gate", "Boolean function", "Output is 1 when"]}
              rows={[
                ["AND", "AB", "Both inputs are 1"],
                ["OR", "A+B", "At least one input is 1"],
                ["XOR", "A⊕B", "Inputs differ"],
                ["XNOR", "(A⊕B)̅", "Inputs match"],
                ["NAND", "(AB)̅", "Not both inputs are 1"],
                ["NOR", "(A+B)̅", "Both inputs are 0"],
              ]}
            />
            <p>
              NOT complements a single input. NAND and NOR are universal gates:
              any Boolean function can be built using only NAND gates or only
              NOR gates. NAND-only: NOT A = A NAND A; AND = (A NAND B) NAND
              itself; OR = (A NAND A) NAND (B NAND B). NOR-only: NOT A = A NOR
              A; OR = (A NOR B) NOR itself; AND = (A NOR A) NOR (B NOR B). XOR
              and XNOR are derived gates.
            </p>
            <ExamTip>
              Bubble pushing follows De Morgan: an inversion bubble can move
              across a gate by changing AND to OR, or OR to AND.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <LazyVisualizer
              title="Reading a gate truth table"
              steps={[
                {
                  description: "Apply each input pair to the gate equation.",
                  content: <p>For A=1, B=0: AND=0 and OR=1.</p>,
                },
                {
                  description: "Compare inputs for XOR and XNOR.",
                  content: <p>Different inputs give XOR=1 and XNOR=0.</p>,
                },
                {
                  description: "Invert the basic gate output for NAND or NOR.",
                  content: <p>NAND = NOT(AND); NOR = NOT(OR).</p>,
                },
              ]}
            />
            <GatePlayground />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="Implement F=A+B using NAND gates only."
            steps={[
              "By De Morgan, A+B = (A̅·B̅)̅.",
              "Use one NAND as inverter for A: A NAND A = A̅.",
              "Use another NAND as inverter for B: B NAND B = B̅.",
              "Feed those outputs into a third NAND.",
            ]}
            answer="F=(A NAND A) NAND (B NAND B)."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question:
                "Which gate outputs 1 only when its two inputs are equal?",
              options: ["XNOR", "XOR", "NAND", "OR"],
              correctIndex: 0,
              hint: "It is the complement of XOR.",
              explanation:
                "XOR is 1 for unequal inputs; XNOR is 1 for equal inputs.",
            }}
          />
        ),
      }}
    />
  );
}
