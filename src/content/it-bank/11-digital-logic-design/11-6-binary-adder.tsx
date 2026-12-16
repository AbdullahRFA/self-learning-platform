import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { AdderPlayground } from "./visualizers";

export default function BinaryAdderLesson() {
  return <LessonLayout sections={{
    concept: <><Definition term="Combinational arithmetic circuit">A circuit whose outputs depend only on its current inputs; it has no stored state.</Definition>
      <ComparisonTable caption="Adder and subtractor blocks" headers={["Circuit", "Output equations", "Meaning"]} rows={[
        ["Half adder", "S=A⊕B; C=AB", "Adds two bits; no carry input"],
        ["Full adder", "S=A⊕B⊕Cin; Cout=AB+Cin(A⊕B)", "Adds two bits and incoming carry"],
        ["Half subtractor", "D=A⊕B; Borrow=A̅B", "Computes A−B; no borrow input"],
        ["Full subtractor", "D=A⊕B⊕Bin; Bout=A̅B + Bin(A⊕B)̅", "Computes A−B−Bin"],
      ]}/>
      <p>Chain n full adders to form an n-bit adder. A ripple-carry adder passes each carry to the next stage. A carry look-ahead adder computes carries from generate and propagate terms to reduce waiting.</p>
      <ComparisonTable caption="Carry propagation trade-off" headers={["Design", "Carry method", "Typical trade-off"]} rows={[["Ripple carry", "Stage by stage", "Simple, low hardware cost, delay grows with width"],["Carry look-ahead", "Parallel Boolean carry equations", "Faster for wide words, more gates and wiring"]]}/>
      <ExamTip>For a full adder, Cout is 1 when at least two of A, B, and Cin are 1.</ExamTip></>,
    visualize: <><LazyVisualizer title="Carry propagation" steps={[{description:"Add the least significant column.",content:<p>Each column produces a sum bit and a carry.</p>},{description:"Pass carry to the next column.",content:<p>Ripple delay accumulates across stages.</p>},{description:"Look-ahead computes carries together.",content:<p>Generate G=AB and propagate P=A⊕B allow C₁=G₀+P₀C₀.</p>}]}/><AdderPlayground/></>,
    workedExamples: <WorkedExample problem="A=1, B=1 and Cin=1. Find full-adder outputs." steps={["S=1⊕1⊕1=1.","Cout=AB+Cin(A⊕B)=1+1·0=1."]} answer="Sum=1 and carry-out=1 (binary 11)."/>,
    practice: <SelfCheckMcq item={{question:"A half subtractor has A=0 and B=1. What are difference and borrow?",options:["D=1, borrow=1","D=0, borrow=1","D=1, borrow=0","D=0, borrow=0"],correctIndex:0,hint:"Use D=A⊕B and borrow=A̅B.",explanation:"0⊕1=1 and 0̅·1=1."}}/>
  }}/>;
}
