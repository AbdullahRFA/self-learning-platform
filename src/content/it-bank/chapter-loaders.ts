import "server-only";

import type { ComponentType } from "react";

import type { ChapterSlug } from "./syllabus-registry";

export interface ChapterContent {
  lessons: Readonly<Record<string, ComponentType>>;
}

export type ChapterLoader = () => Promise<ChapterContent>;

export const chapterLoaders: Partial<Record<ChapterSlug, ChapterLoader>> = {
  "03-c-programming": () => import("./03-c-programming"),
  "05-data-structure-and-algorithm": () =>
    import("./05-data-structure-and-algorithm"),
  "06-database-management-system": () =>
    import("./06-database-management-system"),
  "07-data-communication-and-networking": () =>
    import("./07-data-communication-and-networking"),
  "09-operating-system": () => import("./09-operating-system"),
};
