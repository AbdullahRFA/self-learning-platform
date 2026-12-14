import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { lessons, mcqs, written } from "./index";

const subtopics = [
  "3-1-introduction",
  "3-2-keywords",
  "3-3-variable",
  "3-4-data-types",
  "3-5-operators",
  "3-6-programming-errors",
  "3-7-conditional-operator-in-c",
  "3-8-parameter-passing",
  "3-9-recursion",
  "3-10-c-array",
  "3-11-c-output-problems",
  "3-12-determine-error",
  "3-13-c-programming-problem-and-solve",
];

describe("C programming content registry", () => {
  it("registers each requested lesson and five MCQs per sub-topic", () => {
    expect(Object.keys(lessons)).toEqual(subtopics);
    expect(mcqs).toHaveLength(65);

    for (const slug of subtopics) {
      const topicQuestions = mcqs.filter((question) => question.subtopicSlug === slug);
      expect(topicQuestions).toHaveLength(5);
      for (const question of topicQuestions) {
        expect(question.options).toHaveLength(4);
        expect(question.correctIndex).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex).toBeLessThan(4);
      }
    }
  });

  it("keeps written rubrics equal to their mark totals", () => {
    expect(written).toHaveLength(5);
    expect(written.filter((question) => question.marks === 5)).toHaveLength(3);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) {
      expect(
        question.rubric.reduce((sum, criterion) => sum + criterion.points, 0),
      ).toBe(question.marks);
    }
  });

  it("renders the first visualizer step and native playback controls", () => {
    const markup = renderToStaticMarkup(
      createElement(VisualizerShell, {
        title: "Call stack",
        steps: [
          { description: "First call", content: createElement("span", null, "Frame A") },
          { description: "Second call", content: createElement("span", null, "Frame B") },
        ],
      }),
    );

    expect(markup).toContain('aria-label="Call stack"');
    expect(markup).toContain("Step 1 of 2: First call");
    expect(markup).toContain("Frame A");
    expect(markup).toContain("Play");
    expect(markup).toContain("Step");
    expect(markup).toContain("Reset");
  });
});
