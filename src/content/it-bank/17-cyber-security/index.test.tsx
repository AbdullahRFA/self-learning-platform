import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Cyber Security chapter", () => {
  it("registers all six topics and six unique-option MCQs per topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual([
      "17-1-cyber-security",
      "17-2-types-of-cyber-attacks",
      "17-3-types-of-cyber-attackers",
      "17-4-digital-signature",
      "17-5-encryption-and-decryption",
      "17-6-algorithms",
    ]);
    expect(mcqs).toHaveLength(36);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug)).toHaveLength(6);
    expect(new Set(mcqs.map((q) => q.id)).size).toBe(mcqs.length);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it("renders four lesson sections, diagrams and visualizer controls", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const section of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(section);
      expect(html).toContain("Diagram:");
    }
  });

  it("renders keyboard-operable visualizer buttons and a playback speed control", () => {
    const html = renderToStaticMarkup(createElement(VisualizerShell, {
      title: "Keyboard visualizer check",
      steps: [{ description: "First", content: createElement("p", null, "First step") }, { description: "Second", content: createElement("p", null, "Second step") }],
    }));
    for (const control of ["Play", "Pause", "Step", "Reset", "Playback speed"]) expect(html).toContain(control);
  });

  it("has two 5-mark and two 10-mark written questions with point-matched rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written) expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
