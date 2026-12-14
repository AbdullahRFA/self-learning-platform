export interface WeightedEdge { from: string; to: string; weight: number }

export function breadthFirstTrace(adjacency: Readonly<Record<string, readonly string[]>>, start: string) {
  const queue = [start];
  const visited = new Set([start]);
  const trace: { queue: string[]; visited: string[] }[] = [];
  while (queue.length) {
    const vertex = queue.shift()!;
    for (const neighbor of adjacency[vertex] ?? []) {
      if (!visited.has(neighbor)) { visited.add(neighbor); queue.push(neighbor); }
    }
    trace.push({ queue: [...queue], visited: [...visited] });
  }
  return trace;
}

export function kruskal(vertices: readonly string[], edges: readonly WeightedEdge[]) {
  const parent = new Map(vertices.map((vertex) => [vertex, vertex]));
  const find = (vertex: string): string => {
    const p = parent.get(vertex);
    if (p === undefined) throw new Error(`Unknown vertex: ${vertex}`);
    if (p !== vertex) parent.set(vertex, find(p));
    return parent.get(vertex)!;
  };
  const selected: WeightedEdge[] = [];
  const trace: { edge: WeightedEdge; accepted: boolean; cost: number }[] = [];
  let cost = 0;
  for (const edge of [...edges].sort((a, b) => a.weight - b.weight)) {
    if (selected.length === Math.max(0, vertices.length - 1)) break;
    const accepted = find(edge.from) !== find(edge.to);
    if (accepted) { parent.set(find(edge.from), find(edge.to)); selected.push(edge); cost += edge.weight; }
    trace.push({ edge, accepted, cost });
  }
  return { selected, trace, cost };
}

export function insertionSortTrace(input: readonly number[]) {
  const values = [...input];
  const trace = [values.join(", ")];
  for (let i = 1; i < values.length; i++) {
    const value = values[i]!;
    let j = i - 1;
    while (j >= 0 && values[j]! > value) { values[j + 1] = values[j]!; j--; }
    values[j + 1] = value;
    trace.push(values.join(", "));
  }
  return trace;
}

export function binarySearchTrace(values: readonly number[], target: number) {
  let low = 0; let high = values.length - 1;
  const trace: { low: number; mid: number; high: number; found: boolean }[] = [];
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const found = values[mid] === target;
    trace.push({ low, mid, high, found });
    if (found) break;
    if (values[mid]! < target) low = mid + 1; else high = mid - 1;
  }
  return trace;
}

function convertToPostfix(tokens: readonly string[], exponentRightAssociative: boolean) {
  const output: string[] = []; const stack: string[] = [];
  const precedence: Record<string, number> = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3 };
  for (const token of tokens) {
    if (/^[A-Za-z0-9]+$/.test(token)) output.push(token);
    else if (token === "(") stack.push(token);
    else if (token === ")") {
      while (stack.length && stack.at(-1) !== "(") output.push(stack.pop()!);
      if (stack.pop() !== "(") throw new Error("Mismatched parentheses");
    } else if (token in precedence) {
      while (stack.length && stack.at(-1) !== "(" && ((precedence[stack.at(-1)!] ?? 0) > precedence[token]! || ((precedence[stack.at(-1)!] ?? 0) === precedence[token]! && (exponentRightAssociative ? token !== "^" : token === "^")))) output.push(stack.pop()!);
      stack.push(token);
    } else throw new Error(`Invalid token: ${token}`);
  }
  while (stack.length) {
    const operator = stack.pop()!;
    if (operator === "(") throw new Error("Mismatched parentheses");
    output.push(operator);
  }
  return output;
}

export function infixToPostfix(tokens: readonly string[]) {
  return convertToPostfix(tokens, true);
}

export function infixToPrefix(tokens: readonly string[]) {
  const reversed = [...tokens].reverse().map((token) => token === "(" ? ")" : token === ")" ? "(" : token);
  return convertToPostfix(reversed, false).reverse();
}

export function evaluatePostfix(tokens: readonly string[]) {
  const stack: number[] = [];
  for (const token of tokens) {
    if (/^-?\d+(?:\.\d+)?$/.test(token)) stack.push(Number(token));
    else {
      const right = stack.pop(); const left = stack.pop();
      if (left === undefined || right === undefined) throw new Error("Malformed postfix expression");
      const result = token === "+" ? left + right : token === "-" ? left - right : token === "*" ? left * right : token === "/" ? left / right : NaN;
      if (!Number.isFinite(result)) throw new Error("Unsupported operator or invalid arithmetic");
      stack.push(result);
    }
  }
  if (stack.length !== 1) throw new Error("Malformed postfix expression");
  return stack[0]!;
}
