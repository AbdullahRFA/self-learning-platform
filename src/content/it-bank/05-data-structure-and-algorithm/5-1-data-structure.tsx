import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function DataStructureLesson() {
  return <TopicLesson
    title="Data Structure"
    definition="A data structure organizes data and the operations that access or modify it. An abstract data type (ADT) specifies values and behavior independently of its implementation."
    concept={<><p><strong>Classification.</strong> Linear structures arrange elements in a sequence: arrays, linked lists, stacks and queues. Non-linear structures express hierarchy or relationships: trees and graphs. A static structure has a fixed capacity after creation (a conventional fixed-size array); a dynamic structure can grow or shrink (a linked list or resizable array).</p><p><strong>ADT versus implementation.</strong> A stack ADT promises last-in, first-out push and pop behavior; it can be implemented with an array or linked nodes. The interface does not prescribe storage.</p><p><strong>Asymptotic bounds.</strong> O(g(n)) is an asymptotic upper bound, Ω(g(n)) a lower bound and Θ(g(n)) a tight bound (both upper and lower), as input size n grows. Best, average and worst cases describe input-dependent operation cost; they are separate from the bound notation. Space complexity counts memory as input grows; auxiliary space excludes the input itself.</p><p>For a linear scan of n values, a match at the first position takes Θ(1), a uniformly located match averages Θ(n), and an absent or last match takes Θ(n). The worst-case time is Θ(n), and auxiliary space is Θ(1).</p></>}
    headers={["Structure / measure", "Classification or bound", "Typical property"]}
    rows={[["Array", "Linear; often fixed-size", "O(1) indexed access"], ["Linked list", "Linear; dynamic", "O(n) indexed access"], ["Tree / graph", "Non-linear", "Hierarchy / general relationships"], ["Big-O / Ω / Θ", "Upper / lower / tight", "Asymptotic growth bounds"], ["Best / average / worst", "Input cases", "Minimum / expected / maximum cost"]]}
    diagramTitle="Classify a structure and bound an operation"
    diagram={[{description:"Choose the logical organization",content:<p>Sequence → linear · hierarchy/network → non-linear</p>},{description:"Identify the operation and input case",content:<p>Linear search: first / typical / last-or-absent</p>},{description:"Describe growth as n increases",content:<p>Best Θ(1) · average Θ(n) · worst Θ(n)</p>},{description:"Count extra storage separately",content:<p>Scan keeps one index: Θ(1) auxiliary space</p>}]}
    problem="A scan checks at most n items and stores only a counter. State its worst-case time and auxiliary space."
    steps={["If the target is absent, all n items are examined.","The count grows linearly, so worst-case time is Θ(n) (and therefore O(n)).","Only a fixed number of variables are stored, independent of n."]}
    answer="Worst-case time Θ(n); auxiliary space Θ(1)."
    code={'for (int i = 0; i < n; i++) {\n    if (items[i] == target) return i;\n}\nreturn -1;'}
    cards={[{front:"What does Θ(g(n)) assert?",back:"Both O(g(n)) and Ω(g(n)) hold asymptotically."},{front:"What is an ADT?",back:"A specification of values and operations independent of the data representation."},{front:"What is auxiliary space?",back:"Extra working memory used by an algorithm, excluding its input."}]}
    tip="Do not call every complexity statement Big-O a tight bound: O is only an upper bound unless a matching lower bound is also established."
  />;
}
