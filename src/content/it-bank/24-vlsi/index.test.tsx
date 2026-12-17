import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { contentComplete, lessons, mcqs, written } from "./index";

// Independently checked against each question's concept or arithmetic.
const independentlyVerifiedAnswers: Record<string, string> = {
  "24-mcq-001":"SSI", "24-mcq-002":"SSI, MSI, LSI, VLSI, ULSI", "24-mcq-003":"An empirical trend in component counts on economical ICs", "24-mcq-004":"PMOS on, NMOS off, output high", "24-mcq-005":"One transistor interrupts the DC path between supply and ground", "24-mcq-006":"αCVDD²f", "24-mcq-007":"Structural", "24-mcq-008":"Physical", "24-mcq-009":"Behavioral", "24-mcq-010":"Low, because NMOS conducts to ground", "24-mcq-011":"Leakage and switching power remain even though stable-state DC power is low", "24-mcq-012":"Behavioral to structural", "24-mcq-013":"They are approximate historical categories whose thresholds vary", "24-mcq-014":"Four times the power",
  "24-mcq-015":"n-type emitter, p-type base, n-type collector", "24-mcq-016":"Forward biased", "24-mcq-017":"Reverse biased", "24-mcq-018":"Off", "24-mcq-019":"Forward active", "24-mcq-020":"Both forward biased", "24-mcq-021":"2.4 mA", "24-mcq-022":"0.980", "24-mcq-023":"24", "24-mcq-024":"IE = IC + IB", "24-mcq-025":"BJT uses base current; MOSFET uses gate voltage", "24-mcq-026":"From emitter toward collector", "24-mcq-027":"The external load and supply limit current; active-region relation no longer applies", "24-mcq-028":"Insulated and primarily capacitive",
};

describe("VLSI chapter", () => {
  it("registers both syllabus lessons and complete question coverage", () => {
    expect(contentComplete).toBe(true);
    expect(Object.keys(lessons)).toEqual(["24-1-vlsi-very-large-scale-integration", "24-2-bipolar-junction-transistor"]);
    expect(mcqs).toHaveLength(28);
    expect(new Set(mcqs.map((q) => q.id)).size).toBe(mcqs.length);
    for (const slug of Object.keys(lessons)) expect(mcqs.filter((q) => q.subtopicSlug === slug).length).toBeGreaterThanOrEqual(5);
    for (const q of mcqs) {
      expect(q.options).toHaveLength(4);
      expect(new Set(q.options).size).toBe(4);
      expect(q.options[q.correctIndex]).toBe(independentlyVerifiedAnswers[q.id]);
      expect(q.explanation.length).toBeGreaterThan(0);
    }
  });

  it("renders the four sections and a diagram in each lesson", () => {
    for (const Lesson of Object.values(lessons)) {
      const html = renderToStaticMarkup(createElement(Lesson));
      for (const heading of ["Concept", "Visualize", "Worked Examples", "Practice"]) expect(html).toContain(heading);
      expect(html).toContain("Diagram:");
    }
  });

  it("checks transistor current gain identities and worked values", () => {
    const beta = 80;
    const baseMilliamp = 0.025;
    const collectorMilliamp = beta * baseMilliamp;
    const emitterMilliamp = collectorMilliamp + baseMilliamp;
    const alpha = collectorMilliamp / emitterMilliamp;
    expect(collectorMilliamp).toBe(2);
    expect(emitterMilliamp).toBe(2.025);
    expect(alpha).toBeCloseTo(0.987654, 5);
    expect(0.98 / (1 - 0.98)).toBeCloseTo(49);
    expect(alpha / (1 - alpha)).toBeCloseTo(beta);
  });

  it("has two 5-mark and two 10-mark written questions with matching rubrics", () => {
    expect(written.filter((q) => q.marks === 5)).toHaveLength(2);
    expect(written.filter((q) => q.marks === 10)).toHaveLength(2);
    for (const q of written) expect(q.rubric.reduce((sum, row) => sum + row.points, 0)).toBe(q.marks);
  });
});
