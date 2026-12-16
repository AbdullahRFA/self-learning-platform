import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Internet of Things chapter", () => {
  it("registers both topics and at least five unique-option MCQs per topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["16-1-iot", "16-2-challenges-in-iot"]);
    expect(mcqs).toHaveLength(30);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug)).toHaveLength(15);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it("renders four lesson sections, diagrams and usable visualizer controls", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const section of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(section);
      expect(html).toContain("Diagram:");
      expect(html).toContain("Previous");
      expect(html).toContain("Next");
    }
  });

  it("has two 5-mark and two 10-mark written questions with matching rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written) expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
