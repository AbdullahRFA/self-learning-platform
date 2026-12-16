import { describe, expect, it } from "vitest";

import { deriveOpenMistakes, type MistakeAttempt } from "./derive";

const attempt = (createdAt: string, answers: MistakeAttempt["answers"]): MistakeAttempt => ({ createdAt, answers });

describe("deriveOpenMistakes", () => {
  it("uses the most recent answered response and lets a correct answer clear a mistake", () => {
    expect(deriveOpenMistakes([
      attempt("2026-01-01T00:00:00Z", [{ id: "a", selectedIndex: 1, correctIndex: 0 }, { id: "b", selectedIndex: 1, correctIndex: 0 }]),
      attempt("2026-01-02T00:00:00Z", [{ id: "a", selectedIndex: 0, correctIndex: 0 }]),
    ])).toEqual(new Set(["b"]));
  });

  it("does not let a skipped response change the latest answer", () => {
    expect(deriveOpenMistakes([
      attempt("2026-01-01T00:00:00Z", [{ id: "a", selectedIndex: 1, correctIndex: 0 }]),
      attempt("2026-01-02T00:00:00Z", [{ id: "a", selectedIndex: null, correctIndex: 0 }]),
    ])).toEqual(new Set(["a"]));
  });

  it("handles an empty history", () => {
    expect(deriveOpenMistakes([])).toEqual(new Set());
  });
});
