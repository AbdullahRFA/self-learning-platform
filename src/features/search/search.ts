import {
  syllabusRegistry,
  type ChapterMetadata,
} from "../../content/it-bank/syllabus-registry";

export type SearchResult = {
  chapterNumber: number;
  chapterSlug: string;
  chapterTitle: string;
  href: string;
  subtopicNumber: number;
  subtopicSlug: string;
  subtopicTitle: string;
  score: number;
};

export function normalizeSearchText(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

const chapters: readonly ChapterMetadata[] = syllabusRegistry;

const searchableSubtopics = chapters.flatMap((chapter) =>
  chapter.subtopics.map((subtopic) => ({
    chapterNumber: chapter.number,
    chapterSlug: chapter.slug,
    chapterTitle: chapter.title,
    href: `/it-bank/${chapter.slug}/${subtopic.slug}`,
    subtopicNumber: subtopic.number,
    subtopicSlug: subtopic.slug,
    subtopicTitle: subtopic.title,
    keywords: subtopic.keywords ?? [],
    chapterKeywords: chapter.keywords ?? [],
    score: 0,
  })),
);

function fieldScore(field: string, query: string, isTitle: boolean) {
  if (!field) return 0;
  if (field === query) return isTitle ? 1000 : 700;
  if (field.startsWith(query)) return isTitle ? 800 : 550;
  if (field.includes(query)) return isTitle ? 600 : 400;

  const words = field.split(" ");
  return words.some((word) => word.startsWith(query))
    ? isTitle
      ? 500
      : 300
    : 0;
}

export function searchSubtopics(query: string, chapterSlug?: string) {
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return [];

  const terms = normalizedQuery.split(" ");
  return searchableSubtopics
    .filter((result) => !chapterSlug || result.chapterSlug === chapterSlug)
    .map((result) => {
      const title = normalizeSearchText(result.subtopicTitle);
      const chapterTitle = normalizeSearchText(result.chapterTitle);
      const keywords = result.keywords.map(normalizeSearchText);
      const chapterKeywords = result.chapterKeywords.map(normalizeSearchText);
      const fields = [
        { value: title, isTitle: true },
        { value: chapterTitle, isTitle: false },
        ...keywords.map((value) => ({ value, isTitle: false })),
        ...chapterKeywords.map((value) => ({ value, isTitle: false })),
      ];
      const termScores = terms.map((term) =>
        Math.max(
          ...fields.map(({ value, isTitle }) =>
            fieldScore(value, term, isTitle),
          ),
        ),
      );
      return {
        ...result,
        score: termScores.every(Boolean)
          ? termScores.reduce((sum, score) => sum + score, 0)
          : 0,
      };
    })
    .filter((result) => result.score > 0)
    .sort(
      (left, right) =>
        right.score - left.score ||
        left.chapterNumber - right.chapterNumber ||
        left.subtopicNumber - right.subtopicNumber,
    );
}

export function getSearchChapters() {
  return syllabusRegistry.map(({ number, slug, title }) => ({
    number,
    slug,
    title,
  }));
}
