"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import { Button } from "../ui/button";

export interface VisualizerStep { description: string; content: ReactNode }

export function VisualizerShell({ title, steps }: { title: string; steps: readonly VisualizerStep[] }) {
  const titleId = useId();
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    if (!playing || steps.length < 2) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % steps.length), 1200 / speed);
    return () => window.clearInterval(timer);
  }, [playing, speed, steps.length]);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => { setReducedMotion(query.matches); if (query.matches) setPlaying(false); };
    stop(); query.addEventListener("change", stop);
    return () => query.removeEventListener("change", stop);
  }, []);
  const current = steps[index];
  return <section aria-label={title} aria-labelledby={titleId} className="rounded-2xl border border-border bg-surface p-5"><h3 className="text-lg font-semibold" id={titleId}>{title}</h3><div aria-live="polite" className="my-5 min-h-24 rounded-xl bg-surface-muted p-4">{current?.content}</div><p aria-live="polite" className="min-h-12 text-sm text-muted">Step {steps.length ? index + 1 : 0} of {steps.length}: {current?.description ?? "No steps are available."}</p><div className="mt-4 flex flex-wrap items-center gap-2"><Button onClick={() => setPlaying(true)} disabled={playing || reducedMotion || steps.length < 2}>Play</Button><Button variant="secondary" onClick={() => setPlaying(false)} disabled={!playing}>Pause</Button><Button variant="secondary" onClick={() => { setPlaying(false); setIndex((value) => Math.min(value + 1, steps.length - 1)); }} disabled={index >= steps.length - 1}>Step</Button><Button variant="secondary" onClick={() => { setPlaying(false); setIndex(0); }}>Reset</Button><label className="ml-auto flex items-center gap-2 text-sm">Speed<select aria-label="Playback speed" className="rounded-lg border border-border bg-surface px-2 py-1" onChange={(event) => setSpeed(Number(event.target.value))} value={speed}><option value={0.5}>0.5×</option><option value={1}>1×</option><option value={2}>2×</option></select></label></div>{reducedMotion ? <p className="mt-2 text-sm text-muted">Automatic playback is disabled by your reduced motion setting. Use Step to continue.</p> : null}</section>;
}
