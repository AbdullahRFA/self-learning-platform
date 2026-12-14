# COMPACT IT Written: Complete Master Syllabus & High-Yield Sub-Topics for Bank IT Exams

> **Exam Context & Strategy:** Curated specifically for **Bangladesh Bank (Assistant Programmer, Assistant Maintenance Engineer, Senior Officer - IT)** and **Combined Bank (Officer IT / Senior Officer IT)** Preliminary & Written examinations (BIBM, CTI, AUST, and IBA patterns). Mastering every sub-topic listed below ensures 100% coverage of both MCQ and 10-mark analytical/problem-solving written questions.

---

## 01. Computer Fundamentals (Pages 01–34)

### 1.1 Computer Generation & Types (Page 02)
* **Generations of Computers (1st to 5th):** Core switching technology (Vacuum Tubes, Transistors, ICs, Microprocessors/VLSI, AI/ULSI), programming languages used, memory types, and key examples (ENIAC, UNIVAC, IBM 360).
* **Classification by Size & Processing Power:** Supercomputers (FLOPS, Cray, Summit), Mainframes (Banking transaction processing), Minicomputers, Microcomputers, and Workstations.
* **Classification by Data Handling:** Analog, Digital, and Hybrid computers with real-world banking/industrial applications.

### 1.2 Central Processing Unit (Page 08)
* **CPU Architecture & Components:** Arithmetic Logic Unit (ALU), Control Unit (CU - Hardwired vs. Microprogrammed), and Memory Unit (Registers).
* **Instruction Execution Cycle (Fetch-Decode-Execute):** Role of Program Counter (PC), Instruction Register (IR), Memory Address Register (MAR), and Memory Data Register (MDR).
* **CPU Performance Metrics:** Clock speed (GHz), CPI (Cycles Per Instruction), MIPS, MFLOPS, and Multi-core vs. Hyper-threading architectures.

### 1.3 Computer Memory (Page 10)
* **Memory Hierarchy:** Speed, cost per bit, capacity, and volatility pyramid (Registers $\rightarrow$ Cache $\rightarrow$ Main Memory $\rightarrow$ Secondary Storage).
* **Primary Memory:** SRAM vs. DRAM (refresh cycles, flip-flops vs. capacitors), SDRAM, DDR4/DDR5; ROM types (PROM, EPROM, EEPROM, Flash Memory).
* **Cache Memory (L1, L2, L3):** Spatial and Temporal Locality of Reference; Cache Mapping Techniques (Direct, Fully Associative, Set-Associative) and Cache Hit/Miss Ratio calculations (Frequently asked in BIBM written exams).
* **Secondary & Optical Storage:** HDD structure (Tracks, Sectors, Cylinders, Seek time, Rotational latency), SSD (NAND Flash, Wear leveling), RAID basics, and Optical disks (CD/DVD/Blu-ray).

### 1.4 Computer Hardware Component (Page 19)
* **Motherboard & Chipsets:** Northbridge vs. Southbridge architecture, BIOS vs. UEFI, CMOS battery, and POST (Power-On Self-Test).
* **Input & Output Devices:** OCR, OMR, MICR (Magnetic Ink Character Recognition - crucial for Bank Cheque processing), Barcode/QR scanners, POS terminals, and Impact vs. Non-impact printers.
* **Ports & Interfaces:** USB standards (USB 3.x, Type-C, Thunderbolt), HDMI, DisplayPort, RJ-45, and SATA vs. NVMe PCIe lanes.

### 1.5 Computer Software (Page 23)
* **System Software:** Operating Systems, Device Drivers, Firmware, and Utility Programs (Disk Defragmenter, Disk Cleanup, Backup tools).
* **Language Translators:** Differences and working mechanisms of Compiler, Interpreter, and Assembler.
* **Application Software & Licensing:** Proprietary vs. Open-Source Software (FOSS), Freeware, Shareware, SaaS, and General Public License (GPL).

### 1.6 Computer Virus (Page 27)
* **Malware Taxonomy:** Virus, Worm, Trojan Horse, Ransomware, Spyware, Adware, Rootkits, Keyloggers, and Logic Bombs.
* **Infection Mechanisms:** Boot Sector Virus, Macro Virus, Polymorphic Virus, and File Infector Virus.
* **Prevention & Remediation:** Signature-based vs. Heuristic Antivirus detection, Quarantine, Sandbox analysis, and Patch management.

### 1.7 File System (Page 28)
* **File System Architectures:** FAT16, FAT32, exFAT, NTFS (Master File Table, Journaling, File permissions, Encryption), and Linux file systems (ext3, ext4, XFS).
* **File Allocation Methods:** Contiguous Allocation, Linked Allocation, and Indexed Allocation (Inodes) — advantages, fragmentation issues, and access speeds.
* **Directory Structures:** Single-level, Two-level, Tree-structured, and Acyclic-Graph directories.

### 1.8 Computer Bus (Page 29)
* **System Bus Architecture:** Data Bus (bidirectional, determines word size), Address Bus (unidirectional, determines maximum addressable memory $2^n$), and Control Bus (Read/Write, Interrupt, Clock signals).
* **Bus Arbitration & Standards:** Daisy Chaining, Polling, PCI Express (PCIe), ISA, and USB bus protocols.

### 1.9 Computer Keyboard Shortcut Keys (Page 30)
* **Windows OS & Explorer Shortcuts:** `Win + L`, `Win + D`, `Win + E`, `Win + R`, `Ctrl + Shift + Esc`, `Alt + Tab`, `Shift + Delete`.
* **MS Word & Browser Power Shortcuts:** `Ctrl + Shift + N`, `Ctrl + H`, `Ctrl + K`, `Ctrl + [ / ]`, `Ctrl + Shift + T` (reopen closed tab), `Ctrl + F5` (hard refresh).

### 1.10 Microsoft Excel (Page 32)
* **Cell Referencing:** Relative (`A1`), Absolute (`$A$1`), and Mixed (`$A1` / `A$1`) referencing.
* **Must-Know Excel Functions for Bank Exams:** `VLOOKUP`, `HLOOKUP`, `INDEX-MATCH`, `IF`, `SUMIF` / `SUMIFS`, `COUNTIF` / `COUNTIFS`, `PMT` (Loan EMI calculation), `NPV`, and `IRR`.
* **Data Analysis Tools:** Pivot Tables, Conditional Formatting, Data Validation, Macros (VBA basics), and Common Excel Errors (`#N/A`, `#VALUE!`, `#REF!`, `#DIV/0!`, `#NAME?`).

---

## 02. Computer Organization & Architecture (Pages 35–47)

### 2.1 Computer Architecture (Page 35)
* **Von Neumann vs. Harvard Architecture:** Shared vs. separate instruction/data memory, Von Neumann bottleneck, and modern Modified Harvard architecture.
* **ISA Design Philosophies:** CISC vs. RISC architectures (instruction length, addressing modes, register count, pipelining efficiency).
* **Flynn's Taxonomy:** SISD, SIMD, MISD, and MIMD parallel architectures.
* **Addressing Modes:** Immediate, Direct, Indirect, Register, Register Indirect, Indexed, and Relative Addressing (calculating effective address).

### 2.2 Registers in Computer Architecture (Page 38)
* **Special-Purpose Registers:** Program Counter (PC), Instruction Register (IR), Memory Address Register (MAR), Memory Data/Buffer Register (MDR/MBR), Accumulator (AC), and Stack Pointer (SP).
* **Flag / Status Register (PSW):** Zero (Z), Carry (C), Sign (S), Overflow (V), Parity (P), and Auxiliary Carry (AC) flags.

### 2.3 Pipelining (Page 40)
* **Instruction Pipelining Stages:** IF (Instruction Fetch), ID (Instruction Decode), EX (Execute), MEM (Memory Access), and WB (Write Back).
* **Pipeline Performance Math (High-Yield Written Topic):** Speedup factor $S = \frac{k \cdot n}{k + n - 1}$, Throughput, Efficiency, and Clock cycle time calculation with latch delays.

### 2.4 Data Hazards (Page 41)
* **Types of Pipeline Hazards:** Structural Hazards (hardware resource conflicts), Data Hazards, and Control/Branch Hazards.
* **Data Hazard Classifications:** RAW (Read After Write - True Dependency), WAR (Write After Read - Anti-Dependency), and WAW (Write After Write - Output Dependency).
* **Hazard Resolution Techniques:** Operand Forwarding (Bypassing), Pipeline Stalling (Bubbles), Instruction Scheduling, Delayed Branching, and Dynamic Branch Prediction.

### 2.5 Interrupts (Page 43)
* **Interrupt Types:** Hardware Interrupts (Maskable vs. Non-Maskable/NMI) vs. Software Interrupts (Traps/Exceptions, System calls).
* **Interrupt Handling Mechanism:** Interrupt Service Routine (ISR), Interrupt Vector Table (IVT), saving CPU state onto the stack, and Daisy Chain / Priority Interrupt Controller (8259 PIC).
* **I/O Transfer Techniques:** Programmed I/O, Interrupt-Driven I/O, and Direct Memory Access (DMA - Cycle Stealing vs. Burst Mode).

---

## 03. Programming in C / Computer Programming (Pages 48–143)

### 3.1 Introduction (Page 48)
* **Structure of a C Program:** Preprocessor directives (`#include`, `#define`), Global declarations, `main()` function, and Compilation stages (Preprocessing $\rightarrow$ Compilation $\rightarrow$ Assembly $\rightarrow$ Linking).
* **Formatted & Unformatted I/O:** `printf()`, `scanf()` format specifiers (`%d`, `%f`, `%c`, `%s`, `%p`, `%u`), return values of `printf`/`scanf`, `getchar()`, `putchar()`, and `fgets()`.

### 3.2 Keywords (Page 50)
* **32 ANSI C Keywords:** Categorization into Data types, Control flow, Storage classes, and User-defined types.
* **Special Purpose Keywords:** `const`, `volatile` (hardware/embedded relevance), `typedef`, `sizeof` (compile-time operator), and `return`.

### 3.3 Variable (Page 51)
* **Identifier Rules & Scope:** Local vs. Global variables, Block scope, Function scope, and Variable shadowing.
* **Storage Classes (Crucial for Output Tracing):** `auto`, `static` (persistence across function calls), `extern` (multi-file linkage), and `register` — default values, storage location, scope, and lifetime.

### 3.4 Data types (Page 53)
* **Primitive Data Types & Modifiers:** `int`, `char`, `float`, `double`, `void`; `signed`, `unsigned`, `short`, `long` — memory sizes (16-bit vs. 32/64-bit) and value ranges ($-2^{n-1}$ to $2^{n-1}-1$).
* **Type Conversion:** Implicit Type Promotion (Integer promotion rules) vs. Explicit Type Casting, and Integer Overflow/Underflow behavior.
* **User-Defined Types:** `struct` (Structure padding & memory alignment), `union` (shared memory allocation), and `enum`.

### 3.5 Operators (Page 57)
* **Operator Categories:** Arithmetic, Relational, Logical (Short-circuit evaluation in `&&` and `||`), Bitwise (`&`, `|`, `^`, `~`, `<<`, `>>`), Assignment, and Increment/Decrement (`++i` vs. `i++`).
* **Operator Precedence & Associativity:** Evaluating complex expressions without parentheses (frequent MCQ & written trap).

### 3.6 Programming Errors (Page 59)
* **Error Classifications:** Syntax Errors (Compile-time), Semantic Errors, Linker Errors (undefined reference), Runtime Errors (Division by zero, Segmentation fault, Stack overflow), and Logical Errors.

### 3.7 Conditional Operator in C (Page 62)
* **Decision Control Structures:** `if`, `if-else`, `else-if` ladder, dangling `else` problem, and `switch-case` (fall-through behavior, valid expression types).
* **Ternary Operator (`? :`):** Nested ternary expressions and converting `if-else` blocks into concise ternary statements.
* **Looping & Jump Statements:** `for`, `while`, `do-while` (entry vs. exit controlled), `break`, `continue`, and `goto`.

### 3.8 Parameter passing (Page 72)
* **Function Mechanics:** Function declaration (prototype), definition, call stack frame, and Activation Record.
* **Call by Value vs. Call by Reference (Pointers):** Memory modifications, swapping two numbers with/without a third variable, and passing arrays/structures to functions.

### 3.9 Recursion (Page 73)
* **Recursion Fundamentals:** Base case, Recursive case, Call Stack trace, and Stack Overflow.
* **Types of Recursion:** Direct, Indirect, Tail Recursion (optimization), and Tree Recursion.
* **Classic Recursive Problems:** Factorial, Fibonacci series, GCD (Euclidean algorithm), Tower of Hanoi ($2^n - 1$ moves), and Binary Search.

### 3.10 C Array (Page 75)
* **1D & 2D Arrays:** Contiguous memory allocation, Address calculation formulas (Row-Major vs. Column-Major order), and Array initialization rules.
* **Pointers & Arrays:** Array decay to pointer, `arr[i]` vs. `*(arr + i)` vs. `i[arr]`, Pointer arithmetic, and Dynamic Memory Allocation (`malloc()`, `calloc()`, `realloc()`, `free()`, Memory leaks, Dangling & Wild pointers).
* **String Handling:** Null-terminated character arrays (`\0`), `strlen()`, `strcpy()`, `strcat()`, `strcmp()`, and buffer overflow risks.

### 3.11 C Output Problems (Page 79)
* **High-Frequency Exam Traps:** Pre/post-increment inside `printf()`, `static` variable counters inside loops/functions, short-circuit logical expressions, pointer dereferencing (`*p++` vs. `(*p)++`), and bitwise shift operations.

### 3.12 Determine Error (Page 90)
* **Code Debugging Checklist:** Modifying `const` variables, missing `break` or invalid `case` labels, uninitialized pointers/dereferencing `NULL`, array out-of-bounds, and returning address of a local variable.

### 3.13 C Programming Problem & Solve (Page 91)
* **Must-Practice Written Coding Problems:**
  * Number theory: Prime check, Armstrong number, Palindrome number, Strong/Perfect number, LCM & GCD, Fibonacci sequence.
  * Pattern printing: Pyramid, Diamond, Floyd's triangle, Pascal's triangle.
  * Array & Matrix: Second largest element, Array rotation, Matrix multiplication, Transpose, Trace/Diagonal sum.
  * String manipulation: String reversal without library functions, Palindrome check, Vowel/Consonant frequency count.

---

## 04. Object-Oriented Programming (OOP) (Pages 144–202)

### 4.1 OOP Features (Page 144)
* **Core Pillars of OOP:**
  * **Encapsulation:** Data hiding using access specifiers (`private`, `protected`, `public`), getters/setters.
  * **Abstraction:** Hiding implementation details using Abstract Classes and Interfaces.
  * **Inheritance:** Single, Multilevel, Multiple, Hierarchical, and Hybrid inheritance; The Diamond Problem and Virtual Inheritance.
  * **Polymorphism:** Compile-time/Static (Function & Operator Overloading) vs. Runtime/Dynamic (Method Overriding, Virtual Functions, V-Table & V-Ptr).
* **Class & Object Essentials:** Constructors (Default, Parameterized, Copy Constructor - Shallow vs. Deep Copy), Destructors (Virtual Destructors), `this` pointer, `static` data members & member functions, and `friend` functions/classes.

### 4.2 Pointer & Reference (Page 154)
* **Pointers vs. References in C++:** Nullability, reassignment, memory address behavior, and syntax differences.
* **Dynamic Memory in C++:** `new` and `delete` operators vs. `malloc()` and `free()` (constructor/destructor invocation).
* **Smart Pointers (Modern C++):** `unique_ptr`, `shared_ptr`, and `weak_ptr` concepts.

### 4.3 Output Problems (C++) (Page 162)
* **C++ Specific Output Scenarios:** Constructor and Destructor execution order in inheritance hierarchies, Virtual vs. Non-virtual function dispatch via base class pointers, Copy constructor invocation, and Default function arguments.

### 4.4 Programming Problems (C++) (Page 164)
* **OOP Design & Implementation Tasks:** Operator overloading (`+`, `==`, `<<`), Bank Account class simulation (Deposit, Withdraw, Balance inquiry with encapsulation), Shape area calculation using runtime polymorphism, and Function templates.

### 4.5 Java Programming (Page 176)
* **Java Architecture:** JDK vs. JRE vs. JVM, Bytecode, Platform independence ("Write Once, Run Anywhere"), and Garbage Collection.
* **Core Java Concepts:** `final`, `finally`, and `finalize()`; `String` (String Constant Pool, immutability) vs. `StringBuilder` vs. `StringBuffer`; `super` and `this` keywords; Static blocks.
* **Interfaces & Abstract Classes:** Multiple inheritance via Interfaces, `default` and `static` methods in Java 8+ interfaces.
* **Exception Handling & Multithreading:** Checked vs. Unchecked exceptions (`try-catch-finally`, `throw` vs. `throws`), Thread lifecycle, `Runnable` vs. `Thread`, and `synchronized` keyword.

### 4.6 Java Output Programs (Page 188)
* **Java Output Traps:** String pool reference comparison (`==` vs. `.equals()`), Static vs. Instance initialization block order, Method overriding with covariant return types, and Exception propagation in `try-catch-finally`.

### 4.7 Some Java Programs (Page 194)
* **Standard Java Written Problems:** Custom Exception creation, Multithreaded producer-consumer or counter synchronization, Java Collections (`ArrayList`, `HashMap`, `HashSet`) manipulation, and Interface implementation.

---

## 05. Data Structure and Algorithm (Pages 203–274)

### 5.1 Data Structure (Page 203)
* **Classification:** Linear (Array, Linked List, Stack, Queue) vs. Non-Linear (Tree, Graph); Static vs. Dynamic data structures; Abstract Data Types (ADT).
* **Asymptotic Complexity Analysis:** Big-O ($O$), Big-Omega ($\Omega$), and Big-Theta ($\Theta$) notations; Best, Average, and Worst-case complexity comparison; Space complexity.

### 5.2 Linked List (Page 209)
* **Types of Linked Lists:** Singly Linked List, Doubly Linked List, Circular Linked List, and Doubly Circular Linked List.
* **Core Operations & Algorithms:** Insertion/Deletion at beginning, middle, and end ($O(1)$ vs. $O(n)$), Reversing a linked list, Detecting a cycle (Floyd's Cycle-Finding / Tortoise and Hare algorithm), and Array vs. Linked List comparison.

### 5.3 Stack & Queue (Page 213)
* **Stack (LIFO):** Push, Pop, Peek operations; Overflow/Underflow; Applications (Function call stack, Parenthesis balancing, Undo/Redo, Backtracking).
* **Queue (FIFO):** Enqueue, Dequeue; Circular Queue (solving false overflow), Priority Queue, and Double-Ended Queue (Deque).
* **Implementations:** Implementing Stack using Queues and Queue using Stacks (classic interview & written question).

### 5.4 Tree (Page 218)
* **Tree Terminology & Properties:** Root, Leaf, Height, Depth, Degree; Strict/Full, Complete, Perfect, and Degenerate Binary Trees (node-to-height mathematical relations).
* **Binary Tree Traversals (Must-Know for Written):** Preorder (Root-L-R), Inorder (L-Root-R), Postorder (L-R-Root), and Level-Order (BFS); Reconstructing a unique Binary Tree from Inorder + Preorder/Postorder traversals.
* **Binary Search Tree (BST):** Search, Insertion, Deletion (3 cases: leaf, 1 child, 2 children using Inorder Successor/Predecessor), and Skewed BST worst-case ($O(n)$).
* **Balanced Search Trees & Heaps:** AVL Trees (Balance Factor $\in \{-1, 0, 1\}$, LL, RR, LR, RL rotations), B-Trees & B+ Trees (Database indexing), Min-Heap & Max-Heap (`Heapify` operation).

### 5.5 Shortest path algorithms (Page 230)
* **Single-Source Shortest Path:** Dijkstra's Algorithm (Greedy, non-negative weights, step-by-step table tracing) and Bellman-Ford Algorithm (handles negative edge weights, detects negative cycles).
* **All-Pairs Shortest Path:** Floyd-Warshall Algorithm (Dynamic Programming, $O(V^3)$).

### 5.6 Graph (Page 237)
* **Graph Representations:** Adjacency Matrix ($O(V^2)$ space) vs. Adjacency List ($O(V + E)$ space); Directed, Undirected, Weighted, and Bipartite graphs.
* **Graph Traversal Algorithms:** Breadth-First Search (BFS using Queue, shortest path in unweighted graph) and Depth-First Search (DFS using Stack/Recursion, cycle detection, topological sorting).
* **Minimum Spanning Tree (MST):** Prim's Algorithm and Kruskal's Algorithm (Disjoint Set Union / Union-Find) — tracing MST cost step-by-step.

### 5.7 Searching & Sorting Technique (Page 246)
* **Searching Algorithms:** Linear Search ($O(n)$), Binary Search ($O(\log n)$ - iterative & recursive, trace steps), and Hashing (Hash functions, Collision resolution: Chaining, Linear Probing, Quadratic Probing, Double Hashing, Load Factor).
* **Sorting Algorithms (Compare Time, Space, Stability, In-place):**
  * Quadratic sorts: Bubble Sort, Selection Sort, Insertion Sort.
  * Efficient $O(n \log n)$ sorts: Merge Sort (Divide & Conquer), Quick Sort (Partitioning, pivot selection, worst-case $O(n^2)$), and Heap Sort.
  * Non-comparison sorts: Counting Sort and Radix Sort ($O(n + k)$).

### 5.8 Expression Parsing (Page 266)
* **Notations:** Infix, Prefix (Polish), and Postfix (Reverse Polish) notations.
* **Stack-Based Conversions & Evaluations:** Step-by-step stack trace converting Infix to Postfix/Prefix and evaluating Postfix expressions (guaranteed 5–10 mark question in Bank IT written exams).

### 5.9 Algorithms (Page 267)
* **Algorithm Design Paradigms:**
  * **Divide and Conquer:** Binary Search, Merge Sort, Quick Sort, Master Theorem ($T(n) = aT(n/b) + f(n)$).
  * **Greedy Method:** Fractional Knapsack, Huffman Coding (variable-length prefix codes), Activity Selection, Prim's/Kruskal's.
  * **Dynamic Programming (DP):** Overlapping subproblems & Optimal substructure; 0/1 Knapsack, Longest Common Subsequence (LCS), Matrix Chain Multiplication, Coin Change.
  * **Backtracking & Branch and Bound:** N-Queens problem, Subset Sum, Traveling Salesperson Problem (TSP).

---

## 06. Database Management System / Database Systems (Pages 275–353)

### 6.1 Database (Page 275)
* **DBMS Fundamentals:** File Processing System vs. DBMS; Data Abstraction (Physical, Logical, View levels); Data Independence (Physical vs. Logical); Database Users & DBA responsibilities.
* **Data Models:** Relational, Hierarchical, Network, Object-Oriented, and NoSQL models (Document, Key-Value, Column-family, Graph).

### 6.2 Degree of Relationship (Page 279)
* **Relationship Degrees:** Unary (Recursive), Binary, and Ternary relationships.
* **Cardinality Ratios & Participation:** One-to-One (1:1), One-to-Many (1:N), Many-to-One (N:1), Many-to-Many (M:N); Total Participation (double line) vs. Partial Participation (single line).

### 6.3 Transaction/ACID property (Page 280)
* **ACID Properties (Essential Banking Concept):**
  * **Atomicity:** All-or-nothing execution (managed by Transaction Manager / Undo-Redo logs).
  * **Consistency:** Preserving database integrity constraints before and after transaction.
  * **Isolation:** Concurrent execution without interference (Isolation levels: Read Uncommitted, Read Committed, Repeatable Read, Serializable).
  * **Durability:** Committed changes survive system crashes (managed by Recovery Manager).

### 6.4 File Organization (Page 281)
* **Record Storage & Indexing:** Heap (unordered), Sequential (sorted), and Hash file organizations.
* **Database Indexing:** Primary Index, Clustered Index, Secondary Index; Dense vs. Sparse Index; B+ Tree indexing structure.

### 6.5 Database Schema (Page 283)
* **Schema vs. Instance:** Logical blueprint vs. snapshot of data at a specific moment; Three-Schema Architecture (External, Conceptual, Internal schemas) and Mappings.

### 6.6 ER model (Page 284)
* **ER Diagram Components:** Strong Entity vs. Weak Entity (Identifying relationship, Partial key/Discriminator); Attributes (Simple, Composite, Single-valued, Multi-valued, Derived).
* **Enhanced ER (EER) Concepts:** Generalization, Specialization, and Aggregation.
* **ER-to-Relational Mapping:** Converting entities, relationships (especially M:N into junction tables), and multi-valued attributes into relational tables (Frequent written design question).

### 6.7 Key Constraints (Page 291)
* **Database Keys:** Super Key, Candidate Key, Primary Key, Alternate Key, Foreign Key, Composite Key, and Surrogate Key.
* **Integrity Constraints:** Domain Constraint, Entity Integrity Constraint (Primary Key cannot be NULL), Referential Integrity Constraint (`ON DELETE CASCADE`, `SET NULL`, `RESTRICT`), and Key Constraints.

### 6.8 SQL Commands (Page 300)
* **SQL Command Sub-Languages:**
  * **DDL (Data Definition Language):** `CREATE`, `ALTER`, `DROP`, `TRUNCATE`, `RENAME` (Auto-committed).
  * **DML (Data Manipulation Language):** `SELECT`, `INSERT`, `UPDATE`, `DELETE`.
  * **DCL (Data Control Language):** `GRANT`, `REVOKE`.
  * **TCL (Transaction Control Language):** `COMMIT`, `ROLLBACK`, `SAVEPOINT`.
* **Key Comparisons:** `DELETE` vs. `TRUNCATE` vs. `DROP`; `WHERE` vs. `HAVING`; `CHAR` vs. `VARCHAR`.

### 6.9 SQL JOIN (Page 309)
* **Types of Joins:** `INNER JOIN`, `LEFT (OUTER) JOIN`, `RIGHT (OUTER) JOIN`, `FULL (OUTER) JOIN`, `CROSS JOIN` (Cartesian Product), and `SELF JOIN`.
* **Set Operations:** `UNION` vs. `UNION ALL`, `INTERSECT`, and `EXCEPT` / `MINUS`.

### 6.10 Normalization (Page 313)
* **Functional Dependencies (FD):** Trivial vs. Non-trivial FDs, Armstrong's Axioms, Attribute Closure ($X^+$), and Finding Candidate Keys.
* **Normal Forms (Top Written Topic):**
  * **1NF:** Atomic values, no repeating groups.
  * **2NF:** In 1NF + No Partial Dependency (non-prime attribute dependent on part of a candidate key).
  * **3NF:** In 2NF + No Transitive Dependency ($X \rightarrow Y \rightarrow Z$).
  * **BCNF (Boyce-Codd Normal Form):** For every non-trivial FD $X \rightarrow Y$, $X$ must be a Super Key.
  * **4NF & 5NF:** Multi-valued dependency (MVD) and Join dependency; Lossless-join and Dependency-preserving decomposition.

### 6.11 SQL Logical Operators (Page 316)
* **Filtering & Pattern Matching:** `AND`, `OR`, `NOT`, `IN`, `NOT IN`, `BETWEEN ... AND`, `IS NULL` / `IS NOT NULL`, `LIKE` wildcards (`%` and `_`), `EXISTS` / `NOT EXISTS`, `ANY`, and `ALL`.

### 6.12 States of Transaction & Deadlock (Page 320)
* **Transaction State Diagram:** Active $\rightarrow$ Partially Committed $\rightarrow$ Committed; Failed $\rightarrow$ Aborted $\rightarrow$ Terminated.
* **Concurrency Control & Schedules:** Serial vs. Concurrent schedules; Conflict Serializability (Precedence Graph cycle check) and View Serializability; Recoverable vs. Cascadeless schedules.
* **Lock-Based Protocols & Deadlock:** Shared Lock (S) vs. Exclusive Lock (X), Two-Phase Locking (2PL - Growing & Shrinking phases), Strict 2PL, Timestamp Ordering, and Deadlock handling (`Wait-Die` & `Wound-Wait`).

### 6.13 Database Security (Page 326)
* **Threats & Defenses:** SQL Injection (SQLi) attacks and prevention via Parameterized Queries / Prepared Statements; Discretionary Access Control (DAC), Mandatory Access Control (MAC), Role-Based Access Control (RBAC), Views for data hiding, and Transparent Data Encryption (TDE).

### 6.14 Data Flow Diagram (Page 332)
* **DFD Symbols & Levels:** External Entity, Process, Data Store, and Data Flow; Context Diagram (Level 0), Level 1 DFD, and Level 2 DFD rules (balancing, no direct store-to-store or entity-to-entity flows).

### 6.15 Cloud Database (Page 338)
* **Cloud DB Architectures:** DBaaS (Database-as-a-Service), AWS RDS, Amazon DynamoDB, Azure SQL, Sharding/Partitioning, Replication (Master-Slave, Multi-Master), and CAP Theorem (Consistency, Availability, Partition Tolerance).

### 6.16 SQL Query Analysis (Page 339)
* **High-Frequency Written SQL Queries:**
  * Finding the $N^{th}$ highest/lowest salary (using `LIMIT`/`OFFSET`, `DENSE_RANK()`, or correlated subqueries).
  * Finding and deleting duplicate records.
  * Aggregate queries using `GROUP BY`, `HAVING`, `COUNT()`, `SUM()`, `AVG()`.
  * Department-wise maximum/average calculations and Self-Join employee-manager queries.

---

## 07. Data Communication & Computer Networking (Pages 354–465)

### 7.1 Data Communication (Page 354)
* **Core Components & Data Flow:** Sender, Receiver, Message, Medium, Protocol; Transmission Modes: Simplex, Half-Duplex, and Full-Duplex.
* **Performance Metrics:** Bandwidth (Hz vs. bps), Throughput, Latency/Delay (Propagation, Transmission, Queuing, Processing delay), and Jitter.

### 7.2 Digital Transmission (Page 358)
* **Digital-to-Digital Conversion:** Bit rate vs. Baud rate ($S = c \times N \times \frac{1}{r}$), Nyquist Bit Rate ($BitRate = 2 \times B \times \log_2 L$), and Shannon Capacity ($C = B \log_2 (1 + SNR)$ — frequent math problem).
* **Analog-to-Digital Conversion:** Pulse Code Modulation (PCM) — Sampling (Nyquist Theorem: $f_s \ge 2 f_{max}$), Quantization, and Encoding; Delta Modulation.
* **Transmission Modes:** Parallel vs. Serial Transmission (Asynchronous, Synchronous, Isochronous).

### 7.3 Line coding (Page 367)
* **Line Coding Schemes:** Unipolar (NRZ), Polar (NRZ-L, NRZ-I, RZ, Manchester, Differential Manchester), Bipolar (AMI, Pseudoternary), and Block Coding (`4B/5B`, `8B/10B`).
* **Key Characteristics:** Self-synchronization, DC component elimination, and Baseline wandering.

### 7.4 Modulation and Demodulation (Page 371)
* **Digital-to-Analog Modulation:** Amplitude Shift Keying (ASK), Frequency Shift Keying (FSK), Phase Shift Keying (PSK - BPSK, QPSK), and Quadrature Amplitude Modulation (QAM).
* **Constellation Diagrams:** Calculating bits per baud ($\log_2 M$) for QAM-16, QAM-64, and QAM-256.

### 7.5 Analog Transmission (Page 374)
* **Analog-to-Analog Modulation:** Amplitude Modulation (AM), Frequency Modulation (FM), and Phase Modulation (PM) — bandwidth formulas and noise immunity comparison.

### 7.6 Bandwidth Utilization (Page 376)
* **Multiplexing Techniques:** Frequency Division Multiplexing (FDM), Wavelength Division Multiplexing (WDM), and Time Division Multiplexing (Synchronous TDM vs. Statistical TDM).
* **Spread Spectrum:** Frequency Hopping Spread Spectrum (FHSS) and Direct Sequence Spread Spectrum (DSSS).

### 7.7 Transmission Media (Page 380)
* **Guided Media:** Twisted Pair Cable (UTP vs. STP, Cat5e, Cat6, Cat6a, T568A/T568B straight-through vs. crossover wiring), Coaxial Cable, and Fiber-Optic Cable (Single-mode vs. Multi-mode, Total Internal Reflection, Core/Cladding).
* **Unguided (Wireless) Media:** Radio Waves, Microwaves (Terrestrial & Satellite — GEO, MEO, LEO orbits), and Infrared.
* **Transmission Impairments:** Attenuation (Decibel $dB$ calculations), Distortion, and Noise (Thermal, Induced, Crosstalk, Impulse).

### 7.8 Switching (Page 388)
* **Switching Techniques:** Circuit Switching (dedicated path, setup/transfer/teardown), Packet Switching (Datagram approach vs. Virtual-Circuit approach), and Message Switching (Store-and-forward).

### 7.9 Topology (Page 390)
* **Physical & Logical Topologies:** Mesh (number of cables = $\frac{n(n-1)}{2}$), Star, Bus, Ring, Tree, and Hybrid topologies — fault tolerance, scalability, and cost trade-offs.

### 7.10 Computer Network (Page 394)
* **Network Classifications by Scale:** PAN, LAN, CAN, MAN, and WAN; Intranet vs. Extranet vs. Internet; Peer-to-Peer vs. Client-Server architectures.

### 7.11 Components of a Computer Network (Page 399)
* **Networking Hardware by OSI Layer:**
  * Physical Layer: Repeater, Hub (multiport repeater, single collision/broadcast domain).
  * Data Link Layer: Bridge, Layer-2 Switch (MAC address table, splits collision domains, single broadcast domain), NIC.
  * Network Layer: Router (IP routing table, splits broadcast domains), Layer-3 Switch.
  * Application/Multi-layer: Gateway, Firewall, Access Point (AP), Modem.

### 7.12 Network Models (Page 405)
* **OSI 7-Layer Reference Model:** Physical, Data Link, Network, Transport, Session, Presentation, Application — exact functions, Protocols, and PDU names (Bits, Frames, Packets, Segments, Data) at every layer.
* **TCP/IP Protocol Suite:** 4-Layer / 5-Layer architecture comparison with OSI; Encapsulation and Decapsulation process.

### 7.13 Congestion Control (Page 411)
* **Flow Control vs. Congestion Control:** Sliding Window Protocol, Go-Back-N ARQ, and Selective Repeat ARQ.
* **TCP Congestion Control Mechanisms:** Slow Start, Congestion Avoidance (AIMD - Additive Increase Multiplicative Decrease), Fast Retransmit, and Fast Recovery; Open-loop vs. Closed-loop (Leaky Bucket & Token Bucket algorithms).

### 7.14 IP Addressing (Page 416)
* **IPv4 Addressing (Guaranteed Written Math):** Dotted-decimal notation, Classful addressing (Classes A, B, C, D, E, Private IP ranges `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, Loopback `127.0.0.0/8`).
* **Subnetting & VLSM (Variable Length Subnet Masking):** CIDR notation (`/n`), calculating Network Address, Broadcast Address, First/Last Usable Host IP, Total Usable Hosts ($2^h - 2$), and Subnets ($2^s$).
* **NAT & PAT:** Network Address Translation, Port Address Translation, and IPv4 exhaustion solutions.
* **IPv6 Addressing:** 128-bit hexadecimal format, zero compression rules, Unicast/Multicast/Anycast, and Dual-Stack / Tunneling transition mechanisms.

### 7.15 Error Detection and Correction (Page 433)
* **Error Detection Methods:** Single-bit Parity, 2D Parity, Checksum, and Cyclic Redundancy Check (CRC — polynomial binary division worked examples).
* **Error Correction:** Hamming Distance ($d_{min}$ for detecting $s$ errors: $s+1$; for correcting $t$ errors: $2t+1$) and Hamming Code construction.

### 7.16 Protocols (Page 435)
* **Essential Protocols & Well-Known Port Numbers:**
  * Transport: TCP (3-Way Handshake: `SYN`, `SYN-ACK`, `ACK`, Connection termination) vs. UDP.
  * Application: HTTP (`80`), HTTPS (`443`), FTP (`20, 21`), SSH (`22`), Telnet (`23`), SMTP (`25`), DNS (`53` - Iterative vs. Recursive resolution), DHCP (`67, 68` - DORA process), POP3 (`110`), IMAP (`143`), SNMP (`161, 162`).
  * Network/Link: ARP, RARP, ICMP (`ping`, `traceroute`), IGMP.

### 7.17 Advance Networking (Routing) (Page 454)
* **Routing Algorithms & Protocols:** Static vs. Dynamic Routing; Interior Gateway Protocols (IGP): Distance Vector (**RIP** - Bellman-Ford, hop count max 15) vs. Link State (**OSPF** - Dijkstra, areas, cost metric); Exterior Gateway Protocol (EGP): Path Vector (**BGP**).

### 7.18 Some Others Topics (Page 459)
* **Modern Network Concepts:** VLAN (Virtual LAN, 802.1Q trunking), VPN (IPsec, SSL/TLS VPN), SDN (Software-Defined Networking - Control plane vs. Data plane), MPLS, and Wi-Fi Standards (802.11a/b/g/n/ac/ax).

### 7.19 Basic Networking Command (Cisco) (Page 461)
* **Cisco IOS Modes & Commands:** User EXEC (`>`), Privileged EXEC (`#`), Global Config (`(config)#`); `show ip interface brief`, `show running-config`, `show ip route`, `ip address`, `no shutdown`, and Windows/Linux diagnostic tools (`ipconfig`/`ifconfig`, `ping`, `tracert`/`traceroute`, `netstat`, `nslookup`).

---

## 08. Telecommunication (Pages 466–473)

### 8.1 Telecommunication (Page 466)
* **Telecom System Fundamentals:** PSTN, Cellular Network Architecture (MS, BTS, BSC, MSC, HLR, VLR), Frequency Reuse & Cell Splitting, and Handoff/Handover types (Hard vs. Soft handoff).
* **Wireless Generations (1G to 5G):** FDMA, TDMA, CDMA, GSM, GPRS, EDGE, UMTS (3G), LTE (4G - OFDMA), and 5G NR (mmWave, Massive MIMO, Network Slicing).

### 8.2 Internal Backbone (Page 469)
* **Core Telecom Infrastructure:** Optical Fiber Backbone (SONET/SDH, DWDM), Submarine Communications Cables (SEA-ME-WE 4, SEA-ME-WE 5, SEA-ME-WE 6 in Bangladesh context), ISP Tier-1/Tier-2/Tier-3 hierarchy, and IXP (Internet Exchange Point / BDIX).

---

## 09. Operating System (Pages 474–524)

### 9.1 Operating System (Page 474)
* **OS Core Functions & Types:** Batch, Multiprogramming, Time-Sharing/Multitasking, Multiprocessing, Real-Time OS (Hard vs. Soft RTOS), and Distributed OS.
* **OS Structures & Kernel:** Monolithic Kernel, Microkernel, Hybrid Kernel, Dual-Mode Operation (User Mode vs. Kernel Mode), and System Calls.

### 9.2 Process (Page 484)
* **Process Management:** Program vs. Process; Process Control Block (PCB); Process State Transition Diagram (New, Ready, Running, Waiting/Blocked, Terminated); Context Switching.
* **Threads:** User-level vs. Kernel-level threads, Multithreading models, and Process vs. Thread resource sharing.
* **CPU Scheduling Algorithms (High-Yield Written Calculation):** FCFS, SJF (Non-preemptive), SRTF (Preemptive), Priority Scheduling (Aging to prevent starvation), Round Robin (Time Quantum), and Multilevel Queue — drawing Gantt charts and computing Arrival, Completion, Turnaround ($TAT = CT - AT$), Waiting ($WT = TAT - BT$), and Response times.
* **Process Synchronization:** Race Condition, Critical Section Problem, Mutex Locks, Semaphores (`wait()`/`P` and `signal()`/`V`, Binary vs. Counting), Monitors, and Classic Synchronization Problems (Producer-Consumer, Readers-Writers, Dining Philosophers).

### 9.3 Deadlock (Page 494)
* **4 Necessary Conditions (Coffman Conditions):** Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.
* **Deadlock Handling Strategies:**
  * Deadlock Prevention (violating one of the 4 conditions).
  * Deadlock Avoidance: Resource Allocation Graph (RAG) and **Banker's Algorithm** (calculating Need Matrix and Safe Sequence — must-practice written problem).
  * Deadlock Detection and Recovery (Process termination, Resource preemption).

### 9.4 Virtual Memory (Page 501)
* **Virtual Memory Concepts:** Logical Address vs. Physical Address, Memory Management Unit (MMU), Demand Paging, Page Fault handling steps, and Thrashing (Working Set model).

### 9.5 Paging (Page 503)
* **Memory Allocation & Paging:** Contiguous allocation (First-Fit, Best-Fit, Worst-Fit), Internal vs. External Fragmentation, Paging (Page Table, Translation Lookaside Buffer - TLB, Effective Memory Access Time calculation), and Segmentation.
* **Page Replacement Algorithms (Guaranteed Written Calculation):** FIFO (Belady's Anomaly), Optimal Page Replacement (OPT), and Least Recently Used (LRU) — calculating total page faults and hit ratio for a given reference string.

### 9.6 RAID Structure (Page 511)
* **RAID Levels & Fault Tolerance:** Striping, Mirroring, and Parity — RAID 0, RAID 1, RAID 5, RAID 6, and RAID 10 (1+0) — minimum disks required, usable storage capacity formula, read/write performance, and disk failure tolerance.

### 9.7 DOS Operating System (Page 516)
* **MS-DOS Fundamentals:** Single-user, single-tasking CLI architecture, `COMMAND.COM`, `CONFIG.SYS`, `AUTOEXEC.BAT`, Internal vs. External DOS commands (`DIR`, `CD`, `MD`, `RD`, `COPY`, `XCOPY`, `CHKDSK`, `FORMAT`, `ATTRIB`).

### 9.8 Disk Scheduling (Page 517)
* **Disk Scheduling Algorithms (High-Yield Calculation):** FCFS, SSTF (Shortest Seek Time First), SCAN (Elevator), C-SCAN (Circular SCAN), LOOK, and C-LOOK — calculating total head movement (in cylinders/tracks).

---

## 10. Basic Linux (Pages 525–538)

### 10.1 Linux (Page 525)
* **Linux Architecture & FHS:** Kernel, Shell (Bash, Zsh), Filesystem Hierarchy Standard (`/bin`, `/etc`, `/var`, `/home`, `/root`, `/dev`, `/proc`, `/tmp`), and Root vs. Standard user privileges.

### 10.2 Some important Linux Commands (Page 531)
* **File, Directory & Permission Commands:** `ls -la`, `cd`, `pwd`, `mkdir`, `rm -rf`, `cp`, `mv`, `cat`, `grep`, `find`, `chmod` (numeric `755`, `644` & symbolic `u+x`), `chown`.
* **Process, Disk & Network Commands:** `ps aux`, `top` / `htop`, `kill -9`, `df -h`, `du -sh`, `free -m`, `ssh`, `scp`, `curl`, `wget`, `systemctl`, and Piping/Redirection (`|`, `>`, `>>`, `<`).

### 10.3 Key Board Shortcuts (Page 537)
* **Linux Bash Terminal Shortcuts:** `Ctrl + C` (SIGINT), `Ctrl + Z` (SIGTSTP), `Ctrl + D` (EOF/Exit), `Ctrl + L` (Clear), `Ctrl + R` (Reverse command search), `Ctrl + A` / `Ctrl + E`.

---

## 11. Digital Electronics / Digital System / Digital Logic Design (Pages 539–574)

### 11.1 Number System (Page 539)
* **Radix Conversions:** Binary, Octal, Decimal, and Hexadecimal inter-conversions (including fractional parts).
* **Signed Number Representations:** Sign-Magnitude, 1's Complement, and 2's Complement arithmetic (addition, subtraction, and overflow detection).

### 11.2 Binary Codes (Page 545)
* **Weighted & Non-Weighted Codes:** BCD (8421), Excess-3 Code, Gray Code (Binary-to-Gray and Gray-to-Binary conversion), ASCII, and Unicode (UTF-8, UTF-16).

### 11.3 Boolean Algebra (Page 547)
* **Boolean Laws & Theorems:** Commutative, Associative, Distributive, Identity, Null, Idempotent, Absorption, and **De Morgan's Theorems** ($\overline{A \cdot B} = \overline{A} + \overline{B}$ and $\overline{A + B} = \overline{A} \cdot \overline{B}$).
* **Canonical Forms:** Sum of Products (SOP / Minterms) and Product of Sums (POS / Maxterms); Algebraic expression simplification.

### 11.4 Karnaugh Map (Page 549)
* **K-Map Minimization:** 2-variable, 3-variable, and 4-variable K-Maps; Grouping rules (Octets, Quads, Pairs), Overlapping groups, Rolling the map, and Don't-Care (`X`) conditions.

### 11.5 Logic Gates (Page 553)
* **Basic, Universal & Derived Gates:** AND, OR, NOT, XOR, XNOR; **Universal Gates (NAND & NOR)** — implementing any Boolean function or basic gate using only NAND or only NOR gates (classic written question).

### 11.6 Binary Adder (Page 559)
* **Combinational Arithmetic Circuits:** Half Adder ($Sum = A \oplus B$, $Carry = AB$), Full Adder ($Sum = A \oplus B \oplus C_{in}$, $C_{out} = AB + C_{in}(A \oplus B)$), Half/Full Subtractor, and Ripple Carry Adder vs. Carry Look-Ahead Adder.

### 11.7 Multiplexer (Page 561)
* **Data Selectors & Distributors:** Multiplexer (MUX: $2^n : 1$ — 2:1, 4:1, 8:1), Demultiplexer (DEMUX: $1 : 2^n$), and Implementing arbitrary Boolean functions using a Multiplexer.

### 11.8 Flip-Flops (Page 564)
* **Sequential Logic Elements:** Latch vs. Flip-Flop (Level-triggered vs. Edge-triggered); SR Flip-Flop (Invalid state), JK Flip-Flop (Race-around condition & Master-Slave JK), D Flip-Flop (Delay/Data), and T Flip-Flop (Toggle) — Truth tables, Characteristic equations, and Excitation tables.

### 11.9 Encoder & Decoder (Page 569)
* **Code Converters:** Binary Decoder ($n \times 2^n$, e.g., 2-to-4, 3-to-8), BCD-to-7-Segment Decoder, Binary Encoder ($2^n \times n$), and Priority Encoder.

### 11.10 Register and Counter (Page 572)
* **Shift Registers:** SISO, SIPO, PISO, and PIPO registers.
* **Counters:** Asynchronous (Ripple) Counter vs. Synchronous Counter; Modulus ($MOD-N$) counters (number of flip-flops required: $2^n \ge N$), Ring Counter, and Johnson Counter.

---

## 12. Microprocessor & Assembly Language (Pages 575–590)

### 12.1 Microprocessor (Page 575)
* **Microprocessor Basics:** Microprocessor vs. Microcontroller; Word length, Clock frequency, Bus width, and Embedded systems overview.

### 12.2 Microprocessor Classification (Page 576)
* **Evolution & Categories:** 4-bit (Intel 4004), 8-bit (8085), 16-bit (8086), 32-bit (80386/Pentium), and 64-bit (x86-64, ARM) processors; CISC vs. RISC microprocessors.

### 12.3 8085 & 8086 Microprocessor (Page 578)
* **Intel 8085 Architecture:** 8-bit data bus, 16-bit address bus (64 KB memory), Registers (A, B, C, D, E, H, L, SP, PC), 5 Flags, and Hardware interrupts (`TRAP`, `RST 7.5`, `6.5`, `5.5`, `INTR`).
* **Intel 8086 Architecture:** 16-bit data bus, 20-bit address bus (1 MB memory), **BIU (Bus Interface Unit)** & **EU (Execution Unit)** pipelining, Segment Registers (`CS`, `DS`, `SS`, `ES`), and **20-bit Physical Address Calculation** ($\text{Segment Address} \times 10_{16} + \text{Offset}$).

### 12.4 Assembly Language (Page 586)
* **8086 Assembly Instructions:** Data transfer (`MOV`, `PUSH`, `POP`, `LEA`), Arithmetic (`ADD`, `SUB`, `MUL`, `DIV`, `INC`, `DEC`), Logical (`AND`, `OR`, `XOR`, `SHL`, `SHR`), and Branching (`JMP`, `JE`, `JNE`, `LOOP`, `INT 21H`).

---

## 13. Software Engineering (Pages 591–619)

### 13.1 Characteristics of Software Engineering (Page 591)
* **Software Engineering Fundamentals:** Software vs. Hardware wear-out (Bathtub curve), Software Crisis, Functional vs. Non-Functional Requirements (Scalability, Reliability, Availability, Maintainability, Security), and Cohesion vs. Coupling (High Cohesion, Low Coupling).

### 13.2 SDLC Models (Page 593)
* **Process Models:** Waterfall Model, V-Model, Incremental & Iterative Models, Prototyping Model, Spiral Model (Risk-driven), and **Agile Methodology (Scrum, Kanban, XP)** — Sprints, Product Backlog, Sprint Backlog, Daily Standup, Scrum Master, Product Owner.

### 13.3 Requirement Engineering (Page 596)
* **RE Phases & Artifacts:** Feasibility Study, Requirement Elicitation (Interviews, JAD, Prototyping), Analysis, **SRS (Software Requirements Specification — IEEE 830)**, Validation, and Use Case Modeling.

### 13.4 Software Testing (Page 601)
* **Verification vs. Validation:** Static testing (Reviews, Walkthroughs, Inspections) vs. Dynamic testing.
* **Testing Levels:** Unit Testing, Integration Testing (Top-down, Bottom-up, Big-bang, Sandwich), System Testing, and User Acceptance Testing (Alpha & Beta Testing).
* **Testing Techniques:**
  * **Black-Box Testing:** Equivalence Class Partitioning, Boundary Value Analysis (BVA), Decision Table Testing.
  * **White-Box Testing:** Statement Coverage, Branch/Decision Coverage, Path Coverage, and Cyclomatic Complexity ($V(G) = E - N + 2P$).
* **Regression Testing & Smoke/Sanity Testing:** Ensuring new changes don't break existing functionality.

### 13.5 Design Pattern (Page 611)
* **UML Diagrams:** Structural Diagrams (Class, Object, Component, Deployment) vs. Behavioral Diagrams (Use Case, Sequence, Activity, State Machine).
* **GoF Design Patterns:**
  * **Creational:** Singleton (Database connection pool), Factory Method, Abstract Factory, Builder.
  * **Structural:** Adapter, Decorator, Facade, Proxy.
  * **Behavioral:** Observer, Strategy, Command, MVC (Model-View-Controller) architectural pattern.

### 13.6 Some Differences in Software Engineering (Page 616)
* **High-Yield Exam Comparisons:** Verification vs. Validation, Alpha vs. Beta Testing, Black-Box vs. White-Box Testing, Cohesion vs. Coupling, Agile vs. Waterfall, Functional vs. Non-Functional Requirements, and Smoke vs. Sanity Testing.

---

## 14. Discrete Mathematics (Pages 620–627)

### 14.1 Sets (Page 620)
* **Set Theory & Operations:** Union, Intersection, Difference, Symmetric Difference, Complement, Power Set ($|P(A)| = 2^n$), Cartesian Product, and Inclusion-Exclusion Principle (Word problems frequently appear in Bank IT written exams).
* **Relations & Functions:** Reflexive, Symmetric, Antisymmetric, Transitive relations; Equivalence Relations & Partial Orders; Injective (One-to-One), Surjective (Onto), and Bijective functions.
* **Combinatorics & Probability:** Permutations, Combinations, Pigeonhole Principle, and Conditional Probability / Bayes' Theorem.

### 14.2 Propositional Logic (Page 623)
* **Logical Connectives & Truth Tables:** Negation ($\neg$), Conjunction ($\land$), Disjunction ($\lor$), Exclusive OR ($\oplus$), Conditional/Implication ($p \rightarrow q$), and Biconditional ($p \leftrightarrow q$).
* **Logical Equivalences & Derivations:** Tautology, Contradiction, Contingency; Converse, Inverse, and Contrapositive; Rules of Inference (Modus Ponens, Modus Tollens, Hypothetical Syllogism) and Quantifiers ($\forall, \exists$).

---

## 15. Web Technology (Pages 628–650)

### 15.1 Website (Page 628)
* **Web Architecture:** Static vs. Dynamic websites; Client-Server model; URL anatomy (Protocol, Subdomain, Domain, Port, Path, Query String, Fragment); HTTP Request/Response structure, HTTP Methods (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`), and HTTP Status Codes (`200`, `201`, `301`, `400`, `401`, `403`, `404`, `500`, `502`, `503`).
* **State Management:** Cookies vs. Sessions vs. LocalStorage vs. SessionStorage.

### 15.2 HTML (Page 631)
* **HTML5 Essentials:** DOCTYPE, Semantic HTML5 tags (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`), Forms & Input types (`GET` vs. `POST` form submission), Tables (`rowspan`, `colspan`), Lists, and Meta tags.

### 15.3 CSS (Page 638)
* **CSS Styling & Layout:** Inline, Internal, and External CSS; Selectors & Specificity hierarchy (`!important` > Inline > ID > Class > Element); The CSS Box Model (`Content`, `Padding`, `Border`, `Margin`); Flexbox & CSS Grid basics; Responsive Web Design (Media Queries).

### 15.4 JavaScript (Page 640)
* **Core JavaScript & ES6+:** `var` vs. `let` vs. `const` (Hoisting & Block scope); Data types & Type coercion (`==` vs. `===`); DOM Manipulation (`getElementById`, `querySelector`, Event Listeners); Closures, Callbacks, Promises, and `async/await`.

### 15.5 jQuery (Page 643)
* **jQuery Basics:** `$` selector syntax, DOM traversal, Event handling, and `$.ajax()` shorthand methods.

### 15.6 Ajax & JSON (Page 644)
* **Asynchronous Web & Data Formats:** AJAX (`XMLHttpRequest` / `fetch` API) workflow without page reload; JSON syntax, data types, `JSON.parse()`, `JSON.stringify()`, and JSON vs. XML comparison; RESTful API principles.

### 15.7 ASP.NET (Page 645)
* **ASP.NET Framework:** Web Forms vs. ASP.NET MVC vs. ASP.NET Core; CLR (Common Language Runtime), Page Lifecycle, `ViewState`, `Web.config`, and Razor syntax.

### 15.8 PHP (Page 647)
* **Server-Side PHP:** Superglobals (`$_GET`, `$_POST`, `$_SESSION`, `$_COOKIE`, `$_SERVER`), `include` vs. `require`, Database connectivity (`PDO` vs. `MySQLi`), and `echo` vs. `print`.

---

## 16. Internet of Things (IoT) (Pages 651–656)

### 16.1 IoT (Page 651)
* **IoT Architecture & Ecosystem:** Perception/Sensing Layer (Sensors & Actuators), Network/Gateway Layer, Edge/Fog Computing Layer, and Application Layer.
* **IoT Communication Protocols:** MQTT (Publish/Subscribe broker model), CoAP, Zigbee, LoRaWAN, Bluetooth Low Energy (BLE), and RFID/NFC.

### 16.2 Challenges in IoT (Page 656)
* **Key Bottlenecks:** Device security & lack of encryption, Interoperability & standardization issues, Scalability (IPv6 necessity), Power consumption, and Data privacy regulations.

---

## 17. Cyber Security (Pages 657–688)

### 17.1 Cyber security (Page 657)
* **CIA Triad & Security Principles:** Confidentiality, Integrity, and Availability (plus Non-repudiation and Authenticity); AAA Framework (Authentication, Authorization, Accounting); Multi-Factor Authentication (MFA) and Zero Trust Architecture.

### 17.2 Types of Cyber Attacks (Page 659)
* **Common Attack Vectors:**
  * Phishing, Spear Phishing, Whaling, Vishing, and Smishing.
  * Denial of Service (DoS) & Distributed Denial of Service (DDoS - SYN Flood, Amplification).
  * Man-in-the-Middle (MitM) & Session Hijacking.
  * SQL Injection (SQLi), Cross-Site Scripting (XSS), and Cross-Site Request Forgery (CSRF).
  * Zero-Day Exploit, Brute Force, Credential Stuffing, and DNS Spoofing.

### 17.3 Types of Cyber Attackers (Page 665)
* **Threat Actor Profiles:** White Hat (Ethical Hackers), Black Hat, Grey Hat, Script Kiddies, Hacktivists, State-Sponsored Actors, and Insider Threats; Penetration Testing phases (Reconnaissance, Scanning, Gaining Access, Maintaining Access, Covering Tracks).

### 17.4 Digital Signature (Page 671)
* **Digital Signature Mechanism:** How hashing + asymmetric encryption ensures **Authenticity, Integrity, and Non-repudiation** (Signing with Sender's Private Key, Verifying with Sender's Public Key); Public Key Infrastructure (PKI), Certificate Authority (CA), and X.509 Digital Certificates.

### 17.5 Encryption & Decryption (Page 674)
* **Cryptographic Paradigms:** Plaintext, Ciphertext, Key; Symmetric Key Cryptography (Single shared key — fast, key distribution challenge) vs. Asymmetric Key Cryptography (Public/Private key pair — solves key distribution, slower); Hybrid Encryption (SSL/TLS handshake).

### 17.6 Algorithms (Page 686)
* **Cryptographic Algorithms & Key Sizes:**
  * **Symmetric:** DES (56-bit), 3DES, AES (128, 192, 256-bit).
  * **Asymmetric:** RSA (Prime factorization math — step-by-step $p, q, n, \phi(n), e, d$ calculation frequently asked in written exams), Diffie-Hellman Key Exchange, and ECC (Elliptic Curve Cryptography).
  * **Hashing (One-way):** MD5 (128-bit - broken), SHA-1 (160-bit), SHA-256 / SHA-3; Salting passwords.

---

## 18. Cloud Computing (Pages 689–696)

### 18.1 Cloud Computing (Page 689)
* **NIST Cloud Characteristics:** On-demand self-service, Broad network access, Resource pooling, Rapid elasticity, and Measured service.
* **Service Models:** IaaS (Infrastructure), PaaS (Platform), and SaaS (Software) — Shared Responsibility Model and examples.
* **Deployment Models:** Public Cloud, Private Cloud, Hybrid Cloud, and Community Cloud.

### 18.2 Virtualization (Page 692)
* **Virtualization Technologies:** Type-1 Hypervisor (Bare-Metal: VMware ESXi, Microsoft Hyper-V, KVM) vs. Type-2 Hypervisor (Hosted: VirtualBox, VMware Workstation); Virtual Machines vs. Containers (Docker, Kubernetes orchestration).

### 18.3 AWS (Page 695)
* **Core AWS Cloud Services:** Compute (**EC2**, AWS Lambda), Storage (**S3**, EBS), Database (**RDS**, DynamoDB), Networking (**VPC**, Route 53, CloudFront), and Security (**IAM**).

---

## 19. Information Security (Pages 697–709)

### 19.1 Information Security (Page 697)
* **InfoSec Governance & Risk:** ISO/IEC 27001 standards, Risk Management (Threat, Vulnerability, Risk, Exploit), Business Continuity Plan (BCP), Disaster Recovery Plan (DRP), RPO (Recovery Point Objective), and RTO (Recovery Time Objective).

### 19.2 Network Attacks (Page 698)
* **Network-Level Threats:** Packet Sniffing, ARP Spoofing/Poisoning, MAC Flooding, IP Spoofing, Replay Attacks, and Rogue Access Points (Evil Twin).

### 19.3 Different types of malwares (Page 701)
* **Malware Analysis & Behavior:** Ransomware (Crypto vs. Locker), Fileless Malware, Botnets (Command & Control servers), Backdoors, and Dropper/Loader payloads.

### 19.4 Network Infrastructure devices (Page 702)
* **Security Appliances:**
  * **Firewall:** Packet Filtering, Stateful Inspection, Proxy/Application-level Gateway, and Next-Generation Firewall (NGFW).
  * **IDS vs. IPS:** Intrusion Detection System (passive alerting) vs. Intrusion Prevention System (active inline blocking); Signature-based vs. Anomaly-based detection.
  * **DMZ (Demilitarized Zone), WAF (Web Application Firewall), Proxy Server, and Load Balancer.**

### 19.5 Cryptography (Page 705)
* **Classical & Modern Ciphers:** Substitution Ciphers (Caesar Cipher, Playfair), Transposition Ciphers, Stream Ciphers vs. Block Ciphers (ECB, CBC modes), and SSL/TLS protocol handshake.

---

## 20. Big Data (Pages 710–715)

### 20.1 Big Data (Page 710)
* **The 5 Vs of Big Data:** Volume, Velocity, Variety, Veracity, and Value.
* **Big Data Ecosystem:** Apache Hadoop (HDFS - NameNode & DataNode, MapReduce, YARN), Apache Spark (In-memory processing), and Data Warehouse vs. Data Lake.

### 20.2 Data Mining (Page 714)
* **KDD (Knowledge Discovery in Databases) & Techniques:** Data Cleaning, Integration, Transformation; Classification, Clustering (K-Means), Association Rule Mining (Apriori algorithm - Support & Confidence), and Anomaly/Fraud Detection in Banking.

---

## 21. Data Center (Pages 716–728)

### 21.1 Data center (Page 716)
* **Data Center Tiers (Uptime Institute):** Tier I (99.671% uptime), Tier II (99.741%), Tier III (99.982% - Concurrently maintainable), and Tier IV (99.995% - Fault tolerant).
* **Core Infrastructure:** Power redundancy (UPS, Dual power feeds, Diesel generators), Cooling systems (Hot Aisle / Cold Aisle containment, PUE - Power Usage Effectiveness), Fire suppression (FM-200 / Novec 1230), Physical biometric access control, and SAN vs. NAS storage.

### 21.2 Virtual Machine (VM) (Page 724)
* **VM Operations & Management:** Live Migration (vMotion), Snapshots, Cloning, High Availability (HA), and Resource allocation (vCPU, vRAM).

### 21.3 Short Questions (Page 727)
* **Bank Data Center Viva & Written Q&A:** Primary Data Center vs. Disaster Recovery Site (DRS) synchronization (Synchronous vs. Asynchronous replication), Tier-IV Data Center in Bangladesh (Kaliakoir Hi-Tech Park), and Redundancy concepts.

---

## 22. Compiler Design (Pages 729–738)

### 22.1 Compiler (Page 729)
* **Language Processing System:** Source Code $\rightarrow$ Preprocessor $\rightarrow$ Compiler $\rightarrow$ Assembler $\rightarrow$ Linker/Loader $\rightarrow$ Target Machine Code; Single-pass vs. Multi-pass compilers, Cross-compiler, and Bootstrapping.

### 22.2 DFA & NFA (Page 731)
* **Finite Automata Comparison:** Deterministic Finite Automata (DFA) vs. Non-Deterministic Finite Automata (NFA) — transition functions, $\epsilon$-transitions, Subset Construction (NFA to DFA conversion), and DFA minimization.

### 22.3 Context free grammar (Page 734)
* **CFG & Derivations:** 4-tuple $(V, \Sigma, R, S)$, Leftmost Derivation (LMD), Rightmost Derivation (RMD), Parse Trees, Ambiguous Grammar, Left Recursion elimination, and Left Factoring.

### 22.4 Phases of a Compiler (Page 737)
* **6 Phases of Compilation (Front-End vs. Back-End):**
  1. **Lexical Analysis:** Tokens, Lexemes, Patterns, Regular Expressions.
  2. **Syntax Analysis (Parser):** Context-Free Grammar, Parse Tree / Abstract Syntax Tree (AST).
  3. **Semantic Analysis:** Type checking, Scope resolution, Annotated Parse Tree.
  4. **Intermediate Code Generation:** Three-Address Code (TAC).
  5. **Code Optimization:** Dead code elimination, Constant folding, Loop unrolling.
  6. **Target Code Generation:** Register allocation & Machine instructions; Symbol Table & Error Handler across all phases.

---

## 23. Automata Theory (Pages 739–747)

### 23.1 Automata (Page 739)
* **Chomsky Hierarchy of Formal Languages:** Type-3 (Regular Grammar $\rightarrow$ Finite Automata), Type-2 (Context-Free Grammar $\rightarrow$ Pushdown Automata), Type-1 (Context-Sensitive Grammar $\rightarrow$ Linear Bounded Automata), and Type-0 (Unrestricted Grammar $\rightarrow$ Turing Machine); Pumping Lemma.

### 23.2 Parsing (Page 743)
* **Top-Down vs. Bottom-Up Parsing:** Recursive Descent, LL(1) Parser (computing `FIRST` and `FOLLOW` sets); Shift-Reduce Parsing, LR(0), SLR(1), LALR(1), CLR(1), and Operator Precedence Parsing.

### 23.3 Unambiguous Grammar (Page 745)
* **Eliminating Ambiguity:** Operator precedence and associativity enforcement in expression grammars, and resolving the Dangling-Else ambiguity.

---

## 24. VLSI (Pages 748–751)

### 24.1 VLSI (Very Large-Scale Integration) (Page 748)
* **IC Integration Scales & CMOS:** SSI, MSI, LSI, VLSI, ULSI; Moore's Law; CMOS (Complementary MOS - NMOS + PMOS) inverter operation, low static power consumption, and VLSI Design Flow (Y-Chart).

### 24.2 Bipolar Junction Transistor (Page 749)
* **BJT Fundamentals:** NPN and PNP transistor structures, Regions of operation (Active, Cutoff, Saturation), Current gain ($\alpha$ and $\beta = \frac{I_C}{I_B}$), and BJT vs. MOSFET comparison.

---

## 25. Artificial Intelligence (Pages 752–760)

### 25.1 Artificial Intelligence (Page 752)
* **AI Paradigms & Search Algorithms:** Narrow AI (ANI) vs. General AI (AGI); Uninformed Search (BFS, DFS, Uniform Cost Search) vs. Informed/Heuristic Search ($A^*$ Search $f(n) = g(n) + h(n)$, Greedy Best-First Search); Adversarial Search (Minimax & Alpha-Beta Pruning).
* **Machine Learning Basics:** Supervised, Unsupervised, and Reinforcement Learning; Overfitting vs. Underfitting; Precision, Recall, F1-Score, and Confusion Matrix.

### 25.2 Neural Network (Page 754)
* **Artificial Neural Networks (ANN):** Perceptron model, Weights, Bias, Activation Functions (Sigmoid, ReLU, Tanh, Softmax), Forward Propagation, Backpropagation, and Gradient Descent; CNN & RNN/Transformer overview.

### 25.3 Turing Test (Page 756)
* **Evaluating Machine Intelligence:** Alan Turing's Imitation Game setup, Capabilities required (NLP, Knowledge Representation, Automated Reasoning, Machine Learning), and the Chinese Room Argument.

### 25.4 Agent and Environment (Page 760)
* **Intelligent Agents:** PEAS Framework (Performance measure, Environment, Actuators, Sensors); Types of Agents (Simple Reflex, Model-Based Reflex, Goal-Based, Utility-Based, Learning Agents); Environment properties (Observable, Deterministic, Episodic, Static, Discrete).

---

## 26. E-Commerce & Digital Marketing (Pages 761–766)

### 26.1 E-Commerce (Page 761)
* **E-Commerce Business Models:** B2B, B2C, C2C, C2B, B2G, and M-Commerce; Digital Payment Gateways, SSL/TLS encryption, and SET (Secure Electronic Transaction) protocol.

### 26.2 Electronic Data Interchange (EDI) (Page 764)
* **EDI Fundamentals:** Computer-to-computer exchange of standard business documents (Invoices, Purchase Orders), EDI standards (ANSI X12, EDIFACT), Value-Added Networks (VAN), and benefits over paper-based processing.

---

## 27. Circuit Analysis (Pages 767–780)

### 27.1 Circuit (Page 767)
* **Fundamental Circuit Laws & Theorems:** Ohm's Law ($V = IR$), Series & Parallel Resistor/Capacitor/Inductor combinations, Voltage & Current Divider Rules, **Kirchhoff's Current Law (KCL)** & **Kirchhoff's Voltage Law (KVL)**, Nodal & Mesh Analysis, Thevenin's, Norton's, and Superposition Theorems (Frequently asked in AME exams).

### 27.2 Transistor (Page 771)
* **Transistor Configurations & Biasing:** Common Base (CB), Common Emitter (CE), and Common Collector (CC) configurations; Q-point (Operating point) and Transistor as a Switch/Amplifier.

### 27.3 Current (Page 773)
* **AC vs. DC & Rectifiers:** Direct Current vs. Alternating Current (Frequency, RMS value $V_{rms} = \frac{V_m}{\sqrt{2}}$, Peak-to-Peak, Power Factor); PN Junction Diode (Forward/Reverse bias), Half-Wave & Full-Wave Bridge Rectifiers, and Zener Diode as a Voltage Regulator.

---

## 28. Miscellaneous (Pages 781–785)

### 28.1 Data Science (Page 781)
* **Data Science Lifecycle:** Data Collection, Data Wrangling/Cleaning, Exploratory Data Analysis (EDA), Feature Engineering, Model Building, Evaluation, and Deployment; ETL (Extract, Transform, Load) pipelines.

### 28.2 Data Mining & Blockchain and Bitcoin (Page 783)
* **Blockchain Architecture:** Distributed Ledger Technology (DLT), Cryptographic Hash Linking (SHA-256), Merkle Trees, Immutability, Consensus Mechanisms (Proof of Work - PoW vs. Proof of Stake - PoS), Smart Contracts, and Public vs. Private/Permissioned Blockchains.

---

## 29. ICT in Banking Sector (Pages 786–801)

### 29.1 Introduction (Page 786)
* **Core Banking Solutions (CBS):** Centralized banking architecture, Finacle, Temenos T24, Flora Bank; **Bangladesh Payment Systems (Must-Know for Bank IT Exams):**
  * **NPSB** (National Payment Switch Bangladesh)
  * **BEFTN** (Bangladesh Electronic Funds Transfer Network)
  * **RTGS** (Real-Time Gross Settlement)
  * **BACPS** (Bangladesh Automated Cheque Processing System — MICR)
  * **BACH** (Bangladesh Automated Clearing House)
  * **Binimoy** (Interoperable Digital Transaction Platform) & **Bangla QR**.
* **International Financial Messaging:** **SWIFT** (Society for Worldwide Interbank Financial Telecommunication) network & BIC codes.

### 29.2 ATM Card (Page 789)
* **Card & ATM Technology:** Magnetic Stripe vs. EMV Chip Cards (Dynamic cryptogram security), Debit/Credit/Prepaid cards, CVV/CVC, PCI-DSS compliance, ATM components, and Transaction authorization flow (Issuer Bank, Acquirer Bank, Card Network - Visa/Mastercard/NexusPay).

### 29.3 Bitcoin (Page 793)
* **Cryptocurrency & CBDC:** Bitcoin decentralized network, Mining, Public/Private Wallet keys, Double-spending prevention, and Central Bank Digital Currency (CBDC) concepts.

### 29.4 Switching Software (Page 798)
* **Payment Switching Architecture:** ISO 8583 Financial Transaction Card Originated Messages standard, ATM/POS Transaction Switching, Routing to Core Banking System, and Reconciliation/Settlement.

### 29.5 Agent Banking (Page 801)
* **Financial Inclusion Technology:** Biometric (Fingerprint) authentication, POS terminals, Real-time CBS integration, Agent liquidity/float management, and Mobile Financial Services (MFS - bKash, Nagad, Rocket) interoperability.

---

## 30. Numerical Analysis (Pages 1178–1181)

### 30.1 Common Numerical Methods (Page 1178)
* **Root-Finding Methods (Step-by-Step Iteration Math):** Bisection Method, False Position (Regula Falsi) Method, and Newton-Raphson Method ($x_{n+1} = x_n - \frac{f(x_n)}{f'(x_n)}$).
* **Interpolation & Numerical Integration:** Lagrange Interpolation, Newton's Forward/Backward Interpolation, Trapezoidal Rule, and Simpson's $\frac{1}{3}$ & $\frac{3}{8}$ Rules.