import { describe, expect, it } from "vitest";
import { evaluateProposition, truthTable } from "./logic";

describe("propositional truth-table evaluator", () => {
  it("implements every connective for all input rows", () => {
    const cases = [
      { p: true, q: true, not: false, and: true, or: true, xor: false, implies: true, iff: true },
      { p: true, q: false, not: false, and: false, or: true, xor: true, implies: false, iff: false },
      { p: false, q: true, not: true, and: false, or: true, xor: true, implies: true, iff: false },
      { p: false, q: false, not: true, and: false, or: false, xor: false, implies: true, iff: true },
    ];
    for (const row of cases) {
      const values = { p: row.p, q: row.q, r: false };
      expect(evaluateProposition("!p", values)).toBe(row.not);
      expect(evaluateProposition("p & q", values)).toBe(row.and);
      expect(evaluateProposition("p | q", values)).toBe(row.or);
      expect(evaluateProposition("p ^ q", values)).toBe(row.xor);
      expect(evaluateProposition("p -> q", values)).toBe(row.implies);
      expect(evaluateProposition("p <-> q", values)).toBe(row.iff);
    }
  });

  it("respects parentheses, precedence and implication association", () => {
    expect(evaluateProposition("!p | q & r", { p: true, q: true, r: false })).toBe(false);
    expect(evaluateProposition("p -> q -> r", { p: true, q: false, r: false })).toBe(true);
    expect(evaluateProposition("(p | q) & r", { p: false, q: true, r: true })).toBe(true);
  });

  it("produces complete tables and detects invalid expressions without eval", () => {
    expect(truthTable("(p -> q) <-> (!q -> !p)").map((row) => row.result)).toEqual([true, true, true, true]);
    expect(truthTable("p & !p").map((row) => row.result)).toEqual([false, false]);
    expect(truthTable("p | q")).toHaveLength(4);
    expect(() => evaluateProposition("p && q", { p: true, q: true, r: false })).toThrow();
    expect(() => evaluateProposition("p &", { p: true, q: true, r: false })).toThrow();
    expect(() => evaluateProposition("p) | q", { p: true, q: true, r: false })).toThrow();
  });
});
