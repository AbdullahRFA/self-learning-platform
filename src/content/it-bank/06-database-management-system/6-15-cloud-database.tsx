import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function CloudDatabaseLesson() {
  return (
    <TopicLesson
      title="Cloud Database"
      definition="A cloud database stores and serves data on cloud-managed infrastructure; DBaaS adds provider-managed operational tasks while leaving configuration and data responsibility shared."
      concept={
        <>
          <p>
            <strong>DBaaS</strong> commonly automates provisioning, patching,
            backups, and monitoring; exact responsibilities vary by service and
            configuration. Examples: Amazon RDS is a managed relational database
            service; Amazon DynamoDB supports key-value and document data
            models; Azure SQL Database is a managed relational PaaS. Product
            capabilities and tiers can change, so distinguish the general
            architecture from provider-specific details.
          </p>
          <p>
            <strong>Partitioning</strong> divides a dataset into smaller logical
            parts. <strong>Sharding</strong> distributes partitions across
            machines, often by a shard key. <strong>Replication</strong> stores
            copies on multiple nodes. In a primary/replica (historically
            master-slave) design, writes commonly go to one primary and replicas
            serve reads; multi-primary designs allow writes at multiple nodes
            and need conflict handling.
          </p>
          <p>
            CAP says that when a network partition occurs, a distributed data
            service cannot guarantee both linearizable consistency and
            availability for every request. Partition tolerance is assumed in a
            networked distributed system; during a partition, designs choose
            which guarantee to prioritize. CAP does not mean a system
            permanently chooses only two letters under all conditions.
          </p>
          <p>
            Exam scenario: for a globally distributed payment ledger, prioritize
            consistent balance decisions during a partition, accepting that some
            requests may be rejected or delayed. A product label alone does not
            guarantee the desired consistency; inspect its documented semantics.
          </p>
        </>
      }
      headers={["Choice", "What it does", "Example / trade-off"]}
      rows={[
        [
          "DBaaS",
          "Provider manages platform operations",
          "Customer still configures access and data",
        ],
        ["Partitioning", "Split dataset", "Range or hash partitions"],
        [
          "Sharding",
          "Place partitions on different nodes",
          "Scale capacity; shard-key choice matters",
        ],
        [
          "Primary/replica",
          "Copy from write primary",
          "Read scaling; replica lag possible",
        ],
        [
          "Multi-primary",
          "Writes at multiple nodes",
          "Conflict resolution required",
        ],
        [
          "CAP under partition",
          "Consistency or availability for each request",
          "Trade-off depends on system semantics",
        ],
      ]}
      diagramTitle="Cloud database distribution"
      diagram={[
        {
          description: "Choose managed engine",
          content: <p>Relational DBaaS or key-value/document service</p>,
        },
        {
          description: "Partition records",
          content: <p>Shard key routes each record to a partition</p>,
        },
        {
          description: "Replicate",
          content: <p>Copies improve resilience and can serve reads</p>,
        },
        {
          description: "Handle a partition",
          content: (
            <p>
              Define whether requests wait/fail or accept weaker consistency
            </p>
          ),
        },
      ]}
      problem="A partition separates two database nodes. A design refuses some writes so every accepted read remains strongly consistent. Which CAP choice does this illustrate?"
      steps={[
        "A partition has occurred.",
        "The system prioritizes consistency for accepted requests.",
        "Some requests are unavailable during the partition.",
      ]}
      answer="Consistency over availability during the partition (CP behavior for the stated operation). CAP is a partition-time trade-off, not a universal permanent label."
      code="Client → shard key → partition\n                 ├─ replica A (primary)\n                 └─ replica B (copy)\nPartition event → define consistency/availability behavior"
      codeLanguage="text"
      cards={[
        {
          front: "What is sharding?",
          back: "Distributing partitions of a dataset across multiple machines.",
        },
        {
          front: "What is the core CAP partition trade-off?",
          back: "During a partition, a request cannot always receive both availability and linearizable consistency.",
        },
        {
          front:
            "Does managed DBaaS remove all customer security responsibility?",
          back: "No. Responsibilities are shared and depend on service configuration.",
        },
      ]}
      tip="Separate partitioning (logical splitting) from sharding (distribution across nodes); the terms are related but not interchangeable."
    />
  );
}
