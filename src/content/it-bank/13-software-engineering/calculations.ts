export function cyclomaticComplexity(
  edges: number,
  nodes: number,
  components: number,
): number {
  if (
    ![edges, nodes, components].every(Number.isInteger) ||
    edges < 0 ||
    nodes < 0 ||
    components < 1
  ) {
    throw new Error(
      "Graph counts must be non-negative integers with at least one component.",
    );
  }
  return edges - nodes + 2 * components;
}

export function boundaryValues(minimum: number, maximum: number): number[] {
  if (
    !Number.isFinite(minimum) ||
    !Number.isFinite(maximum) ||
    minimum >= maximum
  ) {
    throw new Error(
      "The minimum must be finite and less than the finite maximum.",
    );
  }
  return [minimum - 1, minimum, minimum + 1, maximum - 1, maximum, maximum + 1];
}
