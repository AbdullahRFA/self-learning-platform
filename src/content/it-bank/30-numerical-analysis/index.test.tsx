import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { syllabusRegistry } from "../syllabus-registry";
import { contentComplete, lessons, mcqs, written } from "./index";

const reviewedAnswers = [
  "A sign change across a continuous function's interval", "The midpoint of the current bracket", "The interval width halves each iteration",
  "It uses the secant through endpoint function values", "A sign-changing bracket", "The same endpoint may remain fixed for many steps",
  "A tangent line at the current estimate", "xₙ − f(xₙ)/f′(xₙ)", "A zero or near-zero derivative",
  "A polynomial through distinct data points, even if x spacing varies", "The values of the polynomial at the listed x coordinates",
  "Equally spaced x values and a target near the start of the table", "u = (x − x₀)/h", "Near the end of an equally spaced table", "u = (x − xₙ)/h",
  "The area under each adjacent pair is approximated by a trapezoid", "Any positive number of equal subintervals", "Even",
  "1, 4, 2, 4, …, 1", "A cubic fit over each group of three subintervals", "A multiple of three",
  "1, 3, 3, 2, 3, 3, 2, …, 1", "Use h = (b−a)/n and verify the method's interval restriction",
  "Carry guard digits; round only the final answer", "Estimate a value within the range of known data",
];

describe("Chapter 30: Numerical Analysis", () => {
  it("registers the syllabus topic and marks the chapter complete", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["30-1-common-numerical-methods"]);
    expect(syllabusRegistry.find((chapter) => chapter.slug === "30-numerical-analysis")?.subtopics.map((topic) => topic.slug)).toEqual(Object.keys(lessons));
  });
  it("has 25 independently reviewed single-answer MCQs", () => {
    expect(mcqs).toHaveLength(25);
    expect(mcqs.map((item) => item.options[item.correctIndex])).toEqual(reviewedAnswers);
    for (const item of mcqs) {
      expect(item.options).toHaveLength(4);
      expect(new Set(item.options).size).toBe(4);
      expect(item.explanation.length).toBeGreaterThan(10);
    }
  });
  it("renders all four study sections and accessible diagrams", () => {
    const html = renderToStaticMarkup(createElement(Object.values(lessons)[0]!));
    for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
    expect(html).toContain("<svg");
    expect(html).toContain("aria-label");
    expect(html).toContain("Loading visualizer");
  });
  it("has two questions at each required mark value and balanced rubrics", () => {
    expect(written.filter((item) => item.marks === 5)).toHaveLength(2);
    expect(written.filter((item) => item.marks === 10)).toHaveLength(2);
    for (const item of written) expect(item.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(item.marks);
  });
});
