import { describe, expect, it } from "vitest";
import { normalizeSearchText, searchSubtopics } from "./search";

describe("searchSubtopics", () => {
  it("normalizes case and punctuation", () => {
    expect(normalizeSearchText("  SQL-JOIN & Keys  ")).toBe("sql join keys");
  });

  it("ranks an exact subtopic title first and returns its direct path", () => {
    const results = searchSubtopics("Normalization");

    expect(results[0]).toMatchObject({
      chapterSlug: "06-database-management-system",
      href: "/it-bank/06-database-management-system/6-10-normalization",
      subtopicTitle: "Normalization",
    });
  });

  it("finds Dijkstra through the shortest-path keyword", () => {
    const results = searchSubtopics("Dijkstra");

    expect(results[0]).toMatchObject({
      chapterSlug: "05-data-structure-and-algorithm",
      href: "/it-bank/05-data-structure-and-algorithm/5-5-shortest-path-algorithms",
      subtopicTitle: "Shortest path algorithms",
    });
  });

  it("filters results by chapter slug", () => {
    expect(
      searchSubtopics("data", "05-data-structure-and-algorithm").every(
        (result) => result.chapterSlug === "05-data-structure-and-algorithm",
      ),
    ).toBe(true);
    expect(searchSubtopics("data", "unknown-chapter")).toEqual([]);
  });

  it("returns no results for blank or unmatched queries", () => {
    expect(searchSubtopics("   ")).toEqual([]);
    expect(searchSubtopics("unlisted concept")).toEqual([]);
  });
});
