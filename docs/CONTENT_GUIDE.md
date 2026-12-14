# IT Bank lesson and question authoring guide

Lessons are static TSX files in the repository. Keep explanations original and use the syllabus registry's exact chapter and sub-topic slugs. A lesson component has four required sections so each topic follows the same study flow.

## Copy-ready lesson

Create a file such as `src/content/it-bank/06-database-management-system/database.tsx`:

```tsx
import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "@/components/lesson/lesson-layout";
import { CodeBlock } from "@/components/lesson/code-block";
import { Formula } from "@/components/lesson/formula";
import { LazyVisualizer } from "@/components/animations/lazy-visualizer";
import { Flashcards } from "@/components/practice/flashcards";

export default function DatabaseLesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Database">
              An organized collection of related data stored for retrieval and management.
            </Definition>
            <ComparisonTable
              caption="Data storage comparison"
              headers={["Approach", "Organization"]}
              rows={[["File system", "Separate files managed by applications"], ["Database", "Related records managed by a DBMS"]]}
            />
            <Formula expression="n(n-1)/2" label="n times n minus one divided by two" display />
            <ExamTip>Distinguish the database from the software that manages it.</ExamTip>
          </>
        ),
        visualize: (
          <LazyVisualizer
            title="Record lookup"
            steps={[
              { description: "Start with a table of records.", content: <p>All records</p> },
              { description: "Apply the search condition.", content: <p>Matching records</p> },
            ]}
          />
        ),
        workedExamples: (
          <>
            <WorkedExample
              problem="A table contains 12 records. How many unordered pairs can be formed?"
              steps={["Use n(n − 1) / 2.", "Substitute 12: 12 × 11 / 2."]}
              answer="66 pairs"
            />
            <CodeBlock code={"SELECT id FROM learner WHERE active = TRUE;"} language="sql" />
          </>
        ),
        practice: (
          <Flashcards cards={[{ front: "What does a DBMS do?", back: "It defines, stores, retrieves and manages database data." }]} />
        ),
      }}
    />
  );
}
```

Register the default export under the exact sub-topic slug in the chapter's `lessons` map. Use `LazyVisualizer` for visualizers that need client interaction. The formula component uses KaTeX on the server and requires a plain-text accessible label. `CodeBlock` renders code as text without evaluating it.

## Chapter bank contract

Each chapter folder that has content exports `contentComplete`, `lessons`, `mcqs`, and `written` from its `index.ts`. Keep `contentComplete` false while a chapter is being authored in parts. The content check counts only sub-topics present in `lessons`; each finished sub-topic needs five MCQs. Set the flag true in the final part, after every registry sub-topic has a lesson and the chapter totals pass.

MCQ IDs use the chapter number and a stable, zero-padded sequence (`06-mcq-001`). Written IDs use `06-wr-01`. Never recycle an ID when revising its content. Use the exact sub-topic slug, four answer options, a zero-based `correctIndex`, an explanation, and `easy`, `medium`, or `hard` difficulty. Written question rubrics use positive integer points whose sum equals the 5- or 10-mark value.

```ts
import DatabaseLesson from "./database";

export const contentComplete = false;
export const lessons = {
  "6-1-database": DatabaseLesson,
};

export const mcqs = [
  {
    id: "06-mcq-001",
    subtopicSlug: "6-1-database",
    question: "Which statement best describes a database?",
    options: ["Related data stored for use", "A programming language", "A network cable", "An operating system"],
    correctIndex: 0,
    explanation: "A database organizes related data for storage and retrieval.",
    difficulty: "easy",
  },
];

export const written = [
  {
    id: "06-wr-01",
    subtopicSlug: "6-1-database",
    marks: 5,
    question: "Define a database and state two purposes.",
    modelAnswer: "A database is an organized collection of related data. It supports efficient retrieval and controlled updates.",
    rubric: [
      { criterion: "Accurate definition", points: 3 },
      { criterion: "Two purposes", points: 2 },
    ],
  },
];
```

Question banks are server-only. Import them through a Server Component or server-side chapter loader; never import them from a Client Component. Run `npm run check:content` after editing a bank. The validator checks schema shape, ID format and uniqueness, registry references, rubric totals, and chapter completion minimums.
