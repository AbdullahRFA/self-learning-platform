export const EPSILON = "ε";

export interface Nfa {
  states: readonly string[];
  alphabet: readonly string[];
  start: string;
  accepting: readonly string[];
  transitions: Readonly<Record<string, Readonly<Record<string, readonly string[]>>>>;
}

export interface Dfa {
  states: readonly string[];
  alphabet: readonly string[];
  start: string;
  accepting: readonly string[];
  transitions: Readonly<Record<string, Readonly<Record<string, string>>>>;
}

export const sampleNfa: Nfa = {
  states: ["q0", "q1", "q2"],
  alphabet: ["a", "b"],
  start: "q0",
  accepting: ["q2"],
  transitions: {
    q0: { [EPSILON]: ["q1"] },
    q1: { a: ["q1"], b: ["q2"] },
    q2: {},
  },
};

export function epsilonClosure(nfa: Nfa, initial: readonly string[]): string[] {
  const closure = new Set(initial);
  const pending = [...initial];
  while (pending.length) {
    const state = pending.pop();
    if (!state) continue;
    for (const next of nfa.transitions[state]?.[EPSILON] ?? []) {
      if (!closure.has(next)) {
        closure.add(next);
        pending.push(next);
      }
    }
  }
  return [...closure].sort();
}

export function nfaStep(nfa: Nfa, current: readonly string[], symbol: string): string[] {
  const moved = current.flatMap((state) => nfa.transitions[state]?.[symbol] ?? []);
  return epsilonClosure(nfa, moved);
}

export function simulateNfa(nfa: Nfa, input: string): { trace: string[][]; accepted: boolean } {
  let current = epsilonClosure(nfa, [nfa.start]);
  const trace = [current];
  for (const symbol of input) {
    if (!nfa.alphabet.includes(symbol)) return { trace, accepted: false };
    current = nfaStep(nfa, current, symbol);
    trace.push(current);
  }
  return { trace, accepted: current.some((state) => nfa.accepting.includes(state)) };
}

export function subsetConstruction(nfa: Nfa): Dfa {
  const name = (states: readonly string[]) => states.length ? [...states].sort().join(",") : "∅";
  const startSet = epsilonClosure(nfa, [nfa.start]);
  const queue = [startSet];
  const seen = new Map<string, string[]>([[name(startSet), startSet]]);
  const transitions: Record<string, Record<string, string>> = {};
  while (queue.length) {
    const subset = queue.shift();
    if (!subset) continue;
    const source = name(subset);
    transitions[source] = {};
    for (const symbol of nfa.alphabet) {
      const destination = nfaStep(nfa, subset, symbol);
      const destinationName = name(destination);
      transitions[source][symbol] = destinationName;
      if (!seen.has(destinationName)) {
        seen.set(destinationName, destination);
        queue.push(destination);
      }
    }
  }
  const states = [...seen.keys()];
  return {
    states,
    alphabet: nfa.alphabet,
    start: name(startSet),
    accepting: states.filter((state) => (seen.get(state) ?? []).some((item) => nfa.accepting.includes(item))),
    transitions,
  };
}

export function minimizeDfa(dfa: Dfa): string[][] {
  let partitions = [
    dfa.accepting.filter((state) => dfa.states.includes(state)),
    dfa.states.filter((state) => !dfa.accepting.includes(state)),
  ].filter((group) => group.length > 0);
  let changed = true;
  while (changed) {
    changed = false;
    const groupOf = new Map<string, number>();
    partitions.forEach((group, index) => group.forEach((state) => groupOf.set(state, index)));
    const nextPartitions: string[][] = [];
    for (const group of partitions) {
      const buckets = new Map<string, string[]>();
      for (const state of group) {
        const signature = dfa.alphabet
          .map((symbol) => String(groupOf.get(dfa.transitions[state]?.[symbol] ?? "")))
          .join("|");
        const bucket = buckets.get(signature) ?? [];
        bucket.push(state);
        buckets.set(signature, bucket);
      }
      nextPartitions.push(...buckets.values());
      if (buckets.size > 1) changed = true;
    }
    partitions = nextPartitions;
  }
  return partitions;
}
