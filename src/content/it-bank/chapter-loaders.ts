import "server-only";

import type { ComponentType } from "react";

import type { ChapterSlug } from "./syllabus-registry";

export interface ChapterContent {
  lessons: Readonly<Record<string, ComponentType>>;
}

export type ChapterLoader = () => Promise<ChapterContent>;

export const chapterLoaders: Partial<Record<ChapterSlug, ChapterLoader>> = {
  // Chapter modules are added alongside their lesson content.
};
