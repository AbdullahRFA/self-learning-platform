export interface MistakeAnswer {
  id: string;
  selectedIndex: number | null;
  correctIndex: number;
}

export interface MistakeAttempt {
  createdAt: string;
  answers: readonly MistakeAnswer[];
}

export function deriveOpenMistakes(attempts: readonly MistakeAttempt[]): Set<string> {
  const latest = new Map<string, { at: number; wrong: boolean }>();
  for (const attempt of attempts) {
    const at = Date.parse(attempt.createdAt);
    for (const answer of attempt.answers) {
      if (answer.selectedIndex === null) continue;
      const previous = latest.get(answer.id);
      if (!previous || at >= previous.at) {
        latest.set(answer.id, { at, wrong: answer.selectedIndex !== answer.correctIndex });
      }
    }
  }
  return new Set([...latest].flatMap(([id, result]) => result.wrong ? [id] : []));
}
