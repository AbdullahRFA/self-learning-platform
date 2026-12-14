import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function SQLQueryAnalysisLesson() {
  return (
    <TopicLesson
      title="SQL Query Analysis"
      definition="Query analysis identifies the requested rows, grouping level, ordering, and dialect-specific syntax before writing SQL."
      concept={
        <>
          <p>
            <strong>Nth salary:</strong> use DISTINCT salaries with ORDER BY and
            LIMIT/OFFSET for a selected rank, or DENSE_RANK() OVER (ORDER BY
            salary DESC) to give equal salaries the same rank without gaps. For
            the Nth lowest, reverse the order. State how ties are treated.
          </p>
          <p>
            <strong>Duplicates:</strong> group by the business-key columns and
            use HAVING COUNT(*) &gt; 1 to find duplicate groups. To delete
            extras safely, define a stable survivor rule (such as smallest
            primary key) and retain one row. Deletion syntax differs by DBMS;
            the PostgreSQL query below uses a self-join and is run against a
            sample.
          </p>
          <p>
            <strong>Aggregation:</strong> GROUP BY sets output grain; COUNT, SUM
            and AVG aggregate each group; HAVING filters groups. Department-wise
            maximum/average groups by department. A self-join compares
            employee.manager_id to manager.employee_id to show names. PostgreSQL
            sample employees:
            (1,A,10,50000),(2,B,10,70000),(3,C,20,60000),(4,D,10,70000).
            Department 10 has max 70000 and average 63333.33; the second 70000
            salary ties for highest.
          </p>
          <p>
            PostgreSQL results for that sample: second-highest distinct salary
            is 60000; DENSE_RANK gives employees 2 and 4 rank 1, employee 3 rank
            2, and employee 1 rank 3. Duplicate email query returns (b@x, 2);
            the DELETE removes employee 4 and leaves three rows. The department
            query returns (10, 70000, 63333.33) and (20, 60000, 60000). The
            self-join returns A with NULL manager and B, C, D with manager A.
          </p>
          <table className="w-full border-collapse text-left text-sm">
            <caption className="py-2 font-semibold">
              PostgreSQL department aggregate result
            </caption>
            <thead>
              <tr>
                <th className="border border-border p-2">department_id</th>
                <th className="border border-border p-2">max(salary)</th>
                <th className="border border-border p-2">avg(salary)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-border p-2">10</td>
                <td className="border border-border p-2">70000</td>
                <td className="border border-border p-2">63333.333333333333</td>
              </tr>
              <tr>
                <td className="border border-border p-2">20</td>
                <td className="border border-border p-2">60000</td>
                <td className="border border-border p-2">60000.000000000000</td>
              </tr>
            </tbody>
          </table>
        </>
      }
      headers={["Need", "Pattern", "Important detail"]}
      rows={[
        [
          "Nth distinct salary",
          "DENSE_RANK or DISTINCT + ordering",
          "Ties share rank",
        ],
        ["Nth row salary", "LIMIT/OFFSET", "Ties treated as separate rows"],
        [
          "Find duplicates",
          "GROUP BY key HAVING COUNT(*) > 1",
          "Choose duplicate key explicitly",
        ],
        [
          "Delete extras",
          "Keep one deterministic ID",
          "Back up/transaction in real operations",
        ],
        [
          "Aggregate by department",
          "GROUP BY department",
          "HAVING filters groups",
        ],
        [
          "Employee-manager list",
          "Self-join employee aliases",
          "LEFT JOIN keeps top-level employees",
        ],
      ]}
      diagramTitle="Build an aggregate query"
      diagram={[
        { description: "Set row source", content: <p>employee records</p> },
        {
          description: "Group by department",
          content: <p>One output group per department</p>,
        },
        {
          description: "Calculate measures",
          content: <p>MAX(salary), AVG(salary), COUNT(*)</p>,
        },
        { description: "Filter groups", content: <p>HAVING COUNT(*) ≥ 2</p> },
      ]}
      problem="PostgreSQL: from the four sample employees, find the maximum and average salary for each department."
      steps={[
        "Group rows by department_id.",
        "Department 10: salaries 50,000, 70,000, 70,000; max = 70,000 and average = 190,000/3 = 63,333.33.",
        "Department 20: one salary 60,000; max and average are 60,000.",
      ]}
      answer="department 10 → max 70000, avg 63333.33; department 20 → max 60000, avg 60000. PostgreSQL: SELECT department_id, MAX(salary), AVG(salary) FROM employee GROUP BY department_id;"
      code="-- PostgreSQL: second-highest distinct salary\nSELECT DISTINCT salary FROM employee\nORDER BY salary DESC LIMIT 1 OFFSET 1;\n\n-- PostgreSQL: dense rank preserves salary ties\nSELECT employee_id, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS salary_rank\nFROM employee;\n\n-- PostgreSQL: find duplicate emails\nSELECT email, COUNT(*) FROM employee GROUP BY email HAVING COUNT(*) > 1;\n\n-- PostgreSQL: keep the lowest employee_id, delete later duplicate IDs\nDELETE FROM employee e USING employee keep\nWHERE e.email = keep.email AND e.employee_id > keep.employee_id;\n\n-- Department summaries and manager names\nSELECT department_id, MAX(salary), AVG(salary) FROM employee GROUP BY department_id;\nSELECT e.name, m.name AS manager FROM employee e LEFT JOIN employee m ON e.manager_id = m.employee_id;"
      codeLanguage="sql"
      cards={[
        {
          front: "What does DENSE_RANK do with ties?",
          back: "Equal values share a rank; the next distinct value gets the next consecutive rank.",
        },
        {
          front: "Where does an aggregate filter go?",
          back: "HAVING filters groups after GROUP BY; WHERE filters individual rows before grouping.",
        },
        {
          front: "Why use LEFT JOIN for employee-manager listing?",
          back: "It keeps employees with no manager, such as top-level managers.",
        },
      ]}
      tip="DISTINCT + LIMIT/OFFSET selects distinct salary values; row-number ranking treats tied employees as separate positions. Specify which meaning the question asks for."
    />
  );
}
