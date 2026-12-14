import { CodeBlock } from "../../components/lesson/code-block";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../components/lesson/lesson-layout";
import { Formula } from "../../components/lesson/formula";
import { VisualizerShell } from "../../components/animations/visualizer-shell";
import { FillInTheBlank } from "../../components/practice/fill-in-the-blank";
import { Flashcards } from "../../components/practice/flashcards";
import { NumericStepChecker } from "../../components/practice/numeric-step-checker";
import { OutputTracingChecker } from "../../components/practice/output-tracing-checker";
import { SelfCheckMcq } from "../../components/practice/self-check-mcq";

export function LessonFixture() {
  return <LessonLayout sections={{
    concept: <><Definition term="Fixture definition">A test-only example.</Definition><ComparisonTable caption="Fixture comparison" headers={["Type", "Use"]} rows={[["A", "Example"]]} /><ExamTip>Read each condition carefully.</ExamTip><Formula expression="a^2 + b^2 = c^2" label="a squared plus b squared equals c squared" display /></>,
    visualize: <VisualizerShell title="Fixture visualizer" steps={[{ description: "Start", content: <span>0</span> }, { description: "Finish", content: <span>1</span> }]} />,
    workedExamples: <><WorkedExample problem="Add 2 and 3." steps={["Start with 2.", "Add 3."]} answer="5" /><CodeBlock code={"const answer = 2 + 3;"} language="javascript" title="Example code" /></>,
    practice: <><Flashcards cards={[{ front: "Question", back: "Answer" }]} /><FillInTheBlank prompt="Complete: 2 + 2 = ___" answer="4" hint="Count two more." /><SelfCheckMcq item={{ question: "Which number is even?", options: ["1", "2", "3", "5"], correctIndex: 1, hint: "Divisible by two.", explanation: "Two is divisible by two." }} /><OutputTracingChecker prompt="Enter the output of the example." expectedOutput="5" /><NumericStepChecker steps={[{ prompt: "2 + 3", answer: 5 }]} /></>,
  }} />;
}
