"use client";

import { useState } from "react";
import { parallelResistance, seriesResistance, voltageDivider } from "./calculations";

export function CircuitCalculator() {
  const [a, setA] = useState(100);
  const [b, setB] = useState(200);
  const [mode, setMode] = useState("series");
  const result = mode === "series" ? seriesResistance([a, b]) : parallelResistance([a, b]);
  const division = voltageDivider(12, [a, b]);
  return <fieldset className="grid gap-3 rounded-xl border border-border p-4">
    <legend className="px-1 font-semibold">Resistor calculator</legend>
    <label>R₁ (Ω) <input className="ml-2 w-24 rounded border border-border bg-background p-1" type="number" min="1" value={a} onChange={(event) => setA(Math.max(1, Number(event.target.value)))} /></label>
    <label>R₂ (Ω) <input className="ml-2 w-24 rounded border border-border bg-background p-1" type="number" min="1" value={b} onChange={(event) => setB(Math.max(1, Number(event.target.value)))} /></label>
    <label>Combination <select className="ml-2 rounded border border-border bg-background p-1" value={mode} onChange={(event) => setMode(event.target.value)}><option value="series">Series</option><option value="parallel">Parallel</option></select></label>
    <p aria-live="polite">Equivalent resistance: <strong>{result.toFixed(2)} Ω</strong>. At 12 V in series, the drops are {(division[0] ?? 0).toFixed(2)} V and {(division[1] ?? 0).toFixed(2)} V.</p>
  </fieldset>;
}
