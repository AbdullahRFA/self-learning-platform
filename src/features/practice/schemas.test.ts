import { describe, expect, it } from "vitest";
import { mcqSchema, practiceCompletionSchema, writtenQuestionSchema } from "./schemas";

describe("practice content contracts", () => {
  it("accepts a well-formed MCQ and rejects unstable IDs and wrong option counts", () => {
    const question = { id: "06-mcq-001", subtopicSlug: "6-1-database", question: "Which is a database?", options: ["A", "B", "C", "D"], correctIndex: 0, explanation: "A is correct.", difficulty: "easy" };
    expect(mcqSchema.safeParse(question).success).toBe(true);
    expect(mcqSchema.safeParse({ ...question, id: "database-question" }).success).toBe(false);
    expect(mcqSchema.safeParse({ ...question, options: ["A"] }).success).toBe(false);
  });

  it("requires rubric points to add up to the written question marks", () => {
    const question = { id: "06-wr-01", subtopicSlug: "6-1-database", marks: 5, question: "Explain a database.", modelAnswer: "An organized collection of related data.", rubric: [{ criterion: "Definition", points: 3 }, { criterion: "Purpose", points: 2 }] };
    expect(writtenQuestionSchema.safeParse(question).success).toBe(true);
    expect(writtenQuestionSchema.safeParse({ ...question, rubric: [{ criterion: "Definition", points: 4 }] }).success).toBe(false);
  });

  it("rejects inconsistent practice totals", () => {
    expect(practiceCompletionSchema.safeParse({ chapterSlug: "06-database-management-system", subtopicSlug: "6-1-database", questionsAttempted: 4, questionsCorrect: 3, durationSeconds: 90 }).success).toBe(true);
    expect(practiceCompletionSchema.safeParse({ chapterSlug: "06-database-management-system", subtopicSlug: "6-1-database", questionsAttempted: 2, questionsCorrect: 3, durationSeconds: 90 }).success).toBe(false);
  });
});
