import { describe, expect, it } from "vitest";
import { lessons, mcqs, written } from "./index";

const slugs = [
  "5-1-data-structure",
  "5-2-linked-list",
  "5-3-stack-and-queue",
  "5-4-tree",
  "5-5-shortest-path-algorithms",
];

describe("Data structure and algorithm part 1 content", () => {
  it("registers five lessons and five unique-answer MCQs per lesson", () => {
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(25);
    for (const slug of slugs) {
      const questions = mcqs.filter((question) => question.subtopicSlug === slug);
      expect(questions).toHaveLength(5);
      for (const question of questions) {
        expect(question.options).toHaveLength(4);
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
