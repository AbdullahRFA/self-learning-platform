import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { syllabusRegistry } from "./syllabus-registry";

const syllabus = readFileSync(
  resolve(process.cwd(), "docs/SYLLABUS.md"),
  "utf8",
);

function getHeadingTitles(pattern: RegExp) {
  return Array.from(syllabus.matchAll(pattern), (match) => match[1]);
}

describe("IT bank syllabus registry", () => {
  it("matches every chapter heading in syllabus order", () => {
    const chapterTitles = getHeadingTitles(
      /^## \d{2}\. (.+?)(?: \(Pages .+?\))?$/gm,
    );

    expect(syllabusRegistry.map((chapter) => chapter.title)).toEqual(
      chapterTitles,
    );
  });

  it("matches every sub-topic heading in syllabus order", () => {
    const subtopicTitles = getHeadingTitles(
      /^### \d+\.\d+ (.+?) \(Page .+?\)$/gm,
    );

    expect(
      syllabusRegistry.flatMap((chapter) =>
        chapter.subtopics.map((subtopic) => subtopic.title),
      ),
    ).toEqual(subtopicTitles);
  });

  it("contains the expected number of chapters and sub-topics", () => {
    expect(syllabusRegistry).toHaveLength(30);
    expect(
      syllabusRegistry.reduce(
        (count, chapter) => count + chapter.subtopics.length,
        0,
      ),
    ).toBe(169);
  });
});
