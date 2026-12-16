import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { lessons, mcqs, written } from "./index";

const slugs = [
  "1-1-computer-generation-and-types",
  "1-2-central-processing-unit",
  "1-3-computer-memory",
  "1-4-computer-hardware-component",
  "1-5-computer-software",
];

describe("Computer fundamentals part 1 content", () => {
  it("registers five lessons and five unique-option MCQs per lesson", () => {
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(25);
    for (const slug of slugs) {
      const questions = mcqs.filter(
        (question) => question.subtopicSlug === slug,
      );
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

  it("keeps written rubric points equal to each mark value", () => {
    expect(written.length).toBeGreaterThanOrEqual(2);
    for (const question of written) {
      expect(question.rubric.reduce((sum, item) => sum + item.points, 0)).toBe(
        question.marks,
      );
    }
  });

  it("renders an accessible visualizer with keyboard-operable controls", () => {
    const markup = renderToStaticMarkup(
      createElement(VisualizerShell, {
        title: "Memory access",
        steps: [
          {
            description: "Check cache",
            content: createElement("p", null, "Cache lookup"),
          },
          {
            description: "Read next level",
            content: createElement("p", null, "Memory read"),
          },
        ],
      }),
    );

    expect(markup).toContain('aria-label="Memory access"');
    expect(markup).toContain("Step 1 of 2: Check cache");
    expect(markup).toContain("Cache lookup");
    expect(markup).toContain("Play");
    expect(markup).toContain("Step");
    expect(markup).toContain("Reset");
  });
});
