import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function SQLCommandsLesson() {
  return (
    <TopicLesson
      title="SQL Commands"
      definition="SQL is a declarative language commonly divided into definition, manipulation, control and transaction sublanguages."
      concept={
        <>
          <p>
            <strong>DDL:</strong> CREATE, ALTER, DROP, TRUNCATE, RENAME define
            structure. <strong>DML:</strong> SELECT, INSERT, UPDATE, DELETE
            query or manipulate rows. <strong>DCL:</strong> GRANT and REVOKE
            control privileges. <strong>TCL:</strong> COMMIT, ROLLBACK and
            SAVEPOINT manage transaction outcome.
          </p>
          <p>
            DDL auto-commit differs by product: many systems implicitly commit
            DDL, while PostgreSQL supports transactional DDL for many commands.{" "}
            <strong>DELETE</strong> removes selected rows and supports WHERE;{" "}
            <strong>TRUNCATE</strong> empties a table; <strong>DROP</strong>{" "}
            removes the object. <strong>WHERE</strong> filters rows before
            grouping; <strong>HAVING</strong> filters groups after aggregation.{" "}
            <strong>CHAR</strong> is fixed width; <strong>VARCHAR</strong>{" "}
            varies up to its declared limit.
          </p>
          <p>The worked query uses PostgreSQL syntax.</p>
        </>
      }
      headers={["Command/concept", "Effect", "Filtering/order"]}
      rows={[
        ["DELETE", "Remove rows", "WHERE allowed"],
        ["TRUNCATE", "Remove all rows", "No row predicate"],
        ["DROP", "Remove table and data", "Object removed"],
        ["WHERE", "Filter input rows", "Before GROUP BY"],
        ["HAVING", "Filter groups", "After aggregation"],
        [
          "CHAR / VARCHAR",
          "Fixed / variable length",
          "Padding / variable storage",
        ],
      ]}
      diagramTitle="SQL command families and query flow"
      diagram={[
        {
          description: "Classify",
          content: (
            <p>DDL structure · DML rows · DCL privileges · TCL transactions</p>
          ),
        },
        { description: "Filter rows", content: <p>WHERE balance &gt; 0</p> },
        {
          description: "Group and aggregate",
          content: <p>GROUP BY branch → SUM(balance)</p>,
        },
        {
          description: "Filter groups",
          content: <p>HAVING SUM(balance) &gt; 150</p>,
        },
      ]}
      problem="PostgreSQL sample: accounts(branch,balance) = (A,100),(A,200),(B,50). Which groups have total balance above 150?"
      steps={[
        "Group by branch and sum balance.",
        "A totals 300; B totals 50.",
        "HAVING filters aggregate groups, retaining A.",
      ]}
      answer="A, 300. PostgreSQL: SELECT branch, SUM(balance) AS total FROM accounts GROUP BY branch HAVING SUM(balance) > 150;"
      code="DDL → structure · DML → rows · DCL → privileges · TCL → transactions"
      cards={[
        {
          front: "WHERE vs HAVING?",
          back: "WHERE filters rows before grouping; HAVING filters groups after aggregation.",
        },
      ]}
      tip="PostgreSQL supports transactional behavior for many DDL operations; do not assume universal auto-commit semantics."
    />
  );
}
