"use client";

import { useEffect } from "react";
import { recordSubtopicVisit } from "@/features/progress/actions";

export function LastVisited({ chapterSlug, subtopicSlug }: { chapterSlug: string; subtopicSlug: string }) {
  useEffect(() => {
    void recordSubtopicVisit({ chapterSlug, subtopicSlug }).catch(() => undefined);
  }, [chapterSlug, subtopicSlug]);
  return null;
}
