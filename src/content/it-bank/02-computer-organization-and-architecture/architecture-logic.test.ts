import { describe, expect, it } from "vitest";

import {
  indexedAddress,
  pipelineClockPeriod,
  pipelineMetrics,
  relativeAddress,
} from "./architecture-logic";

describe("computer architecture calculations", () => {
  it("calculates indexed and signed relative effective addresses", () => {
    expect(indexedAddress(400, 24)).toBe(424);
    expect(relativeAddress(1000, -16)).toBe(984);
  });

  it("calculates ideal pipeline performance with fill and drain cycles", () => {
    expect(pipelineMetrics(5, 20)).toEqual({
      pipelineCycles: 24,
      serialCycles: 100,
      speedup: 100 / 24,
      efficiency: 20 / 24,
    });
    expect(pipelineMetrics(4, 12).speedup).toBe(3.2);
  });

  it("uses the slowest stage plus the stated latch overhead", () => {
    expect(pipelineClockPeriod([5, 8, 6, 4], 1)).toBe(9);
    expect(() => pipelineMetrics(0, 4)).toThrow(RangeError);
    expect(() => pipelineClockPeriod([], 1)).toThrow(RangeError);
  });
});
