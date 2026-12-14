# Task 50 — Chapter 25: Artificial Intelligence

**Branch:** `feature/50-chapter-25-artificial-intelligence`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `49-chapter-24-vlsi` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/25-artificial-intelligence/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** A* and BFS/DFS grid search; minimax with alpha-beta pruning; perceptron playground
**Worked example types:** search traces; precision, recall and F1 from a confusion matrix; perceptron update
**Accuracy rules:** Unit-test search and metric logic.

**Question banks**
- MCQs: at least 25, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (25.1 to 25.4)

### 25.1 Artificial Intelligence
File: `25-1-artificial-intelligence.tsx`
* **AI Paradigms & Search Algorithms:** Narrow AI (ANI) vs. General AI (AGI); Uninformed Search (BFS, DFS, Uniform Cost Search) vs. Informed/Heuristic Search ($A^*$ Search $f(n) = g(n) + h(n)$, Greedy Best-First Search); Adversarial Search (Minimax & Alpha-Beta Pruning).
* **Machine Learning Basics:** Supervised, Unsupervised, and Reinforcement Learning; Overfitting vs. Underfitting; Precision, Recall, F1-Score, and Confusion Matrix.

### 25.2 Neural Network
File: `25-2-neural-network.tsx`
* **Artificial Neural Networks (ANN):** Perceptron model, Weights, Bias, Activation Functions (Sigmoid, ReLU, Tanh, Softmax), Forward Propagation, Backpropagation, and Gradient Descent; CNN & RNN/Transformer overview.

### 25.3 Turing Test
File: `25-3-turing-test.tsx`
* **Evaluating Machine Intelligence:** Alan Turing's Imitation Game setup, Capabilities required (NLP, Knowledge Representation, Automated Reasoning, Machine Learning), and the Chinese Room Argument.

### 25.4 Agent and Environment
File: `25-4-agent-and-environment.tsx`
* **Intelligent Agents:** PEAS Framework (Performance measure, Environment, Actuators, Sensors); Types of Agents (Simple Reflex, Model-Based Reflex, Goal-Based, Utility-Based, Learning Agents); Environment properties (Observable, Deterministic, Episodic, Static, Discrete).

## Commit plan (minimum)
1. `feat(ch25): add 25.1 artificial intelligence lesson`
2. `feat(ch25): add 25.2 neural network lesson`
3. `feat(ch25): add 25.3 turing test lesson`
4. `feat(ch25): add 25.4 agent and environment lesson`
5. `feat(ch25): add MCQ bank`
6. `feat(ch25): add written questions and rubrics`
7. `test(ch25): verify visualizer logic and register lessons`

## Done when
- [ ] All 4 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `51-chapter-26-e-commerce-and-digital-marketing`
