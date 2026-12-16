import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { RegisterCounterPlayground } from "./visualizers";

export default function RegisterCounterLesson() {
  return <LessonLayout sections={{
    concept: <><Definition term="Register">A group of flip-flops that stores and transfers a multi-bit word, often under a shared clock.</Definition><ComparisonTable caption="Shift-register modes" headers={["Type", "Input", "Output", "Use"]} rows={[["SISO", "Serial", "Serial", "Delay by clock cycles"],["SIPO", "Serial", "Parallel", "Serial-to-parallel conversion"],["PISO", "Parallel", "Serial", "Parallel-to-serial conversion"],["PIPO", "Parallel", "Parallel", "Temporary word storage"]]}/>
      <Definition term="Counter">A sequential circuit that advances through a prescribed state sequence at clock events.</Definition><ComparisonTable caption="Counter designs" headers={["Design", "Clocking", "Key property"]} rows={[["Asynchronous (ripple)", "Each stage clocks the next", "Simple; propagation delays accumulate"],["Synchronous", "All stages share the clock", "State changes together; extra logic"],["Ring", "Shift register with last output fed back", "n flip-flops usually give n states"],["Johnson", "Inverted last output fed back", "n flip-flops can give 2n states"]]}/>
      <p>A MOD-N counter has N distinct states. The minimum number of flip-flops is the smallest n satisfying 2ⁿ ≥ N; unused states may need reset logic.</p><ExamTip>A 4-bit binary counter has 16 states (MOD-16), while a MOD-10 counter needs four flip-flops.</ExamTip></>,
    visualize: <><LazyVisualizer title="Register and counter sequence" steps={[{description:"Load a bit pattern into a shift register.",content:<p>Each active clock shifts data one stage.</p>},{description:"Advance a binary counter.",content:<p>For a 3-bit up-counter, 011 advances to 100.</p>},{description:"Compare ring and Johnson feedback.",content:<p>Ring feedback is direct; Johnson feedback is inverted.</p>}]}/><RegisterCounterPlayground/></>,
    workedExamples: <WorkedExample problem="How many flip-flops are needed for a MOD-12 counter?" steps={["Find the smallest n with 2ⁿ ≥ 12.","2³=8 is insufficient; 2⁴=16 is sufficient."]} answer="Four flip-flops."/>,
    practice: <SelfCheckMcq item={{question:"A 5-stage Johnson counter can provide how many states?",options:["10","5","16","32"],correctIndex:0,hint:"An n-stage Johnson counter has up to 2n states.",explanation:"For n=5, the sequence contains 2×5=10 distinct states."}}/>
  }}/>;
}
