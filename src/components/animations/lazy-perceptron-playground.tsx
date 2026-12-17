"use client";

import dynamic from "next/dynamic";

const PerceptronPlayground = dynamic(
  () => import("./perceptron-playground").then((module) => module.PerceptronPlayground),
  { loading: () => <p aria-busy="true" className="rounded-xl border border-border p-4 text-sm text-muted">Loading perceptron playground…</p> },
);

export function LazyPerceptronPlayground() {
  return <PerceptronPlayground />;
}
