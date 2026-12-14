import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function DatabaseLesson() {
  return (
    <TopicLesson
      title="Database"
      definition="A database is an organized collection of related data; a DBMS defines, stores, retrieves and controls access to it."
      concept={
        <>
          <p>
            <strong>File processing vs DBMS.</strong> Separate application files
            can duplicate data and couple programs to file formats. A DBMS
            centralizes definitions, integrity, queries, concurrency and access
            control.
          </p>
          <p>
            <strong>Abstraction.</strong> Physical level describes storage;
            logical level describes entities, relations and constraints; view
            level presents a user-specific subset. Physical data independence
            permits storage changes without changing the logical schema. Logical
            data independence permits conceptual changes while preserving
            external views.
          </p>
          <p>
            Users include parametric (routine transactions), casual,
            sophisticated and specialized users. A DBA manages authorization,
            schema, integrity, backup/recovery, performance and availability.
          </p>
          <p>
            <strong>Models:</strong> relational (tables), hierarchical (tree),
            network (linked records), object-oriented (persistent objects), and
            NoSQL families: document, key-value, column-family and graph. NoSQL
            is not one uniform model.
          </p>
        </>
      }
      headers={["Model/level", "Description", "Example"]}
      rows={[
        ["Physical", "Storage details", "Add an index"],
        ["Logical", "Entities and constraints", "Account has balance"],
        ["View", "User-specific subset", "Teller sees account balance"],
        ["Relational", "Rows and columns", "SQL table"],
        [
          "NoSQL",
          "Document, key-value, column-family, graph",
          "Model suited to access pattern",
        ],
      ]}
      diagramTitle="Database abstraction"
      diagram={[
        {
          description: "View",
          content: <p>Teller view: account number and balance</p>,
        },
        {
          description: "Logical schema",
          content: <p>Customer — owns — Account</p>,
        },
        {
          description: "Physical storage",
          content: <p>Pages, files and indexes</p>,
        },
      ]}
      problem="A bank adds an index without changing an application query. Which independence is illustrated?"
      steps={[
        "An index changes how records are stored and located.",
        "The logical schema and user query remain the same.",
      ]}
      answer="Physical data independence."
      code="View → logical schema → physical storage"
      cards={[
        {
          front: "Name two DBA responsibilities.",
          back: "Authorization, integrity, backup/recovery, schema or performance management.",
        },
      ]}
      tip="Physical independence concerns storage; logical independence concerns the conceptual structure and views."
    />
  );
}
