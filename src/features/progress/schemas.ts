import { z } from "zod";

export const chapterSlugSchema = z.string().regex(/^\d{2}-[a-z0-9-]+$/);
export const subtopicVisitSchema = z.object({
  chapterSlug: chapterSlugSchema,
  subtopicSlug: z.string().regex(/^\d+-\d+-[a-z0-9-]+$/),
});
export const chapterCompletionSchema = z.object({
  chapterSlug: chapterSlugSchema,
  completed: z.boolean(),
});
