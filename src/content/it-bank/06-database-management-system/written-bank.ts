export const written = [
  {
    id: "06-wr-01",
    subtopicSlug: "6-6-er-model",
    marks: 5,
    question:
      "Map Student and Course entities with an M:N Enrolls relationship and a multivalued Student phone attribute into relations. State keys and foreign keys.",
    modelAnswer:
      "Student(student_id PK), Course(course_id PK), Enrollment(student_id FK, course_id FK) with the pair as a composite primary key, and StudentPhone(student_id FK, phone) with the pair as a key when duplicate numbers are disallowed.",
    rubric: [
      { criterion: "Entity relations and primary keys", points: 1 },
      { criterion: "Enrollment junction table", points: 2 },
      { criterion: "Phone relation and owner FK", points: 2 },
    ],
  },
  {
    id: "06-wr-02",
    subtopicSlug: "6-7-key-constraints",
    marks: 5,
    question:
      "For R(A,B,C) with functional dependencies A→B and B→C, find a candidate key using attribute closure and justify minimality.",
    modelAnswer:
      "A+ begins as {A}. A→B adds B; B→C adds C, so A+={A,B,C}=R. Thus A is a superkey. Its only proper subset is the empty set, which does not determine R, so A is minimal and is a candidate key.",
    rubric: [
      { criterion: "Correct closure initialization", points: 1 },
      { criterion: "Apply both dependencies correctly", points: 2 },
      { criterion: "Identify superkey", points: 1 },
      { criterion: "Justify minimality", points: 1 },
    ],
  },
  {
    id: "06-wr-03",
    subtopicSlug: "6-10-normalization",
    marks: 10,
    question:
      "Given R(AccountNo, Branch, BranchPhone, CustomerID, CustomerName, Balance) and FDs AccountNo→Branch,CustomerID,Balance; Branch→BranchPhone; CustomerID→CustomerName, identify a candidate key, explain the anomalies, and decompose the relation into 3NF or better. State whether the decomposition is lossless and dependency preserving.",
    modelAnswer:
      "AccountNo+ contains all attributes, so AccountNo is a candidate key (no proper non-empty subset exists). Repeated branch phone and customer name cause update, insertion, and deletion anomalies. Decompose into Account(AccountNo, Branch, CustomerID, Balance), Branch(Branch, BranchPhone), and Customer(CustomerID, CustomerName). Each FD is represented in one relation, so dependencies are preserved. The decomposition is lossless because Branch and Customer are determinants in their component relations and AccountNo identifies Account; joining the component relations reconstructs each original account tuple without spurious tuples.",
    rubric: [
      {
        criterion:
          "Compute AccountNo closure and establish minimal candidate key",
        points: 2,
      },
      { criterion: "Explain redundancy and at least two anomalies", points: 2 },
      { criterion: "Give all three correct relations and keys", points: 3 },
      { criterion: "State dependency preservation with reason", points: 1 },
      {
        criterion: "State losslessness with valid determinant/join reasoning",
        points: 2,
      },
    ],
  },
  {
    id: "06-wr-04",
    subtopicSlug: "6-12-states-of-transaction-and-deadlock",
    marks: 5,
    question:
      "For a schedule where T1 writes X before T2 reads X, and T2 writes Y before T1 reads Y, draw the precedence edges and determine conflict serializability. Name the deadlock victim under Wait-Die when an older transaction requests a lock held by a younger one.",
    modelAnswer:
      "The conflict on X gives T1→T2; the conflict on Y gives T2→T1. The cycle means the schedule is not conflict-serializable. Under Wait-Die, the older requester waits; the younger requester would abort if it requested a lock held by the older transaction.",
    rubric: [
      { criterion: "Correct edge T1→T2", points: 1 },
      { criterion: "Correct edge T2→T1 and cycle conclusion", points: 2 },
      { criterion: "Correct Wait-Die older/younger rule", points: 2 },
    ],
  },
  {
    id: "06-wr-05",
    subtopicSlug: "6-16-sql-query-analysis",
    marks: 10,
    question:
      "Using PostgreSQL, write queries to (a) find the second-highest distinct salary, (b) show department-wise maximum and average salary, and (c) list employee and manager names while retaining employees without a manager. Explain why HAVING is used for a group condition and identify how DENSE_RANK handles ties.",
    modelAnswer:
      "(a) SELECT DISTINCT salary FROM employee ORDER BY salary DESC LIMIT 1 OFFSET 1; (b) SELECT department_id, MAX(salary), AVG(salary) FROM employee GROUP BY department_id; (c) SELECT e.name, m.name AS manager FROM employee e LEFT JOIN employee m ON e.manager_id=m.employee_id. HAVING filters groups after aggregation, while WHERE filters input rows. DENSE_RANK gives equal salaries the same rank and leaves no gap after ties.",
    rubric: [
      {
        criterion: "Correct distinct second-highest PostgreSQL query",
        points: 2,
      },
      { criterion: "Correct department aggregate query", points: 2 },
      { criterion: "Correct self-join with LEFT JOIN", points: 2 },
      { criterion: "Distinguish HAVING from WHERE", points: 2 },
      { criterion: "Explain DENSE_RANK tie behavior", points: 2 },
    ],
  },
];
