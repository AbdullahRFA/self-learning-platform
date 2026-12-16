import { SetExplorer } from "./explorers";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { Formula } from "../../../components/lesson/formula";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function SetsLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Set and subset">A set is a well-defined collection of distinct objects. A ⊆ B means every member of A is in B; |A| is its cardinality. The power set P(A) contains every subset, including ∅ and A.</Definition>
      <ComparisonTable caption="Set operations" headers={["Operation", "Definition", "Example for A={1,2}, B={2,3}"]} rows={[["Union A ∪ B", "In A or B or both", "{1,2,3}"], ["Intersection A ∩ B", "In both", "{2}"], ["Difference A − B", "In A but not B", "{1}"], ["Symmetric difference A △ B", "In exactly one", "{1,3}"], ["Complement Aᶜ", "In universal set U but not A", "If U={1,2,3,4}: {3,4}"], ["Cartesian product A × B", "Ordered pairs (a,b), a∈A and b∈B", "{(1,2),(1,3),(2,2),(2,3)}"]]} />
      <Formula expression="|P(A)| = 2^n" label="The number of subsets of a set with n elements is two to the power n" display />
      <Definition term="Inclusion–exclusion">For finite sets, |A ∪ B| = |A| + |B| − |A ∩ B|. For three sets, add the three single sizes, subtract pairwise intersections, then add the triple intersection.</Definition>
      <ComparisonTable caption="Relations and functions" headers={["Concept", "Test / definition"]} rows={[["Reflexive", "Every x relates to itself: (x,x)∈R"], ["Symmetric", "xRy implies yRx"], ["Antisymmetric", "xRy and yRx imply x=y"], ["Transitive", "xRy and yRz imply xRz"], ["Equivalence relation", "Reflexive, symmetric and transitive; partitions a set into equivalence classes"], ["Partial order", "Reflexive, antisymmetric and transitive"], ["Injective / one-to-one", "Different inputs have different outputs"], ["Surjective / onto", "Every element of codomain is reached"], ["Bijective", "Both injective and surjective; inverse function exists"]]} />
      <ComparisonTable caption="Counting and probability" headers={["Tool", "Formula / meaning"]} rows={[["Permutation", "Ordered selection: P(n,r)=n!/(n−r)!"], ["Combination", "Unordered selection: C(n,r)=n!/[r!(n−r)!]"], ["Pigeonhole principle", "Putting n+1 objects into n boxes puts at least two in one box"], ["Conditional probability", "P(A|B)=P(A∩B)/P(B), when P(B)>0"], ["Bayes' theorem", "P(A|B)=P(B|A)P(A)/P(B)"]]} />
      <ExamTip>For overlapping groups, subtract the overlap once. In a word problem, make sure “neither” and “exactly one” are not confused with “at least one.”</ExamTip>
    </>,
    visualize: <><p role="img" aria-label="Venn diagram regions: A-only, overlap A intersection B, B-only, and outside both. The union includes the first three regions.">Diagram: two overlapping sets inside universal set U. From left to right, the regions are A-only, A ∩ B, B-only, and outside both. A ∪ B includes the first three.</p><SetExplorer /></>,
    workedExamples: <WorkedExample problem="In a survey of 120 bank applicants, 70 studied accounting, 55 studied finance, and 25 studied both. Find how many studied at least one and neither subject." steps={["Let A be accounting and F be finance. |A ∪ F| = |A| + |F| − |A ∩ F|.", "Substitute: 70 + 55 − 25 = 100 studied at least one.", "Neither = 120 − 100 = 20."]} answer="100 studied at least one; 20 studied neither." />,
    practice: <><p>Try the check, then compare your reasoning with the explanation.</p><SelfCheckMcq item={{ question: "A set has 5 distinct elements. How many subsets does it have?", options: ["10", "25", "32", "120"], correctIndex: 2, hint: "Use 2 raised to the number of elements.", explanation: "|P(A)| = 2⁵ = 32, including the empty set and the full set." }} /><p className="text-sm">Extra practice: If 40 candidates know SQL, 32 know networking, and 12 know both, how many know exactly one? Hint: subtract the overlap from each group. Answer: (40−12)+(32−12)=48.</p></>,
  }} />;
}
