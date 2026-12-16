import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Software engineering chapter content", () => {
  it("registers all six syllabus lessons with at least five unique-option MCQs each", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual([
      "13-1-characteristics-of-software-engineering",
      "13-2-sdlc-models",
      "13-3-requirement-engineering",
      "13-4-software-testing",
      "13-5-design-pattern",
      "13-6-some-differences-in-software-engineering",
    ]);
    expect(mcqs).toHaveLength(30);
    for (const slug of Object.keys(lessons))
      expect(
        mcqs.filter((question) => question.subtopicSlug === slug),
      ).toHaveLength(5);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation).not.toHaveLength(0);
    }
  });

  it("renders all four study sections and interactive visualizer controls", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const section of [
        "Concept",
        "Visualize",
        "Worked Examples",
        "Practice",
      ])
        expect(html).toContain(section);
      expect(html).toContain("Diagram:");
      expect(html).toContain("Loading visualizer");
    }
  });

  it("has two 5-mark and two 10-mark questions with exact rubric totals", () => {
    expect(written.filter((item) => item.marks === 5)).toHaveLength(2);
    expect(written.filter((item) => item.marks === 10)).toHaveLength(2);
    for (const item of written)
      expect(item.rubric.reduce((sum, line) => sum + line.points, 0)).toBe(
        item.marks,
      );
  });
});
