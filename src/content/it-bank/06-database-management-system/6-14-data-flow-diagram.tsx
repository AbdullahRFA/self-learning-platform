import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function DataFlowDiagramLesson() {
  return (
    <TopicLesson
      title="Data Flow Diagram"
      definition="A data flow diagram (DFD) models how data moves among external entities, processes, and data stores without prescribing program control flow."
      concept={
        <>
          <p>
            Four symbols: <strong>external entity</strong> (source/sink outside
            the system boundary), <strong>process</strong> (transforms input
            into output; named with a verb phrase), <strong>data store</strong>{" "}
            (persistent repository), and <strong>data flow</strong> (labelled
            data moving along an arrow). A flow needs a process at one end; do
            not draw direct entity-to-entity, store-to-store, or entity-to-store
            flows.
          </p>
          <p>
            A <strong>context diagram / Level 0</strong> presents the whole
            system as one process with external entities and boundary flows.
            Level 1 decomposes it into major processes and stores. Level 2
            elaborates a Level 1 process. <strong>Balancing</strong> means a
            child diagram preserves its parent&apos;s external inputs and
            outputs; it may show internal detail but cannot invent or lose
            boundary flows. Number processes consistently (1.0, 2.0; then 1.1,
            1.2).
          </p>
          <p>
            Example bank withdrawal: Customer sends withdrawal request to ATM
            service process; process reads Account Store and sends
            approval/decline to Customer. The customer does not directly read
            the store.
          </p>
        </>
      }
      headers={["Symbol", "Meaning", "Rule"]}
      rows={[
        ["External entity", "Outside source or destination", "Label with noun"],
        ["Process", "Transforms data", "Verb phrase; numbered"],
        ["Data store", "Persisted data", "Connect via a process"],
        ["Data flow", "Movement of named data", "Arrow with noun phrase"],
        [
          "Level 0 / context",
          "Whole system as one process",
          "Show boundary exchanges",
        ],
        ["Level 1 / 2", "Decomposition", "Balance parent boundary flows"],
      ]}
      diagramTitle="Decompose an ATM withdrawal DFD"
      diagram={[
        {
          description: "Context / Level 0",
          content: <p>Customer ⇄ (1.0 ATM withdrawal system)</p>,
        },
        {
          description: "Level 1 processes",
          content: (
            <p>
              1.1 Validate request → 1.2 Check balance → 1.3 Record withdrawal
            </p>
          ),
        },
        {
          description: "Connect the store",
          content: <p>1.2 ⇄ Account Store ⇄ 1.3</p>,
        },
        {
          description: "Balance boundary",
          content: (
            <p>
              Keep Customer request and approval/decline flows from context
              diagram.
            </p>
          ),
        },
      ]}
      problem="A context diagram has Customer → System: withdrawal request and System → Customer: result. What must a balanced Level 1 preserve?"
      steps={[
        "The external entity and system boundary remain represented through decomposed processes.",
        "The request enters the child diagram; the result exits it.",
        "Internal stores and steps may be added, but those boundary flows must remain equivalent.",
      ]}
      answer="Preserve the withdrawal request input and result output across the Level 1 boundary; do not add/remove external flows without changing the parent context."
      code="Customer ── withdrawal request ──▶ (1.0 ATM System)\nCustomer ◀──────── result ───────── (1.0 ATM System)\n\nValid Level 1: Customer → Validate → Check Account Store → Record → Customer"
      codeLanguage="text"
      cards={[
        {
          front: "Can a DFD show direct data-store to external-entity flow?",
          back: "No. A process must mediate data flows.",
        },
        {
          front: "What is balancing?",
          back: "A decomposed child diagram preserves all parent inputs and outputs at the boundary.",
        },
        {
          front: "What belongs in process names?",
          back: "An action or verb phrase, such as 'Validate withdrawal'.",
        },
      ]}
      tip="DFDs describe data movement and transformation, not timing, branching logic, or control sequence."
    />
  );
}
