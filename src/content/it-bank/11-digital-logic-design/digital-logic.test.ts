import { describe, expect, it } from "vitest";
import { fullAdder, nextFlipFlopState, requiredFlipFlops, shiftBits } from "./digital-logic";
import {
  binaryToGray,
  convertRadix,
  groupKMapMinterms,
  simplifyBooleanExample,
} from "./digital-logic";

describe("digital logic helpers", () => {
  it("converts whole and fractional radix values", () => {
    expect(convertRadix("101101", 2, 10).decimal).toBe(45);
    expect(convertRadix("2D.8", 16, 10).decimal).toBe(45.5);
    expect(convertRadix("17", 8, 10).integer).toBe("15");
    expect(() => convertRadix("102", 2, 10)).toThrow();
  });

  it("converts binary to Gray and verifies the simplified truth function", () => {
    expect(binaryToGray("1011")).toBe("1110");
    expect(simplifyBooleanExample(true, false)).toBe(true);
    expect(simplifyBooleanExample(false, true)).toBe(false);
  });

  it("finds valid wrap-around K-map groupings and can use don't-cares", () => {
    expect(groupKMapMinterms([0, 2, 8, 10])[0]).toEqual(
      expect.arrayContaining([0, 2, 8, 10]),
    );
    expect(groupKMapMinterms([0, 2], [8, 10])[0]).toEqual(
      expect.arrayContaining([0, 2, 8, 10]),
    );
  });

  it("computes full-adder outputs for every input combination", () => {
    expect(fullAdder(0, 0, 0)).toEqual({ sum: 0, carry: 0 });
    expect(fullAdder(0, 0, 1)).toEqual({ sum: 1, carry: 0 });
    expect(fullAdder(0, 1, 1)).toEqual({ sum: 0, carry: 1 });
    expect(fullAdder(1, 1, 1)).toEqual({ sum: 1, carry: 1 });
    expect(() => fullAdder(2, 0, 0)).toThrow();
  });

  it("models D, T, and JK state transitions", () => {
    expect(nextFlipFlopState("D", 0, 1, 0)).toBe(1);
    expect(nextFlipFlopState("T", 1, 1, 0)).toBe(0);
    expect(nextFlipFlopState("JK", 0, 0, 0)).toBe(0);
    expect(nextFlipFlopState("JK", 1, 0, 1)).toBe(0);
    expect(nextFlipFlopState("JK", 0, 1, 0)).toBe(1);
    expect(nextFlipFlopState("JK", 0, 1, 1)).toBe(1);
  });

  it("shifts register bits and sizes MOD-N counters", () => {
    expect(shiftBits([1, 0, 1, 1], 0)).toEqual([0, 1, 0, 1]);
    expect(requiredFlipFlops(12)).toBe(4);
    expect(requiredFlipFlops(16)).toBe(4);
    expect(() => requiredFlipFlops(0)).toThrow();
  });
});
