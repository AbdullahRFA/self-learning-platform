"use client";

import dynamic from "next/dynamic";
import type { VisualizerStep } from "./visualizer-shell";

export const LazyVisualizer = dynamic(() => import("./visualizer-shell").then((module) => module.VisualizerShell), {
  loading: () => <p aria-busy="true" className="rounded-xl border border-border p-4 text-sm text-muted">Loading visualizer…</p>,
});

export type { VisualizerStep };
