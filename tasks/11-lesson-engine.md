# Task 11 — Lesson templates, practice components and content contracts

**Branch:** `feature/11-lesson-engine`
**Requirements:** FR-CONT-02, FR-EXAM-01/02 (data format)
**Before starting:** `10-it-bank-navigation` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
This task defines the contract every chapter must follow.

1. `components/lesson`: `LessonLayout` with four required sections (Concept, Visualize, Worked Examples, Practice), `Definition`, `Formula` (KaTeX, rendered on the server), `ComparisonTable`, `CodeBlock`, `ExamTip`, `WorkedExample` (problem, steps, answer).
2. `components/animations`: `VisualizerShell` with play, pause, step, reset, speed, text description of each step, and respect for reduced motion. Lazy-load visualizers.
3. `components/practice`: flashcards, fill-in-the-blank, self-check MCQ with hint and explanation, output-tracing checker, and a step-checker for numeric answers.
4. Practice logging: a Server Action saving `practice_logs` when a learner finishes a practice set.
5. Types and Zod schemas:
   - MCQ: `id` (`06-mcq-001`), `subtopicSlug`, `question`, optional `code`, 4 `options`, `correctIndex`, `explanation`, `difficulty`
   - Written: `id` (`06-wr-01`), `subtopicSlug`, `marks` (5 or 10), `question`, `modelAnswer`, `rubric` (criteria whose points add up to `marks`)
6. `check:content` must also enforce: unique and stable IDs, valid sub-topic references, rubric totals, and for each completed chapter at least max(25, 5 per sub-topic) MCQs and at least 4 written questions (two 5-mark, two 10-mark). A chapter split over several tasks is checked for the sub-topics done so far and is marked complete only in its last part.
7. Banks must never reach client bundles (import them only from server code), and the check script must still be able to load them.
   Each chapter `index.ts` exports a `contentComplete` flag, which switches on the chapter-wide minimums above.
8. Write `docs/CONTENT_GUIDE.md` with a copy-ready lesson example. Add one example fixture for tests, not a real chapter.

## Commit plan (minimum)
1. `feat(lesson): add layout and content blocks`
2. `feat(lesson): add formula and code rendering`
3. `feat(animations): add accessible visualizer shell`
4. `feat(practice): add interactive practice components`
5. `feat(practice): save practice sessions`
6. `feat(content): add question schemas and validation`
7. `docs: add content authoring guide`

## Done when
- [ ] A test fixture renders all blocks correctly and is not reachable in production
- [ ] Invalid bank data makes `verify` fail
- [ ] A completed practice set creates one `practice_logs` row
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
None.

**Next task:** `12-progress-and-streaks`
