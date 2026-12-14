import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function KeyConstraintsLesson() {
  return (
    <TopicLesson
      title="Key Constraints"
      definition="A key is an attribute set used to identify tuples; integrity constraints restrict valid database states."
      concept={
        <>
          <p>
            A <strong>superkey</strong> uniquely identifies rows, possibly with
            redundant attributes. A <strong>candidate key</strong> is a minimal
            superkey. One candidate is selected as the{" "}
            <strong>primary key</strong>; others are alternate keys. A{" "}
            <strong>foreign key</strong> references a key in the same or another
            relation. A <strong>composite key</strong> has multiple attributes;
            a <strong>surrogate key</strong> is an artificial identifier without
            business meaning.
          </p>
          <p>
            Domain constraints restrict type/range/allowed values. Entity
            integrity requires primary-key attributes to be non-NULL.
            Referential integrity requires a foreign key to match a referenced
            key or be NULL when permitted. ON DELETE CASCADE removes dependents;
            SET NULL clears nullable references; RESTRICT rejects deletion while
            references exist.
          </p>
        </>
      }
      headers={["Key/constraint", "Rule", "Example"]}
      rows={[
        [
          "Super / candidate",
          "Unique / minimal unique",
          "(account_no, branch_id)",
        ],
        [
          "Primary / alternate",
          "Chosen candidate / other candidate",
          "customer_id / national_id",
        ],
        ["Foreign", "References a key", "account.branch_id → branch.id"],
        [
          "Composite / surrogate",
          "Multiple columns / generated ID",
          "(student_id, course_id) / account_id",
        ],
        [
          "Domain / entity",
          "Allowed values / PK non-NULL",
          "balance ≥ 0 / id required",
        ],
        [
          "Referential actions",
          "CASCADE / SET NULL / RESTRICT",
          "Delete / clear / reject",
        ],
      ]}
      diagramTitle="Candidate key by attribute closure"
      diagram={[
        { description: "Start closure", content: <p>A⁺ = {"{A}"}</p> },
        { description: "Apply A → B", content: <p>A⁺ = {"{A, B}"}</p> },
        { description: "Apply B → C", content: <p>A⁺ = {"{A, B, C}"}</p> },
        {
          description: "Check minimality",
          content: <p>A alone determines all attributes</p>,
        },
      ]}
      problem="For R(A,B,C) with FDs A→B and B→C, find a candidate key."
      steps={[
        "A closure starts as {A}.",
        "A→B adds B; B→C adds C, so A⁺={A,B,C}.",
        "A is minimal because its only proper subset is empty, which determines nothing.",
      ]}
      answer="A is a candidate key and may be chosen as primary key."
      code="A⁺ = {A} → {A,B} → {A,B,C} = R"
      cards={[
        {
          front: "What must SET NULL permit?",
          back: "The referencing foreign-key column must allow NULL.",
        },
      ]}
      tip="Every candidate key is a superkey; a superkey with a redundant attribute is not a candidate key."
    />
  );
}
