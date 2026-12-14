# Task 17 — Chapter 05: Data Structure and Algorithm (part 2 of 2)

**Branch:** `feature/17-chapter-05-data-structure-and-algorithm-part-2`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `16-chapter-05-data-structure-and-algorithm-part-1` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/05-data-structure-and-algorithm/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

The chapter folder already exists from earlier parts. Extend `index.ts` and the banks; never change existing question IDs. This is the last part: set `contentComplete: true`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** linked list pointer operations; stack and queue; BST and AVL insert with rotations; BFS and DFS; Dijkstra step table; sorting comparison; expression conversion with a stack
**Worked example types:** tree traversals; AVL balancing; shortest path tables; sorting passes; infix to postfix; complexity analysis
**Accuracy rules:** Unit-test every algorithm that powers a visualizer. State preconditions (for example no negative edges for Dijkstra).

**Question banks**
- MCQs: at least 20 new ones in this part (5 per sub-topic); the whole chapter needs at least 45
- Written: at least 2 new questions in this part; the whole chapter needs at least two 5-mark and two 10-mark
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (5.6 to 5.9)

### 5.6 Graph
File: `5-6-graph.tsx`
* **Graph Representations:** Adjacency Matrix ($O(V^2)$ space) vs. Adjacency List ($O(V + E)$ space); Directed, Undirected, Weighted, and Bipartite graphs.
* **Graph Traversal Algorithms:** Breadth-First Search (BFS using Queue, shortest path in unweighted graph) and Depth-First Search (DFS using Stack/Recursion, cycle detection, topological sorting).
* **Minimum Spanning Tree (MST):** Prim's Algorithm and Kruskal's Algorithm (Disjoint Set Union / Union-Find) — tracing MST cost step-by-step.

### 5.7 Searching & Sorting Technique
File: `5-7-searching-and-sorting-technique.tsx`
* **Searching Algorithms:** Linear Search ($O(n)$), Binary Search ($O(\log n)$ - iterative & recursive, trace steps), and Hashing (Hash functions, Collision resolution: Chaining, Linear Probing, Quadratic Probing, Double Hashing, Load Factor).
* **Sorting Algorithms (Compare Time, Space, Stability, In-place):**
  * Quadratic sorts: Bubble Sort, Selection Sort, Insertion Sort.
  * Efficient $O(n \log n)$ sorts: Merge Sort (Divide & Conquer), Quick Sort (Partitioning, pivot selection, worst-case $O(n^2)$), and Heap Sort.
  * Non-comparison sorts: Counting Sort and Radix Sort ($O(n + k)$).

### 5.8 Expression Parsing
File: `5-8-expression-parsing.tsx`
* **Notations:** Infix, Prefix (Polish), and Postfix (Reverse Polish) notations.
* **Stack-Based Conversions & Evaluations:** Step-by-step stack trace converting Infix to Postfix/Prefix and evaluating Postfix expressions (guaranteed 5–10 mark question in Bank IT written exams).

### 5.9 Algorithms
File: `5-9-algorithms.tsx`
* **Algorithm Design Paradigms:**
  * **Divide and Conquer:** Binary Search, Merge Sort, Quick Sort, Master Theorem ($T(n) = aT(n/b) + f(n)$).
  * **Greedy Method:** Fractional Knapsack, Huffman Coding (variable-length prefix codes), Activity Selection, Prim's/Kruskal's.
  * **Dynamic Programming (DP):** Overlapping subproblems & Optimal substructure; 0/1 Knapsack, Longest Common Subsequence (LCS), Matrix Chain Multiplication, Coin Change.
  * **Backtracking & Branch and Bound:** N-Queens problem, Subset Sum, Traveling Salesperson Problem (TSP).

## Commit plan (minimum)
1. `feat(ch05): add 5.6 graph lesson`
2. `feat(ch05): add 5.7 searching & sorting technique lesson`
3. `feat(ch05): add 5.8 expression parsing lesson`
4. `feat(ch05): add 5.9 algorithms lesson`
5. `feat(ch05): add MCQ bank`
6. `feat(ch05): add written questions and rubrics`
7. `test(ch05): verify visualizer logic and register lessons`

## Done when
- [ ] All 4 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `18-chapter-06-database-management-system-part-1`
