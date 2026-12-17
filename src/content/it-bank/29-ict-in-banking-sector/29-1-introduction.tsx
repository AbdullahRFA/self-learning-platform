import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

const rails = [
  { description: "Choose the payment instruction", content: <p>Examples: a retail card or account transfer, a bulk salary file, a time-critical large-value transfer, or a cheque image.</p> },
  { description: "Route to the matching Bangladesh rail", content: <p>NPSB supports participating-bank ATM, POS and internet fund-transfer interoperability; BEFTN handles batch credit/debit EFT; BD-RTGS settles eligible payments individually in real time; BACPS processes cheque images.</p> },
  { description: "Clear and settle", content: <p>NPSB supports retail interbank transactions. BEFTN and BACPS use deferred net settlement; RTGS settles gross, payment by payment. BACH comprises BACPS and BEFTN.</p> },
];

export default function IntroductionLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Core Banking Solution (CBS)">A centralized, integrated platform that maintains customer, account and transaction records and exposes controlled services to branches, channels and other bank systems. A branch-connected architecture lets authorized channels read a common account position rather than maintain isolated ledgers.</Definition>
      <ComparisonTable caption="Banking platforms and payment rails" headers={["Name", "Exam-focused role"]} rows={[
        ["Finacle", "Infosys banking product family used for core banking and related services"], ["Temenos T24 / Transact", "Temenos core banking platform; T24 is its widely known former product name"], ["Flora Bank", "Bangladesh-developed CBS product name used in local banking context"],
        ["NPSB", "Bangladesh Bank switch for participating-bank ATM, POS and IBFT interoperability"], ["BEFTN", "Batch electronic credit and debit transfers; part of BACH"], ["BD-RTGS", "Individual gross settlement in real time for time-critical payments"], ["BACPS", "Cheque image and truncation clearing; part of BACH"], ["BACH", "Bangladesh Automated Clearing House: BACPS plus BEFTN"], ["Bangla QR", "Bangladesh Bank's interoperable national QR payment standard"],
      ]} />
      <Definition term="Binimoy / IDTP">A historical interoperable transaction platform launched in 2022 and discontinued in November 2025. It is not a current payment rail. As of 17 December 2026, Bangladesh Bank&apos;s replacement Inclusive Instant Payment System (IIPS), with Mojaloop technical support, is planned for 2027; a target date is not evidence of live operation.</Definition>
      <Definition term="SWIFT and BIC">SWIFT is a cooperative financial messaging network; it transmits standardized payment and business messages but does not itself hold deposits or settle funds. A BIC (Business Identifier Code, commonly called a SWIFT code) identifies an institution or business location, typically in an 8- or 11-character structure.</Definition>
      <p>Rail choice is about transaction type and settlement method, not merely the app used. Clearing determines obligations; settlement discharges them by transferring funds between settlement accounts. Gross settlement handles each instruction separately; net settlement offsets obligations before settlement.</p>
      <p><strong>Bangladesh facts last verified: 17 December 2026.</strong> Bangladesh Bank sources: <a href="https://www.bb.org.bd/en/index.php/financialactivity/paysystems">Payment Systems overview</a>, <a href="https://www.bb.org.bd/pub/annual/anreport/ar2024-2025.pdf">Annual Report FY2024–25</a>, and <a href="https://www.bb.org.bd/monetaryactivity/mps/mps_h1fy27.pdf">Monetary Policy Statement H1FY27</a>. The IIPS schedule is a plan and may change.</p>
      <ExamTip>Do not confuse BACH with one rail: it is the clearing-house umbrella for BACPS and BEFTN. Distinguish the SWIFT message network from the payment settlement rail.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> a bank channel sends an instruction to the rail suited to that transaction; clearing and settlement then update participant positions.</p>
      <svg role="img" aria-label="Bank channel routes an instruction through a payment rail to clearing and settlement" viewBox="0 0 600 100" className="w-full rounded-xl border border-border"><title>Interbank payment rail selection</title><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M130 50h70m100 0h70m100 0h70"/></g><g fill="var(--background)" stroke="currentColor"><rect x="10" y="25" width="120" height="50"/><rect x="200" y="25" width="100" height="50"/><rect x="370" y="25" width="100" height="50"/><rect x="540" y="25" width="55" height="50"/></g><g fill="currentColor" fontSize="12"><text x="30" y="54">Bank channel</text><text x="220" y="54">Payment rail</text><text x="382" y="54">Clearing</text><text x="544" y="46">Settle</text><text x="545" y="60">ment</text></g></svg>
      <LazyVisualizer title="Choose a Bangladesh interbank payment rail" steps={rails} />
    </>,
    workedExamples: <WorkedExample problem="A company needs to send a batch of employee salaries to accounts at several banks. Which rail is the best fit, and why?" steps={["The instruction is a bulk credit file, not a single urgent high-value payment.", "BEFTN supports electronic credit transfers such as payroll and operates in batches.", "The clearing and settlement are deferred rather than individually real-time; the bank must follow the applicable operating schedule."]} answer="BEFTN, because it is designed for batch electronic credit transfers such as salaries." />,
    practice: <SelfCheckMcq item={{ question: "Which statement about BACH is correct?", options: ["It is the name of a SWIFT message", "It comprises BACPS and BEFTN", "It settles every transfer gross in real time", "It is the planned replacement for Binimoy"], correctIndex: 1, hint: "Think of the umbrella and its two operational components.", explanation: "Bangladesh Bank describes BACH as comprising BACPS cheque processing and BEFTN electronic funds transfer." }} />,
  }} />;
}
