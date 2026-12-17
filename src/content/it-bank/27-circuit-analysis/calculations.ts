export function seriesResistance(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

export function parallelResistance(values: number[]): number {
  if (values.length === 0 || values.some((value) => value <= 0)) throw new RangeError("Resistances must be positive");
  return 1 / values.reduce((sum, value) => sum + 1 / value, 0);
}

export function voltageDivider(sourceVoltage: number, resistances: number[]): number[] {
  const total = seriesResistance(resistances);
  if (total <= 0) throw new RangeError("Total resistance must be positive");
  return resistances.map((resistance) => sourceVoltage * resistance / total);
}

export function rmsSine(peakVoltage: number): number {
  return peakVoltage / Math.sqrt(2);
}

export function bridgeAverageIdeal(peakVoltage: number): number {
  return 2 * peakVoltage / Math.PI;
}
