export function precisionRecall(truePositive: number, falsePositive: number, falseNegative: number) {
  if ([truePositive, falsePositive, falseNegative].some((value) => !Number.isFinite(value) || value < 0)) {
    throw new RangeError("Counts must be finite and non-negative.");
  }
  const precisionDenominator = truePositive + falsePositive;
  const recallDenominator = truePositive + falseNegative;
  return {
    precision: precisionDenominator === 0 ? null : truePositive / precisionDenominator,
    recall: recallDenominator === 0 ? null : truePositive / recallDenominator,
  };
}

export function merkleRoot<T>(leaves: readonly T[], hashPair: (left: T, right: T) => T): T {
  if (leaves.length === 0) throw new RangeError("A Merkle tree requires at least one leaf.");
  let level = [...leaves];
  while (level.length > 1) {
    const parents: T[] = [];
    for (let i = 0; i < level.length; i += 2) {
      const left = level[i];
      if (left === undefined) throw new Error("Unexpected empty Merkle level.");
      const right = level[i + 1] ?? left;
      parents.push(hashPair(left, right));
    }
    level = parents;
  }
  const root = level[0];
  if (root === undefined) throw new Error("Unexpected empty Merkle root.");
  return root;
}
