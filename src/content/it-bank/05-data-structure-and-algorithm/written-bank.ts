export const written = [
  {
    id: "05-wr-01",
    subtopicSlug: "5-4-tree",
    marks: 5 as const,
    question: "For a binary tree whose root is 2, left child is 1 and right child is 3, write its preorder, inorder, postorder and level-order traversals.",
    modelAnswer: "Preorder (Root-Left-Right): 2, 1, 3. Inorder (Left-Root-Right): 1, 2, 3. Postorder (Left-Right-Root): 1, 3, 2. Level-order visits by depth from left to right: 2, 1, 3.",
    rubric: [{ criterion: "Correct preorder", points: 1 }, { criterion: "Correct inorder", points: 1 }, { criterion: "Correct postorder", points: 1 }, { criterion: "Correct level-order", points: 1 }, { criterion: "Correct traversal definitions/order", points: 1 }],
  },
  {
    id: "05-wr-02",
    subtopicSlug: "5-5-shortest-path-algorithms",
    marks: 5 as const,
    question: "Using Dijkstra's algorithm, find shortest distances from A for directed edges A→B=4, A→C=1, C→B=2, C→D=5, B→D=1. State the precondition.",
    modelAnswer: "Precondition: all edge weights are non-negative. Initialize A=0 and B,C,D=∞. Settle A, giving B=4,C=1. Settle C, improving B to 3 and setting D=6. Settle B, improving D to 4. Settle D. Final distances are A=0, B=3, C=1, D=4; the shortest route to D is A→C→B→D.",
    rubric: [{ criterion: "States non-negative edge precondition", points: 1 }, { criterion: "Correct initialization and first relaxations", points: 1 }, { criterion: "Correctly settles C and updates B,D", points: 1 }, { criterion: "Correct B relaxation and final distances", points: 1 }, { criterion: "Correct shortest route to D", points: 1 }],
  },
];
