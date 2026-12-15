export type AnswerMap = Record<string, number | null>;

export interface McqForScoring {
  id: string;
  correctIndex: number;
}

export function scoreMcqAttempt<T extends McqForScoring>(
  questions: readonly T[],
  answers: AnswerMap,
  negativeMark: 0 | 0.25,
) {
  let correctCount = 0;
  let wrongCount = 0;
  const wrongQuestionIds: string[] = [];

  for (const question of questions) {
    const answer = answers[question.id];
    if (answer === null || answer === undefined) continue;
    if (answer === question.correctIndex) correctCount += 1;
    else {
      wrongCount += 1;
      wrongQuestionIds.push(question.id);
    }
  }

  const skippedCount = questions.length - correctCount - wrongCount;
  return {
    correctCount,
    wrongCount,
    skippedCount,
    score: correctCount - wrongCount * negativeMark,
    maxScore: questions.length,
    answeredCount: correctCount + wrongCount,
    accuracy: correctCount + wrongCount === 0 ? 0 : correctCount / (correctCount + wrongCount),
    wrongQuestionIds,
  };
}
