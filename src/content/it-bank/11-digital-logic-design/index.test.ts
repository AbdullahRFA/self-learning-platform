import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Digital logic part one content", () => {
  it("registers five topics with five unique-option MCQs each", () => {
    expect(contentComplete).toBe(false);
    expect(Object.keys(lessons)).toEqual([
      "11-1-number-system",
      "11-2-binary-codes",
      "11-3-boolean-algebra",
      "11-4-karnaugh-map",
      "11-5-logic-gates",
    ]);
    expect(mcqs).toHaveLength(25);
    for (const lessonSlug of Object.keys(lessons))
      expect(
        mcqs.filter((question) => question.subtopicSlug === lessonSlug),
      ).toHaveLength(5);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation).not.toHaveLength(0);
    }
  });

  it("renders four sections and a suitable visualizer in every lesson", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const section of [
        "Concept",
        "Visualize",
        "Worked Examples",
        "Practice",
      ])
        expect(html).toContain(section);
      expect(html).toContain("Loading visualizer");
    }
    expect(written).toHaveLength(2);
    for (const item of written)
      expect(item.rubric.reduce((sum, line) => sum + line.points, 0)).toBe(
        item.marks,
      );
  });
});
