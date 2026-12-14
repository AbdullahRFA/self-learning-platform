import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function FileOrganizationLesson() {
  return (
    <TopicLesson
      title="File Organization"
      definition="File organization determines record placement; an index maps search keys to records or blocks."
      concept={
        <>
          <p>
            <strong>Heap</strong> appends unordered records: quick inserts,
            scan-heavy searches. <strong>Sequential</strong> keeps records
            sorted: useful for ordered/range processing, with more costly insert
            maintenance. <strong>Hash</strong> maps keys to buckets: good
            equality lookup, poor ordered-range support.
          </p>
          <p>
            A primary index is associated with an ordered primary-key file; a
            clustered index determines physical order on a search key; a
            secondary index provides another access order. Dense indexes have
            entries for every key/record; sparse indexes use selected keys or
            blocks and generally depend on ordered data. A B+ tree keeps
            separators in balanced internal nodes and data pointers at linked
            leaves, supporting logarithmic lookup and range scans.
            Primary/clustered terminology varies among texts.
          </p>
        </>
      }
      headers={["Structure", "Best fit", "Limitation"]}
      rows={[
        ["Heap", "Fast insert", "Unordered search"],
        ["Sequential", "Ordered/range processing", "Insert maintenance"],
        ["Hash", "Equality lookup", "No natural range order"],
        [
          "Dense / sparse",
          "Every key / selected blocks",
          "More space / ordered-file dependency",
        ],
        ["B+ tree", "Lookup and range scans", "Index maintenance"],
        [
          "Clustered / secondary",
          "Physical order / alternate path",
          "One physical order / extra structure",
        ],
      ]}
      diagramTitle="B+ tree lookup"
      diagram={[
        {
          description: "Search root separators",
          content: <p>Choose the child interval containing key</p>,
        },
        {
          description: "Descend balanced internal nodes",
          content: <p>Each level narrows the key range</p>,
        },
        {
          description: "Read ordered linked leaves",
          content: <p>Find exact record or scan a range</p>,
        },
      ]}
      problem="A bank needs both exact account-number lookup and account-number range reports. Which index is suitable?"
      steps={[
        "Hashing handles equality but does not preserve order.",
        "B+ tree traversal supports equality lookup.",
        "Linked ordered leaves make range scans efficient.",
      ]}
      answer="A B+ tree supports both access patterns."
      code="Root → internal nodes → linked ordered leaves → records"
      cards={[
        {
          front: "What is a sparse index?",
          back: "An index with selected key or block entries; it typically relies on ordered data.",
        },
      ]}
      tip="Hash indexes favor equality; B+ trees support ordered ranges."
    />
  );
}
