import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";
import { Formula } from "../../../components/lesson/formula";
import { LazyGridSearchPlayground } from "../../../components/animations/lazy-grid-search-playground";

export default function ArtificialIntelligence() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Artificial intelligence (AI)">
              The study and engineering of systems that perceive, reason, learn,
              and act toward goals. Narrow AI (ANI) is designed for a limited
              task; artificial general intelligence (AGI) would transfer
              competence across a broad range of tasks.
            </Definition>
            <ComparisonTable
              caption="Search families"
              headers={["Family", "Examples", "Selection rule"]}
              rows={[
                [
                  "Uninformed",
                  "BFS, DFS, uniform-cost",
                  "Uses structure, depth, or path cost; no goal-distance estimate",
                ],
                [
                  "Informed / heuristic",
                  "A*, greedy best-first",
                  "Uses h(n), an estimate from n to goal",
                ],
                [
                  "Adversarial",
                  "Minimax, alpha-beta",
                  "Chooses against an optimal opponent",
                ],
              ]}
            />
            <Definition term="Search terms">
              BFS expands shallowest first and is complete for finite branching;
              it is optimal for equal step costs. DFS expands deepest first,
              uses less memory, but may fail to terminate or find a shortest
              path. Uniform-cost search expands least accumulated cost g(n), and
              is optimal for positive step costs.
            </Definition>
            <p>
              A* selects the smallest{" "}
              <Formula
                expression="f(n)=g(n)+h(n)"
                label="f of n equals path cost g plus estimated remaining cost h"
              />
              . With an admissible heuristic (never overestimating) it finds an
              optimal path under standard conditions. Greedy best-first chooses
              the smallest h(n), often quickly but without an optimality
              guarantee.
            </p>
            <p>
              <strong>Minimax</strong> backs up the best outcome assuming both
              players choose optimally. <strong>Alpha-beta pruning</strong>{" "}
              skips branches that cannot affect the choice; it preserves the
              minimax result.
            </p>
            <ComparisonTable
              caption="Learning and model fit"
              headers={["Concept", "Data / signal", "Typical aim"]}
              rows={[
                ["Supervised", "Labeled examples", "Predict a label or value"],
                [
                  "Unsupervised",
                  "Unlabeled examples",
                  "Discover groups or structure",
                ],
                [
                  "Reinforcement",
                  "Rewards from actions",
                  "Learn a policy maximizing long-term reward",
                ],
                [
                  "Underfitting",
                  "Model too simple",
                  "Poor training and test performance",
                ],
                [
                  "Overfitting",
                  "Model memorizes noise",
                  "Good training, weaker unseen-data performance",
                ],
              ]}
            />
            <Definition term="Confusion matrix">
              For a binary classifier, TP and TN are correct positive and
              negative predictions; FP and FN are false positive and false
              negative predictions. Precision = TP/(TP+FP), recall = TP/(TP+FN),
              and F1 = 2PR/(P+R).
            </Definition>
            <ExamTip>
              ANI/AGI describe scope; supervised/unsupervised/reinforcement
              describe learning feedback. These are different classifications.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <p>
              <strong>Diagram:</strong> a search frontier grows from the start;
              A* balances known path cost with estimated remaining cost.
            </p>
            <svg
              role="img"
              aria-label="Grid search from start to goal around blocked cells"
              viewBox="0 0 250 130"
              className="w-full max-w-sm border border-border rounded-xl"
            >
              <title>Grid search diagram</title>
              {Array.from({ length: 25 }, (_, i) => (
                <g key={i}>
                  <rect
                    x={(i % 5) * 48 + 2}
                    y={Math.floor(i / 5) * 24 + 2}
                    width="44"
                    height="20"
                    fill={
                      i === 0
                        ? "#86efac"
                        : i === 24
                          ? "#93c5fd"
                          : i === 7 || i === 12
                            ? "#64748b"
                            : "none"
                    }
                    stroke="currentColor"
                  />
                  <text
                    x={(i % 5) * 48 + 12}
                    y={Math.floor(i / 5) * 24 + 17}
                    fontSize="10"
                  >
                    {i === 0
                      ? "S"
                      : i === 24
                        ? "G"
                        : i === 7 || i === 12
                          ? "■"
                          : "·"}
                  </text>
                </g>
              ))}
            </svg>
            <LazyGridSearchPlayground />
            <LazyVisualizer
              title="Search decision trace"
              steps={[
                {
                  description: "BFS explores by depth",
                  content: (
                    <p>
                      Every node at depth d is expanded before a node at d+1;
                      equal edge costs make the first goal path shortest.
                    </p>
                  ),
                },
                {
                  description: "DFS follows one branch",
                  content: (
                    <p>
                      A stack makes the newest frontier node next. Backtracking
                      may be needed, and the found route need not be shortest.
                    </p>
                  ),
                },
                {
                  description: "A* combines g and h",
                  content: (
                    <p>
                      For a grid, Manhattan distance is admissible when movement
                      is only horizontal or vertical with unit cost. A* returns
                      a shortest route here.
                    </p>
                  ),
                },
                {
                  description: "Minimax prunes",
                  content: (
                    <p>
                      At a MAX node keep α, the best guaranteed value; at a MIN
                      node keep β. When α ≥ β, stop exploring that branch.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <>
            <WorkedExample
              problem="A confusion matrix has TP=36, FP=4, FN=9, TN=51. Find precision, recall and F1."
              steps={[
                "Precision = 36/(36+4) = 0.90.",
                "Recall = 36/(36+9) = 0.80.",
                "F1 = 2(0.90)(0.80)/(0.90+0.80) = 0.8471.",
              ]}
              answer="Precision 90%; recall 80%; F1 ≈ 0.847 (84.7%)."
            />
            <WorkedExample
              problem="On a unit grid, compare a route with g=5,h=3 to another with g=7,h=0. Which does A* select?"
              steps={[
                "Compute f=g+h for each candidate: 8 and 7.",
                "A* removes the frontier node with the smaller f.",
              ]}
              answer="The second node (f=7). This selection alone does not imply every explored path is shorter."
            />
          </>
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question:
                "Which search expands the frontier node with the lowest accumulated path cost?",
              options: [
                "Depth-first",
                "Uniform-cost",
                "Greedy best-first",
                "Minimax",
              ],
              correctIndex: 1,
              hint: "It ignores heuristic estimates and compares cost already paid.",
              explanation:
                "Uniform-cost search selects the node with minimum g(n).",
            }}
          />
        ),
      }}
    />
  );
}
