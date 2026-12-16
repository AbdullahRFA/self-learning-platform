import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { MuxPlayground } from "./visualizers";

export default function MultiplexerLesson() {
  return <LessonLayout sections={{
    concept: <><Definition term="Multiplexer (MUX)">A data selector that routes one of 2ⁿ data inputs to a single output using n select lines.</Definition><Definition term="Demultiplexer (DEMUX)">A data distributor that routes one input to one of 2ⁿ outputs selected by n control lines.</Definition>
      <ComparisonTable caption="Selector sizes" headers={["Device", "Data lines", "Select lines"]} rows={[["2:1 MUX", "2", "1"],["4:1 MUX", "4", "2"],["8:1 MUX", "8", "3"],["1:4 DEMUX", "1 input, 4 outputs", "2"]]}/>
      <p>Boolean functions can be implemented with a MUX: assign variables to select lines, then connect each data input to 0, 1, a remaining variable, or its complement according to the truth-table cofactors.</p><ExamTip>A 4:1 MUX has two select lines because 2²=4.</ExamTip></>,
    visualize: <><LazyVisualizer title="MUX selection path" steps={[{description:"Choose select bits.",content:<p>For S₁S₀=10, input I₂ is selected.</p>},{description:"Route the chosen data bit.",content:<p>The output equals I₂ regardless of the unselected inputs.</p>},{description:"Distribute with a DEMUX.",content:<p>The select code enables exactly its corresponding output.</p>}]}/><MuxPlayground/></>,
    workedExamples: <WorkedExample problem="Implement F(A,B)=Σm(1,2) with a 4:1 MUX, using A and B as selects." steps={["Use AB as the binary select code: 00, 01, 10, 11.","Truth-table outputs are 0, 1, 1, 0.","Connect I₀=0, I₁=1, I₂=1, I₃=0."]} answer="F is realized by a 4:1 MUX with data inputs 0,1,1,0."/>,
    practice: <SelfCheckMcq item={{question:"How many select lines does an 8:1 MUX require?",options:["3","2","4","8"],correctIndex:0,hint:"Solve 2ⁿ=8.",explanation:"2³=8, so three select bits address eight inputs."}}/>
  }}/>;
}
