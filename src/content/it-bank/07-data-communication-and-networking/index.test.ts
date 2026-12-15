import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

const slugs = [
  "7-1-data-communication",
  "7-2-digital-transmission",
  "7-3-line-coding",
  "7-4-modulation-and-demodulation",
  "7-5-analog-transmission",
  "7-6-bandwidth-utilization",
  "7-7-transmission-media",
  "7-8-switching",
  "7-9-topology",
  "7-10-computer-network",
  "7-11-components-of-a-computer-network",
  "7-12-network-models",
  "7-13-congestion-control",
];

describe("Chapter 07 part 1 and 2 content registry", () => {
  it("keeps this partial chapter incomplete", () => {
    expect(contentComplete).toBe(false);
  });

  it("registers the thirteen available lessons and five MCQs per lesson", () => {
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(65);
    for (const slug of slugs) {
      expect(
        mcqs.filter((question) => question.subtopicSlug === slug),
      ).toHaveLength(5);
    }
  });

  it("has one keyed answer among four options for every MCQ", () => {
    expect(new Set(mcqs.map((question) => question.id)).size).toBe(65);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
      expect(question.explanation.trim()).not.toBe("");
    }
  });

  it("matches written rubric totals to the mark values", () => {
    expect(written).toHaveLength(4);
    for (const question of written) {
      expect(
        question.rubric.reduce((sum, criterion) => sum + criterion.points, 0),
      ).toBe(question.marks);
    }
  });

  it("renders the keyboard-operated visualizer controls and first step", () => {
    const markup = renderToStaticMarkup(
      createElement(VisualizerShell, {
        title: "AMI encoding",
        steps: [
          {
            description: "Encode the first one",
            content: createElement("span", null, "+V"),
          },
          {
            description: "Alternate the next one",
            content: createElement("span", null, "−V"),
          },
        ],
      }),
    );

    expect(markup).toContain('aria-label="AMI encoding"');
    expect(markup).toContain("Step 1 of 2: Encode the first one");
    expect(markup).toContain("Play");
    expect(markup).toContain("Reset");
  });
});
