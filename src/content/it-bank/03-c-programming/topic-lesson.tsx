import type { ReactNode } from "react";

import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { CodeBlock } from "../../../components/lesson/code-block";
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { Flashcards } from "../../../components/practice/flashcards";

interface TopicLessonProps {
  title: string;
  definition: string;
  concept: ReactNode;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  diagramTitle: string;
  diagram: readonly { description: string; content: ReactNode }[];
  problem: string;
  steps: readonly string[];
  answer: string;
  code: string;
  cards: readonly { front: string; back: string }[];
  tip: string;
  codeLanguage?: string;
}

export function TopicLesson(props: TopicLessonProps) {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term={props.title}>{props.definition}</Definition>
            <div className="space-y-3">{props.concept}</div>
            <ComparisonTable
              caption={`${props.title}: exam comparison`}
              headers={props.headers}
              rows={props.rows}
            />
            <ExamTip>{props.tip}</ExamTip>
          </>
        ),
        visualize: (
          <LazyVisualizer title={props.diagramTitle} steps={props.diagram} />
        ),
        workedExamples: (
          <>
            <WorkedExample
              problem={props.problem}
              steps={props.steps}
              answer={props.answer}
            />
            <CodeBlock code={props.code} language={props.codeLanguage ?? "c"} />
          </>
        ),
        practice: <Flashcards cards={props.cards} />,
      }}
    />
  );
}
