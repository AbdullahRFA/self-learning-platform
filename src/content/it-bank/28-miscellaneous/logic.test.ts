import { describe, expect, it } from "vitest";
import { merkleRoot, precisionRecall } from "./logic";

const pair = (left: string, right: string) => `H(${left}|${right})`;

describe("Chapter 28 calculations", () => {
  it("computes precision and recall from the worked example", () => {
    expect(precisionRecall(15, 10, 5)).toEqual({ precision: 0.6, recall: 0.75 });
  });
  it("returns null for undefined zero-denominator metrics", () => {
    expect(precisionRecall(0, 0, 0)).toEqual({ precision: null, recall: null });
  });
  it("builds a four-leaf Merkle root bottom-up", () => {
    expect(merkleRoot(["A", "B", "C", "D"], pair)).toBe("H(H(A|B)|H(C|D))");
  });
  it("duplicates an unpaired final leaf at a level", () => {
    expect(merkleRoot(["A", "B", "C"], pair)).toBe("H(H(A|B)|H(C|C))");
  });
  it("rejects an empty tree and invalid counts", () => {
    expect(() => merkleRoot([], pair)).toThrow(RangeError);
    expect(() => precisionRecall(-1, 0, 0)).toThrow(RangeError);
  });
});
