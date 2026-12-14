import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function TransactionLesson() {
  return (
    <TopicLesson
      title="Transaction and ACID properties"
      definition="A transaction is a logical unit of database work that commits as a whole or is rolled back."
      concept={
        <>
          <p>
            <strong>Atomicity:</strong> all changes or none, commonly supported
            by undo/redo logging. <strong>Consistency:</strong> a correct
            transaction preserves declared integrity constraints.{" "}
            <strong>Isolation:</strong> concurrent work avoids invalid
            interference. <strong>Durability:</strong> committed changes survive
            failures, supported by recovery mechanisms such as redo logs and
            stable storage.
          </p>
          <p>
            Isolation levels, from weaker to stronger goals: Read Uncommitted
            may expose dirty reads; Read Committed prevents dirty reads;
            Repeatable Read prevents changed rereads in common implementations;
            Serializable aims for equivalence to a serial order. Exact anomaly
            behavior varies by DBMS.
          </p>
        </>
      }
      headers={["Property", "Guarantee", "Typical support"]}
      rows={[
        ["Atomicity", "All changes or none", "Undo/redo log"],
        ["Consistency", "Valid state to valid state", "Constraint checks"],
        ["Isolation", "Controlled concurrent effects", "Locks or MVCC"],
        ["Durability", "Commit survives crash", "Redo log / stable storage"],
        [
          "Isolation levels",
          "Read Uncommitted → Serializable",
          "Implementation varies",
        ],
      ]}
      diagramTitle="Transaction state and recovery"
      diagram={[
        {
          description: "Active",
          content: <p>Read/write operations execute</p>,
        },
        {
          description: "Partially committed",
          content: <p>Last statement executed; commit not yet durable</p>,
        },
        { description: "Committed", content: <p>Changes durable</p> },
        {
          description: "Failed → aborted",
          content: <p>Failure invokes rollback/undo</p>,
        },
      ]}
      problem="A transfer debits account A, then the credit to B fails before commit. What must recovery do?"
      steps={[
        "The debit and credit are one logical transaction.",
        "Atomicity forbids leaving a partial transfer committed.",
        "Undo the debit; after a successful commit, recovery may redo it to preserve durability.",
      ]}
      answer="Roll back the debit. A committed transfer must survive a crash."
      code="ACTIVE → COMMITTED; failure → FAILED → ABORTED (rollback)"
      cards={[
        {
          front: "What does Serializable promise?",
          back: "An execution equivalent in effect to some serial ordering of transactions.",
        },
      ]}
      tip="Consistency concerns valid states; isolation concerns concurrency; durability begins at commit."
    />
  );
}
