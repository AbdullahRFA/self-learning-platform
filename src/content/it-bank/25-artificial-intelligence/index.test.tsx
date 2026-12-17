import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  classificationMetrics,
  gridSearch,
  perceptronUpdate,
} from "./ai-logic";
import { contentComplete, lessons, mcqs, written } from "./index";

const expected = [
  "BFS",
  "Smallest accumulated g(n)",
  "Never overestimates remaining cost",
  "h(n)",
  "Search order only, never result",
  "Overfit",
  "0.8",
  "Σwᵢxᵢ+b",
  "ReLU",
  "Sum to one",
  "Gradients",
  "Negative gradient",
  "Local spatial filters and shared weights",
  "Attention",
  "Text",
  "Human-like performance under test conditions",
  "Store facts and relations",
  "Deriving conclusions",
  "Semantic understanding",
  "Understanding and generating language",
  "Sensors",
  "Sensor",
  "Model-based reflex",
  "Desirability of outcomes",
  "Dynamic",
  "Each decision episode is independent",
  "Action and current state fix the next state",
];

describe("Artificial intelligence chapter", () => {
  it("registers every lesson and independently checked MCQ key", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual([
      "25-1-artificial-intelligence",
      "25-2-neural-network",
      "25-3-turing-test",
      "25-4-agent-and-environment",
    ]);
    expect(mcqs).toHaveLength(27);
    expect(mcqs.map((q) => q.options[q.correctIndex])).toEqual(expected);
    for (const slug of Object.keys(lessons))
      expect(
        mcqs.filter((q) => q.subtopicSlug === slug).length,
      ).toBeGreaterThanOrEqual(5);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.explanation.length).toBeGreaterThan(10);
    }
  });
  it("renders four lesson sections with an accessible diagram", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of [
        "Concept",
        "Visualize",
        "Worked Examples",
        "Practice",
      ])
        expect(html).toContain(heading);
      expect(html).toContain("<svg");
    }
  });
  it("checks grid paths, classification metrics, and a perceptron update", () => {
    const blocked = new Set(["1,0", "1,1"]);
    for (const mode of ["bfs", "dfs", "astar"] as const) {
      const result = gridSearch({ x: 0, y: 0 }, { x: 2, y: 0 }, blocked, mode);
      expect(result.path[0]).toBe("0,0");
      expect(result.path.at(-1)).toBe("2,0");
      expect(result.cost).toBe(result.path.length - 1);
      if (mode !== "dfs") expect(result.cost).toBe(6);
      else expect(result.cost).toBeGreaterThanOrEqual(6);
    }
    expect(classificationMetrics(36, 4, 9, 51)).toEqual({
      precision: 0.9,
      recall: 0.8,
      f1: expect.closeTo(0.8470588235),
      tn: 51,
    });
    expect(perceptronUpdate([0.2, -0.1], 0, [1, 1], 0, 0.5)).toEqual({
      weights: [-0.3, -0.6],
      bias: -0.5,
      output: 1,
      error: -1,
    });
  });
  it("has two 5-mark and two 10-mark written questions with balanced rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written)
      expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
