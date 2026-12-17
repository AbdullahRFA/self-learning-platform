import { describe, expect, it } from "vitest";
import { annualDowntimeMinutes, replicationLagSeconds } from "./logic";

describe("data-center calculations", () => {
  it("computes the representative Tier III downtime", () => {
    expect(annualDowntimeMinutes(99.982)).toBeCloseTo(94.608, 8);
  });
  it("computes replica lag and clamps a caught-up replica to zero", () => {
    expect(replicationLagSeconds(100, 90)).toBe(10);
    expect(replicationLagSeconds(90, 100)).toBe(0);
  });
  it("rejects availability outside its defined range", () => {
    expect(() => annualDowntimeMinutes(101)).toThrow(RangeError);
  });
});
