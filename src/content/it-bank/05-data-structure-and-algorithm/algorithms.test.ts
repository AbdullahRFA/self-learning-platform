import { describe, expect, it } from "vitest";
import { breadthFirstTrace, binarySearchTrace, evaluatePostfix, infixToPostfix, infixToPrefix, insertionSortTrace, kruskal } from "./algorithms";

describe("chapter visualizer algorithms", () => {
  it("traces BFS queue discovery by layers", () => {
    const trace = breadthFirstTrace({ A: ["B", "C"], B: ["D"], C: [], D: [] }, "A");
    expect(trace).toHaveLength(4);
    expect(trace[0]?.visited).toEqual(["A", "B", "C"]);
    expect(trace[3]?.visited).toEqual(["A", "B", "C", "D"]);
    expect(trace[0]?.queue).toEqual(["B", "C"]);
  });

  it("builds a minimum spanning tree and rejects a cycle", () => {
    const result = kruskal(["A", "B", "C", "D"], [{ from: "A", to: "B", weight: 1 }, { from: "B", to: "C", weight: 2 }, { from: "A", to: "C", weight: 3 }, { from: "C", to: "D", weight: 4 }]);
    expect(result.cost).toBe(7);
    expect(result.selected).toHaveLength(3);
    expect(result.trace.map((step) => step.accepted)).toEqual([true, true, false, true]);
  });

  it("returns the binary-search midpoint trace", () => {
    expect(binarySearchTrace([3, 8, 12, 17, 24, 31, 42], 24).map(({ mid }) => mid)).toEqual([3, 5, 4]);
  });

  it("sorts by insertion passes", () => {
    expect(insertionSortTrace([5, 2, 4, 1])).toEqual(["5, 2, 4, 1", "2, 5, 4, 1", "2, 4, 5, 1", "1, 2, 4, 5"]);
  });

  it("converts infix with precedence and right-associative exponentiation", () => {
    expect(infixToPostfix(["(", "A", "+", "B", ")", "*", "C"])).toEqual(["A", "B", "+", "C", "*"]);
    expect(infixToPrefix(["(", "A", "+", "B", ")", "*", "C"])).toEqual(["*", "+", "A", "B", "C"]);
    expect(infixToPostfix(["A", "^", "B", "^", "C"])).toEqual(["A", "B", "C", "^", "^"]);
    expect(infixToPrefix(["A", "^", "B", "^", "C"])).toEqual(["^", "A", "^", "B", "C"]);
  });

  it("evaluates postfix with operand order preserved", () => {
    expect(evaluatePostfix(["5", "1", "2", "+", "4", "*", "+"])).toBe(17);
    expect(evaluatePostfix(["8", "3", "-"])).toBe(5);
  });
});
