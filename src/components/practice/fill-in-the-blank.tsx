"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function FillInTheBlank({ prompt, answer, hint }: { prompt: string; answer: string; hint?: string }) {
  const [value, setValue] = useState(""); const [checked, setChecked] = useState(false);
  return <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); setChecked(true); }}><label className="block font-medium">{prompt}<input className="mt-2 min-h-11 w-full rounded-xl border border-border bg-surface px-3" onChange={(event) => { setValue(event.target.value); setChecked(false); }} value={value} /></label>{hint ? <p className="text-sm text-muted">Hint: {hint}</p> : null}<Button type="submit">Check answer</Button>{checked ? <p aria-live="polite">{value.trim().toLowerCase() === answer.trim().toLowerCase() ? "Correct." : `Not quite. Answer: ${answer}`}</p> : null}</form>;
}
