import { z } from "zod";

export const practiceCompletionSchema = z.object({
  chapterSlug: z.string().regex(/^\d{2}-[a-z0-9-]+$/),
  subtopicSlug: z.string().regex(/^\d+-\d+-[a-z0-9-]+$/),
  questionsAttempted: z.number().int().min(1).max(500),
  questionsCorrect: z.number().int().min(0).max(500),
  durationSeconds: z.number().int().min(0).max(86_400),
}).refine((value) => value.questionsCorrect <= value.questionsAttempted, {
  path: ["questionsCorrect"], message: "Correct answers cannot exceed attempts.",
});

export type PracticeCompletion = z.infer<typeof practiceCompletionSchema>;

export const rubricCriterionSchema = z.object({
  criterion: z.string().trim().min(1),
  points: z.number().int().positive(),
});

export const mcqSchema = z.object({
  id: z.string().regex(/^\d{2}-mcq-\d{3}$/),
  subtopicSlug: z.string().regex(/^\d+-\d+-[a-z0-9-]+$/),
  question: z.string().trim().min(1),
  code: z.string().optional(),
  options: z.array(z.string().trim().min(1)).length(4),
  correctIndex: z.number().int().min(0).max(3),
  explanation: z.string().trim().min(1),
  difficulty: z.enum(["easy", "medium", "hard"]),
});

export const writtenQuestionSchema = z.object({
  id: z.string().regex(/^\d{2}-wr-\d{2}$/),
  subtopicSlug: z.string().regex(/^\d+-\d+-[a-z0-9-]+$/),
  marks: z.union([z.literal(5), z.literal(10)]),
  question: z.string().trim().min(1),
  modelAnswer: z.string().trim().min(1),
  rubric: z.array(rubricCriterionSchema).min(1),
}).superRefine((value, context) => {
  const total = value.rubric.reduce((sum, criterion) => sum + criterion.points, 0);
  if (total !== value.marks) context.addIssue({ code: "custom", path: ["rubric"], message: `Rubric totals ${total}; expected ${value.marks}.` });
});

export type McqQuestion = z.infer<typeof mcqSchema>;
export type WrittenQuestion = z.infer<typeof writtenQuestionSchema>;
