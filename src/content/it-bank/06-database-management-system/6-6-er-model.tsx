import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function ERModelLesson() {
  return (
    <TopicLesson
      title="ER Model"
      definition="An entity-relationship model describes entity sets, attributes and relationships before or alongside relational implementation."
      concept={
        <>
          <p>
            A <strong>strong entity</strong> has its own key. A{" "}
            <strong>weak entity</strong> depends on an owner and identifying
            relationship; its partial key/discriminator is unique only with the
            owner key. Attributes can be simple or composite, single-valued or
            multivalued, and derived (age from date of birth).
          </p>
          <p>
            <strong>Generalization</strong> combines similar entity types into a
            superclass; <strong>specialization</strong> divides a superclass
            into subtypes. <strong>Aggregation</strong> treats a relationship as
            a higher-level unit for participation in another relationship.
          </p>
          <p>
            <strong>ER-to-relational mapping:</strong> each entity becomes a
            table. A 1:N relationship usually puts the one-side key as FK on the
            many side. M:N becomes a junction table with both FKs. A multivalued
            attribute becomes a separate owner/value table.
          </p>
        </>
      }
      headers={["Concept", "Relational mapping", "Example"]}
      rows={[
        [
          "Strong / weak",
          "Own key / owner key + partial key",
          "Account / AccountNote",
        ],
        [
          "Composite / multivalued / derived",
          "Components / separate table / compute",
          "Address / phone / age",
        ],
        [
          "Generalization / specialization",
          "Superclass / subtype tables",
          "Employee → Manager",
        ],
        ["1:N relationship", "FK on N side", "Account(branch_id)"],
        [
          "M:N relationship",
          "Junction table",
          "Enrollment(student_id, course_id)",
        ],
        [
          "Multivalued attribute",
          "Owner-value relation",
          "CustomerPhone(customer_id, phone)",
        ],
      ]}
      diagramTitle="ER-to-relational mapping"
      diagram={[
        { description: "Entities", content: <p>Student · Course</p> },
        {
          description: "M:N relationship",
          content: <p>Student — enrolls — Course</p>,
        },
        {
          description: "Junction relation",
          content: <p>Enrollment(student_id FK, course_id FK)</p>,
        },
        {
          description: "Multivalued attribute",
          content: <p>StudentPhone(student_id FK, phone)</p>,
        },
      ]}
      problem="Map Student enrolls in Course (M:N); Student has multiple phone numbers. State relations and keys."
      steps={[
        "Create Student and Course entity tables.",
        "Create Enrollment with FKs to each; the pair can be its key (include term if re-enrollment is allowed).",
        "Create StudentPhone(student_id, phone); the pair identifies each value if duplicates are disallowed.",
      ]}
      answer="Student, Course, Enrollment(student_id, course_id), StudentPhone(student_id, phone)."
      code="Student ─< Enrollment >─ Course · Student ─< StudentPhone"
      cards={[
        {
          front: "Why use a junction table for M:N?",
          back: "It represents each association as a row with foreign keys to both entity tables.",
        },
      ]}
      tip="A weak entity’s partial key is unique only together with its owner key."
    />
  );
}
