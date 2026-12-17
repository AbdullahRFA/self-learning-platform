import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { syllabusRegistry } from "../syllabus-registry";
import { contentComplete, lessons, mcqs, written } from "./index";

const independentlyCheckedKeys = [
  "BACPS and BEFTN", "BD-RTGS", "BEFTN", "A financial messaging network",
  "A discontinued historical IDTP; IIPS is planned for 2027", "EMV chip", "Issuer",
  "A loaded stored balance", "It is sensitive authentication data and must not be stored after authorization",
  "ATM/acquirer → network or switch → issuer → response back", "Keys and transaction construction/signing",
  "Searching for a block-header hash meeting the target", "Digital signature",
  "Nodes validate spend rules and proof-of-work confirmations make rewriting accepted history costly",
  "A central bank's digital form of money", "Card-originated financial transaction message structures",
  "Which data elements are present", "DE 11", "Issuer/CBS",
  "Compares transaction records and settlement positions to find mismatches", "The bank",
  "To hand cash to the customer after successful account debit",
  "A useful authentication factor requiring privacy and fallback controls", "Bank's CBS",
  "Participating systems can transfer value under shared rules and connections",
];

describe("Chapter 29: ICT in Banking Sector", () => {
  it("registers all syllabus lessons and marks the chapter complete", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual([
      "29-1-introduction", "29-2-atm-card", "29-3-bitcoin", "29-4-switching-software", "29-5-agent-banking",
    ]);
    expect(syllabusRegistry.find((chapter) => chapter.slug === "29-ict-in-banking-sector")?.subtopics.map((topic) => topic.slug)).toEqual(Object.keys(lessons));
  });

  it("checks every MCQ answer against its independently reviewed key", () => {
    expect(mcqs).toHaveLength(25);
    expect(mcqs.map((item) => item.options[item.correctIndex])).toEqual(independentlyCheckedKeys);
    for (const slug of Object.keys(lessons)) {
      expect(mcqs.filter((item) => item.subtopicSlug === slug)).toHaveLength(5);
    }
    for (const item of mcqs) {
      expect(item.options).toHaveLength(4);
      expect(new Set(item.options).size).toBe(4);
      expect(item.correctIndex).toBeGreaterThanOrEqual(0);
      expect(item.correctIndex).toBeLessThan(item.options.length);
      expect(item.explanation.length).toBeGreaterThan(10);
    }
  });

  it("renders the four required lesson sections and accessible diagrams", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
      expect(html).toContain("<svg");
      expect(html).toContain("aria-label");
      expect(html).toContain("Loading visualizer");
    }
  });

  it("has two questions at each required mark value and balanced rubrics", () => {
    expect(written.filter((item) => item.marks === 5)).toHaveLength(2);
    expect(written.filter((item) => item.marks === 10)).toHaveLength(2);
    for (const item of written) expect(item.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(item.marks);
  });
});
