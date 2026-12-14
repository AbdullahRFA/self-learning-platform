# Task 38 — Chapter 13: Software Engineering

**Branch:** `feature/38-chapter-13-software-engineering`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `37-chapter-12-microprocessor-and-assembly-language` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/13-software-engineering/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components. Set `contentComplete: true` in `index.ts`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** SDLC model diagrams; testing levels pyramid; design pattern class diagrams
**Worked example types:** cyclomatic complexity; test case design (equivalence, boundary); choosing an SDLC model; comparison tables
**Accuracy rules:** Distinguish opinion-based "best practice" from standard definitions.

**Question banks**
- MCQs: at least 30, at least 5 per sub-topic, mixed difficulty
- Written: at least two 5-mark and two 10-mark questions with model answers and rubrics
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (13.1 to 13.6)

### 13.1 Characteristics of Software Engineering
File: `13-1-characteristics-of-software-engineering.tsx`
* **Software Engineering Fundamentals:** Software vs. Hardware wear-out (Bathtub curve), Software Crisis, Functional vs. Non-Functional Requirements (Scalability, Reliability, Availability, Maintainability, Security), and Cohesion vs. Coupling (High Cohesion, Low Coupling).

### 13.2 SDLC Models
File: `13-2-sdlc-models.tsx`
* **Process Models:** Waterfall Model, V-Model, Incremental & Iterative Models, Prototyping Model, Spiral Model (Risk-driven), and **Agile Methodology (Scrum, Kanban, XP)** — Sprints, Product Backlog, Sprint Backlog, Daily Standup, Scrum Master, Product Owner.

### 13.3 Requirement Engineering
File: `13-3-requirement-engineering.tsx`
* **RE Phases & Artifacts:** Feasibility Study, Requirement Elicitation (Interviews, JAD, Prototyping), Analysis, **SRS (Software Requirements Specification — IEEE 830)**, Validation, and Use Case Modeling.

### 13.4 Software Testing
File: `13-4-software-testing.tsx`
* **Verification vs. Validation:** Static testing (Reviews, Walkthroughs, Inspections) vs. Dynamic testing.
* **Testing Levels:** Unit Testing, Integration Testing (Top-down, Bottom-up, Big-bang, Sandwich), System Testing, and User Acceptance Testing (Alpha & Beta Testing).
* **Testing Techniques:**
  * **Black-Box Testing:** Equivalence Class Partitioning, Boundary Value Analysis (BVA), Decision Table Testing.
  * **White-Box Testing:** Statement Coverage, Branch/Decision Coverage, Path Coverage, and Cyclomatic Complexity ($V(G) = E - N + 2P$).
* **Regression Testing & Smoke/Sanity Testing:** Ensuring new changes don't break existing functionality.

### 13.5 Design Pattern
File: `13-5-design-pattern.tsx`
* **UML Diagrams:** Structural Diagrams (Class, Object, Component, Deployment) vs. Behavioral Diagrams (Use Case, Sequence, Activity, State Machine).
* **GoF Design Patterns:**
  * **Creational:** Singleton (Database connection pool), Factory Method, Abstract Factory, Builder.
  * **Structural:** Adapter, Decorator, Facade, Proxy.
  * **Behavioral:** Observer, Strategy, Command, MVC (Model-View-Controller) architectural pattern.

### 13.6 Some Differences in Software Engineering
File: `13-6-some-differences-in-software-engineering.tsx`
* **High-Yield Exam Comparisons:** Verification vs. Validation, Alpha vs. Beta Testing, Black-Box vs. White-Box Testing, Cohesion vs. Coupling, Agile vs. Waterfall, Functional vs. Non-Functional Requirements, and Smoke vs. Sanity Testing.

## Commit plan (minimum)
1. `feat(ch13): add 13.1 characteristics of software engineering lesson`
2. `feat(ch13): add 13.2 sdlc models lesson`
3. `feat(ch13): add 13.3 requirement engineering lesson`
4. `feat(ch13): add 13.4 software testing lesson`
5. `feat(ch13): add 13.5 design pattern lesson`
6. `feat(ch13): add 13.6 some differences in software engineering lesson`
7. `feat(ch13): add MCQ bank`
8. `feat(ch13): add written questions and rubrics`
9. `test(ch13): verify visualizer logic and register lessons`

## Done when
- [ ] All 6 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `39-chapter-14-discrete-mathematics`
