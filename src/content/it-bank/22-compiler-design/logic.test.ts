import { describe, expect, it } from "vitest";
import { epsilonClosure, minimizeDfa, sampleNfa, simulateNfa, subsetConstruction } from "./logic";

describe("DFA/NFA simulator logic", () => {
  it("includes every state reachable through epsilon moves", () => {
    expect(epsilonClosure(sampleNfa, ["q0"])).toEqual(["q0", "q1"]);
  });

  it("tracks active states and accepts exactly strings in a*b", () => {
    expect(simulateNfa(sampleNfa, "aab").accepted).toBe(true);
    expect(simulateNfa(sampleNfa, "b").accepted).toBe(true);
    expect(simulateNfa(sampleNfa, "aa").accepted).toBe(false);
    expect(simulateNfa(sampleNfa, "ba").accepted).toBe(false);
    expect(simulateNfa(sampleNfa, "aab").trace).toEqual([["q0", "q1"], ["q1"], ["q1"], ["q2"]]);
  });

  it("rejects symbols outside the automaton alphabet", () => {
    expect(simulateNfa(sampleNfa, "ac").accepted).toBe(false);
  });

  it("builds the reachable subset DFA and marks accepting subsets", () => {
    const dfa = subsetConstruction(sampleNfa);
    expect(dfa.states).toEqual(["q0,q1", "q1", "q2", "∅"]);
    expect(dfa.start).toBe("q0,q1");
    expect(dfa.accepting).toEqual(["q2"]);
    expect(dfa.transitions["q0,q1"]).toEqual({ a: "q1", b: "q2" });
    expect(dfa.transitions["∅"]).toEqual({ a: "∅", b: "∅" });
  });

  it("merges equivalent DFA states during minimization", () => {
    expect(minimizeDfa(subsetConstruction(sampleNfa))).toEqual([["q2"], ["q0,q1", "q1"], ["∅"]]);
  });
});
