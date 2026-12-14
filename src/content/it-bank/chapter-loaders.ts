import type { ChapterSlug } from "./syllabus-registry";

export type ChapterLoader = () => Promise<unknown>;

export const chapterLoaders = {
  // Chapter modules are added alongside their lesson content.
} satisfies Partial<Record<ChapterSlug, ChapterLoader>>;
