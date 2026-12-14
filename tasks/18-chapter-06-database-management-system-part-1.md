# Task 18 — Chapter 06: Database Management System / Database Systems (part 1 of 2)

**Branch:** `feature/18-chapter-06-database-management-system-part-1`
**Requirements:** FR-CONT-01, 02; FR-EXAM-01, 02 (banks)
**Before starting:** `17-chapter-05-data-structure-and-algorithm-part-2` is merged into `main` (check `docs/PROGRESS.md`; stop if it is not).

Read `AGENTS.md` and `docs/PROGRESS.md` first. Follow the Git workflow in AGENTS.md section 8: update `main`, create the branch above from it, commit in parts, push, merge into `main`, push `main`. Do only this task.

## Build
Chapter folder: `src/content/it-bank/06-database-management-system/`
Follow `docs/CONTENT_GUIDE.md` and reuse existing components.

This chapter is split. Create the chapter folder, `index.ts` (with `contentComplete: false`), both banks and the loader entry now.

**For every sub-topic below:** a lesson with (1) simple exam-focused explanation with definitions, formulas and comparison tables, (2) at least one diagram, plus an interactive visualizer where the idea involves steps or structure, (3) at least one bank-exam-style worked example, (4) a practice section with hints and explanations. Cover every bullet listed. English, with key terms clearly defined.

**Visualizer ideas for this chapter (build those that belong to this part):** ER diagram builder examples; SQL JOIN visualizer; step-by-step normalization to BCNF; transaction state diagram; deadlock wait-for graph; data flow diagram levels
**Worked example types:** candidate key finding by closure; normalization of a banking relation; SQL query analysis with result tables; schedule serializability where covered
**Accuracy rules:** Run every SQL query against sample data and show the real result. Say which SQL dialect is used when syntax differs.

**Question banks**
- MCQs: at least 40 new ones in this part (5 per sub-topic)
- Written: at least 2 new questions in this part
- Check every answer independently before committing. Exactly one option is correct.

## Sub-topics (6.1 to 6.8)

### 6.1 Database
File: `6-1-database.tsx`
* **DBMS Fundamentals:** File Processing System vs. DBMS; Data Abstraction (Physical, Logical, View levels); Data Independence (Physical vs. Logical); Database Users & DBA responsibilities.
* **Data Models:** Relational, Hierarchical, Network, Object-Oriented, and NoSQL models (Document, Key-Value, Column-family, Graph).

### 6.2 Degree of Relationship
File: `6-2-degree-of-relationship.tsx`
* **Relationship Degrees:** Unary (Recursive), Binary, and Ternary relationships.
* **Cardinality Ratios & Participation:** One-to-One (1:1), One-to-Many (1:N), Many-to-One (N:1), Many-to-Many (M:N); Total Participation (double line) vs. Partial Participation (single line).

### 6.3 Transaction/ACID property
File: `6-3-transaction-acid-property.tsx`
* **ACID Properties (Essential Banking Concept):**
  * **Atomicity:** All-or-nothing execution (managed by Transaction Manager / Undo-Redo logs).
  * **Consistency:** Preserving database integrity constraints before and after transaction.
  * **Isolation:** Concurrent execution without interference (Isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable).
  * **Durability:** Committed changes survive system crashes (managed by Recovery Manager).

### 6.4 File Organization
File: `6-4-file-organization.tsx`
* **Record Storage & Indexing:** Heap (unordered), Sequential (sorted), and Hash file organizations.
* **Database Indexing:** Primary Index, Clustered Index, Secondary Index; Dense vs. Sparse Index; B+ Tree indexing structure.

### 6.5 Database Schema
File: `6-5-database-schema.tsx`
* **Schema vs. Instance:** Logical blueprint vs. snapshot of data at a specific moment; Three-Schema Architecture (External, Conceptual, Internal schemas) and Mappings.

### 6.6 ER model
File: `6-6-er-model.tsx`
* **ER Diagram Components:** Strong Entity vs. Weak Entity (Identifying relationship, Partial key/Discriminator); Attributes (Simple, Composite, Single-valued, Multi-valued, Derived).
* **Enhanced ER (EER) Concepts:** Generalization, Specialization, and Aggregation.
* **ER-to-Relational Mapping:** Converting entities, relationships (especially M:N into junction tables), and multi-valued attributes into relational tables (Frequent written design question).

### 6.7 Key Constraints
File: `6-7-key-constraints.tsx`
* **Database Keys:** Super Key, Candidate Key, Primary Key, Alternate Key, Foreign Key, Composite Key, and Surrogate Key.
* **Integrity Constraints:** Domain Constraint, Entity Integrity Constraint (Primary Key cannot be NULL), Referential Integrity Constraint (`ON DELETE CASCADE`, `SET NULL`, `RESTRICT`), and Key Constraints.

### 6.8 SQL Commands
File: `6-8-sql-commands.tsx`
* **SQL Command Sub-Languages:**
  * **DDL (Data Definition Language):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` (Auto-committed).
  * **DML (Data Manipulation Language):** `SELECT`, `INSERT`, `UPDATE`, `DELETE`.
  * **DCL (Data Control Language):** `GRANT`, `REVOKE`.
  * **TCL (Transaction Control Language):** `COMMIT`, `ROLLBACK`, `SAVEPOINT`.
* **Key Comparisons:** `DELETE` vs. `TRUNCATE` vs. `DROP`; `WHERE` vs. `HAVING`; `CHAR` vs. `VARCHAR`.

## Commit plan (minimum)
1. `feat(ch06): add 6.1 database lesson`
2. `feat(ch06): add 6.2 degree of relationship lesson`
3. `feat(ch06): add 6.3 transaction/acid property lesson`
4. `feat(ch06): add 6.4 file organization lesson`
5. `feat(ch06): add 6.5 database schema lesson`
6. `feat(ch06): add 6.6 er model lesson`
7. `feat(ch06): add 6.7 key constraints lesson`
8. `feat(ch06): add 6.8 sql commands lesson`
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

**Next task:** `19-chapter-06-database-management-system-part-2`
