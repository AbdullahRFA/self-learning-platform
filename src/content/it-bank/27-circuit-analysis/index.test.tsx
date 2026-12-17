import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { syllabusRegistry } from "../syllabus-registry";
import { contentComplete, lessons, mcqs, written } from "./index";

const expected = [
  "12 V", "3 Ω", "5 μF", "2 H", "8 V", "5 A", "5 V", "Nodal analysis", "planar networks using loop currents", "open-circuited", "4 A", "a short circuit", "voltage and current in a linear circuit", "2 A", "4 V",
  "emitter", "less than but close to 1", "emitter follower", "2 mA", "no-signal DC operating current and voltage", "saturation", "active region", "inverted relative to input", "6 mA", "Common collector", "forward biased", "saturation", "0.7 V", "cutoff", "Current gain below unity",
  "0 Hz", "70.7 V", "16 V", "1", "P side is positive relative to N", "f", "120 Hz", "Two", "reverse biased in breakdown with current limiting", "6.37 V", "0.866", "small leakage current", "it routes both half cycles through the load in the same direction", "It equals Vm/√2", "limit current",
];

describe("Circuit Analysis chapter", () => {
  it("registers all three lessons against the registry and marks the chapter complete", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["27-1-circuit", "27-2-transistor", "27-3-current"]);
    expect(syllabusRegistry.some((chapter) => chapter.slug === "27-circuit-analysis")).toBe(true);
  });
  it("checks each answer key, four unique choices, and five-plus questions per lesson", () => {
    expect(mcqs).toHaveLength(45);
    expect(mcqs.map((q) => q.options[q.correctIndex])).toEqual(expected);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug)).toHaveLength(15);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
  it("renders the required sections and diagrams", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
      expect(html).toContain("<svg");
      expect(html).toContain("aria-label");
    }
  });
  it("has two written questions per mark value and point-matched rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(3);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(3);
    for (const q of written) expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
