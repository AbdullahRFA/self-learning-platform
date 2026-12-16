import { TopicLesson } from "../03-c-programming/topic-lesson";

export default function MicrosoftExcelLesson() {
  return (
    <TopicLesson
      title="Microsoft Excel"
      definition="Microsoft Excel is a spreadsheet application that organizes values in cells and calculates results with formulas and functions."
      concept={
        <>
          <p>
            <strong>Cell references.</strong> A relative reference (A1) adjusts
            row and column when copied. An absolute reference ($A$1) locks both.
            Mixed references ($A1 and A$1) lock the column or row respectively.
            For example, copying =B2*$E$1 from C2 to C3 changes it to =B3*$E$1.
            Copying =B2*C$1 one column right changes the first reference
            relatively while row 1 remains locked: =C2*D$1.
          </p>
          <p>
            <strong>Lookup and logic.</strong> VLOOKUP searches the first column
            of a table and returns a value from a specified column; exact match
            uses FALSE. HLOOKUP searches the first row. INDEX returns a value at
            a row/column position; MATCH finds a position, so INDEX/MATCH can
            look left or right. IF tests a condition. SUMIF/SUMIFS sum by
            one/multiple criteria; COUNTIF/COUNTIFS count by one/multiple
            criteria.
          </p>
          <p>
            <strong>Finance.</strong> PMT returns a periodic payment for a
            constant rate and payment schedule; align rate and number of periods
            (monthly rate = annual rate/12, periods = years×12). Excel cash-flow
            sign convention makes a payment an outflow, so with positive
            principal, PMT is commonly negative. NPV discounts future periodic
            cash flows and assumes the first value occurs at period end; add
            time-zero investment separately. IRR estimates a periodic rate that
            makes a series of cash flows&apos; NPV zero.
          </p>
          <p>
            <strong>Analysis tools and errors.</strong> PivotTables summarize
            and regroup data; Conditional Formatting emphasizes values by rules;
            Data Validation restricts allowed input; VBA macros automate tasks
            and should be reviewed because macros can execute code. #N/A means a
            value is unavailable (often lookup miss); #VALUE! indicates an
            argument/value type problem; #REF! an invalid reference; #DIV/0!
            division by zero; #NAME? unrecognized function/name or invalid text
            syntax.
          </p>
        </>
      }
      headers={["Tool/function", "Purpose", "Exam reminder"]}
      rows={[
        [
          "VLOOKUP / HLOOKUP",
          "Find by first column / first row",
          "Lookup orientation; exact match option",
        ],
        [
          "INDEX + MATCH",
          "Return value by located position",
          "Flexible lookup direction",
        ],
        [
          "IF, SUMIFS, COUNTIFS",
          "Test / conditional sum / conditional count",
          "Multiple criteria for S variants",
        ],
        ["PMT", "Periodic loan payment", "Rate and periods use same interval"],
        [
          "NPV / IRR",
          "Discount cash flows / solve periodic return",
          "NPV starts at period 1; IRR uses dated sequence periods",
        ],
        [
          "PivotTable / validation",
          "Summarize / constrain entries",
          "Analysis and data quality tools",
        ],
        [
          "#N/A / #REF!",
          "Missing lookup / broken reference",
          "Diagnose cause before changing formula",
        ],
      ]}
      diagramTitle="Copying mixed references"
      diagram={[
        {
          description: "Start formula in C2",
          content: <p>=B2*$E$1 — B2 is relative; $E$1 is fully locked.</p>,
        },
        {
          description: "Copy down to C3",
          content: (
            <p>
              =B3*$E$1 — relative row moves; absolute reference stays fixed.
            </p>
          ),
        },
        {
          description: "Copy one column right",
          content: (
            <p>
              =C2*$E$1 — relative column moves; locked column and row remain.
            </p>
          ),
        },
        {
          description: "Two-way table reference",
          content: (
            <p>
              $A2 locks the label column; B$1 locks the header row when filled
              across/down.
            </p>
          ),
        },
      ]}
      problem="A bank loan of Tk 500,000 is repaid monthly for 5 years at a nominal annual rate of 12%, compounded monthly. Find the monthly payment magnitude. Also state the exact-match VLOOKUP form to retrieve a name from a table in A2:C20 using ID in E2, returning its third column."
      steps={[
        "Monthly rate = 12%/12 = 1% = 0.01; number of payments = 5×12 = 60.",
        "PMT(0.01,60,500000) gives about −Tk 11,122.22 under Excel&apos;s cash-flow sign convention; the magnitude is Tk 11,122.22.",
        "For an exact VLOOKUP, use =VLOOKUP(E2,A2:C20,3,FALSE). The lookup key must be in the first column of the table.",
      ]}
      answer="Monthly payment magnitude ≈ Tk 11,122.22. Formula: =VLOOKUP(E2,A2:C20,3,FALSE)."
      code={
        "=VLOOKUP(E2,A2:C20,3,FALSE)\n=INDEX(C2:C20,MATCH(E2,A2:A20,0))\n=PMT(12%/12,5*12,500000)   → negative payment cash flow\n=NPV(rate, period_1:period_n)+period_0_cash_flow\n=IRR(cash_flow_range)"
      }
      cards={[
        {
          front: "When does relative reference A1 move?",
          back: "When copied, its row and column adjust with the destination cell.",
        },
        {
          front: "Why add initial investment separately from NPV?",
          back: "Excel NPV discounts cash flows beginning at period 1; time-zero cash flow is added separately.",
        },
        {
          front: "What is the advantage of INDEX/MATCH over VLOOKUP?",
          back: "It can return values to the left or right of the matched column and separates lookup position from result range.",
        },
        {
          front: "What does #DIV/0! indicate?",
          back: "A formula attempts division by zero or a blank denominator.",
        },
      ]}
      tip="Keep the cash-flow timing and signs explicit. Confirm rate periods match payment periods, and exact-match lookups should be requested where identifiers must match exactly."
    />
  );
}
