export function indexedAddress(base: number, index: number): number {
  return base + index;
}

export function relativeAddress(pcBase: number, displacement: number): number {
  return pcBase + displacement;
}

export function pipelineMetrics(stages: number, instructions: number) {
  if (!Number.isInteger(stages) || stages < 1) {
    throw new RangeError("Stages must be a positive integer.");
  }
  if (!Number.isInteger(instructions) || instructions < 1) {
    throw new RangeError("Instructions must be a positive integer.");
  }
  const pipelineCycles = stages + instructions - 1;
  const serialCycles = stages * instructions;
  const speedup = serialCycles / pipelineCycles;
  return {
    pipelineCycles,
    serialCycles,
    speedup,
    efficiency: speedup / stages,
  };
}

export function pipelineClockPeriod(
  stageDelays: readonly number[],
  latchOverhead: number,
): number {
  if (stageDelays.length === 0 || stageDelays.some((delay) => delay < 0)) {
    throw new RangeError("Provide non-negative delays for at least one stage.");
  }
  if (latchOverhead < 0) {
    throw new RangeError("Latch overhead cannot be negative.");
  }
  return Math.max(...stageDelays) + latchOverhead;
}
