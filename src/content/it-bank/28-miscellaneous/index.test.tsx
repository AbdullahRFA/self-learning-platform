import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { syllabusRegistry } from "../syllabus-registry";
import { contentComplete, lessons, mcqs, written } from "./index";

const expectedAnswers = [
  "Data collection", "Data wrangling", "EDA", "Feature engineering", "Transform", "Load", "0.80", "Estimate performance on held-out data", "60%", "To avoid leakage from held-out data", "Collect, clean/EDA, engineer features, build, evaluate, deploy", "A learned preprocessing parameter", "Monitoring for errors and drift",
  "A replicated record maintained under shared rules", "Double SHA-256", "A block's transaction hashes", "The changed leaf and parent hashes produce a different root", "Find a header hash meeting the target", "Proof of Stake", "Check a transaction's inclusion using a path of sibling hashes", "Program logic executed under a blockchain's rules", "Restricts participation or roles to approved entities", "Changing committed data is detectable, though accepted history may be reorganized under protocol conditions", "Data mining discovers patterns; blockchain is a shared ledger structure", "H(H(A‖B)‖H(C‖D))",
];

describe("Miscellaneous chapter", () => {
  it("registers both syllabus lessons and marks the chapter complete", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["28-1-data-science", "28-2-data-mining-and-blockchain-and-bitcoin"]);
    expect(syllabusRegistry.some((chapter) => chapter.slug === "28-miscellaneous")).toBe(true);
  });
  it("independently checks every MCQ answer and choice set", () => {
    expect(mcqs).toHaveLength(25);
    expect(mcqs.map((question) => question.options[question.correctIndex])).toEqual(expectedAnswers);
    expect(mcqs.filter((question) => question.subtopicSlug === "28-1-data-science")).toHaveLength(13);
    expect(mcqs.filter((question) => question.subtopicSlug === "28-2-data-mining-and-blockchain-and-bitcoin")).toHaveLength(12);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.explanation.length).toBeGreaterThan(10);
    }
  });
  it("renders the four required sections and labelled diagrams", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
      expect(html).toContain("<svg");
      expect(html).toContain("aria-label");
    }
  });
  it("has two questions per mark value with point-matched rubrics", () => {
    expect(written.filter((question) => question.marks === 5)).toHaveLength(2);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) expect(question.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(question.marks);
  });
});
