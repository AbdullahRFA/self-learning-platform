import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

const slugs = ["8-1-telecommunication", "8-2-internal-backbone"];

describe("Telecommunication chapter content", () => {
  it("registers both complete lessons and at least five MCQs for each", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(26);
    for (const slug of slugs) {
      expect(mcqs.filter((question) => question.subtopicSlug === slug)).toHaveLength(13);
    }
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation.length).toBeGreaterThan(0);
    }
  });

  it("keeps written rubric points equal to each question's marks", () => {
    expect(written).toHaveLength(4);
    expect(written.filter((question) => question.marks === 5)).toHaveLength(2);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) {
      expect(question.rubric.reduce((total, criterion) => total + criterion.points, 0)).toBe(question.marks);
    }
  });

  it("renders every lesson with the four study sections and a visualizer", () => {
    for (const [slug, Lesson] of Object.entries(lessons)) {
      const markup = renderToStaticMarkup(createElement(Lesson));
      expect(markup, slug).toContain("Concept");
      expect(markup, slug).toContain("Visualize");
      expect(markup, slug).toContain("Worked Examples");
      expect(markup, slug).toContain("Practice");
      expect(markup, slug).toContain("Loading visualizer");
      if (slug === "8-2-internal-backbone") {
        expect(markup).toContain("planned for early 2027");
        expect(markup).toContain("BSCPLC FY2024–25 annual report");
      }
    }
  });

  it("provides keyboard-operable visualizer controls", () => {
    const markup = renderToStaticMarkup(
      createElement(VisualizerShell, {
        title: "Mobile signal path",
        steps: [
          { description: "MS connects to BTS", content: createElement("p", null, "Radio link") },
          { description: "BTS forwards to BSC", content: createElement("p", null, "Controller") },
        ],
      }),
    );
    expect(markup).toContain('aria-label="Mobile signal path"');
    expect(markup).toContain("Step 1 of 2: MS connects to BTS");
    expect(markup).toContain("Play");
    expect(markup).toContain("Step");
    expect(markup).toContain("Reset");
  });
});
