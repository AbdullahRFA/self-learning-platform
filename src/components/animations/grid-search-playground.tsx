"use client";

import { useState } from "react";
import { gridSearch } from "../../content/it-bank/25-artificial-intelligence/ai-logic";

const blocked = new Set(["1,0", "1,1"]);
const start = { x: 0, y: 0 };
const goal = { x: 2, y: 0 };

export function GridSearchPlayground() {
  const [mode, setMode] = useState<"bfs" | "dfs" | "astar">("astar");
  const result = gridSearch(start, goal, blocked, mode);
  const labels = { bfs: "Breadth-first", dfs: "Depth-first", astar: "A*" };
  return (
    <section
      aria-label="Grid search playground"
      className="rounded-2xl border border-border bg-surface p-5"
    >
      <h3 className="text-lg font-semibold">Compare grid search</h3>
      <p className="my-2 text-sm text-muted">
        Choose an algorithm. Dark squares are blocked; green cells show its
        route.
      </p>
      <div
        className="mb-4 flex flex-wrap gap-2"
        role="group"
        aria-label="Search algorithm"
      >
        {(Object.keys(labels) as Array<keyof typeof labels>).map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={mode === option}
            onClick={() => setMode(option)}
            className="min-h-11 rounded-lg border border-border px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
          >
            {labels[option]}
          </button>
        ))}
      </div>
      <div
        className="grid w-full max-w-xs grid-cols-5 gap-1"
        role="img"
        aria-label={`${labels[mode]} visited ${result.visited.length} cells and found a route of ${result.cost} steps`}
      >
        {Array.from({ length: 25 }, (_, index) => {
          const x = index % 5;
          const y = Math.floor(index / 5);
          const cell = `${x},${y}`;
          const path = result.path.includes(cell);
          const visited = result.visited.includes(cell);
          return (
            <div
              key={cell}
              aria-hidden="true"
              className={`grid aspect-square place-items-center rounded border border-border text-sm ${blocked.has(cell) ? "bg-muted text-background" : path ? "bg-emerald-500 text-white" : visited ? "bg-blue-200 text-slate-900 dark:bg-blue-900 dark:text-white" : "bg-background"}`}
            >
              {cell === "0,0"
                ? "S"
                : cell === "2,0"
                  ? "G"
                  : blocked.has(cell)
                    ? "■"
                    : path
                      ? "●"
                      : visited
                        ? "·"
                        : ""}
            </div>
          );
        })}
      </div>
      <p aria-live="polite" className="mt-3 text-sm">
        {labels[mode]}: {result.visited.length} cells visited; route cost{" "}
        {result.cost}.
      </p>
    </section>
  );
}
