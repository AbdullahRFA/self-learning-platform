import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function SchemaLesson() {
  return (
    <TopicLesson
      title="Database Schema"
      definition="A schema is a database’s defined structure; an instance is its actual data at a particular time."
      concept={
        <>
          <p>
            The three-schema architecture separates{" "}
            <strong>external schemas</strong> (user views), the{" "}
            <strong>conceptual schema</strong> (whole logical database), and the{" "}
            <strong>internal schema</strong> (physical storage).
            External–conceptual mapping connects each view to logical data;
            conceptual–internal mapping connects logical structures to storage.
            These mappings support data independence.
          </p>
          <p>
            Adding a row changes the instance. Adding a column or constraint
            changes the schema. A schema changes less often than its data
            instance.
          </p>
        </>
      }
      headers={["Layer/concept", "Describes", "Example"]}
      rows={[
        ["External", "User-specific view", "Teller sees account balance"],
        ["Conceptual", "Whole logical structure", "Customer, Account, owns"],
        ["Internal", "Physical representation", "Pages, files and indexes"],
        ["Schema", "Structure definition", "CREATE TABLE"],
        ["Instance", "Current values", "Rows at 10:00"],
      ]}
      diagramTitle="Three-schema architecture and mappings"
      diagram={[
        {
          description: "External schema",
          content: <p>Teller view · Analyst view</p>,
        },
        {
          description: "External–conceptual mapping",
          content: <p>Maps views onto logical objects</p>,
        },
        {
          description: "Conceptual schema",
          content: <p>Unified entities, relations and constraints</p>,
        },
        {
          description: "Conceptual–internal mapping",
          content: <p>Maps logical objects to storage</p>,
        },
        {
          description: "Internal schema",
          content: <p>Files, pages, indexes</p>,
        },
      ]}
      problem="A bank inserts an account row without changing any table definition. Schema or instance change?"
      steps={[
        "A new row changes the current stored values.",
        "No structure or mapping changed.",
      ]}
      answer="Instance change; the schema is unchanged."
      code="External view ↕ mapping ↕ conceptual schema ↕ mapping ↕ internal schema"
      cards={[
        {
          front: "Define conceptual schema.",
          back: "The unified logical description of entities, relationships and constraints.",
        },
      ]}
      tip="Schema is the blueprint; instance is a time-specific snapshot."
    />
  );
}
