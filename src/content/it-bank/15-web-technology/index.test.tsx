import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Web technology chapter", () => {
  it("registers all eight topics and at least five unique-answer MCQs per topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["15-1-website", "15-2-html", "15-3-css", "15-4-javascript", "15-5-jquery", "15-6-ajax-and-json", "15-7-asp-net", "15-8-php"]);
    expect(mcqs).toHaveLength(40);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    for (const q of mcqs) { expect(q.options).toHaveLength(4); expect(new Set(q.options).size).toBe(4); expect(q.correctIndex).toBeGreaterThanOrEqual(0); expect(q.correctIndex).toBeLessThan(4); expect(q.explanation.length).toBeGreaterThan(0); }
  });
  it("renders four sections and a diagram for every sub-topic", () => {
    for (const Lesson of Object.values(lessons)) { const html = renderToStaticMarkup(createElement(Lesson)); for (const section of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(section); expect(html).toContain("Diagram:"); }
  });
  it("has two 5-mark and two 10-mark written questions with matching rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2); expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written) expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
