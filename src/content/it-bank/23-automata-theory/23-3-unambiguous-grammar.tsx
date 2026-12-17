import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function UnambiguousGrammarLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Ambiguous grammar">A context-free grammar is ambiguous if at least one generated string has two distinct parse trees, equivalently two distinct leftmost derivations.</Definition>
      <p>Ambiguity can make the meaning of an expression unclear. A grammar can encode operator precedence by using one nonterminal per precedence level; left recursion commonly expresses left associativity.</p>
      <ComparisonTable caption="Expression grammar layers" headers={["Level", "Production", "Effect"]} rows={[["Expression E", "E → E + T | T", "+ has lower precedence; left associative"], ["Term T", "T → T * F | F", "* binds more tightly; left associative"], ["Factor F", "F → (E) | id", "Parentheses group; id is an atom"]]} />
      <p>For <code>a − b − c</code>, left associativity gives <code>(a − b) − c</code>. A grammar with <code>E → E − E | id</code> allows both groupings and is ambiguous.</p>
      <Definition term="Dangling-else ambiguity">In nested if statements without braces, an else can appear to match more than one unmatched if.</Definition>
      <p>The conventional rule is “else matches the nearest unmatched if.” A grammar can enforce it by separating matched statements from open statements, or a language can require explicit delimiters.</p>
      <ExamTip>Precedence resolves which operator groups first; associativity resolves grouping among operators at the same precedence.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> E → T → F layers put multiplication below addition in the parse tree, so it binds first.</p>
      <LazyVisualizer title="Expression parse tree and dangling else" steps={[
        { description: "Parse a + b * c from the expression root.", content: <pre className="overflow-x-auto">E\n├─ E → T → F → id(a)\n├─ +\n└─ T\n   ├─ T → F → id(b)\n   ├─ *\n   └─ F → id(c)</pre> },
        { description: "The tree groups b * c before addition.", content: <p>Expression represented: a + (b * c)</p> },
        { description: "For if (A) if (B) S1 else S2, attach else to the nearest unmatched if.", content: <pre className="overflow-x-auto">if A then\n  if B then S1\n  else S2</pre> },
      ]} />
    </>,
    workedExamples: <>
      <WorkedExample problem="Remove ambiguity from E → E + E | E * E | (E) | id by enforcing * before + and left associativity." steps={["Create separate nonterminals for expression, term, and factor.", "Use E → E + T | T so addition combines terms.", "Use T → T * F | F so multiplication combines factors first.", "Use F → (E) | id for atoms and explicit grouping."]} answer="The resulting layered grammar makes * bind tighter than + and the left recursion gives left associativity for both operators." />
      <WorkedExample problem="Resolve dangling else for if (A) if (B) S1 else S2." steps={["Identify the two unmatched if statements.", "Apply the conventional nearest-unmatched-if rule.", "Attach else S2 to if (B)."]} answer="The outer if has no else; the inner if has else S2. A matched/open statement grammar can enforce the same convention." />
    </>,
    practice: <SelfCheckMcq item={{ question: "In the standard nearest-unmatched-if convention, which if receives an else?", options: ["The outermost unmatched if", "The nearest unmatched if", "Every enclosing if", "The first if in the source"], correctIndex: 1, hint: "Read from the else backward to the closest open if.", explanation: "The conventional dangling-else rule pairs else with the nearest preceding unmatched if." }} />,
  }} />;
}
