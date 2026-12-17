import Link from "next/link";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { Formula } from "../../../components/lesson/formula";

export default function ContextFreeGrammarLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Context-free grammar (CFG)">A formal grammar in which every production has exactly one nonterminal on its left-hand side.</Definition>
      <Formula expression="G = (V, \\Sigma, R, S)" label="A context-free grammar has variables, terminals, production rules, and a start symbol." display />
      <p><strong>V</strong> is a finite set of variables (nonterminals), <strong>Σ</strong> is a finite set of terminals disjoint from V, <strong>R</strong> is the set of production rules of the form A → α where A ∈ V and α is a sequence of terminals and/or variables, and <strong>S ∈ V</strong> is the start symbol.</p>
      <ComparisonTable caption="Derivation and parse-tree views" headers={["View", "Expansion rule", "What it shows"]} rows={[["Leftmost derivation (LMD)", "At each step replace the leftmost nonterminal.", "A linear sequence of sentential forms."], ["Rightmost derivation (RMD)", "At each step replace the rightmost nonterminal.", "A linear sequence of sentential forms."], ["Parse tree", "Expand each nonterminal using a production; leaves are terminals (or ε).", "Hierarchical syntactic structure; reading leaves left-to-right yields the string."]]} />
      <p>A grammar is <strong>ambiguous</strong> if at least one string in its language has two different parse trees (equivalently, two distinct leftmost derivations). For example, <code>E → E + E | E * E | id</code> does not define precedence between + and *. For ambiguity and unambiguous expression grammars, see <Link className="text-primary underline" href="/it-bank/23-automata-theory/23-3-unambiguous-grammar">Chapter 23: Unambiguous Grammar</Link>.</p>
      <p><strong>Eliminating immediate left recursion:</strong> for <code>A → Aα₁ | … | Aαₘ | β₁ | … | βₙ</code> (where no β begins with A), rewrite as <code>A → β₁A′ | … | βₙA′</code> and <code>A′ → α₁A′ | … | αₘA′ | ε</code>. This preserves the generated strings while making the recursion right-sided.</p>
      <p><strong>Left factoring:</strong> when alternatives share a prefix, rewrite <code>A → αβ₁ | αβ₂</code> as <code>A → αA′</code>, <code>A′ → β₁ | β₂</code>. This delays the choice until enough input has been seen, which helps predictive parsing.</p>
      <ExamTip>LMD and RMD name which nonterminal is expanded next; they do not change the final string. A parse tree records structure, so different tree shapes for the same string reveal ambiguity.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> productions grow a tree from root <code>S</code>; terminals form its leaves. The same sentence can have different trees if a grammar is ambiguous.</p>
      <LazyVisualizer title="CFG derivation and grammar transformations" steps={[
        { description: "Start from S → AB with A → aA | a and B → bB | b.", content: <p>Grammar: <code>S → AB; A → aA | a; B → bB | b</code></p> },
        { description: "Leftmost expansion grows A first.", content: <p>LMD: <code>S ⇒ AB ⇒ aAB ⇒ aaB ⇒ aabB ⇒ aabb</code></p> },
        { description: "Rightmost expansion grows B first.", content: <p>RMD: <code>S ⇒ AB ⇒ AbB ⇒ Abb ⇒ aAbb ⇒ aabb</code></p> },
        { description: "A parse tree branches into A and B, then terminal leaves.", content: <p><code>S</code><br />├─ <code>A → aA → aa</code><br />└─ <code>B → bB → bb</code><br />Leaves: <code>aabb</code></p> },
        { description: "Factor common prefixes, then move direct left recursion to a helper variable.", content: <p><code>A → ab | ac</code> becomes <code>A → aA′; A′ → b | c</code>. <code>E → E + T | T</code> becomes <code>E → TE′; E′ → +TE′ | ε</code>.</p> },
      ]} />
    </>,
    workedExamples: <>
      <WorkedExample problem="For S → AB, A → aA | a, B → bB | b, derive aabb by both LMD and RMD." steps={["LMD: expand the leftmost variable A twice, then B twice: S ⇒ AB ⇒ aAB ⇒ aaB ⇒ aabB ⇒ aabb.", "RMD: expand the rightmost variable B twice, then A twice: S ⇒ AB ⇒ AbB ⇒ Abb ⇒ aAbb ⇒ aabb.", "The parse tree has root S, children A and B; A yields aa and B yields bb."]} answer="Both derivations yield aabb, with different expansion order. The parse-tree leaves from left to right are a, a, b, b." />
      <WorkedExample problem="Transform E → E + T | T to remove immediate left recursion." steps={["Identify α = +T and β = T in E → Eα | β.", "Introduce helper E′ using the standard transformation.", "E → TE′ and E′ → +TE′ | ε."]} answer="E → TE′; E′ → +TE′ | ε. This permits zero or more additions after an initial T." />
    </>,
    practice: <SelfCheckMcq item={{ question: "Which production is the correct left-factored form of A → ab | ac?", options: ["A → aA′; A′ → b | c", "A → A′a; A′ → b | c", "A → abA′; A′ → ac", "A → b | c; A′ → a"], correctIndex: 0, hint: "Extract the longest common prefix before branching.", explanation: "Both alternatives begin with a, so factor it: A → aA′, then A′ selects b or c." }} />,
  }} />;
}
