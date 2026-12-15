export interface Ipv4Subnet {
  network: string;
  broadcast: string;
  firstHost: string;
  lastHost: string;
  prefix: number;
  hostBits: number;
  totalAddresses: number;
  usableHosts: number;
  binaryNetwork: string;
}

function ipv4ToNumber(address: string): number {
  const octets = address.split(".").map(Number);
  if (octets.length !== 4 || octets.some((part) => !Number.isInteger(part) || part < 0 || part > 255)) {
    throw new Error("Enter a valid dotted-decimal IPv4 address.");
  }
  return octets.reduce((value, octet) => value * 256 + octet, 0);
}

function numberToIpv4(value: number): string {
  return [24, 16, 8, 0].map((shift) => String((value >>> shift) & 255)).join(".");
}

export function calculateSubnet(address: string, prefix: number): Ipv4Subnet {
  const ip = ipv4ToNumber(address);
  if (!Number.isInteger(prefix) || prefix < 0 || prefix > 32) throw new Error("Prefix must be between /0 and /32.");
  const mask = prefix === 0 ? 0 : (0xffffffff << (32 - prefix)) >>> 0;
  const networkValue = (ip & mask) >>> 0;
  const totalAddresses = 2 ** (32 - prefix);
  const broadcastValue = networkValue + totalAddresses - 1;
  const hostBits = 32 - prefix;
  const usableHosts = prefix >= 31 ? (prefix === 31 ? 2 : 1) : Math.max(totalAddresses - 2, 0);
  return {
    network: numberToIpv4(networkValue),
    broadcast: numberToIpv4(broadcastValue),
    firstHost: prefix >= 31 ? numberToIpv4(networkValue) : numberToIpv4(networkValue + 1),
    lastHost: prefix >= 31 ? numberToIpv4(broadcastValue) : numberToIpv4(broadcastValue - 1),
    prefix,
    hostBits,
    totalAddresses,
    usableHosts,
    binaryNetwork: [24, 16, 8, 0].map((shift) => ((networkValue >>> shift) & 255).toString(2).padStart(8, "0")).join("."),
  };
}

export function crcRemainder(data: string, polynomial: string): string {
  if (!/^[01]+$/.test(data) || !/^[01]{2,}$/.test(polynomial) || polynomial[0] !== "1") {
    throw new Error("Data and a leading-one binary polynomial are required.");
  }
  const work = (data + "0".repeat(polynomial.length - 1)).split("").map(Number);
  const divisor = polynomial.split("").map(Number);
  for (let start = 0; start <= work.length - divisor.length; start += 1) {
    if (work[start] === 1) divisor.forEach((bit, offset) => { work[start + offset] = work[start + offset]! ^ bit; });
  }
  return work.slice(-(polynomial.length - 1)).join("");
}

export function encodeHamming74(data: string): string {
  if (!/^[01]{4}$/.test(data)) throw new Error("Hamming (7,4) requires exactly four data bits.");
  const bits = Array(8).fill(0) as number[];
  const [d1, d2, d3, d4] = data.split("").map(Number);
  bits[3] = d1!;
  bits[5] = d2!;
  bits[6] = d3!;
  bits[7] = d4!;
  bits[1] = bits[3]! ^ bits[5]! ^ bits[7]!;
  bits[2] = bits[3]! ^ bits[6]! ^ bits[7]!;
  bits[4] = bits[5]! ^ bits[6]! ^ bits[7]!;
  return bits.slice(1).join("");
}

export function hammingSyndrome(code: string): number {
  if (!/^[01]{7}$/.test(code)) throw new Error("A Hamming (7,4) word must contain seven bits.");
  const bits = [0, ...code.split("").map(Number)];
  return (bits[1]! ^ bits[3]! ^ bits[5]! ^ bits[7]!) |
    ((bits[2]! ^ bits[3]! ^ bits[6]! ^ bits[7]!) << 1) |
    ((bits[4]! ^ bits[5]! ^ bits[6]! ^ bits[7]!) << 2);
}
