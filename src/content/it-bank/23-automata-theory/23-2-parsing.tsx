import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function ParsingLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Parsing">The process of checking a token sequence against a grammar and constructing its derivation structure.</Definition>
      <ComparisonTable caption="Parser families" headers={["Method", "Direction", "Core idea", "Examples"]} rows={[["Top-down", "Root to leaves; leftmost derivation", "Predict which production to use", "Recursive descent, LL(1)"], ["Bottom-up", "Leaves to root; reverse rightmost derivation", "Recognize handles and reduce", "Shift-reduce, LR(0), SLR(1), LALR(1), CLR(1)"]]} />
      <p><strong>FIRST(X)</strong> is the set of terminals that can begin strings derived from X; include &#949; if X can derive &#949;. For a sequence X₁…Xₙ, add FIRST(Xᵢ) without &#949; from left to right, continuing only while each symbol is nullable. Add &#949; if every symbol is nullable. <strong>FOLLOW(A)</strong> contains terminals that can appear immediately after nonterminal A; place $ in FOLLOW(start). For A → αBβ add FIRST(β) − &#949;; if β ⇒* &#949; (or is empty), also add FOLLOW(A).</p>
      <p>For LL(1), each table cell gets A → α for terminals in FIRST(α); if α is nullable, also place it under FOLLOW(A). No cell may receive competing productions. Left recursion must be removed and common prefixes may need factoring.</p>
      <ComparisonTable caption="LR parser variants" headers={ ["Parser", "Lookahead construction", "Typical power / size"]} rows={[["LR(0)", "No lookahead", "Smallest; most restricted"], ["SLR(1)", "LR(0) items plus FOLLOW sets", "More powerful than LR(0)"], ["LALR(1)", "Merge CLR states with same LR(0) core", "Compact; common in generators"], ["CLR(1) / canonical LR(1)", "Separate LR(1) item states", "Most powerful of these; largest"]]} />
      <p><strong>Shift-reduce</strong> actions are shift (push next input token), reduce (replace a handle by its nonterminal), accept, or error. Operator-precedence parsing is a bottom-up method for suitable operator grammars; precedence relations guide shift/reduce decisions.</p>
      <ExamTip>FIRST answers “what can start it?” FOLLOW answers “what can appear after this nonterminal?” For ε-productions, FOLLOW is what determines where to place the production.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> tokens → predictive table / parse stack → parse tree. Bottom-up reverses the tree-building direction with shift and reduce steps.</p>
      <LazyVisualizer title="FIRST and FOLLOW table walk-through" steps={[
        { description: "Grammar: S → A b; A → a | ε. Start with FIRST sets.", content: <p>FIRST(a) = &#123;a&#125;; FIRST(ε) = &#123;ε&#125;.</p> },
        { description: "A can begin with a or derive ε.", content: <p>FIRST(A) = &#123;a, ε&#125;.</p> },
        { description: "S begins with A; since A is nullable, b can also start S.", content: <p>FIRST(S) = &#123;a, b&#125;.</p> },
        { description: "b follows A in S → A b; $ follows the start symbol S.", content: <p>FOLLOW(A) = &#123;b&#125;; FOLLOW(S) = &#123;$&#125;.</p> },
        { description: "Fill LL(1) table: ε alternative goes under FOLLOW(A).", content: <p>M[S,a] = S → A b; M[S,b] = S → A b. M[A,a] = A → a; M[A,b] = A → ε.</p> },
      ]} />
    </>,
    workedExamples: <>
      <WorkedExample problem="For S → A b; A → a | ε, compute FIRST/FOLLOW and the LL(1) table." steps={["FIRST(A) = {a, ε}; therefore FIRST(S) = {a, b}.", "FOLLOW(S) = {$} because S is the start symbol.", "In S → A b, b follows A, so FOLLOW(A) = {b}.", "Place S → A b in M[S,a] and M[S,b]. Place A → a in M[A,a]. Since A → ε is nullable, place it under FOLLOW(A), at M[A,b]."]} answer="The table has no multiply defined cells, so this grammar is LL(1)." />
      <WorkedExample problem="Show shift-reduce actions for input id + id * id using * higher precedence than +." steps={["Shift id; reduce E → id.", "Shift +; shift the next id and reduce E → id.", "Because * has higher precedence, shift * and the final id before reducing the multiplication.", "Reduce id * id to E, then reduce E + E to E; accept at end marker $."]} answer="The parse is id + (id * id). A parser uses precedence to delay reducing the first id as a complete addition operand until the multiplication is recognized." />
    </>,
    practice: <SelfCheckMcq item={{ question: "If A → ε and FOLLOW(A) = {), $}, where is A → ε entered in an LL(1) table?", options: ["Columns in FIRST(A) only", "Columns ) and $", "Every terminal column", "The row for the start symbol only"], correctIndex: 1, hint: "Nullable productions are placed according to FOLLOW.", explanation: "For an ε production, add it to M[A,t] for every t in FOLLOW(A), here ) and $." }} />,
  }} />;
}
