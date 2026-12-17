import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

describe("Information Security chapter", () => {
  it("registers five topics with five unique, single-answer MCQs each", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual([
      "19-1-information-security",
      "19-2-network-attacks",
      "19-3-different-types-of-malwares",
      "19-4-network-infrastructure-devices",
      "19-5-cryptography",
    ]);
    expect(mcqs).toHaveLength(25);
    for (const slug of Object.keys(lessons))
      expect(mcqs.filter((q) => q.subtopicSlug === slug)).toHaveLength(5);
    expect(new Set(mcqs.map((q) => q.id)).size).toBe(mcqs.length);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it("renders all four study sections and a diagram per lesson", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of [
        "Concept",
        "Visualize",
        "Worked Examples",
        "Practice",
      ])
        expect(html).toContain(heading);
      expect(html).toContain("Diagram:");
    }
  });

  it("has two 5-mark and two 10-mark written questions with matched rubric totals", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written)
      expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });

  it("keeps the chapter visualizer keyboard-operable", () => {
    const html = renderToStaticMarkup(
      createElement(VisualizerShell, {
        title: "Keyboard visualizer check",
        steps: [
          { description: "First", content: createElement("p", null, "First") },
          {
            description: "Second",
            content: createElement("p", null, "Second"),
          },
        ],
      }),
    );
    for (const control of ["Play", "Pause", "Step", "Reset", "Playback speed"])
      expect(html).toContain(control);
  });
});
