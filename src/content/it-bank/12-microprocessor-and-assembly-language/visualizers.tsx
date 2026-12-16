"use client";

import { useState } from "react";
import { physicalAddress, traceSteps } from "./calculations";

export function AddressCalculator() {
  const [segment, setSegment] = useState("1234");
  const [offset, setOffset] = useState("5678");
  const [error, setError] = useState("");
  const [address, setAddress] = useState<number | null>(null);
  function calculate() {
    try {
      if (!/^[\da-f]{1,4}$/i.test(segment) || !/^[\da-f]{1,4}$/i.test(offset)) throw new Error("Enter each value as 1–4 hexadecimal digits.");
      setAddress(physicalAddress(Number.parseInt(segment, 16), Number.parseInt(offset, 16)));
      setError("");
    } catch (cause) {
      setAddress(null);
      setError(cause instanceof Error ? cause.message : "Invalid address.");
    }
  }
  return <section aria-labelledby="address-calculator-title" className="space-y-3 rounded-xl border border-border p-4">
    <h3 className="font-semibold" id="address-calculator-title">8086 segment:offset calculator</h3>
    <p>Physical address = (segment × 10H + offset) modulo 1,00000H.</p>
    <div className="grid gap-3 sm:grid-cols-2"><label className="space-y-1">Segment (hex)<input aria-label="Segment hexadecimal value" className="block min-h-11 w-full rounded-md border border-border bg-background px-3" maxLength={4} onChange={(event) => setSegment(event.target.value)} value={segment}/></label><label className="space-y-1">Offset (hex)<input aria-label="Offset hexadecimal value" className="block min-h-11 w-full rounded-md border border-border bg-background px-3" maxLength={4} onChange={(event) => setOffset(event.target.value)} value={offset}/></label></div>
    <button className="min-h-11 rounded-md bg-primary px-4 text-primary-foreground" onClick={calculate} type="button">Calculate</button>
    <p aria-live="polite">{error || (address === null ? "Example: 1234:5678 → 179B8H" : `Physical address: ${address.toString(16).toUpperCase().padStart(5, "0")}H (${address})`)}</p>
  </section>;
}

export function RegisterTrace() {
  const [step, setStep] = useState(0);
  const current = traceSteps[step]!;
  return <section aria-labelledby="trace-title" className="space-y-3 rounded-xl border border-border p-4">
    <h3 className="font-semibold" id="trace-title">8086 register and flag trace</h3>
    <div aria-label="Execution sequence: instruction, register update, flag update" className="grid gap-2 sm:grid-cols-3" role="img"><div className="rounded-lg bg-muted p-3"><strong>Instruction</strong><p>{current.instruction}</p></div><div className="rounded-lg bg-muted p-3"><strong>Registers</strong><p>AX = {current.state.ax.toString(16).toUpperCase().padStart(4, "0")}H</p><p>BX = {current.state.bx.toString(16).toUpperCase().padStart(4, "0")}H</p></div><div className="rounded-lg bg-muted p-3"><strong>Flags after step</strong><p>CF = {current.state.cf}; ZF = {current.state.zf}</p></div></div>
    <p aria-live="polite">Step {step + 1} of {traceSteps.length}: {current.instruction}</p>
    <div className="flex gap-2"><button className="min-h-11 rounded-md border border-border px-4" disabled={step === 0} onClick={() => setStep((value) => Math.max(0, value - 1))} type="button">Previous</button><button className="min-h-11 rounded-md bg-primary px-4 text-primary-foreground" disabled={step === traceSteps.length - 1} onClick={() => setStep((value) => Math.min(traceSteps.length - 1, value + 1))} type="button">Next</button></div>
    <p className="text-sm text-muted">INC updates OF, SF, ZF, AF and PF, but leaves CF unchanged.</p>
  </section>;
}
