import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Microprocessor chapter content", () => {
  it("registers four lessons with a unique, explained MCQ for each required topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual([
      "12-1-microprocessor",
      "12-2-microprocessor-classification",
      "12-3-8085-and-8086-microprocessor",
      "12-4-assembly-language",
    ]);
    expect(mcqs).toHaveLength(25);
    for (const slug of Object.keys(lessons))
      expect(mcqs.filter((question) => question.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation).not.toHaveLength(0);
    }
  });

  it("renders all four lesson sections and the required interactive controls", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const section of ["Concept", "Visualize", "Worked Examples", "Practice"])
        expect(html).toContain(section);
    }
    expect(renderToStaticMarkup(createElement(lessons["12-3-8085-and-8086-microprocessor"])))
      .toContain("8086 segment:offset calculator");
    expect(renderToStaticMarkup(createElement(lessons["12-4-assembly-language"])))
      .toContain("8086 register and flag trace");
  });

  it("has two 5-mark and two 10-mark written questions with exact rubric totals", () => {
    expect(written.filter((item) => item.marks === 5)).toHaveLength(2);
    expect(written.filter((item) => item.marks === 10)).toHaveLength(2);
    for (const item of written)
      expect(item.rubric.reduce((sum, line) => sum + line.points, 0)).toBe(item.marks);
  });
});
