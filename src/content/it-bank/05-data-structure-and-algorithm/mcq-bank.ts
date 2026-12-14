const topics = ["5-1-data-structure", "5-2-linked-list", "5-3-stack-and-queue", "5-4-tree", "5-5-shortest-path-algorithms"] as const;

const questions = [
  ["Which is a non-linear data structure?", ["Array", "Queue", "Tree", "Stack"], 2, "A tree organizes elements hierarchically rather than as one sequence."],
  ["What does an ADT specify?", ["A particular memory address", "Behavior and operations independent of representation", "Only a storage size", "A compiler optimization"], 1, "An ADT defines the values and supported operations, not their implementation."],
  ["Which notation expresses an asymptotically tight bound?", ["O", "Ω", "Θ", "log"], 2, "Theta states matching asymptotic upper and lower bounds."],
  ["A linear scan has what worst-case time for n elements?", ["Θ(1)", "Θ(log n)", "Θ(n)", "Θ(n²)"], 2, "An absent item requires examining all n entries."],
  ["An algorithm uses only a fixed number of extra variables as n grows. Its auxiliary space is", ["Θ(1)", "Θ(log n)", "Θ(n)", "Θ(n²)"], 0, "A fixed amount of extra storage is constant auxiliary space."],
  ["Which node link does a singly linked list store?", ["Next only", "Previous only", "Both previous and next", "No links"], 0, "Each singly linked node points forward to its successor."],
  ["Insertion at the head of a linked list takes", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 0, "The head reference and new node link can be updated directly."],
  ["Without a tail pointer, appending to a singly linked list generally takes", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "The list must be traversed to find its last node."],
  ["In Floyd cycle detection, the fast pointer advances by", ["Zero links", "One link", "Two links", "Three links"], 2, "Fast advances two links per iteration while slow advances one."],
  ["Why may an array be preferred for repeated indexed reads?", ["It has O(1) indexing", "It never uses memory", "It supports O(1) middle insertion", "It has no fixed order"], 0, "Array elements can be addressed directly by index."],
  ["A stack follows which ordering rule?", ["FIFO", "LIFO", "Priority only", "Sorted order"], 1, "The most recently pushed item is the first one popped."],
  ["Removing an item from an empty stack is called", ["Overflow", "Underflow", "Wraparound", "Collision"], 1, "Underflow is an attempted removal when no item is available."],
  ["Which queue design avoids false overflow in an array?", ["Circular queue", "Call stack", "Binary heap", "Deque only"], 0, "A circular queue wraps indexes and reuses freed cells."],
  ["Which structure supports insertion and deletion at both ends?", ["Deque", "Stack", "Binary search tree", "Singly linked stack only"], 0, "A double-ended queue supports operations at front and rear."],
  ["In a two-stack queue, when should input be transferred to output?", ["After every enqueue", "Only when output is empty", "Only when input is empty", "Never"], 1, "Transferring only when output is empty preserves FIFO order and amortized efficiency."],
  ["Which traversal of a BST visits keys in sorted order?", ["Preorder", "Inorder", "Postorder", "Level-order"], 1, "Left-root-right traversal visits BST keys in ascending order."],
  ["A binary tree is complete when its last level is", ["Filled right to left", "Filled left to right with no gaps", "Always full", "A single chain"], 1, "A complete tree fills levels in order and the last level from the left."],
  ["A BST node with two children is commonly deleted by replacing it with", ["Any leaf", "The inorder successor", "The root", "A random key"], 1, "The minimum key in the right subtree preserves BST ordering."],
  ["Which AVL imbalance is fixed with a single right rotation?", ["LL", "RR", "LR", "RL"], 0, "A left-left insertion makes the node left-heavy; right rotation restores balance."],
  ["Where are records stored in a B+ tree?", ["Only in the root", "Only in internal nodes", "At linked leaves", "In a separate stack"], 2, "B+ tree records reside at leaves, which are linked for range scans."],
  ["Dijkstra's algorithm requires", ["All edges strictly positive", "All edges non-negative", "A tree graph", "An unweighted graph"], 1, "Zero weights are allowed, but negative weights break the greedy settling rule."],
  ["Bellman-Ford can detect a reachable negative cycle by", ["A successful relaxation on an extra pass", "Counting vertices once", "Sorting all edges", "Checking the source degree"], 0, "After V−1 passes, any further improvement signals a reachable negative cycle."],
  ["How many relaxation passes are needed by Bellman-Ford before the cycle check?", ["1", "V−1", "V²", "E−1"], 1, "A shortest simple path has at most V−1 edges."],
  ["Floyd-Warshall computes", ["A single-source tree only", "All-pairs shortest paths", "A minimum spanning tree", "A topological order"], 1, "Its dynamic programming recurrence considers every intermediate vertex for all pairs."],
  ["What is Floyd-Warshall's time complexity?", ["O(V+E)", "O(V log V)", "O(V²)", "O(V³)"], 3, "Three nested loops over vertices give O(V³) time."],
] as const;

export const mcqs = questions.map(([question, options, correctIndex, explanation], index) => ({
  id: `05-mcq-${String(index + 1).padStart(3, "0")}`,
  subtopicSlug: topics[Math.floor(index / 5)]!,
  question,
  options: [...options],
  correctIndex,
  explanation,
  difficulty: index % 5 === 4 ? "medium" as const : "easy" as const,
}));
