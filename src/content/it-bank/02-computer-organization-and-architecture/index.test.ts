import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

const slugs = [
  "2-1-computer-architecture",
  "2-2-registers-in-computer-architecture",
  "2-3-pipelining",
  "2-4-data-hazards",
  "2-5-interrupts",
];

describe("Computer organization and architecture chapter", () => {
  it("registers all five lessons and five unique-answer MCQs per topic", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(25);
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

  it("has two 5-mark and two 10-mark written questions with matching rubrics", () => {
    expect(written).toHaveLength(4);
    expect(written.filter((question) => question.marks === 5)).toHaveLength(2);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) {
      expect(question.rubric.reduce((sum, item) => sum + item.points, 0)).toBe(
        question.marks,
      );
    }
  });

  it("renders each lesson with four study sections and a visualizer", () => {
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
        title: "Interrupt sequence",
        steps: [
          { description: "Save state", content: createElement("p", null, "PC and PSW saved") },
          { description: "Run handler", content: createElement("p", null, "ISR executes") },
        ],
      }),
    );
    expect(markup).toContain('aria-label="Interrupt sequence"');
    expect(markup).toContain("Save state");
    expect(markup).toContain("Play");
    expect(markup).toContain("Step");
    expect(markup).toContain("Reset");
  });
});
