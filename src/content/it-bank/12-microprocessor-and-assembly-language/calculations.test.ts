import { describe, expect, it } from "vitest";
import { physicalAddress, traceSteps } from "./calculations";

describe("8086 address arithmetic and instruction trace", () => {
  it("calculates segment:offset addresses in hexadecimal examples", () => {
    expect(physicalAddress(0x1234, 0x5678)).toBe(0x179b8);
    expect(physicalAddress(0x2a00, 0x1234)).toBe(0x2b234);
  });

  it("uses the 8086 20-bit physical address bus", () => {
    expect(physicalAddress(0xffff, 0xffff)).toBe(0x0ffef);
    expect(() => physicalAddress(-1, 0)).toThrow(RangeError);
    expect(() => physicalAddress(0, 0x10000)).toThrow(RangeError);
  });

  it("models ADD carry/zero and INC preserving carry", () => {
    expect(traceSteps[2]?.state).toEqual({ ax: 0, bx: 1, cf: 1, zf: 1 });
    expect(traceSteps[3]?.state).toEqual({ ax: 0x100, bx: 1, cf: 1, zf: 0 });
  });
});
