import { describe, expect, it } from "vitest";
import { bridgeAverageIdeal, parallelResistance, rmsSine, seriesResistance, voltageDivider } from "./calculations";

describe("circuit and waveform calculations", () => {
  it("calculates series and parallel resistances", () => {
    expect(seriesResistance([2, 4])).toBe(6);
    expect(parallelResistance([6, 3])).toBe(2);
  });
  it("rejects invalid parallel resistances", () => {
    expect(() => parallelResistance([])).toThrow(RangeError);
    expect(() => parallelResistance([2, 0])).toThrow(RangeError);
  });
  it("calculates voltage division", () => {
    expect(voltageDivider(12, [2, 4])).toEqual([4, 8]);
  });
  it("calculates sine RMS and ideal full-wave average independently", () => {
    expect(rmsSine(170)).toBeCloseTo(120.208, 2);
    expect(bridgeAverageIdeal(20)).toBeCloseTo(12.732, 2);
  });
});
