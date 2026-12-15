import { describe, expect, it } from "vitest";

import { calculateSubnet, crcRemainder, encodeHamming74, hammingSyndrome } from "./network-logic";

describe("IPv4 subnet calculations", () => {
  it("calculates network, broadcast, host range, and binary network", () => {
    expect(calculateSubnet("192.168.10.77", 26)).toEqual({
      network: "192.168.10.64", broadcast: "192.168.10.127",
      firstHost: "192.168.10.65", lastHost: "192.168.10.126",
      prefix: 26, hostBits: 6, totalAddresses: 64, usableHosts: 62,
      binaryNetwork: "11000000.10101000.00001010.01000000",
    });
  });
  it("handles /0, /31 point-to-point, /32 host route, and invalid input", () => {
    expect(calculateSubnet("10.1.2.3", 0).broadcast).toBe("255.255.255.255");
    expect(calculateSubnet("192.0.2.4", 31).usableHosts).toBe(2);
    expect(calculateSubnet("192.0.2.4", 32).usableHosts).toBe(1);
    expect(() => calculateSubnet("300.1.1.1", 24)).toThrow();
    expect(() => calculateSubnet("192.0.2.1", 33)).toThrow();
  });
});

describe("CRC and Hamming calculations", () => {
  it("computes the CRC remainder and zero remainder for the codeword", () => {
    expect(crcRemainder("1101", "1011")).toBe("001");
    expect(crcRemainder("1101001", "1011")).toBe("000");
  });
  it("encodes even-parity Hamming (7,4) and identifies a single-bit error", () => {
    const codeword = encodeHamming74("1011");
    expect(codeword).toBe("0110011");
    expect(hammingSyndrome(codeword)).toBe(0);
    expect(hammingSyndrome("0110001")).toBe(6);
  });
});
