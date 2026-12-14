import { readdir } from "node:fs/promises";
import { resolve } from "node:path";

import { syllabusRegistry } from "../src/content/it-bank/syllabus-registry";
import { mcqSchema, writtenQuestionSchema } from "../src/features/practice/schemas";

interface ChapterBank {
  contentComplete: boolean;
  lessons: Readonly<Record<string, unknown>>;
  mcqs: unknown[];
  written: unknown[];
}

const root = resolve("src/content/it-bank");
const errors: string[] = [];
const seenIds = new Set<string>();
const registry = new Map<string, (typeof syllabusRegistry)[number]>(syllabusRegistry.map((chapter) => [chapter.slug, chapter]));
async function main() {
const directories = await readdir(root, { withFileTypes: true });
for (const directory of directories.filter((entry) => entry.isDirectory() && /^\d{2}-/.test(entry.name))) {
  const chapterSlug = directory.name;
  const chapter = registry.get(chapterSlug);
  if (!chapter) { errors.push(`${chapterSlug}: no matching registry chapter.`); continue; }
  const file = resolve(root, chapterSlug, "index.ts");
  let bank: ChapterBank;
  try {
    const loaded = await import(file) as Partial<ChapterBank>;
    if (typeof loaded.contentComplete !== "boolean" || !loaded.lessons || !Array.isArray(loaded.mcqs) || !Array.isArray(loaded.written)) {
      errors.push(`${chapterSlug}: index.ts must export contentComplete, lessons, mcqs and written.`);
      continue;
    }
    bank = loaded as ChapterBank;
  } catch (error) {
    errors.push(`${chapterSlug}: could not load index.ts (${error instanceof Error ? error.message : "unknown error"}).`);
    continue;
  }
  const finishedTopics = new Set(Object.keys(bank.lessons));
  const chapterPrefix = `${String(chapter.number).padStart(2, "0")}-`;
  const topicCounts = new Map<string, number>();
  let fiveMark = 0; let tenMark = 0;

  for (const raw of bank.mcqs) {
    const parsed = mcqSchema.safeParse(raw);
    if (!parsed.success) { errors.push(`${chapterSlug}: invalid MCQ: ${parsed.error.issues.map((issue) => issue.message).join("; ")}`); continue; }
    const item = parsed.data;
    if (!item.id.startsWith(`${chapterPrefix}mcq-`)) errors.push(`${chapterSlug}: MCQ ID ${item.id} has the wrong chapter prefix.`);
    if (!chapter.subtopics.some((topic) => topic.slug === item.subtopicSlug)) errors.push(`${chapterSlug}: MCQ ${item.id} references unknown sub-topic ${item.subtopicSlug}.`);
    if (seenIds.has(item.id)) errors.push(`Duplicate content ID: ${item.id}.`);
    seenIds.add(item.id);
    topicCounts.set(item.subtopicSlug, (topicCounts.get(item.subtopicSlug) ?? 0) + 1);
  }
  for (const raw of bank.written) {
    const parsed = writtenQuestionSchema.safeParse(raw);
    if (!parsed.success) { errors.push(`${chapterSlug}: invalid written question: ${parsed.error.issues.map((issue) => issue.message).join("; ")}`); continue; }
    const item = parsed.data;
    if (!item.id.startsWith(`${chapterPrefix}wr-`)) errors.push(`${chapterSlug}: written ID ${item.id} has the wrong chapter prefix.`);
    if (!chapter.subtopics.some((topic) => topic.slug === item.subtopicSlug)) errors.push(`${chapterSlug}: written question ${item.id} references unknown sub-topic ${item.subtopicSlug}.`);
    if (seenIds.has(item.id)) errors.push(`Duplicate content ID: ${item.id}.`);
    seenIds.add(item.id);
    if (item.marks === 5) fiveMark++; else tenMark++;
  }

  for (const slug of finishedTopics) {
    if (!chapter.subtopics.some((topic) => topic.slug === slug)) errors.push(`${chapterSlug}: lesson references unknown sub-topic ${slug}.`);
    const count = topicCounts.get(slug) ?? 0;
    if (count < 5) errors.push(`${chapterSlug}: completed sub-topic ${slug} has ${count} MCQs; at least 5 required.`);
  }
  if (bank.contentComplete) {
    const minimum = Math.max(25, chapter.subtopics.length * 5);
    if (finishedTopics.size !== chapter.subtopics.length || chapter.subtopics.some((topic) => !finishedTopics.has(topic.slug))) errors.push(`${chapterSlug}: contentComplete requires a lesson for every registry sub-topic.`);
    if (bank.mcqs.length < minimum) errors.push(`${chapterSlug}: contentComplete needs at least ${minimum} MCQs; found ${bank.mcqs.length}.`);
    if (bank.written.length < 4 || fiveMark < 2 || tenMark < 2) errors.push(`${chapterSlug}: contentComplete needs at least two 5-mark and two 10-mark written questions.`);
  }
}

if (errors.length) {
  console.error(errors.map((error) => `Content check failed: ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Content check passed: ${syllabusRegistry.length} chapters, ${syllabusRegistry.reduce((sum, chapter) => sum + chapter.subtopics.length, 0)} sub-topics; all chapter banks valid.`);
}
}

void main().catch((error: unknown) => {
  console.error(`Content check failed: ${error instanceof Error ? error.message : "unknown error"}`);
  process.exitCode = 1;
});
