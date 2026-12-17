import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Data Center chapter", () => {
  it("registers all topics with at least five single-answer MCQs each", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["21-1-data-center", "21-2-virtual-machine-vm", "21-3-short-questions"]);
    expect(mcqs.length).toBeGreaterThanOrEqual(25);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    expect(new Set(mcqs.map((q) => q.id)).size).toBe(mcqs.length);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
    }
  });
  it("renders all four study sections and a diagram for each topic", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
      expect(html).toContain("Diagram:");
    }
  });
  it("has two 5-mark and two 10-mark written questions with balanced rubrics", () => {
    expect(written.filter((question) => question.marks === 5)).toHaveLength(2);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) expect(question.rubric.reduce((total, row) => total + row.points, 0)).toBe(question.marks);
  });
  it("keeps the shared visualizer controls keyboard-operable", () => {
    const html = renderToStaticMarkup(createElement(VisualizerShell, { title: "Keyboard visualizer", steps: [{ description: "One", content: createElement("p", null, "One") }, { description: "Two", content: createElement("p", null, "Two") }] }));
    for (const control of ["Play", "Pause", "Step", "Reset", "Playback speed"]) expect(html).toContain(control);
  });
});
