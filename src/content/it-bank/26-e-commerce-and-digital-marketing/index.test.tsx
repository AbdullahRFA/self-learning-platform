import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { syllabusRegistry } from "../syllabus-registry";
import {
  checkoutAmount,
  ediPurchaseOrderSteps,
} from "./flow-logic";
import { contentComplete, lessons, mcqs, written } from "./index";

const expectedAnswers = [
  "B2B", "B2C", "C2C", "C2B", "B2G", "M-commerce",
  "It describes commerce through mobile devices and can overlap B2C",
  "Route payment data and authorization messages", "The issuer",
  "Data while it travels between endpoints",
  "the connection is protected and the certificate identifies its domain under the trust system",
  "A historical card-payment protocol not in common use today",
  "Authorization was approved; settlement may happen later", "1,200",
  "Computer-to-computer exchange of standardized business documents",
  "Purchase order", "Invoice", "A family of EDI transaction standards",
  "United Nations rules for electronic data interchange",
  "VAN provides managed routing services; a standard defines message structure and rules",
  "Less manual re-entry and faster exchange",
  "EDI requires agreed structured formats that systems can process",
  "Map the structured message into its own application records",
  "confirm receipt or message status",
  "Create order → map to standard → route → receive/map → acknowledge",
  "EDI can reduce transcription errors but still needs validation", "VAN",
];

describe("E-commerce and EDI chapter", () => {
  it("registers both complete lessons and the chapter loader", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual([
      "26-1-e-commerce",
      "26-2-electronic-data-interchange-edi",
    ]);
    expect(syllabusRegistry.some((chapter) => chapter.slug === "26-e-commerce-and-digital-marketing")).toBe(true);
  });

  it("independently checks every MCQ answer and the topic coverage", () => {
    expect(mcqs).toHaveLength(27);
    expect(mcqs.map((q) => q.options[q.correctIndex])).toEqual(expectedAnswers);
    for (const slug of Object.keys(lessons))
      expect(mcqs.filter((q) => q.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });

  it("renders the four study sections and includes accessible SVG diagrams", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"])
        expect(html).toContain(heading);
      expect(html).toContain("<svg");
      expect(html).toContain("aria-label");
    }
  });

  it("checks checkout arithmetic, EDI order, and written rubric totals", () => {
    expect(checkoutAmount(1200, 80, 20, 100)).toBe(1200);
    expect(ediPurchaseOrderSteps).toEqual([
      "create", "map", "route", "receive-and-map", "acknowledge",
    ]);
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written)
      expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
