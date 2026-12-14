"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function NumericStepChecker({ steps }: { steps: readonly { prompt: string; answer: number; tolerance?: number; hint?: string }[] }) {
  const [values, setValues] = useState<string[]>(steps.map(() => "")); const [checked, setChecked] = useState(false);
  return <form className="space-y-5" onSubmit={(event) => { event.preventDefault(); setChecked(true); }}>{steps.map((step, index) => { const value = Number(values[index]); const correct = Number.isFinite(value) && Math.abs(value - step.answer) <= (step.tolerance ?? 0); return <div key={`${index}-${step.prompt}`}><label className="block font-medium">Step {index + 1}: {step.prompt}<input aria-label={`Step ${index + 1} answer`} className="mt-2 min-h-11 w-full rounded-xl border border-border bg-surface px-3" inputMode="decimal" onChange={(event) => { setValues((current) => current.map((entry, i) => i === index ? event.target.value : entry)); setChecked(false); }} value={values[index]} /></label>{step.hint ? <p className="mt-1 text-sm text-muted">Hint: {step.hint}</p> : null}{checked ? <p aria-live="polite">{correct ? "Correct." : `Review this step. Expected ${step.answer}.`}</p> : null}</div>; })}<Button type="submit">Check steps</Button></form>;
}
