export function convertRadix(
  input: string,
  from: number,
  to: number,
): { decimal: number; integer: string; steps: string[] } {
  if (![2, 8, 10, 16].includes(from) || ![2, 8, 10, 16].includes(to))
    throw new Error("Use radix 2, 8, 10, or 16.");
  const parts = input.trim().toUpperCase().split(".");
  if (parts.length > 2 || !parts[0] || !/^[0-9A-F]+$/.test(parts.join("")))
    throw new Error("Enter a valid non-negative number.");
  const digit = (char: string) => parseInt(char, 16);
  if ([...parts.join("")].some((char) => digit(char) >= from))
    throw new Error(`A digit is not valid in base ${from}.`);
  const whole = [...parts[0]!].reduce(
    (sum, char) => sum * from + digit(char),
    0,
  );
  const fraction = parts[1]
    ? [...parts[1]].reduce(
        (sum, char, index) => sum + digit(char) / from ** (index + 1),
        0,
      )
    : 0;
  const decimal = whole + fraction;
  const integer = decimal.toString(to).toUpperCase();
  const steps = [...parts[0]!].map(
    (char, index) => `${char} × ${from}^${parts[0]!.length - index - 1}`,
  );
  if (parts[1])
    steps.push(
      `Fraction: ${[...parts[1]].map((char, index) => `${char} × ${from}^-${index + 1}`).join(" + ")}`,
    );
  return { decimal, integer, steps };
}

export function binaryToGray(binary: string): string {
  if (!/^[01]+$/.test(binary)) throw new Error("Enter binary digits only.");
  return (
    binary[0]! +
    [...binary.slice(1)]
      .map((bit, index) => String(Number(binary[index] !== bit)))
      .join("")
  );
}

export function simplifyBooleanExample(a: boolean, b: boolean): boolean {
  return (a && b) || (a && !b);
}

export function groupKMapMinterms(
  minterms: readonly number[],
  dontCares: readonly number[] = [],
): number[][] {
  const available = new Set([...minterms, ...dontCares]);
  const groups: number[][] = [];
  for (let mask = 15; mask >= 1; mask--) {
    for (let base = 0; base < 16; base++) {
      if ((base & mask) !== 0) continue;
      const group = Array.from({ length: 16 }, (_, term) => term).filter(
        (term) => (term & ~mask) === base,
      );
      if (
        group.length > 1 &&
        group.every((term) => available.has(term)) &&
        group.some((term) => minterms.includes(term))
      )
        groups.push(group);
    }
  }
  return groups.sort((left, right) => right.length - left.length);
}

export function fullAdder(a: number, b: number, carryIn: number) {
  if (![a, b, carryIn].every((bit) => bit === 0 || bit === 1))
    throw new Error("Adder inputs must be bits.");
  const total = a + b + carryIn;
  return { sum: total % 2, carry: Math.floor(total / 2) };
}

export function nextFlipFlopState(
  kind: "D" | "T" | "JK",
  q: number,
  first: number,
  second: number,
): number {
  if (![q, first, second].every((bit) => bit === 0 || bit === 1))
    throw new Error("Flip-flop values must be bits.");
  if (kind === "D") return first;
  if (kind === "T") return q ^ first;
  if (first === 0 && second === 0) return q;
  if (first === 0 && second === 1) return 0;
  if (first === 1 && second === 0) return 1;
  return 1 - q;
}

export function shiftBits(bits: readonly number[], serialInput: number): number[] {
  if (bits.length === 0 || ![...bits, serialInput].every((bit) => bit === 0 || bit === 1))
    throw new Error("Provide a non-empty register of bits.");
  return [serialInput, ...bits.slice(0, -1)];
}

export function requiredFlipFlops(modulus: number): number {
  if (!Number.isInteger(modulus) || modulus < 1)
    throw new Error("Modulus must be a positive integer.");
  return Math.ceil(Math.log2(modulus));
}
