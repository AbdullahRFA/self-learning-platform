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
];
