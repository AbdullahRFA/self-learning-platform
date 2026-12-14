# Task 19 — Chapter 06: Database Management System / Database Systems (part 2 of 2)

**Branch:** `feature/19-chapter-06-database-management-system-part-2`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `18-chapter-06-database-management-system-part-1` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/06-database-management-system/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

The chapter folder already exists from earlier parts. Extend `index.ts` and the banks; never change existing question IDs. This is the last part: set `contentComplete: true`.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** ER diagram builder examples; SQL JOIN visualizer; step-by-step normalization to BCNF; transaction state diagram; deadlock wait-for graph; data flow diagram levels
**Worked example types:** candidate key finding by closure; normalization of a banking relation; SQL query analysis with result tables; schedule serializability where covered
**Accuracy rules:** Run every SQL query against sample data and show the real result. Say which SQL dialect is used when syntax differs.

**Question banks**
- MCQs: at least 40 new ones in this part (5 per sub-topic); the whole chapter needs at least 80
- Written: at least 2 new questions in this part; the whole chapter needs at least two 5-mark and two 10-mark
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (6.9 to 6.16)

### 6.9 SQL JOIN
File: `6-9-sql-join.tsx`
* **Types of Joins:** `INNER JOIN`, `LEFT (OUTER) JOIN`, `RIGHT (OUTER) JOIN`, `FULL (OUTER) JOIN`, `CROSS JOIN` (Cartesian Product), and `SELF JOIN`.
* **Set Operations:** `UNION` vs. `UNION ALL`, `INTERSECT`, and `EXCEPT` / `MINUS`.

### 6.10 Normalization
File: `6-10-normalization.tsx`
* **Functional Dependencies (FD):** Trivial vs. Non-trivial FDs, Armstrong's Axioms, Attribute Closure ($X^+$), and Finding Candidate Keys.
* **Normal Forms (Top Written Topic):**
  * **1NF:** Atomic values, no repeating groups.
  * **2NF:** In 1NF + No Partial Dependency (non-prime attribute dependent on part of a candidate key).
  * **3NF:** In 2NF + No Transitive Dependency ($X \rightarrow Y \rightarrow Z$).
  * **BCNF (Boyce-Codd Normal Form):** For every non-trivial FD $X \rightarrow Y$, $X$ must be a Super Key.
  * **4NF & 5NF:** Multi-valued dependency (MVD) and Join dependency; Lossless-join and Dependency-preserving decomposition.

### 6.11 SQL Logical Operators
File: `6-11-sql-logical-operators.tsx`
* **Filtering & Pattern Matching:** `AND`, `OR`, `NOT`, `IN`, `NOT IN`, `BETWEEN ... AND`, `IS NULL` / `IS NOT NULL`, `LIKE` wildcards (`%` and `_`), `EXISTS` / `NOT EXISTS`, `ANY`, and `ALL`.

### 6.12 States of Transaction & Deadlock
File: `6-12-states-of-transaction-and-deadlock.tsx`
* **Transaction State Diagram:** Active $\rightarrow$ Partially Committed $\rightarrow$ Committed; Failed $\rightarrow$ Aborted $\rightarrow$ Terminated.
* **Concurrency Control & Schedules:** Serial vs. Concurrent schedules; Conflict Serializability (Precedence Graph cycle check) and View Serializability; Recoverable vs. Cascadeless schedules.
* **Lock-Based Protocols & Deadlock:** Shared Lock (S) vs. Exclusive Lock (X), Two-Phase Locking (2PL - Growing & Shrinking phases), Strict 2PL, Timestamp Ordering, and Deadlock handling (`Wait-Die` & `Wound-Wait`).

### 6.13 Database Security
File: `6-13-database-security.tsx`
* **Threats & Defenses:** SQL Injection (SQLi) attacks and prevention via Parameterized Queries / Prepared Statements; Discretionary Access Control (DAC), Mandatory Access Control (MAC), Role-Based Access Control (RBAC), Views for data hiding, and Transparent Data Encryption (TDE).

### 6.14 Data Flow Diagram
File: `6-14-data-flow-diagram.tsx`
* **DFD Symbols & Levels:** External Entity, Process, Data Store, and Data Flow; Context Diagram (Level 0), Level 1 DFD, and Level 2 DFD rules (balancing, no direct store-to-store or entity-to-entity flows).

### 6.15 Cloud Database
File: `6-15-cloud-database.tsx`
* **Cloud DB Architectures:** DBaaS (Database-as-a-Service), AWS RDS, Amazon DynamoDB, Azure SQL, Sharding/Partitioning, Replication (Master-Slave, Multi-Master), and CAP Theorem (Consistency, Availability, Partition Tolerance).

### 6.16 SQL Query Analysis
File: `6-16-sql-query-analysis.tsx`
* **High-Frequency Written SQL Queries:**
  * Finding the $N^{th}$ highest/lowest salary (using `LIMIT`/`OFFSET`, `DENSE_RANK()`, or correlated subqueries).
  * Finding and deleting duplicate records.
  * Aggregate queries using `GROUP BY`, `HAVING`, `COUNT()`, `SUM()`, `AVG()`.
  * Department-wise maximum/average calculations and Self-Join employee-manager queries.

## Commit plan (minimum)
1. `feat(ch06): add 6.9 sql join lesson`
2. `feat(ch06): add 6.10 normalization lesson`
3. `feat(ch06): add 6.11 sql logical operators lesson`
4. `feat(ch06): add 6.12 states of transaction & deadlock lesson`
5. `feat(ch06): add 6.13 database security lesson`
6. `feat(ch06): add 6.14 data flow diagram lesson`
7. `feat(ch06): add 6.15 cloud database lesson`
8. `feat(ch06): add 6.16 sql query analysis lesson`
9. `feat(ch06): add MCQ bank`
10. `feat(ch06): add written questions and rubrics`
11. `test(ch06): verify visualizer logic and register lessons`

## Done when
- [ ] All 8 sub-topic pages in this task render with the four sections
- [ ] Every bullet in the list above is covered
- [ ] Code, SQL and calculations are verified by running or testing them
- [ ] Visualizers work by keyboard and on a phone
- [ ] `check:content` passes
- [ ] `npm run verify` passes, the branch is pushed, merged into `main`, and `main` is pushed

## Manual steps for me
Spot-check a few lessons and answers; you are the final content reviewer.

**Next task:** `20-chapter-07-data-communication-and-networking-part-1`
