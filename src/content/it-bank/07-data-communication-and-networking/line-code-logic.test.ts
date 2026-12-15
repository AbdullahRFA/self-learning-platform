import { describe, expect, it } from "vitest";

import { encodeLineCode } from "./line-code-logic";

describe("line coding waveform levels", () => {
  it("maps NRZ-L bits to polar levels", () => {
    expect(encodeLineCode("1010", "nrz-l")).toEqual([-1, 1, -1, 1]);
  });

  it("toggles NRZ-I at the start of each one bit", () => {
    expect(encodeLineCode("1011", "nrz-i")).toEqual([-1, -1, 1, -1]);
  });

  it("gives each Manchester bit a mid-bit transition", () => {
    expect(encodeLineCode("10", "manchester")).toEqual([1, -1, -1, 1]);
  });

  it("alternates AMI polarity for successive one bits", () => {
    expect(encodeLineCode("10110", "ami")).toEqual([1, 0, -1, 1, 0]);
  });
});
