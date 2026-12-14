"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export interface SelfCheckQuestion { question: string; options: readonly string[]; correctIndex: number; hint: string; explanation: string }

export function SelfCheckMcq({ item }: { item: SelfCheckQuestion }) {
  const [selected, setSelected] = useState<number | null>(null); const [checked, setChecked] = useState(false);
  return <fieldset className="space-y-3"><legend className="font-semibold">{item.question}</legend>{item.options.map((option, index) => <label className="flex min-h-11 items-center gap-3 rounded-lg border border-border p-3" key={option}><input checked={selected === index} name="self-check" onChange={() => { setSelected(index); setChecked(false); }} type="radio" />{option}</label>)}<p className="text-sm text-muted">Hint: {item.hint}</p><Button disabled={selected === null} onClick={() => setChecked(true)}>Check answer</Button>{checked ? <p aria-live="polite">{selected === item.correctIndex ? "Correct. " : "Review this one. "}{item.explanation}</p> : null}</fieldset>;
}
