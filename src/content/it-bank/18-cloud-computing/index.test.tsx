import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Cloud Computing chapter", () => {
  it("registers all three topics and ten single-answer MCQs per topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["18-1-cloud-computing", "18-2-virtualization", "18-3-aws"]);
    expect(mcqs).toHaveLength(30);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug)).toHaveLength(10);
    expect(new Set(mcqs.map((q) => q.id)).size).toBe(mcqs.length);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it("renders four lesson sections and a diagram for every topic", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const section of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(section);
      expect(html).toContain("Diagram:");
    }
  });

  it("keeps written rubrics matched to two 5-mark and two 10-mark questions", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written) expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });

  it("renders keyboard-operable visualizer controls", () => {
    const html = renderToStaticMarkup(createElement(VisualizerShell, {
      title: "Keyboard visualizer check",
      steps: [{ description: "First", content: createElement("p", null, "First") }, { description: "Second", content: createElement("p", null, "Second") }],
    }));
    for (const control of ["Play", "Pause", "Step", "Reset", "Playback speed"]) expect(html).toContain(control);
  });
});
