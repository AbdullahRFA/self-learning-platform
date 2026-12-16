import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { CodeConverterPlayground } from "./visualizers";

export default function EncoderDecoderLesson() {
  return <LessonLayout sections={{
    concept: <><Definition term="Decoder">A combinational circuit with n input bits and up to 2ⁿ mutually exclusive output lines; one output identifies the input code.</Definition><Definition term="Encoder">A circuit that converts one of 2ⁿ active input lines into an n-bit binary code.</Definition>
      <ComparisonTable caption="Code conversion circuits" headers={["Circuit", "Mapping", "Key point"]} rows={[["2-to-4 decoder", "2 inputs → 4 outputs", "One selected output for each input code"],["3-to-8 decoder", "3 inputs → 8 outputs", "Often includes enable input"],["BCD-to-7-segment", "BCD digit → segments a–g", "Invalid BCD codes may be don't-cares"],["Priority encoder", "Many requests → code of highest priority", "Resolves simultaneous active inputs"]]}/>
      <p>A basic encoder assumes only one input is active. A priority encoder removes that restriction by assigning precedence, often alongside a valid output.</p><ExamTip>Decoder dimensions are n inputs by 2ⁿ outputs; encoder dimensions are 2ⁿ inputs by n outputs.</ExamTip></>,
    visualize: <><LazyVisualizer title="Decode and encode a code" steps={[{description:"Apply binary 10 to a 2-to-4 decoder.",content:<p>Output line 2 becomes active.</p>},{description:"Encode active input line 2.",content:<p>The binary code is 10.</p>},{description:"Resolve simultaneous requests.",content:<p>A priority encoder reports the highest-priority active line.</p>}]}/><CodeConverterPlayground/></>,
    workedExamples: <WorkedExample problem="A 3-to-8 decoder receives input 101. Which output is selected (active-high, outputs numbered from 0)?" steps={["Interpret 101₂ as decimal 5.","Select the output whose index is 5."]} answer="Y₅ is active; the other outputs are inactive."/>,
    practice: <SelfCheckMcq item={{question:"An encoder has 16 input lines. How many binary output bits are needed?",options:["4","2","8","16"],correctIndex:0,hint:"Solve 2ⁿ=16.",explanation:"2⁴=16, so four output bits identify each input line."}}/>
  }}/>;
}
