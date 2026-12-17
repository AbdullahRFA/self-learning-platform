import { describe, expect, it } from "vitest";
import { bisection, falsePosition, lagrange, newtonBackward, newtonForward, newtonRaphson, simpsonOneThird, simpsonThreeEighths, trapezoidal } from "./numerical-methods";

const f = (x: number) => x * x - 2;

describe("numerical methods", () => {
  it("converges with bracketing root-finding methods and rejects invalid brackets", () => {
    expect(bisection(f, 1, 2, 1e-6).at(-1)?.x).toBeCloseTo(Math.sqrt(2), 5);
    expect(falsePosition(f, 1, 2, 1e-6).at(-1)?.x).toBeCloseTo(Math.sqrt(2), 5);
    expect(() => bisection(f, 2, 3)).toThrow(/opposite endpoint signs/);
    expect(() => falsePosition(f, 2, 3)).toThrow(/opposite endpoint signs/);
  });
  it("converges by Newton updates and guards a zero derivative", () => {
    const rows = newtonRaphson(f, (x) => 2 * x, 1.5, 1e-6);
    expect(rows.at(-1)?.x).toBeCloseTo(Math.sqrt(2), 5);
    expect(() => newtonRaphson(f, () => 0, 1.5)).toThrow(/Derivative is zero/);
  });
  it("interpolates with Lagrange and both equally spaced difference forms", () => {
    const points = [{ x: 0, y: 1 }, { x: 1, y: 2 }, { x: 2, y: 5 }];
    expect(lagrange(points, 1.5)).toBeCloseTo(3.25, 10);
    expect(newtonForward(points, 1.5)).toBeCloseTo(3.25, 10);
    expect(newtonBackward(points, 1.5)).toBeCloseTo(3.25, 10);
    expect(() => newtonForward([{ x: 0, y: 0 }, { x: 2, y: 4 }, { x: 3, y: 9 }], 1)).toThrow(/equally spaced/);
  });
  it("integrates sample ordinates and enforces Simpson interval counts", () => {
    const samples = [0, 1, 4, 9, 16];
    expect(trapezoidal(samples, 1)).toBe(22);
    expect(simpsonOneThird(samples, 1)).toBeCloseTo(64 / 3, 12);
    expect(simpsonThreeEighths(samples.slice(0, 4), 1)).toBe(9);
    expect(() => simpsonOneThird([0, 1, 4, 9], 1)).toThrow(/even number/);
    expect(() => simpsonThreeEighths(samples, 1)).toThrow(/divisible by three/);
  });
});
