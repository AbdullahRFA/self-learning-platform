import { describe, expect, it } from "vitest";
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
});
