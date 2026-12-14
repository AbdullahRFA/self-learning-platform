"use client";

import { useEffect, useState } from "react";
import { recordSubtopicVisit } from "@/features/progress/actions";

export function LastVisited({ chapterSlug, subtopicSlug }: { chapterSlug: string; subtopicSlug: string }) {
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    recordSubtopicVisit({ chapterSlug, subtopicSlug }).then(() => {
      if (active) setFailed(false);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [attempt, chapterSlug, subtopicSlug]);
  if (!failed) return null;
  return (
    <p aria-live="polite" className="mt-3 text-sm text-[var(--danger)]">
      Resume position could not be saved. <button className="font-semibold underline" onClick={() => setAttempt((value) => value + 1)} type="button">Try again</button>
    </p>
  );
}
