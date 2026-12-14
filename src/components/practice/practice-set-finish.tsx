"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { logPracticeCompletion } from "@/features/practice/log-practice-action";

export function PracticeSetFinish({ chapterSlug, subtopicSlug, questionsAttempted, questionsCorrect, durationSeconds }: { chapterSlug: string; subtopicSlug: string; questionsAttempted: number; questionsCorrect: number; durationSeconds: number }) {
  const [state, setState] = useState<"ready" | "saving" | "saved" | "error">("ready");
  async function finish() {
    setState("saving");
    try { await logPracticeCompletion({ chapterSlug, subtopicSlug, questionsAttempted, questionsCorrect, durationSeconds }); setState("saved"); }
    catch { setState("error"); }
  }
  return <div><Button disabled={state === "saving" || state === "saved"} onClick={finish}>{state === "saving" ? "Saving…" : state === "saved" ? "Practice saved" : "Finish practice"}</Button>{state === "error" ? <p aria-live="polite" className="mt-2 text-sm text-[var(--danger)]">Could not save your practice. Try again.</p> : null}{state === "saved" ? <p aria-live="polite" className="mt-2 text-sm">Your practice session was saved.</p> : null}</div>;
}
