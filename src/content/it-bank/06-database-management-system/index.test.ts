import { describe, expect, it } from "vitest";

import { lessons, mcqs, written } from "./index";

describe("Chapter 06 part 1 content", () => {
  it("registers all eight requested lessons and five MCQs per lesson", () => {
    const slugs = Object.keys(lessons);
    expect(slugs).toHaveLength(8);
    for (const slug of slugs) {
      expect(mcqs.filter((item) => item.subtopicSlug === slug)).toHaveLength(5);
    }
    expect(mcqs).toHaveLength(40);
  });

  it("uses unique MCQ IDs and one valid keyed answer for every item", () => {
    expect(new Set(mcqs.map((item) => item.id)).size).toBe(mcqs.length);
    for (const item of mcqs) {
      expect(item.options).toHaveLength(4);
      expect(item.correctIndex).toBeGreaterThanOrEqual(0);
      expect(item.correctIndex).toBeLessThan(item.options.length);
    }
  });

  it("matches written rubric points to each question mark total", () => {
    expect(written).toHaveLength(2);
    for (const item of written) {
      expect(item.rubric.reduce((total, row) => total + row.points, 0)).toBe(
        item.marks,
      );
    }
  });
});
