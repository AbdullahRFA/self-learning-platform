"use client";

import { useEffect, useState } from "react";
import { getChapterProgress, setChapterCompletion } from "@/features/progress/actions";

export function ChapterCompletion({ chapterSlug, compact = false }: { chapterSlug: string; compact?: boolean }) {
  const [completed, setCompleted] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    getChapterProgress(chapterSlug).then((result) => {
      if (active) setCompleted(result.completed);
    }).catch(() => {
      if (active) setError(true);
    }).finally(() => {
      if (active) setLoaded(true);
    });
    return () => { active = false; };
  }, [chapterSlug]);

  async function toggle() {
    const previous = completed;
    const next = !previous;
    setCompleted(next);
    setPending(true);
    setError(false);
    try {
      await setChapterCompletion({ chapterSlug, completed: next });
    } catch {
      setCompleted(previous);
      setError(true);
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <button
        aria-pressed={completed}
        className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-semibold transition focus-visible:outline-offset-4 disabled:opacity-60 ${completed ? "border-accent bg-accent/10 text-accent" : "border-border hover:bg-surface-muted"}`}
        disabled={!loaded || pending}
        onClick={toggle}
        type="button"
      >
        {!loaded ? "Loading progress…" : pending ? "Saving…" : completed ? "✓ Completed · Mark incomplete" : compact ? "Mark chapter complete" : "Mark complete"}
      </button>
      {error ? <p aria-live="polite" className="mt-2 text-sm text-[var(--danger)]">Progress could not be saved. Try again.</p> : null}
    </div>
  );
}
