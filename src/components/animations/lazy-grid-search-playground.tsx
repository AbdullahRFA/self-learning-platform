"use client";

import dynamic from "next/dynamic";

const GridSearchPlayground = dynamic(
  () => import("./grid-search-playground").then((module) => module.GridSearchPlayground),
  { loading: () => <p aria-busy="true" className="rounded-xl border border-border p-4 text-sm text-muted">Loading search playground…</p> },
);

export function LazyGridSearchPlayground() {
  return <GridSearchPlayground />;
}
