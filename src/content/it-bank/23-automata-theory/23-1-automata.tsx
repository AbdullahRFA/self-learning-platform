import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { AutomatonSimulator } from "../22-compiler-design/automaton-simulator";

export default function AutomataLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Formal language">A set of strings over an alphabet, described by a grammar and recognized by a computational model.</Definition>
      <ComparisonTable caption="Chomsky hierarchy and recognizers" headers={["Type", "Grammar", "Recognizer", "Production constraint"]} rows={[["3 · Regular", "Regular grammar", "Finite automaton", "A → aB or A → a (right-linear form)"], ["2 · Context-free", "CFG", "Pushdown automaton", "A → γ; one nonterminal on the left"], ["1 · Context-sensitive", "CSG", "Linear bounded automaton", "Noncontracting rules (with standard start exception)"], ["0 · Unrestricted", "Unrestricted grammar", "Turing machine", "No general length restriction"]]} />
      <p>The inclusions are <strong>Regular ⊊ Context-free ⊊ Context-sensitive ⊊ Recursively enumerable</strong>. Each lower-numbered type is at least as expressive as the next more restricted class. A pushdown automaton adds a stack; a linear bounded automaton uses tape bounded by input length.</p>
      <Definition term="Pumping Lemma for regular languages">If L is regular, some pumping length p exists such that every s ∈ L with |s| ≥ p can be split s = xyz, with |xy| ≤ p, |y| &gt; 0, and xyⁱz ∈ L for every i ≥ 0.</Definition>
      <p>The lemma is a necessary property of regular languages, not a sufficient test: failure proves non-regularity, while satisfying it does not prove regularity.</p>
      <ExamTip>To prove {"{aⁿbⁿ : n ≥ 0}"} is non-regular, choose s = aᵖbᵖ. The first p symbols are all a, so y contains only a; pumping y down leaves fewer a symbols than b symbols.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> regular → finite-state memory; context-free → stack; context-sensitive → input-bounded tape; unrestricted → unbounded tape.</p>
      <LazyVisualizer title="Memory added by each language class" steps={[
        { description: "Regular languages use finite state only.", content: <p>Input → [finite control] → accept/reject</p> },
        { description: "Context-free languages add a stack.", content: <p>Input → [finite control] ↔ [stack]</p> },
        { description: "Context-sensitive languages use input-bounded tape.", content: <p>Input → [control + tape bounded by input length]</p> },
        { description: "Type 0 uses the general Turing-machine tape.", content: <p>Input → [control + unbounded read/write tape]</p> },
      ]} />
      <p>The Chapter 22 automaton runner below demonstrates the finite-state case.</p><AutomatonSimulator />
    </>,
    workedExamples: <WorkedExample problem="Use the pumping lemma to show L = {aⁿbⁿ | n ≥ 0} is not regular." steps={["Assume L is regular and let p be its pumping length.", "Choose s = aᵖbᵖ, which belongs to L and has length at least p.", "For any split s = xyz with |xy| ≤ p and |y| > 0, y = aᵏ for some k > 0 because the first p characters are a.", "Pump down with i = 0: xz has p − k a symbols and p b symbols, so xz is not in L."]} answer="This contradicts the lemma's requirement that xyⁱz ∈ L for all i ≥ 0; therefore L is not regular." />,
    practice: <SelfCheckMcq item={{ question: "Which claim about the pumping lemma is correct?", options: ["Every language satisfying it is regular", "It gives a necessary property of regular languages", "It applies only to context-sensitive languages", "The pumping length must equal the string length"], correctIndex: 1, hint: "Separate a condition that all regular languages have from a test that proves regularity.", explanation: "Every regular language has a pumping length with the stated property. The converse is not generally a valid proof of regularity." }} />,
  }} />;
}
