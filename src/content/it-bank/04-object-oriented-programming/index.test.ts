import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

const slugs = [
  "4-1-oop-features",
  "4-2-pointer-and-reference",
  "4-3-output-problems-cpp",
  "4-4-programming-problems-cpp",
  "4-5-java-programming",
  "4-6-java-output-programs",
  "4-7-some-java-programs",
];

describe("Object-oriented programming chapter", () => {
  it("registers seven lessons and five valid MCQs per sub-topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(35);
    for (const slug of slugs) {
      const questions = mcqs.filter((question) => question.subtopicSlug === slug);
      expect(questions).toHaveLength(5);
      for (const question of questions) {
        expect(question.options).toHaveLength(4);
        expect(new Set(question.options).size).toBe(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
        expect(question.explanation.length).toBeGreaterThan(0);
      }
    }
  });

  it("has two 5-mark and two 10-mark questions with matching rubric totals", () => {
    expect(written).toHaveLength(4);
    expect(written.filter((question) => question.marks === 5)).toHaveLength(2);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) {
      expect(question.rubric.reduce((sum, item) => sum + item.points, 0)).toBe(
        question.marks,
      );
    }
  });

  it("renders every lesson with four sections and a visualizer", () => {
    for (const [slug, Lesson] of Object.entries(lessons)) {
      const markup = renderToStaticMarkup(createElement(Lesson));
      expect(markup, slug).toContain("Concept");
      expect(markup, slug).toContain("Visualize");
      expect(markup, slug).toContain("Worked Examples");
      expect(markup, slug).toContain("Practice");
      expect(markup, slug).toContain("Loading visualizer");
    }
  });

  it("provides keyboard-operable visualizer controls", () => {
    const markup = renderToStaticMarkup(
      createElement(VisualizerShell, {
        title: "Object lifetime",
        steps: [
          { description: "Construct base", content: createElement("p", null, "Base first") },
          { description: "Destroy derived", content: createElement("p", null, "Derived first") },
        ],
      }),
    );
    expect(markup).toContain('aria-label="Object lifetime"');
    expect(markup).toContain("Play");
    expect(markup).toContain("Step");
    expect(markup).toContain("Reset");
  });
});
