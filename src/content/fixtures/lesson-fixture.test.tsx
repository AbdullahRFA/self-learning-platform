import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { LessonFixture } from "./lesson-fixture";

describe("lesson fixture", () => {
  it("renders all lesson and practice components without being routed in production", () => {
    const markup = renderToStaticMarkup(<LessonFixture />);
    for (const text of ["Concept", "Visualize", "Worked Examples", "Practice", "Fixture definition", "Fixture comparison", "Exam tip", "Worked example", "Example code", "Flashcards", "Reveal answer", "Check answer", "Check output", "Check steps", "Play", "Pause", "Step", "Reset", "Step 1 of 2", "Start"]) {
      expect(markup).toContain(text);
    }
    expect(markup).toContain("katex");
  });
});
