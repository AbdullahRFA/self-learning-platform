# Task 16 — Chapter 05: Data Structure and Algorithm (part 1 of 2)

**Branch:** `feature/16-chapter-05-data-structure-and-algorithm-part-1`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `15-chapter-03-c-programming-part-2` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/05-data-structure-and-algorithm/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

This chapter is split. Create the chapter folder, `index.ts` (with `contentComplete: false`), both banks and the loader entry now.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** linked list pointer operations; stack and queue; BST and AVL insert with rotations; BFS and DFS; Dijkstra step table; sorting comparison; expression conversion with a stack
**Worked example types:** tree traversals; AVL balancing; shortest path tables; sorting passes; infix to postfix; complexity analysis
**Accuracy rules:** Unit-test every algorithm that powers a visualizer. State preconditions (for example no negative edges for Dijkstra).

**Question banks**
- MCQs: at least 25 new ones in this part (5 per sub-topic)
- Written: at least 2 new questions in this part
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (5.1 to 5.5)

### 5.1 Data Structure
File: `5-1-data-structure.tsx`
* **Classification:** Linear (Array, Linked List, Stack, Queue) vs. Non-Linear (Tree, Graph); Static vs. Dynamic data structures; Abstract Data Types (ADT).
* **Asymptotic Complexity Analysis:** Big-O ($O$), Big-Omega ($\Omega$), and Big-Theta ($\Theta$) notations; Best, Average, and Worst-case complexity comparison; Space complexity.

### 5.2 Linked List
File: `5-2-linked-list.tsx`
* **Types of Linked Lists:** Singly Linked List, Doubly Linked List, Circular Linked List, and Doubly Circular Linked List.
* **Core Operations & Algorithms:** Insertion/Deletion at beginning, middle, and end ($O(1)$ vs. $O(n)$), Reversing a linked list, Detecting a cycle (Floyd's Cycle-Finding / Tortoise and Hare algorithm), and Array vs. Linked List comparison.

### 5.3 Stack & Queue
File: `5-3-stack-and-queue.tsx`
* **Stack (LIFO):** Push, Pop, Peek operations; Overflow/Underflow; Applications (Function call stack, Parenthesis balancing, Undo/Redo, Backtracking).
* **Queue (FIFO):** Enqueue, Dequeue; Circular Queue (solving false overflow), Priority Queue, and Double-Ended Queue (Deque).
* **Implementations:** Implementing Stack using Queues and Queue using Stacks (classic interview & written question).

### 5.4 Tree
File: `5-4-tree.tsx`
* **Tree Terminology & Properties:** Root, Leaf, Height, Depth, Degree; Strict/Full, Complete, Perfect, and Degenerate Binary Trees (node-to-height mathematical relations).
* **Binary Tree Traversals (Must-Know for Written):** Preorder (Root-L-R), Inorder (L-Root-R), Postorder (L-R-Root), and Level-Order (BFS); Reconstructing a unique Binary Tree from Inorder + Preorder/Postorder traversals.
* **Binary Search Tree (BST):** Search, Insertion, Deletion (3 cases: leaf, 1 child, 2 children using Inorder Successor/Predecessor), and Skewed BST worst-case ($O(n)$).
* **Balanced Search Trees & Heaps:** AVL Trees (Balance Factor $\in \{-1, 0, 1\}$, LL, RR, LR, RL rotations), B-Trees & B+ Trees (Database indexing), Min-Heap & Max-Heap (`Heapify` operation).

### 5.5 Shortest path algorithms
File: `5-5-shortest-path-algorithms.tsx`
* **Single-Source Shortest Path:** Dijkstra's Algorithm (Greedy, non-negative weights, step-by-step table tracing) and Bellman-Ford Algorithm (handles negative edge weights, detects negative cycles).
* **All-Pairs Shortest Path:** Floyd-Warshall Algorithm (Dynamic Programming, $O(V^3)$).

## Commit plan (minimum)
1. `feat(ch05): add 5.1 data structure lesson`
2. `feat(ch05): add 5.2 linked list lesson`
3. `feat(ch05): add 5.3 stack & queue lesson`
4. `feat(ch05): add 5.4 tree lesson`
5. `feat(ch05): add 5.5 shortest path algorithms lesson`
6. `feat(ch05): add MCQ bank`
7. `feat(ch05): add written questions and rubrics`
8. `test(ch05): verify visualizer logic and register lessons`

## Done when
- [ ] All 5 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `17-chapter-05-data-structure-and-algorithm-part-2`
