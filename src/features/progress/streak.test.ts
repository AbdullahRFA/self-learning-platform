import { describe, expect, it } from "vitest";
import { dhakaDate, nextStudyStreak } from "./streak";

describe("study streak dates", () => {
  it("keeps the same-day streak unchanged", () => expect(nextStudyStreak(4, "2026-12-14", "2026-12-14")).toBe(4));
  it("increments on the next Dhaka day", () => expect(nextStudyStreak(4, "2026-12-14", "2026-12-15")).toBe(5));
  it("starts over after a gap", () => expect(nextStudyStreak(4, "2026-12-12", "2026-12-15")).toBe(1));
  it("uses Dhaka midnight to choose the activity date", () => {
    expect(dhakaDate(new Date("2026-12-14T17:59:00.000Z"))).toBe("2026-12-14");
    expect(dhakaDate(new Date("2026-12-14T18:00:00.000Z"))).toBe("2026-12-15");
  });
});
