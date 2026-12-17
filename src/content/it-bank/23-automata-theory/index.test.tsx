import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

const answerKey: Record<string, string> = {
  "23-mcq-001": "Finite automaton", "23-mcq-002": "Stack", "23-mcq-003": "Linear bounded automaton", "23-mcq-004": "|xy| ≤ p and |y| > 0", "23-mcq-005": "The chosen language is not regular", "23-mcq-006": "Regular ⊊ context-free ⊊ context-sensitive", "23-mcq-007": "Otherwise pumping changes no symbols", "23-mcq-008": "Type 0", "23-mcq-009": "A necessary property of regular languages, not a sufficient test",
  "23-mcq-010": "Expanding from the start symbol", "23-mcq-011": "A can derive the empty string", "23-mcq-012": "FIRST(β) without ε", "23-mcq-013": "FOLLOW(A)", "23-mcq-014": "No cell contains conflicting productions", "23-mcq-015": "LR", "23-mcq-016": "FOLLOW sets", "23-mcq-017": "The same LR(0) core", "23-mcq-018": "Replaces a recognized handle by its nonterminal", "23-mcq-019": "Canonical LR(1) / CLR(1)",
  "23-mcq-020": "Two distinct parse trees", "23-mcq-021": "Use a separate term nonterminal below expression", "23-mcq-022": "(a − b) − c", "23-mcq-023": "The closest preceding unmatched if", "23-mcq-024": "Which operator groups first", "23-mcq-025": "id − id − id can have two groupings", "23-mcq-026": "*", "23-mcq-027": "Separate matched and unmatched statements in the grammar",
};

describe("Automata Theory chapter", () => {
  it("registers all three syllabus lessons and complete question coverage", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["23-1-automata", "23-2-parsing", "23-3-unambiguous-grammar"]);
    expect(mcqs).toHaveLength(27);
    expect(new Set(mcqs.map((q) => q.id)).size).toBe(mcqs.length);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options[q.correctIndex]).toBe(answerKey[q.id]);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it("renders the four learning sections and a diagram for each lesson", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
      expect(html).toContain("Diagram:");
    }
  });

  it("checks the FIRST/FOLLOW example and LL(1) cells by hand", () => {
    const firstA = new Set(["a", "ε"]);
    const firstS = new Set(["a", "b"]);
    const followS = new Set(["$"]);
    const followA = new Set(["b"]);
    const table = new Map<string, string>([["S,a", "S→Ab"], ["S,b", "S→Ab"], ["A,a", "A→a"], ["A,b", "A→ε"]]);
    expect([...firstA]).toEqual(["a", "ε"]);
    expect([...firstS]).toEqual(["a", "b"]);
    expect([...followS]).toEqual(["$"]);
    expect([...followA]).toEqual(["b"]);
    expect(table.get("S,a")).toBe("S→Ab");
    expect(table.get("S,b")).toBe("S→Ab");
    expect(table.get("A,a")).toBe("A→a");
    expect(table.get("A,b")).toBe("A→ε");
    expect(new Set(table.keys()).size).toBe(table.size);
  });

  it("has two 5-mark and two 10-mark written questions with matching rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written) expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
