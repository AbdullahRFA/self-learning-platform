import { describe, expect, it } from "vitest";

import { scoreMcqAttempt } from "./scoring";

const questions = [
  { id: "a", correctIndex: 0 },
  { id: "b", correctIndex: 1 },
];

describe("scoreMcqAttempt", () => {
  it("allows a negative score", () => {
    expect(scoreMcqAttempt(questions, { a: 1, b: 0 }, 0.25).score).toBe(-0.5);
  });

  it("counts all skipped questions with zero accuracy", () => {
    expect(scoreMcqAttempt(questions, {}, 0)).toMatchObject({ skippedCount: 2, answeredCount: 0, accuracy: 0 });
  });

  it("handles an empty exam", () => {
    expect(scoreMcqAttempt([], {}, 0)).toMatchObject({ maxScore: 0, score: 0, accuracy: 0 });
  });
});
