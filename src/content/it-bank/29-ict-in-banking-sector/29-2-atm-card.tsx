import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function ATMCardLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="ATM card transaction roles">The issuer provides the card/account and approves or declines. The acquirer operates the ATM/POS relationship and forwards the request. A card network or domestic switch routes messages between participants. Visa and Mastercard are international card schemes. NexusPay is Dutch-Bangla Bank&apos;s digital banking app and payment channel; it is not a card network.</Definition>
      <ComparisonTable caption="Card and control comparisons" headers={['Item', 'How it works', 'Exam point']} rows={[
        ['Magnetic stripe', 'Stores static encoded track data read magnetically', 'Copied data can be replayed; no dynamic chip cryptogram'], ['EMV chip', 'Chip and terminal exchange transaction data and a transaction-specific cryptogram', 'Dynamic authentication makes simple cloning harder'], ['Debit', 'Typically authorizes against available deposit balance', 'Uses the cardholder’s deposit account'], ['Credit', 'Uses a granted credit line', 'Repayment is due under the issuer terms'], ['Prepaid', 'Uses funds loaded to a stored balance', 'Spending is limited by available prepaid value'], ['CVV/CVC', 'Card verification value/code used in card-not-present checks', 'It is sensitive authentication data; PCI DSS prohibits retaining it after authorization'], ['PCI DSS', 'Payment Card Industry Data Security Standard', 'Protects cardholder data in scope; compliance is not a substitute for security controls'],
      ]} />
      <Definition term="ATM components">A typical ATM includes a card reader, secure PIN pad, display, processor/controller, network interface, cash dispenser, cash cassettes, receipt printer, sensors and tamper controls. Exact configuration varies.</Definition>
      <p>A typical authorization flow is ATM/acquirer → network or switch → issuer host/CBS decision → response back to ATM. The issuer validates card status, PIN verification result, available funds and controls. Approval is not the same as final interbank settlement.</p>
      <ExamTip>EMV security relies on dynamic transaction data, not on making the card number secret. Never treat CVV as a stored credential after authorization.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> the acquirer submits the request, the network routes it, and the issuer makes the account decision.</p>
      <svg role="img" aria-label="ATM sends a request through acquirer and card network to issuer; the response returns" viewBox="0 0 600 110" className="w-full rounded-xl border border-border"><title>ATM authorization route</title><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M105 40h85m105 0h85m105 0h85M470 70H385m-105 0h-85m-105 0H5"/></g><g fill="var(--background)" stroke="currentColor"><rect x="5" y="20" width="100" height="40"/><rect x="190" y="20" width="105" height="40"/><rect x="380" y="20" width="90" height="40"/><rect x="535" y="20" width="60" height="40"/></g><g fill="currentColor" fontSize="12"><text x="35" y="45">ATM</text><text x="202" y="45">Acquirer</text><text x="392" y="45">Network</text><text x="537" y="45">Issuer</text><text x="210" y="94">Response returns along the route</text></g></svg>
      <LazyVisualizer title="ATM authorization sequence" steps={[
        { description: 'Capture card and transaction', content: <p>ATM reads card data, obtains PIN securely and builds a withdrawal request.</p> },
        { description: 'Acquirer submits request', content: <p>The acquiring bank or processor validates terminal context and sends the request to the appropriate network.</p> },
        { description: 'Network routes to issuer', content: <p>The scheme or domestic switch identifies the issuing institution and forwards the authorization message.</p> },
        { description: 'Issuer checks and responds', content: <p>The issuer checks card/account state, authentication, funds and risk controls, then returns approval or decline.</p> },
        { description: 'ATM completes or reverses', content: <p>On approval, cash is dispensed and the result is recorded. If completion is uncertain, reversal and reconciliation processes prevent a lasting duplicate debit.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="A customer withdraws cash from Bank A’s card at Bank B’s ATM. Put the authorization participants in order." steps={["The ATM and its acquirer (Bank B) create and forward the request.", "The card network or domestic switch routes it to the issuer (Bank A).", "Bank A authorizes or declines and sends a response back through the network and acquirer to the ATM."]} answer="ATM → acquirer → network/switch → issuer → response returns through network/acquirer → ATM." />,
    practice: <SelfCheckMcq item={{ question: 'What security property does an EMV chip cryptogram mainly add?', options: ['A transaction-specific dynamic value', 'A guarantee of sufficient funds', 'Permanent encryption of every receipt', 'Removal of the issuer from authorization'], correctIndex: 0, hint: 'It changes with transaction context.', explanation: 'EMV transactions use dynamic cryptographic data, making simple replay of copied static stripe data less useful.' }} />,
  }} />;
}
