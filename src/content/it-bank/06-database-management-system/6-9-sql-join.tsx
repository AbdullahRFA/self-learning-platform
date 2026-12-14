import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function SQLJoinLesson() {
  return (
    <TopicLesson
      title="SQL JOIN"
      definition="A JOIN combines rows from two table sources using a match condition or Cartesian pairing."
      concept={
        <>
          <p>
            <strong>INNER JOIN</strong> returns matching pairs.{" "}
            <strong>LEFT OUTER JOIN</strong> keeps every left row and fills
            unmatched right columns with NULL; RIGHT is the mirror.{" "}
            <strong>FULL OUTER JOIN</strong> keeps unmatched rows from both
            sides. <strong>CROSS JOIN</strong> returns every pair (m × n rows).
            A <strong>SELF JOIN</strong> joins a table to itself using aliases.
          </p>
          <p>
            Set operations combine compatible SELECT results: same number of
            columns and compatible types. <strong>UNION</strong> removes
            duplicates; <strong>UNION ALL</strong> preserves them.{" "}
            <strong>INTERSECT</strong> keeps common rows;{" "}
            <strong>EXCEPT</strong> keeps left-only rows. Oracle uses{" "}
            <code>MINUS</code> for the latter; PostgreSQL uses EXCEPT.
          </p>
          <p>
            PostgreSQL worked example: customers (1,Ada),(2,Bilal); accounts
            (1,100),(1,50),(3,70). LEFT JOIN on customer_id returns
            (Ada,100),(Ada,50),(Bilal,NULL): three rows. FULL JOIN additionally
            returns (NULL,70), for four rows.
          </p>
          <p>
            Running the lesson&apos;s UNION ALL sample against branches (Dhaka,
            Dhaka) and service_centers (Dhaka, Khulna) returns Dhaka three times
            and Khulna once; UNION would return each city once.
          </p>
          <table className="w-full border-collapse text-left text-sm">
            <caption className="py-2 font-semibold">
              PostgreSQL result: customers LEFT JOIN accounts
            </caption>
            <thead>
              <tr>
                <th className="border border-border p-2">name</th>
                <th className="border border-border p-2">balance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-2">Ada</td>
                <td className="border border-border p-2">50</td>
              </tr>
              <tr>
                <td className="border border-border p-2">Ada</td>
                <td className="border border-border p-2">100</td>
              </tr>
              <tr>
                <td className="border border-border p-2">Bilal</td>
                <td className="border border-border p-2">NULL</td>
              </tr>
            </tbody>
          </table>
        </>
      }
      headers={["Operation", "Rows retained", "Typical use"]}
      rows={[
        ["INNER JOIN", "Matched pairs", "Required relationship"],
        [
          "LEFT / RIGHT",
          "All rows from named side",
          "Preserve unmatched entities",
        ],
        ["FULL OUTER", "All rows on both sides", "Reconciliation"],
        ["CROSS", "m × n pairs", "Combinations"],
        ["UNION / UNION ALL", "Combined compatible rows", "Append result sets"],
        ["INTERSECT / EXCEPT", "Common / left-only rows", "Set comparison"],
      ]}
      diagramTitle="Join and set-operation walkthrough"
      diagram={[
        {
          description: "Match keys",
          content: <p>customers.id = accounts.customer_id</p>,
        },
        {
          description: "Keep left rows",
          content: <p>Ada → 100, Ada → 50, Bilal → NULL</p>,
        },
        {
          description: "Add unmatched right row for FULL",
          content: <p>NULL → 70</p>,
        },
        {
          description: "Combine query results",
          content: (
            <p>UNION removes duplicate result rows; UNION ALL keeps them.</p>
          ),
        },
      ]}
      problem="Using the sample above, how many rows does LEFT JOIN produce, and what would INNER JOIN omit?"
      steps={[
        "Ada matches two account rows, so it contributes two rows.",
        "Bilal has no match but LEFT JOIN preserves her with NULL account values.",
        "LEFT JOIN returns three rows; INNER JOIN omits Bilal and returns two.",
      ]}
      answer="LEFT JOIN: 3 rows. INNER JOIN: 2 rows. PostgreSQL: SELECT c.name, a.balance FROM customers c LEFT JOIN accounts a ON a.customer_id = c.id;"
      code="SELECT c.name, a.balance\nFROM customers AS c\nLEFT JOIN accounts AS a ON a.customer_id = c.id;\n\n-- UNION removes duplicates; UNION ALL does not.\nSELECT city FROM branches\nUNION ALL\nSELECT city FROM service_centers;"
      codeLanguage="sql"
      cards={[
        {
          front: "When does a LEFT JOIN produce NULLs?",
          back: "For a left row with no matching right row, right-side columns are NULL.",
        },
        {
          front: "UNION vs UNION ALL?",
          back: "UNION removes duplicate rows; UNION ALL preserves them.",
        },
      ]}
      tip="A join condition belongs in ON. Moving a right-table filter from ON to WHERE can remove NULL-extended rows and change a LEFT JOIN into inner-like behavior."
    />
  );
}
