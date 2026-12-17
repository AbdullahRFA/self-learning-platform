import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";
import { mapReduceWordCount, supportConfidence } from "./logic";

describe("Big Data chapter", () => {
  it("registers both topics and five single-answer MCQs per topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["20-1-big-data", "20-2-data-mining"]);
    expect(mcqs).toHaveLength(25);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    expect(new Set(mcqs.map((q) => q.id)).size).toBe(25);
    for (const q of mcqs) { expect(q.options).toHaveLength(4); expect(new Set(q.options).size).toBe(4); expect(q.correctIndex).toBeGreaterThanOrEqual(0); expect(q.correctIndex).toBeLessThan(4); }
  });
  it("renders four sections and a diagram for each lesson", () => {
    for (const Lesson of Object.values(lessons)) { const html = renderToStaticMarkup(createElement(Lesson)); for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading); expect(html).toContain("Diagram:"); }
  });
  it("has balanced 5- and 10-mark written rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2); expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written) expect(q.rubric.reduce((n, row) => n + row.points, 0)).toBe(q.marks);
  });
  it("calculates MapReduce word counts and association metrics", () => {
    expect(mapReduceWordCount(["Bank bank", "data bank"]).reduced).toEqual([["bank", 3], ["data", 1]]);
    expect(supportConfidence([["M","B"],["M"],["B"], ["M","B"]], "M", "B")).toEqual({ support: 0.5, confidence: 2/3, both: 2, body: 3, total: 4 });
  });
  it("keeps shared visualizer controls keyboard-operable", () => {
    const html = renderToStaticMarkup(createElement(VisualizerShell, { title:"Keyboard visualizer", steps:[{description:"One",content:createElement("p",null,"One")},{description:"Two",content:createElement("p",null,"Two")}] }));
    for (const control of ["Play", "Pause", "Step", "Reset", "Playback speed"]) expect(html).toContain(control);
  });
});
