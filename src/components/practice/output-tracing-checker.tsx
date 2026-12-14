"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function OutputTracingChecker({ prompt, expectedOutput }: { prompt: string; expectedOutput: string }) {
  const [output, setOutput] = useState(""); const [result, setResult] = useState<boolean | null>(null);
  return <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); setResult(output.trim() === expectedOutput.trim()); }}><p className="font-medium">{prompt}</p><label className="block">Your output<textarea className="mt-2 min-h-24 w-full rounded-xl border border-border bg-surface p-3 font-mono" onChange={(event) => { setOutput(event.target.value); setResult(null); }} value={output} /></label><Button type="submit">Check output</Button>{result !== null ? <p aria-live="polite">{result ? "Output matches." : "Output does not match yet."}</p> : null}</form>;
}
