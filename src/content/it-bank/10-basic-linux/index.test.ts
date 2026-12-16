import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { VisualizerShell } from "../../../components/animations/visualizer-shell";
import ImportantLinuxCommandsLesson from "./10-2-some-important-linux-commands";
import { CommandTerminalSimulator, DirectoryTreeExplorer, PermissionBitsVisualizer } from "./linux-visualizers";
import { contentComplete, lessons, mcqs, written } from "./index";
import { permissionGroupSymbolic, permissionsToOctal, type PermissionBits } from "./permission-logic";

const slugs = ["10-1-linux", "10-2-some-important-linux-commands", "10-3-key-board-shortcuts"];

describe("Basic Linux chapter content", () => {
  it("registers every lesson and enough MCQs for each exact syllabus slug", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(slugs);
    expect(mcqs).toHaveLength(33);
    expect(slugs.map((slug) => mcqs.filter((question) => question.subtopicSlug === slug).length)).toEqual([10, 16, 7]);
    for (const question of mcqs) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(question.options.length);
      expect(question.explanation.length).toBeGreaterThan(0);
    }
  });

  it("provides two 5-mark and two 10-mark written questions with matching rubric totals", () => {
    expect(written).toHaveLength(4);
    expect(written.filter((question) => question.marks === 5)).toHaveLength(2);
    expect(written.filter((question) => question.marks === 10)).toHaveLength(2);
    for (const question of written) {
      expect(question.rubric.reduce((total, criterion) => total + criterion.points, 0)).toBe(question.marks);
    }
  });

  it("renders the four required lesson sections and interactive visuals", () => {
    for (const [slug, Lesson] of Object.entries(lessons)) {
      const markup = renderToStaticMarkup(createElement(Lesson));
      expect(markup, slug).toContain("Concept");
      expect(markup, slug).toContain("Visualize");
      expect(markup, slug).toContain("Worked Examples");
      expect(markup, slug).toContain("Practice");
      expect(markup, slug).toContain("Loading visualizer");
    }
    const commands = renderToStaticMarkup(createElement(ImportantLinuxCommandsLesson));
    expect(commands).toContain("Permission bits to octal converter");
    expect(commands).toContain("Simulated terminal");
  });

  it("converts permission bits correctly and renders keyboard-operable controls", () => {
    const bits: PermissionBits = {
      owner: { read: true, write: true, execute: true },
      group: { read: true, write: false, execute: true },
      others: { read: true, write: false, execute: true },
    };
    expect(permissionsToOctal(bits)).toBe("755");
    expect(permissionGroupSymbolic(bits, "owner")).toBe("rwx");
    expect(permissionGroupSymbolic(bits, "group")).toBe("r-x");

    const permissions = renderToStaticMarkup(createElement(PermissionBitsVisualizer));
    expect(permissions).toContain('aria-label="Permission bits to octal converter"');
    expect(permissions).toContain("Octal:");
    expect(permissions).toContain("755");

    const directory = renderToStaticMarkup(createElement(DirectoryTreeExplorer));
    expect(directory).toContain('aria-label="Filesystem hierarchy explorer"');
    expect(directory).toContain('aria-pressed="true"');
    expect(directory).toContain("/proc");

    const terminal = renderToStaticMarkup(createElement(CommandTerminalSimulator));
    expect(terminal).toContain('aria-label="Simulated Linux terminal"');
    expect(terminal).toContain("no commands execute");
    expect(terminal).toContain("/home/learner");
  });

  it("provides focusable step controls for the keyboard-shortcut diagram", () => {
    const markup = renderToStaticMarkup(
      createElement(VisualizerShell, {
        title: "Bash shortcut effects",
        steps: [
          { description: "Ctrl+C sends SIGINT", content: createElement("p", null, "Interrupt") },
          { description: "Ctrl+Z sends SIGTSTP", content: createElement("p", null, "Suspend") },
        ],
      }),
    );
    expect(markup).toContain('aria-label="Bash shortcut effects"');
    expect(markup).toContain("Step 1 of 2: Ctrl+C sends SIGINT");
    expect(markup).toContain("Play");
    expect(markup).toContain("Step");
    expect(markup).toContain("Reset");
  });
});
