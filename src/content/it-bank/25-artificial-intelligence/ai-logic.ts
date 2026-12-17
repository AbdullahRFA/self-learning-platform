export type GridNode = { x: number; y: number };

const key = ({ x, y }: GridNode) => `${x},${y}`;
const neighbors = ({ x, y }: GridNode): GridNode[] => [
  { x: x + 1, y },
  { x, y: y + 1 },
  { x: x - 1, y },
  { x, y: y - 1 },
];

export function gridSearch(
  start: GridNode,
  goal: GridNode,
  blocked: ReadonlySet<string>,
  mode: "bfs" | "dfs" | "astar",
) {
  const frontier = [start];
  const cameFrom = new Map<string, string | null>([[key(start), null]]);
  const cost = new Map<string, number>([[key(start), 0]]);
  const visited: string[] = [];
  while (frontier.length) {
    if (mode === "astar")
      frontier.sort(
        (a, b) =>
          cost.get(key(a))! +
          Math.abs(a.x - goal.x) +
          Math.abs(a.y - goal.y) -
          (cost.get(key(b))! + Math.abs(b.x - goal.x) + Math.abs(b.y - goal.y)),
      );
    const current = mode === "dfs" ? frontier.pop()! : frontier.shift()!;
    const currentKey = key(current);
    visited.push(currentKey);
    if (currentKey === key(goal)) break;
    for (const next of neighbors(current)) {
      const nextKey = key(next);
      if (
        next.x < 0 ||
        next.y < 0 ||
        next.x > 4 ||
        next.y > 4 ||
        blocked.has(nextKey)
      )
        continue;
      const nextCost = cost.get(currentKey)! + 1;
      if (
        cameFrom.has(nextKey) &&
        (mode !== "astar" || nextCost >= cost.get(nextKey)!)
      )
        continue;
      cameFrom.set(nextKey, currentKey);
      cost.set(nextKey, nextCost);
      if (!frontier.some((n) => key(n) === nextKey)) frontier.push(next);
    }
  }
  const path: string[] = [];
  let cursor: string | null = cameFrom.has(key(goal)) ? key(goal) : null;
  while (cursor) {
    path.unshift(cursor);
    cursor = cameFrom.get(cursor) ?? null;
  }
  return { visited, path, cost: cost.get(key(goal)) ?? null };
}

export function classificationMetrics(
  tp: number,
  fp: number,
  fn: number,
  tn: number,
) {
  const precision = tp + fp ? tp / (tp + fp) : 0;
  const recall = tp + fn ? tp / (tp + fn) : 0;
  return {
    precision,
    recall,
    f1:
      precision + recall ? (2 * precision * recall) / (precision + recall) : 0,
    tn,
  };
}

export function perceptronUpdate(
  weights: readonly number[],
  bias: number,
  inputs: readonly number[],
  target: number,
  rate: number,
) {
  const output =
    weights.reduce((sum, weight, i) => sum + weight * (inputs[i] ?? 0), bias) >=
    0
      ? 1
      : 0;
  const error = target - output;
  return {
    weights: weights.map(
      (weight, i) => weight + rate * error * (inputs[i] ?? 0),
    ),
    bias: bias + rate * error,
    output,
    error,
  };
}
