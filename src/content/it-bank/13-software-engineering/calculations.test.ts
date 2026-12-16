import { describe, expect, it } from "vitest";
import { boundaryValues, cyclomaticComplexity } from "./calculations";

describe("software engineering calculations", () => {
  it("calculates cyclomatic complexity for a connected graph", () => {
    expect(cyclomaticComplexity(8, 7, 1)).toBe(3);
    expect(cyclomaticComplexity(12, 10, 1)).toBe(4);
  });

  it("returns values immediately around both accepted range boundaries", () => {
    expect(boundaryValues(10, 50)).toEqual([9, 10, 11, 49, 50, 51]);
  });

  it("rejects invalid graph counts and ranges", () => {
    expect(() => cyclomaticComplexity(2.5, 2, 1)).toThrow();
    expect(() => boundaryValues(50, 10)).toThrow();
  });
});
