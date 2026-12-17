import Link from "next/link";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { AutomatonSimulator } from "./automaton-simulator";

export default function DfaNfaLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Finite automaton">A recognizer with a finite set of states that accepts or rejects an input string according to its transitions and accepting states.</Definition>
      <ComparisonTable caption="DFA and NFA transition models" headers={["Property", "DFA", "NFA"]} rows={[["Transition function", "δ: Q × Σ → Q; exactly one next state for each state-symbol pair.", "δ: Q × Σ → P(Q); zero, one, or several next states."], ["ε-transition", "Not allowed.", "An extended ε-NFA may move without consuming an input symbol; δ: Q × (Σ ∪ ε) → P(Q)."], ["Acceptance", "The single state after all input is consumed must be accepting.", "At least one possible path must consume all input and end in an accepting state."], ["Expressive power", "Recognizes regular languages.", "Recognizes exactly the regular languages, like a DFA."]]} />
      <p><strong>Subset construction:</strong> make each DFA state a set of NFA states. For an ε-NFA, first take ε-closure (all states reachable using only ε moves), then for each symbol move from every state and take ε-closure again. The DFA start state is ε-closure of the start state; a DFA subset is accepting when it contains at least one NFA accepting state. Include the empty subset as a dead state when needed to make transitions total.</p>
      <p><strong>DFA minimization:</strong> remove unreachable states, initially separate accepting from non-accepting states, then repeatedly split groups when states transition to different groups on some symbol. Stop when no group splits; equivalent states can be merged.</p>
      <p>For a deeper treatment of automata and language classes, continue to <Link className="text-primary underline" href="/it-bank/23-automata-theory">Chapter 23: Automata Theory</Link>.</p>
      <ExamTip>An NFA does not “guess incorrectly”: acceptance means at least one complete path accepts. DFA and NFA differ in representation, not in which languages they can recognize.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> <code>q0 ─ε→ q1 ─a↺; q1 ─b→ q2*</code> recognizes zero or more <code>a</code> symbols followed by one <code>b</code>.</p>
      <AutomatonSimulator />
    </>,
    workedExamples: <WorkedExample problem="Construct a compact ε-NFA for the regular expression a*b, then state its language." steps={["Create q0 as start and q2 as the accepting state.", "Add ε from q0 to q1 so the repetition can begin with zero a symbols.", "Add an a self-loop on q1 for any number of a symbols.", "Add a b transition from q1 to q2; q2 has no outgoing transition."]} answer="The NFA accepts exactly {b, ab, aab, aaab, …}, the language described by a*b." />,
    practice: <SelfCheckMcq item={{ question: "When is an NFA input accepted?", options: ["Every possible path must end in an accepting state", "At least one complete path ends in an accepting state", "The first transition must be ε", "The input must end in the start state"], correctIndex: 1, hint: "Nondeterminism represents a set of possible paths.", explanation: "An NFA accepts when at least one path consumes the entire input and ends in an accepting state." }} />,
  }} />;
}
