import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import { contentComplete, lessons, mcqs, written } from "./index";

const independentlyCheckedAnswers: Readonly<Record<string, string>> = {
  "22-mcq-001": "Preprocessor", "22-mcq-002": "Linker", "22-mcq-003": "Cross-compiler", "22-mcq-004": "Building a compiler for a language using that language, often through an earlier compiler", "22-mcq-005": "It can perform richer analysis and optimization across passes", "22-mcq-006": "Source → preprocessor → compiler → assembler → linker/loader", "22-mcq-007": "A single-pass compiler",
  "22-mcq-008": "δ: Q × Σ → Q", "22-mcq-009": "A set of zero, one, or several states", "22-mcq-010": "Consuming no input symbol", "22-mcq-011": "Subsets containing at least one accepting NFA state", "22-mcq-012": "All states reachable from the set using zero or more ε-moves", "22-mcq-013": "They are indistinguishable with respect to acceptance for every possible suffix", "22-mcq-014": "DFA and NFA recognize exactly the regular languages",
  "22-mcq-015": "S", "22-mcq-016": "A → aBC", "22-mcq-017": "The leftmost nonterminal", "22-mcq-018": "Two distinct parse trees", "22-mcq-019": "A → βA′; A′ → αA′ | ε", "22-mcq-020": "A → xA′; A′ → y | z", "22-mcq-021": "The generated terminal string (with ε contributing no character)",
  "22-mcq-022": "The actual character sequence matched as a token instance", "22-mcq-023": "Syntax analysis", "22-mcq-024": "Semantic analysis", "22-mcq-025": "t1 = b * c; t2 = a + t1; x = t2", "22-mcq-026": "Constant folding", "22-mcq-027": "Symbol table", "22-mcq-028": "Target-code generation",
};

describe("Compiler Design chapter", () => {
  it("registers all four exact syllabus topics with at least five MCQs each", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["22-1-compiler", "22-2-dfa-and-nfa", "22-3-context-free-grammar", "22-4-phases-of-a-compiler"]);
    expect(mcqs).toHaveLength(28);
    expect(new Set(mcqs.map((question) => question.id)).size).toBe(mcqs.length);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((question) => question.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.options[question.correctIndex]).toBe(independentlyCheckedAnswers[question.id]);
      expect(question.explanation).not.toHaveLength(0);
    }
  });

  it("renders all four study sections and a diagram for every lesson", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
      expect(html).toContain("Diagram:");
    }
  });

  it("includes balanced written rubrics with two 5-mark and two 10-mark questions", () => {
    expect(written.filter((question) => question.marks === 5)).toHaveLength(2);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) expect(question.rubric.reduce((total, row) => total + row.points, 0)).toBe(question.marks);
  });

  it("renders labelled, keyboard-operable shared visualizer controls", () => {
    const html = renderToStaticMarkup(createElement(VisualizerShell, { title: "Keyboard visualizer", steps: [{ description: "One", content: createElement("p", null, "One") }, { description: "Two", content: createElement("p", null, "Two") }] }));
    for (const control of ["Play", "Pause", "Step", "Reset", "Playback speed"]) expect(html).toContain(control);
  });
});
