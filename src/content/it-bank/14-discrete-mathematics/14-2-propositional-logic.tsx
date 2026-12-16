import { TruthTableExplorer } from "./explorers";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { Formula } from "../../../components/lesson/formula";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function PropositionalLogicLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Proposition">A proposition is a declarative statement with a truth value, true (T) or false (F). A compound proposition combines simpler propositions with logical connectives.</Definition>
      <ComparisonTable caption="Connectives and truth conditions" headers={["Symbol", "Name", "True when"]} rows={[["¬p", "Negation", "p is false"], ["p ∧ q", "Conjunction", "both are true"], ["p ∨ q", "Inclusive disjunction", "at least one is true"], ["p ⊕ q", "Exclusive OR", "exactly one is true"], ["p → q", "Implication", "false only when p is true and q false"], ["p ↔ q", "Biconditional", "p and q have the same truth value"]]} />
      <p className="overflow-x-auto rounded-lg bg-surface-muted p-3 font-mono">p q | ¬p | p∧q | p∨q | p⊕q | p→q | p↔q<br />T T | F | T | T | F | T | T<br />T F | F | F | T | T | F | F<br />F T | T | F | T | T | T | F<br />F F | T | F | F | F | T | T</p>
      <ComparisonTable caption="Equivalence and inference" headers={["Item", "Meaning"]} rows={[["Tautology", "True on every truth-table row"], ["Contradiction", "False on every row"], ["Contingency", "True on some rows and false on others"], ["Converse", "q → p; swaps antecedent and consequent"], ["Inverse", "¬p → ¬q; negates both"], ["Contrapositive", "¬q → ¬p; logically equivalent to p → q"], ["Modus Ponens", "p, p→q ⟹ q"], ["Modus Tollens", "p→q, ¬q ⟹ ¬p"], ["Hypothetical syllogism", "p→q, q→r ⟹ p→r"]]} />
      <Definition term="Quantifiers">For a stated domain, ∀x P(x) means P holds for every x; ∃x P(x) means it holds for at least one x. Negation swaps the quantifier: ¬∀xP(x) ≡ ∃x¬P(x), and ¬∃xP(x) ≡ ∀x¬P(x).</Definition>
      <Formula expression="p \to q \equiv \neg p \lor q" label="p implies q is logically equivalent to not p or q" display />
      <ExamTip>To prove two propositions equivalent, compare their truth-table columns or transform one using valid equivalence laws. One matching example is not a proof.</ExamTip>
    </>,
    visualize: <><p role="img" aria-label="Truth table evaluation: proposition input flows through operators to a result column; all rows classify a proposition as tautology, contradiction, or contingency.">Diagram: proposition → operator precedence and parentheses → evaluate each truth assignment → result column → classify as tautology, contradiction, or contingency.</p><TruthTableExplorer /></>,
    workedExamples: <><WorkedExample problem="Show that p → q and its contrapositive ¬q → ¬p are equivalent." steps={["Evaluate p → q for TT, TF, FT, FF: T, F, T, T.", "Evaluate ¬q → ¬p for the same rows: T, F, T, T.", "The columns match for every assignment, so the propositions are equivalent."]} answer="p → q ≡ ¬q → ¬p. The implication is a tautology when written (p → q) ↔ (¬q → ¬p)." /><p>Proof example: From “If an account is frozen (p), withdrawals are blocked (q)” and “the account is not frozen (¬p),” no conclusion about withdrawals follows. Modus Ponens requires p, not ¬p.</p></>,
    practice: <><p>Try the check, then read why the other truth patterns do not apply.</p><SelfCheckMcq item={{ question: "Which statement is logically equivalent to p → q?", options: ["p ∧ q", "¬p ∨ q", "p ∨ ¬q", "¬p ∧ q"], correctIndex: 1, hint: "An implication is false only for p=T and q=F.", explanation: "¬p ∨ q is false in exactly that one case, so it matches p → q on every row." }} /><p className="text-sm">Extra practice: If p→q and q→r are true, what follows? Hint: chain the implication. Answer: p→r, by hypothetical syllogism.</p></>,
  }} />;
}
