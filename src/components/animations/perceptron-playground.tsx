"use client";

import { useState } from "react";

export function PerceptronPlayground() {
  const [weight1, setWeight1] = useState(1);
  const [weight2, setWeight2] = useState(1);
  const [bias, setBias] = useState(-1);
  const [input1, setInput1] = useState(1);
  const [input2, setInput2] = useState(1);
  const z = weight1 * input1 + weight2 * input2 + bias;
  const output = z >= 0 ? 1 : 0;
  const controls = [
    ["Weight w₁", weight1, setWeight1],
    ["Weight w₂", weight2, setWeight2],
    ["Bias b", bias, setBias],
    ["Input x₁", input1, setInput1],
    ["Input x₂", input2, setInput2],
  ] as const;
  return (
    <section
      aria-label="Perceptron playground"
      className="rounded-2xl border border-border bg-surface p-5"
    >
      <h3 className="text-lg font-semibold">Perceptron playground</h3>
      <p className="my-2 text-sm text-muted">
        Adjust inputs, weights, and bias. The threshold activation returns 1
        when z ≥ 0.
      </p>
      <div className="grid gap-3 sm:grid-cols-2">
        {controls.map(([label, value, update]) => (
          <label key={label} className="grid gap-1 text-sm">
            {label}: {value.toFixed(1)}
            <input
              aria-label={label}
              className="w-full accent-current"
              type="range"
              min="-2"
              max="2"
              step="0.1"
              value={value}
              onChange={(event) => update(Number(event.target.value))}
            />
          </label>
        ))}
      </div>
      <output
        aria-live="polite"
        className="mt-4 block rounded-lg bg-surface-muted p-3"
      >
        z = {weight1.toFixed(1)}({input1.toFixed(1)}) + {weight2.toFixed(1)}(
        {input2.toFixed(1)}) + {bias.toFixed(1)} = {z.toFixed(2)}; output ={" "}
        {output}
      </output>
    </section>
  );
}
