"use client";

import { useState } from "react";
import { Button } from "../../../components/ui/button";
import { minimizeDfa, sampleNfa, simulateNfa, subsetConstruction } from "./logic";

export function AutomatonSimulator() {
  const [input, setInput] = useState("aab");
  const [result, setResult] = useState(() => simulateNfa(sampleNfa, "aab"));
  const dfa = subsetConstruction(sampleNfa);
  const partitions = minimizeDfa(dfa);
  const run = () => setResult(simulateNfa(sampleNfa, input));
  return <section aria-label="DFA and NFA simulator" className="space-y-4 rounded-2xl border border-border bg-surface p-5">
    <p><strong>Example NFA for <code>a*b</code>:</strong> <code>→ q0 ─ε→ q1</code>; <code>q1 ─a→ q1</code>; <code>q1 ─b→ *q2</code>. From the ε-closure of the start, the machine tracks all reachable states.</p>
    <label className="grid gap-2 text-sm font-medium" htmlFor="automaton-input">Input over a and b
      <input id="automaton-input" className="min-h-11 rounded-lg border border-border bg-surface px-3" value={input} onChange={(event) => setInput(event.target.value)} />
    </label>
    <Button onClick={run}>Run NFA</Button>
    <div aria-live="polite" className="rounded-xl bg-surface-muted p-4 text-sm">
      <p>{result.accepted ? "Accepted" : "Rejected"}: state trace from left to right</p>
      <ol className="mt-2 flex flex-wrap gap-2">{result.trace.map((states, index) => <li className="rounded-md border border-border px-2 py-1" key={index}>After {index === 0 ? "ε-closure" : input[index - 1]}: &#123;{states.join(", ") || "∅"}&#125;</li>)}</ol>
    </div>
    <div className="grid gap-3 md:grid-cols-2">
      <div className="rounded-xl border border-border p-3"><h4 className="font-semibold">Subset construction</h4><p className="text-sm text-muted">Each DFA state is a set of NFA states.</p><ul className="mt-2 list-inside list-disc text-sm">{dfa.states.map((state) => <li key={state}>&#123;{state === "∅" ? "" : state.split(",").join(", ")}&#125;{dfa.accepting.includes(state) ? " (accepting)" : ""}</li>)}</ul></div>
      <div className="rounded-xl border border-border p-3"><h4 className="font-semibold">DFA minimization</h4><p className="text-sm text-muted">Equivalent states are grouped by partition refinement.</p><ul className="mt-2 list-inside list-disc text-sm">{partitions.map((group) => <li key={group.join("|")}>&#123;{group.join(", ")}&#125;</li>)}</ul></div>
    </div>
  </section>;
}
