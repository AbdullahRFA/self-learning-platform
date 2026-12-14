import { describe, expect, it } from "vitest";
import { lessons, mcqs, written } from "./index";

const slugs = [
  "5-1-data-structure",
  "5-2-linked-list",
  "5-3-stack-and-queue",
  "5-4-tree",
  "5-5-shortest-path-algorithms",
  "5-6-graph",
  "5-7-searching-and-sorting-technique",
  "5-8-expression-parsing",
  "5-9-algorithms",
];

describe("Data structure and algorithm chapter content", () => {
  it("registers nine lessons and five MCQs per lesson", () => {
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(45);
    for (const slug of slugs) {
      const questions = mcqs.filter((question) => question.subtopicSlug === slug);
      expect(questions).toHaveLength(5);
      for (const question of questions) {
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.explanation.length).toBeGreaterThan(0);
      }
    }
  });

  it("keeps written rubric points equal to the mark value", () => {
    expect(written.length).toBeGreaterThanOrEqual(2);
    for (const question of written) {
      expect(question.rubric.reduce((total, criterion) => total + criterion.points, 0)).toBe(question.marks);
    }
  });
});
