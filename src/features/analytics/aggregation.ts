export type AnalyticsAttempt = {
  chapterSlug: string;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  score: number;
  maxScore: number;
  timeTakenSeconds: number;
  totalQuestions: number;
  createdAt: string;
  mode: string;
};

export type PracticeSummary = {
  questionsAttempted: number;
  questionsCorrect: number;
  durationSeconds: number;
};

export type ChapterSummary = { slug: string; title: string };

export type AnalyticsSummary = {
  scoreTrend: { chapterSlug: string; chapterTitle: string; date: string; attempt: number; percentage: number }[];
  accuracy: number | null;
  averageSecondsPerMcq: number | null;
  mastery: { chapterSlug: string; chapterTitle: string; status: "Strong" | "Average" | "Weak" | "Not attempted"; accuracy: number | null; attempts: number }[];
};

export function aggregateAnalytics(
  chapters: readonly ChapterSummary[],
  attempts: readonly AnalyticsAttempt[],
  practices: readonly PracticeSummary[],
): AnalyticsSummary {
  const examAttempts = attempts.filter((attempt) => attempt.mode === "exam");
  const sorted = [...examAttempts].sort(
    (left, right) => Date.parse(left.createdAt) - Date.parse(right.createdAt),
  );
  const attemptsByChapter = new Map<string, AnalyticsAttempt[]>();
  for (const attempt of sorted) {
    const rows = attemptsByChapter.get(attempt.chapterSlug) ?? [];
    rows.push(attempt);
    attemptsByChapter.set(attempt.chapterSlug, rows);
  }

  const scoreTrend = sorted.flatMap((attempt) => {
    const chapter = chapters.find((item) => item.slug === attempt.chapterSlug);
    if (!chapter || attempt.maxScore <= 0) return [];
    const chapterAttempts = attemptsByChapter.get(attempt.chapterSlug) ?? [];
    return [{
      chapterSlug: attempt.chapterSlug,
      chapterTitle: chapter.title,
      date: attempt.createdAt,
      attempt: chapterAttempts.indexOf(attempt) + 1,
      percentage: (attempt.score / attempt.maxScore) * 100,
    }];
  });

  const answeredCount = practices.reduce((sum, row) => sum + row.questionsAttempted, 0) +
    examAttempts.reduce((sum, row) => sum + row.correctCount + row.wrongCount, 0);
  const correctCount = practices.reduce((sum, row) => sum + row.questionsCorrect, 0) +
    examAttempts.reduce((sum, row) => sum + row.correctCount, 0);
  const mcqCount = examAttempts.reduce((sum, row) => sum + row.totalQuestions, 0);
  const seconds = examAttempts.reduce((sum, row) => sum + row.timeTakenSeconds, 0);

  const mastery = chapters.map((chapter) => {
    const latest = [...(attemptsByChapter.get(chapter.slug) ?? [])].slice(-3);
    const total = latest.reduce((sum, row) => sum + row.correctCount + row.wrongCount, 0);
    const correct = latest.reduce((sum, row) => sum + row.correctCount, 0);
    const accuracy = latest.length === 0 ? null : total > 0 ? (correct / total) * 100 : 0;
    return {
      chapterSlug: chapter.slug,
      chapterTitle: chapter.title,
      status: accuracy === null ? "Not attempted" as const : accuracy >= 75 ? "Strong" as const : accuracy >= 50 ? "Average" as const : "Weak" as const,
      accuracy,
      attempts: latest.length,
    };
  });

  return {
    scoreTrend,
    accuracy: answeredCount > 0 || practices.length > 0 || examAttempts.length > 0
      ? (answeredCount > 0 ? (correctCount / answeredCount) * 100 : 0)
      : null,
    averageSecondsPerMcq: mcqCount > 0 ? seconds / mcqCount : null,
    mastery,
  };
}
