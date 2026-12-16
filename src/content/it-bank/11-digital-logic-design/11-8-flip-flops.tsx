import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { FlipFlopPlayground } from "./visualizers";

export default function FlipFlopsLesson() {
  return <LessonLayout sections={{
    concept: <><Definition term="Flip-flop">A bistable sequential circuit that stores one bit and changes state at an active clock edge.</Definition><ComparisonTable caption="Latch and flip-flop" headers={["Element", "Triggering", "Behavior"]} rows={[["Latch", "Level-sensitive", "Responds while enable level is active"],["Flip-flop", "Edge-sensitive", "Samples at a clock transition"]]}/>
      <ComparisonTable caption="Flip-flop equations and excitation" headers={["Type", "Characteristic equation", "Excitation (Q→Q⁺)"]} rows={[["SR", "Q⁺=S+R̅Q (S=R=1 invalid)", "00: hold; 01: reset; 10: set; 11: invalid"],["JK", "Q⁺=JQ̅+K̅Q", "00: hold; 01: reset; 10: set; 11: toggle"],["D", "Q⁺=D", "D=Q⁺"],["T", "Q⁺=T⊕Q", "T=Q⊕Q⁺"]]}/>
      <p>Race-around can occur in a level-triggered JK device when J=K=1 and the clock pulse is long enough for repeated toggles. A master-slave arrangement samples in one phase and updates in the other, preventing repeated changes in one pulse.</p><ExamTip>Q⁺ means the state immediately after the active clock event; excitation tables start from present and desired next state.</ExamTip></>,
    visualize: <><LazyVisualizer title="Clocked state update" steps={[{description:"Hold the present value before the active edge.",content:<p>Q remains unchanged while an edge-triggered device waits.</p>},{description:"Sample the input at the edge.",content:<p>A D flip-flop copies D to Q.</p>},{description:"Observe the new state.",content:<p>The stored output persists until a later active edge.</p>}]}/><FlipFlopPlayground/></>,
    workedExamples: <WorkedExample problem="A JK flip-flop has J=K=1 and present state Q=0. What is Q⁺?" steps={["For JK, J=K=1 selects toggle mode.","Toggle the present state 0."]} answer="Q⁺=1."/>,
    practice: <SelfCheckMcq item={{question:"Which flip-flop directly transfers D to the next state at the active edge?",options:["D","T","JK","SR"],correctIndex:0,hint:"Its characteristic equation is Q⁺=D.",explanation:"The D flip-flop stores the sampled data input."}}/>
  }}/>;
}
