import { describe, expect, it } from "vitest";

import { lessons, mcqs, written } from "./index";

const subtopics = [
  "3-1-introduction",
  "3-2-keywords",
  "3-3-variable",
  "3-4-data-types",
  "3-5-operators",
  "3-6-programming-errors",
  "3-7-conditional-operator-in-c",
];

describe("C programming part 1 content registry", () => {
  it("registers each requested lesson and five MCQs per sub-topic", () => {
    expect(Object.keys(lessons)).toEqual(subtopics);
    expect(mcqs).toHaveLength(35);

    for (const slug of subtopics) {
      const topicQuestions = mcqs.filter((question) => question.subtopicSlug === slug);
      expect(topicQuestions).toHaveLength(5);
      for (const question of topicQuestions) {
        expect(question.options).toHaveLength(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
      }
    }
  });

  it("keeps written rubrics equal to their mark totals", () => {
    expect(written).toHaveLength(2);
    for (const question of written) {
      expect(
        question.rubric.reduce((sum, criterion) => sum + criterion.points, 0),
      ).toBe(question.marks);
    }
  });
});
