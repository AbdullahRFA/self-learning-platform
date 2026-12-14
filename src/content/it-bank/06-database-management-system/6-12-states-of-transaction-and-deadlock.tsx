import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function TransactionStatesLesson() {
  return (
    <TopicLesson
      title="States of Transaction & Deadlock"
      definition="A transaction is a logical unit of work whose execution moves through defined states while concurrency control protects correctness."
      concept={
        <>
          <p>
            <strong>States:</strong> Active → Partially Committed → Committed;
            an error moves Active or Partially Committed to Failed → Aborted →
            Terminated. A transaction may restart after abort. A serial schedule
            runs transactions one at a time; a concurrent schedule interleaves
            operations. Conflict serializability is tested by a precedence
            graph: add Ti→Tj for conflicting operations on one item where
            Ti&apos;s operation comes first. A cycle means not
            conflict-serializable. View serializability is broader and preserves
            reads-from relations and final writes.
          </p>
          <p>
            A schedule is <strong>recoverable</strong> if a reader commits only
            after the transaction it read from commits. It is{" "}
            <strong>cascadeless</strong> if transactions read only committed
            values; cascadeless implies recoverable. Shared (S) locks permit
            multiple readers; exclusive (X) locks conflict with both S and X.
            Two-phase locking has a growing phase (acquire, no release) and
            shrinking phase (release, no acquire); strict 2PL holds X locks
            until commit/abort.
          </p>
          <p>
            Timestamp ordering validates conflicting reads/writes against
            transaction timestamps. Deadlock is a cycle of transactions waiting
            on one another. Wait-Die is non-preemptive: older waits, younger
            aborts. Wound-Wait is preemptive: older aborts younger, younger
            waits for older.
          </p>
        </>
      }
      headers={["Concept", "Rule", "Exam test"]}
      rows={[
        [
          "Conflict serializable",
          "Conflicting precedence edges",
          "Acyclic graph",
        ],
        [
          "View serializable",
          "Same reads-from and final writes",
          "Can include some cyclic conflict graphs",
        ],
        ["Recoverable", "Reader commits after writer", "Commit order"],
        ["Cascadeless", "Read committed values only", "No dirty reads"],
        [
          "2PL",
          "Growing then shrinking",
          "No lock acquisition after first release",
        ],
        ["Wait-Die", "Older waits; younger dies", "Non-preemptive"],
        ["Wound-Wait", "Older wounds younger; younger waits", "Preemptive"],
      ]}
      diagramTitle="Transaction states and wait-for graph"
      diagram={[
        {
          description: "Begin work",
          content: <p>Active → Partially committed</p>,
        },
        {
          description: "Commit or fail",
          content: (
            <p>Durable commit → Committed → Terminated; error → Failed</p>
          ),
        },
        {
          description: "Abort path",
          content: <p>Failed → Aborted → Terminated (or restart)</p>,
        },
        {
          description: "Detect deadlock",
          content: <p>T1 waits for T2; T2 waits for T1 → cycle → deadlock</p>,
        },
      ]}
      problem="Schedule: T1 writes X before T2 reads X; T2 writes Y before T1 reads Y. Is it conflict-serializable?"
      steps={[
        "Conflicts on X give edge T1→T2.",
        "Conflicts on Y give edge T2→T1.",
        "The precedence graph has a cycle, so it is not conflict-serializable.",
      ]}
      answer="No. The cycle T1→T2→T1 proves conflict non-serializability. This test does not rule out every view-serializable schedule."
      code="T1: W(X) ... R(Y)\nT2:      R(X) ... W(Y)\nEdges: T1 → T2 (X), T2 → T1 (Y)"
      codeLanguage="text"
      cards={[
        {
          front: "When does a precedence graph prove conflict serializability?",
          back: "Exactly when it is acyclic.",
        },
        {
          front: "Wait-Die vs Wound-Wait?",
          back: "Wait-Die: older waits. Wound-Wait: older aborts the younger holder.",
        },
        {
          front: "What does strict 2PL hold until commit?",
          back: "Exclusive locks.",
        },
      ]}
      tip="A cycle is a decisive negative result for conflict serializability; do not equate conflict serializability with all view serializability."
    />
  );
}
