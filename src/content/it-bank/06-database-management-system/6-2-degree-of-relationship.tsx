import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function RelationshipLesson() {
  return (
    <TopicLesson
      title="Degree of Relationship"
      definition="Relationship degree counts participating entity types; cardinality describes how many instances may be associated."
      concept={
        <>
          <p>
            <strong>Unary (recursive)</strong> relates an entity type to itself,
            e.g. Employee supervises Employee. <strong>Binary</strong> relates
            two types, e.g. Customer owns Account. <strong>Ternary</strong>{" "}
            relates three types in one fact, e.g. Supplier supplies Part to
            Project; splitting it into binary relations can lose meaning.
          </p>
          <p>
            Cardinality ratios are 1:1, 1:N, N:1 and M:N. Participation is{" "}
            <strong>total</strong> if every entity must participate (double line
            in Chen diagrams), and <strong>partial</strong> if optional (single
            line). State participation separately for each side.
          </p>
        </>
      }
      headers={["Term", "Meaning", "Example"]}
      rows={[
        ["Unary", "One entity type twice", "Employee supervises Employee"],
        [
          "Binary / ternary",
          "Two / three types",
          "Customer–Account / Supplier–Part–Project",
        ],
        ["1:1", "At most one each side", "Person–passport"],
        ["1:N / N:1", "One side relates to many", "Branch–accounts"],
        ["M:N", "Many on both sides", "Student–course"],
        [
          "Total / partial",
          "Required / optional participation",
          "Every account has owner / manager optional",
        ],
      ]}
      diagramTitle="Relationship roles and participation"
      diagram={[
        {
          description: "Unary",
          content: <p>Employee ─ supervises ─ Employee</p>,
        },
        {
          description: "Binary 1:N",
          content: <p>Branch (1) ═ owns ═ (N) Account</p>,
        },
        {
          description: "Ternary",
          content: <p>Supplier + Part + Project → Supply fact</p>,
        },
      ]}
      problem="Each account belongs to exactly one branch; a branch may have many accounts. Identify degree, ratio and Account participation."
      steps={[
        "Two entity types participate: binary degree.",
        "Branch-to-Account is 1:N (Account-to-Branch is N:1).",
        "Every account participates, so Account participation is total.",
      ]}
      answer="Binary; Branch 1:N Account; Account has total participation."
      code="Branch (1) ═ owns ═ (N) Account"
      cards={[
        {
          front: "Degree vs cardinality?",
          back: "Degree counts entity types; cardinality gives the instance ratio.",
        },
      ]}
      tip="Do not confuse degree with cardinality. Total participation applies to a specified entity set."
    />
  );
}
