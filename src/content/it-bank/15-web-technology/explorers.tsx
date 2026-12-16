"use client";

import { useState } from "react";

const flow = ["Browser builds request", "Server routes and processes it", "Server returns status, headers and body", "Browser renders or updates the page"];
export function RequestFlow() {
  const [step, setStep] = useState(0);
  return <div className="space-y-3 rounded-xl border border-border p-4"><p>Request–response sequence (use the controls to step through it).</p><ol className="list-decimal space-y-2 pl-6">{flow.map((item, i) => <li aria-current={i === step ? "step" : undefined} className={i === step ? "font-bold text-accent" : ""} key={item}>{item}</li>)}</ol><div className="flex gap-2"><button className="min-h-11 rounded-lg border border-border px-4" disabled={step === 0} onClick={() => setStep(step - 1)} type="button">Previous</button><button className="min-h-11 rounded-lg bg-accent px-4 text-white" disabled={step === flow.length - 1} onClick={() => setStep(step + 1)} type="button">Next</button></div><p aria-live="polite">Step {step + 1} of {flow.length}: {flow[step]}</p></div>;
}
export function BoxModelPlayground() {
  const [padding, setPadding] = useState(12); const [border, setBorder] = useState(3); const [margin, setMargin] = useState(10);
  const total = 120 + padding * 2 + border * 2 + margin * 2;
  return <div className="space-y-4 rounded-xl border border-border p-4"><p>Diagram: margin surrounds border, which surrounds padding, which surrounds content.</p><div aria-label={`Illustrated box model: total width ${total} pixels`} className="mx-auto max-w-full rounded-xl border-2 border-dashed border-accent p-2 text-center" style={{ width: `${Math.min(total, 360)}px` }}><span>Margin {margin}px</span><div className="mt-2 border-[3px] border-amber-500 p-2"><span>Border {border}px</span><div className="mt-2 bg-sky-100 p-2 text-slate-900"><span>Padding {padding}px</span><div className="mt-2 bg-white p-2">Content: 120px</div></div></div></div>{[["Padding", padding, setPadding], ["Border", border, setBorder], ["Margin", margin, setMargin]].map(([label, value, setter]) => <label className="grid grid-cols-[6rem_1fr_3rem] items-center gap-2" key={String(label)}>{label as string}<input aria-label={`${label} in pixels`} max="32" min="0" onChange={(e) => (setter as (value: number) => void)(Number(e.target.value))} type="range" value={value as number} /><output>{value as number}px</output></label>)}<p aria-live="polite">Total CSS width with content-box sizing: 120 + 2({padding} + {border} + {margin}) = {total}px.</p></div>;
}
export function EventFlow() {
  const [phase, setPhase] = useState(0); const names = ["Capture: window → target", "Target: event handler runs", "Bubble: target → window"];
  return <div className="space-y-3 rounded-xl border border-border p-4"><p>DOM event flow: capture ↓ → target → bubble ↑</p><ol className="list-decimal pl-6">{names.map((name, i) => <li className={phase === i ? "font-bold text-accent" : ""} key={name}>{name}</li>)}</ol><button className="min-h-11 rounded-lg bg-accent px-4 text-white" onClick={() => setPhase((phase + 1) % names.length)} type="button">Advance event</button><p aria-live="polite">Current phase: {names[phase]}</p></div>;
}
export function AjaxFlow() {
  const [step, setStep] = useState(0); const names = ["User action starts fetch()", "Browser sends HTTP request", "Server returns JSON response", "JavaScript parses data and updates selected UI"];
  return <div className="space-y-3 rounded-xl border border-border p-4"><p>AJAX sequence; no code is executed by this visualizer.</p><ol className="list-decimal pl-6">{names.map((name, i) => <li className={step === i ? "font-bold text-accent" : ""} key={name}>{name}</li>)}</ol><button className="min-h-11 rounded-lg bg-accent px-4 text-white" onClick={() => setStep((step + 1) % names.length)} type="button">Next request step</button><p aria-live="polite">{names[step]}</p></div>;
}
