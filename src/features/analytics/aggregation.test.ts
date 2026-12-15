import { describe, expect, it } from "vitest";

import { aggregateAnalytics } from "./aggregation";

const chapters = [
  { slug: "chapter-a", title: "Chapter A" },
  { slug: "chapter-b", title: "Chapter B" },
];

describe("aggregateAnalytics", () => {
  it("calculates hand-checkable trend, accuracy, time and latest-three mastery", () => {
    const summary = aggregateAnalytics(chapters, [
      { chapterSlug: "chapter-a", correctCount: 3, wrongCount: 1, skippedCount: 0, score: 3, maxScore: 4, timeTakenSeconds: 120, totalQuestions: 4, createdAt: "2026-01-01T00:00:00Z", mode: "exam" },
      { chapterSlug: "chapter-a", correctCount: 2, wrongCount: 2, skippedCount: 0, score: 2, maxScore: 4, timeTakenSeconds: 80, totalQuestions: 4, createdAt: "2026-01-02T00:00:00Z", mode: "exam" },
      { chapterSlug: "chapter-a", correctCount: 4, wrongCount: 0, skippedCount: 0, score: 4, maxScore: 4, timeTakenSeconds: 100, totalQuestions: 4, createdAt: "2026-01-03T00:00:00Z", mode: "exam" },
      { chapterSlug: "chapter-a", correctCount: 0, wrongCount: 10, skippedCount: 0, score: 0, maxScore: 10, timeTakenSeconds: 100, totalQuestions: 10, createdAt: "2026-01-04T00:00:00Z", mode: "mistake_review" },
    ], [{ questionsAttempted: 2, questionsCorrect: 1, durationSeconds: 30 }]);

    expect(summary.scoreTrend.map((point) => [point.attempt, point.percentage])).toEqual([[1, 75], [2, 50], [3, 100]]);
    expect(summary.accuracy).toBeCloseTo(10 / 14 * 100);
    expect(summary.averageSecondsPerMcq).toBe(25);
    expect(summary.mastery).toEqual([
      { chapterSlug: "chapter-a", chapterTitle: "Chapter A", status: "Strong", accuracy: 75, attempts: 3 },
      { chapterSlug: "chapter-b", chapterTitle: "Chapter B", status: "Not attempted", accuracy: null, attempts: 0 },
    ]);
  });

  it("returns useful null metrics for an empty account", () => {
    const summary = aggregateAnalytics(chapters, [], []);
    expect(summary.accuracy).toBeNull();
    expect(summary.averageSecondsPerMcq).toBeNull();
    expect(summary.scoreTrend).toEqual([]);
    expect(summary.mastery.every((item) => item.status === "Not attempted")).toBe(true);
  });

  it("uses the required mastery boundaries and ignores skipped answers in accuracy", () => {
    const makeAttempt = (chapterSlug: string, correctCount: number, wrongCount: number, skippedCount: number, createdAt: string) => ({
      chapterSlug,
      correctCount,
      wrongCount,
      skippedCount,
      score: correctCount,
      maxScore: correctCount + wrongCount + skippedCount,
      timeTakenSeconds: 60,
      totalQuestions: correctCount + wrongCount + skippedCount,
      createdAt,
      mode: "exam",
    });
    const summary = aggregateAnalytics(chapters, [
      makeAttempt("chapter-a", 1, 1, 2, "2026-02-01T00:00:00Z"),
      makeAttempt("chapter-b", 1, 2, 0, "2026-02-02T00:00:00Z"),
    ], []);

    expect(summary.mastery.map((chapter) => chapter.status)).toEqual(["Average", "Weak"]);
    expect(summary.mastery[0]?.accuracy).toBe(50);
    expect(summary.accuracy).toBeCloseTo(2 / 5 * 100);
  });

  it("marks an all-skipped exam as a zero-accuracy weak chapter", () => {
    const summary = aggregateAnalytics(chapters, [{
      chapterSlug: "chapter-a",
      correctCount: 0,
      wrongCount: 0,
      skippedCount: 3,
      score: 0,
      maxScore: 3,
      timeTakenSeconds: 30,
      totalQuestions: 3,
      createdAt: "2026-03-01T00:00:00Z",
      mode: "exam",
    }], []);

    expect(summary.accuracy).toBe(0);
    expect(summary.mastery[0]).toMatchObject({ status: "Weak", accuracy: 0, attempts: 1 });
  });
});
