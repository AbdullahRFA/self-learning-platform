import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Discrete mathematics chapter content", () => {
  it("registers both lessons and at least five explained, unique-option MCQs per topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["14-1-sets", "14-2-propositional-logic"]);
    expect(mcqs.length).toBeGreaterThanOrEqual(25);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((question) => question.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation).not.toHaveLength(0);
    }
  });

  it("renders the four required lesson sections and accessible visualizers", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const section of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(section);
      expect(html).toContain("Diagram:");
    }
    expect(renderToStaticMarkup(createElement(lessons["14-1-sets"]))).toContain("Operation");
    expect(renderToStaticMarkup(createElement(lessons["14-2-propositional-logic"]))).toContain("Generate truth table");
  });

  it("includes two 5-mark and two 10-mark written questions with matching rubrics", () => {
    expect(written.filter((item) => item.marks === 5)).toHaveLength(2);
    expect(written.filter((item) => item.marks === 10)).toHaveLength(2);
    for (const item of written) expect(item.rubric.reduce((sum, line) => sum + line.points, 0)).toBe(item.marks);
  });
});
