import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function DatabaseSecurityLesson() {
  return (
    <TopicLesson
      title="Database Security"
      definition="Database security protects confidentiality, integrity, and availability through controls over inputs, identities, permissions, and stored data."
      concept={
        <>
          <p>
            <strong>SQL injection</strong> occurs when untrusted input is
            treated as SQL syntax. Prevent it with parameterized
            queries/prepared statements, least privilege, and safe error
            handling; escaping alone is fragile. Example (PostgreSQL):{" "}
            <code>SELECT * FROM users WHERE email = $1</code>, with the email
            bound separately as a parameter.
          </p>
          <p>
            <strong>DAC</strong> lets object owners grant/revoke permissions.{" "}
            <strong>MAC</strong> enforces centrally defined security labels and
            clearance rules. <strong>RBAC</strong> assigns permissions to roles
            and users to roles. A <strong>view</strong> can expose selected
            rows/columns while hiding sensitive data, but does not replace
            authorization. <strong>TDE</strong> encrypts database files at rest
            transparently; it does not protect data from an authorized query or
            replace transport encryption and key management.
          </p>
          <p>
            Worked example: a teller role gets SELECT on customer display fields
            and UPDATE on permitted transaction records, while a reporting role
            receives an aggregate view. No client-provided text is concatenated
            into SQL.
          </p>
          <p>
            PostgreSQL sample run: binding account_no = 101 to the prepared
            query returns balance 100. A value such as <code>101 OR 1=1</code>{" "}
            remains a value and does not change the statement structure.
          </p>
        </>
      }
      headers={["Control", "Permission decision", "Example"]}
      rows={[
        ["DAC", "Object owner", "Owner grants SELECT"],
        [
          "MAC",
          "Central labels/clearance",
          "Confidential data requires clearance",
        ],
        ["RBAC", "Role membership", "Teller role has limited operations"],
        ["View", "Columns/rows exposed", "Mask account identifiers"],
        ["TDE", "At-rest file encryption", "Protect stolen storage media"],
      ]}
      diagramTitle="Secure a database request"
      diagram={[
        { description: "Receive input", content: <p>Untrusted email value</p> },
        {
          description: "Bind parameter",
          content: <p>SQL structure stays fixed; value remains data</p>,
        },
        {
          description: "Authorize role",
          content: <p>Check the authenticated user&apos;s role and grants</p>,
        },
        {
          description: "Return limited view",
          content: <p>Expose only allowed rows and columns</p>,
        },
      ]}
      problem="A banking application builds SQL by concatenating a submitted account number. Name the threat and the primary fix."
      steps={[
        "Untrusted input can alter the SQL grammar: SQL injection.",
        "Keep the statement fixed and bind the value as a parameter.",
        "Also apply least privilege so an exploited query has limited impact.",
      ]}
      answer="SQL injection; use a prepared/parameterized query, e.g. SELECT balance FROM account WHERE account_no = $1 with account_no bound separately (PostgreSQL)."
      code="-- PostgreSQL parameter placeholder shown by position\nSELECT balance FROM account WHERE account_no = $1;\n-- Bind account_no as a parameter; do not concatenate it."
      codeLanguage="sql"
      cards={[
        {
          front: "What does RBAC assign to users?",
          back: "Roles; permissions are assigned to roles.",
        },
        {
          front: "Does TDE stop an authorized malicious query?",
          back: "No. It encrypts stored database files at rest, not query authorization.",
        },
        {
          front: "Best core SQLi prevention?",
          back: "Parameterized queries/prepared statements with values bound separately from SQL syntax.",
        },
      ]}
      tip="Authentication identifies a user; authorization decides what that user may do. A view is useful defense in depth, not a substitute for access control."
    />
  );
}
