export type LineCodeScheme = "nrz-l" | "nrz-i" | "manchester" | "ami";

export function encodeLineCode(bits: string, scheme: LineCodeScheme): number[] {
  const levels: number[] = [];
  let previous = 1;
  let amiPolarity = 1;

  for (const bit of bits) {
    if (scheme === "nrz-l") {
      levels.push(bit === "1" ? -1 : 1);
    } else if (scheme === "nrz-i") {
      if (bit === "1") previous *= -1;
      levels.push(previous);
    } else if (scheme === "manchester") {
      levels.push(...(bit === "1" ? [1, -1] : [-1, 1]));
    } else if (bit === "1") {
      levels.push(amiPolarity);
      amiPolarity *= -1;
    } else {
      levels.push(0);
    }
  }

  return levels;
}
