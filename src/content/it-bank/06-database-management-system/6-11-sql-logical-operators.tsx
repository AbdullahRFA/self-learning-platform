import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function SQLLogicalOperatorsLesson() {
  return (
    <TopicLesson
      title="SQL Logical Operators"
      definition="SQL predicates filter rows using three-valued logic: TRUE, FALSE, and UNKNOWN (often caused by NULL)."
      concept={
        <>
          <p>
            <strong>AND</strong> requires both predicates; <strong>OR</strong>{" "}
            either; <strong>NOT</strong> negates TRUE/FALSE but UNKNOWN stays
            UNKNOWN. Parenthesize mixed conditions. <strong>IN</strong> tests
            membership; <strong>NOT IN</strong> can become UNKNOWN if its
            list/subquery contains NULL. Prefer NOT EXISTS when nullability is
            possible. <strong>BETWEEN a AND b</strong> includes both endpoints.
          </p>
          <p>
            Use <strong>IS NULL / IS NOT NULL</strong>, never = NULL. In LIKE
            patterns, % matches zero or more characters and _ exactly one
            character. <strong>EXISTS</strong> is true when a subquery returns a
            row. <strong>ANY</strong> is true if a comparison matches at least
            one subquery value; <strong>ALL</strong> requires it to match every
            value (empty-set semantics follow predicate logic).
          </p>
          <p>
            PostgreSQL sample salaries: 40,000; 55,000; 70,000.{" "}
            <code>salary &gt; ANY (VALUES (50000),(65000))</code> returns the
            latter two rows; <code>salary &gt; ALL (...)</code> returns only
            70,000.
          </p>
          <p>
            Running the shown employee filter on (1,A,50000,NULL),
            (2,B,70000,1), (3,C,60000,1) returns employee_id 1. For the
            comparison example, &gt; ANY returns 55,000 and 70,000; &gt; ALL
            returns 70,000.
          </p>
        </>
      }
      headers={["Predicate", "Meaning", "NULL note"]}
      rows={[
        [
          "AND / OR / NOT",
          "Combine or negate conditions",
          "UNKNOWN propagates by truth tables",
        ],
        [
          "IN / NOT IN",
          "Membership / non-membership",
          "NULL can make NOT IN UNKNOWN",
        ],
        ["BETWEEN", "Inclusive range", "NULL operand yields UNKNOWN"],
        ["IS NULL", "Test missing value", "Use instead of = NULL"],
        ["LIKE % / _", "Any sequence / one character", "Pattern match"],
        [
          "EXISTS / NOT EXISTS",
          "Subquery has / lacks a row",
          "Correlated existence test",
        ],
        [
          "ANY / ALL",
          "At least one / every comparison",
          "Empty set: ANY false, ALL true",
        ],
      ]}
      diagramTitle="Evaluate a SQL predicate"
      diagram={[
        { description: "Select row", content: <p>salary = 55,000</p> },
        {
          description: "Compare to ANY",
          content: (
            <p>55,000 &gt; 50,000 is TRUE; at least one match is enough.</p>
          ),
        },
        {
          description: "Compare to ALL",
          content: (
            <p>55,000 &gt; 65,000 is FALSE; every comparison must pass.</p>
          ),
        },
        {
          description: "Keep only TRUE",
          content: <p>WHERE discards FALSE and UNKNOWN.</p>,
        },
      ]}
      problem="For salaries 40,000, 55,000, 70,000, evaluate salary &gt; ALL (50,000, 65,000)."
      steps={[
        "ALL requires comparison to both values to be true.",
        "40,000 fails both; 55,000 fails 65,000; 70,000 passes both.",
        "Only 70,000 satisfies the predicate.",
      ]}
      answer="70,000. PostgreSQL syntax: salary > ALL (VALUES (50000), (65000))."
      code="SELECT employee_id\nFROM employee\nWHERE salary BETWEEN 50000 AND 65000\n  AND name LIKE 'A%'\n  AND manager_id IS NULL;"
      codeLanguage="sql"
      cards={[
        {
          front: "What does _ match in LIKE?",
          back: "Exactly one character; % matches zero or more characters.",
        },
        {
          front: "Why can NOT IN be surprising?",
          back: "A NULL in the list can make comparisons UNKNOWN, so no row may pass WHERE.",
        },
        {
          front: "How do ANY and ALL differ?",
          back: "ANY needs one comparison true; ALL requires every comparison true.",
        },
      ]}
      tip="WHERE retains only TRUE. A predicate evaluating to UNKNOWN is filtered out just like FALSE."
    />
  );
}
