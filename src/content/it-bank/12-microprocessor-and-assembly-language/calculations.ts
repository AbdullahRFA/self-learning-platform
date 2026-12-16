export function physicalAddress(segment: number, offset: number): number {
  if (!Number.isInteger(segment) || segment < 0 || segment > 0xffff) {
    throw new RangeError("Segment must be a 16-bit unsigned value.");
  }
  if (!Number.isInteger(offset) || offset < 0 || offset > 0xffff) {
    throw new RangeError("Offset must be a 16-bit unsigned value.");
  }
  return ((segment << 4) + offset) & 0xfffff;
}

export interface TraceState {
  ax: number;
  bx: number;
  cf: number;
  zf: number;
}

export const traceSteps: readonly { instruction: string; state: TraceState }[] = [
  { instruction: "MOV AL, 0FFH", state: { ax: 0x00ff, bx: 0, cf: 0, zf: 0 } },
  { instruction: "MOV BL, 01H", state: { ax: 0x00ff, bx: 1, cf: 0, zf: 0 } },
  { instruction: "ADD AL, BL", state: { ax: 0x0000, bx: 1, cf: 1, zf: 1 } },
  { instruction: "INC AH", state: { ax: 0x0100, bx: 1, cf: 1, zf: 0 } },
];
