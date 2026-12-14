import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function NormalizationLesson() {
  return (
    <TopicLesson
      title="Normalization"
      definition="Normalization structures relations to reduce redundancy and update anomalies while preserving information and, where possible, dependencies."
      concept={
        <>
          <p>
            An FD <strong>X → Y</strong> means equal X values require equal Y
            values. It is trivial when Y ⊆ X; otherwise non-trivial. Armstrong
            axioms: reflexivity (Y ⊆ X implies X→Y), augmentation (X→Y implies
            XZ→YZ), and transitivity (X→Y and Y→Z imply X→Z). Attribute closure
            X⁺ is all attributes derivable from X; X is a candidate key when X⁺
            is the whole relation and no proper subset is a superkey.
          </p>
          <p>
            <strong>1NF:</strong> atomic values, no repeating groups.{" "}
            <strong>2NF:</strong> 1NF and no non-prime attribute depends on only
            part of any candidate key. <strong>3NF:</strong> for each
            non-trivial X→A, X is a superkey or A is prime; this rules out
            transitive non-key dependence. <strong>BCNF:</strong> every
            non-trivial determinant is a superkey. BCNF is stricter than 3NF.
          </p>
          <p>
            <strong>4NF</strong> removes non-trivial multivalued dependencies
            whose determinant is not a superkey. <strong>5NF</strong> addresses
            non-trivial join dependencies. A lossless decomposition reconstructs
            exactly the original relation; dependency preservation permits
            checking dependencies without joining decomposed tables. These are
            separate desirable properties: BCNF decomposition can lose
            dependency preservation.
          </p>
          <p>
            Banking example: Account(account_no, branch, branch_phone,
            customer_id, customer_name, balance). FDs
            account_no→branch,customer_id,balance; branch→branch_phone;
            customer_id→customer_name. account_no is a key. Separate
            Branch(branch,branch_phone), Customer(customer_id,customer_name),
            and Account(account_no,branch,customer_id,balance) to remove
            repeated branch/customer facts. The decompositions are lossless
            because shared attributes determine their respective relations.
          </p>
        </>
      }
      headers={["Form", "Main condition", "Anomaly addressed"]}
      rows={[
        ["1NF", "Atomic values", "Repeating groups"],
        [
          "2NF",
          "No partial non-prime dependency",
          "Composite-key update anomaly",
        ],
        [
          "3NF",
          "No transitive non-key dependency; formal prime-attribute rule",
          "Transitive redundancy",
        ],
        ["BCNF", "Every determinant is a superkey", "Remaining FD redundancy"],
        [
          "4NF",
          "No non-key determinant of non-trivial MVD",
          "Independent multi-valued facts",
        ],
        ["5NF", "No non-trivial join dependency", "Join redundancy"],
      ]}
      diagramTitle="Normalize a banking relation"
      diagram={[
        {
          description: "Start with repeated facts",
          content: <p>Account rows repeat branch_phone and customer_name.</p>,
        },
        {
          description: "Use dependencies",
          content: <p>branch → branch_phone; customer_id → customer_name</p>,
        },
        {
          description: "Decompose",
          content: (
            <p>
              Branch(branch,phone) · Customer(customer,name) ·
              Account(account,branch,customer,balance)
            </p>
          ),
        },
        {
          description: "Check quality",
          content: (
            <p>
              Lossless reconstruction; dependencies are checked in their owning
              relations.
            </p>
          ),
        },
      ]}
      problem="For R(A,B,C,D), FDs A→B, B→C, C→D: find a candidate key and identify a 3NF decomposition."
      steps={[
        "A⁺ starts {A}; A→B adds B; B→C adds C; C→D adds D.",
        "A⁺ = {A,B,C,D}, so A is a superkey. A has no nonempty proper subset; it is a candidate key.",
        "The chain has transitive dependencies from A through B and C. A valid lossless decomposition is R1(A,B), R2(B,C), R3(C,D).",
      ]}
      answer="Candidate key: A. Each decomposed relation is in BCNF for its stated dependency; the decomposition is lossless. Dependencies A→B, B→C and C→D are preserved in separate relations."
      code="Closure algorithm: X+ := X; repeatedly add Y whenever X → Y and X is contained in X+; stop at a fixed point."
      codeLanguage="text"
      cards={[
        {
          front: "What is a trivial FD?",
          back: "X → Y is trivial when Y is a subset of X.",
        },
        {
          front: "When is X a candidate key?",
          back: "When X+ contains every relation attribute and no proper subset is a superkey.",
        },
        {
          front: "3NF vs BCNF?",
          back: "3NF permits a prime attribute on the right of some FD whose determinant is not a superkey; BCNF does not.",
        },
      ]}
      tip="Do not define 3NF only as 'no transitive dependency'; the formal test is per FD and includes the prime-attribute exception."
    />
  );
}
