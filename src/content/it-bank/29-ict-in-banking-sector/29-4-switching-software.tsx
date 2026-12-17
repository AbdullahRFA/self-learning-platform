import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function SwitchingSoftwareLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Payment switch">A transaction-routing system that accepts a payment request, validates its message and participant, selects a destination using routing rules, and returns the response. It coordinates messages; account authorization is normally made by the issuer/CBS.</Definition>
      <Definition term="ISO 8583">An international standard for financial transaction card-originated messages. It defines message structure and data elements; implementations use a specific version, profile and network rules, so field usage is not universal.</Definition>
      <ComparisonTable caption="Common ISO 8583 message fields" headers={['Element', 'Purpose', 'Example use']} rows={[
        ['MTI', 'Message Type Indicator', 'Identifies message class, function and version'], ['Bitmap', 'Indicates which data elements are present', 'A set bit means the corresponding field follows'], ['DE 2', 'Primary account number', 'Card account reference, protected in transit and at rest'], ['DE 3', 'Processing code', 'Transaction type and account selection'], ['DE 4', 'Amount, transaction', 'Amount in minor currency units under network profile'], ['DE 11', 'System trace audit number', 'Trace identifier for a transaction'], ['DE 39', 'Response code', 'Approval or decline outcome under profile'], ['DE 41 / 42', 'Terminal / acceptor identifiers', 'Identify ATM/POS terminal and merchant/acceptor'], ['DE 49', 'Currency code', 'Transaction currency under profile'],
      ]} />
      <p>A typical path is ATM/POS → acquirer switch → card network/domestic switch → issuer switch → CBS authorization. Reconciliation compares participant records, while settlement transfers net or gross obligations according to the rail. Reversals and exception queues handle timeouts and mismatched outcomes.</p>
      <ExamTip>ISO 8583 is a message format standard, not a payment network or settlement method. Never assume every implementation uses identical fields or meanings.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> the MTI and bitmap frame selected data elements; a switch routes the request for authorization and the response returns.</p>
      <svg role="img" aria-label="ISO 8583 message comprises MTI, bitmap and data elements then routes through switch to issuer" viewBox="0 0 600 110" className="w-full rounded-xl border border-border"><title>ISO 8583 message anatomy and routing</title><g fill="var(--background)" stroke="currentColor"><rect x="10" y="20" width="85" height="38"/><rect x="105" y="20" width="85" height="38"/><rect x="200" y="20" width="175" height="38"/><rect x="405" y="20" width="80" height="38"/><rect x="515" y="20" width="75" height="38"/></g><g fill="currentColor" fontSize="12"><text x="35" y="44">MTI</text><text x="128" y="44">Bitmap</text><text x="215" y="44">Data elements</text><text x="420" y="44">Switch</text><text x="528" y="44">Issuer</text><text x="48" y="88">Message shape</text><text x="418" y="88">Routing → authorization → response</text></g><path d="M375 39h30M485 39h30" stroke="currentColor" strokeWidth="2"/></svg>
      <LazyVisualizer title="Card transaction message and switch route" steps={[
        { description: 'Terminal creates request', content: <p>A POS or ATM sends an authorization request with a message type, bitmap and profile-specific data fields.</p> },
        { description: 'Acquirer validates and routes', content: <p>Switch checks required fields, participant and routing data, then sends the request to the issuer path.</p> },
        { description: 'Issuer checks CBS and controls', content: <p>The issuer checks account status, funds, authentication and risk rules, then forms a response.</p> },
        { description: 'Response returns and records reconcile', content: <p>The response is routed to the terminal. Later clearing/reconciliation compares logs and settlement positions; mismatches enter exception handling.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="Order a card purchase flow from the following events: issuer returns approval, terminal sends request, acquirer switch routes, issuer checks account, response reaches terminal." steps={["The terminal creates and sends the authorization request.", "The acquirer switch validates and routes the message to the issuer.", "Issuer checks the CBS/account and returns approval.", "Switches route the response back to the terminal."]} answer="Terminal request → acquirer switch routing → issuer account check → issuer approval response → terminal receives response." />,
    practice: <SelfCheckMcq item={{ question: 'What does the ISO 8583 bitmap indicate?', options: ['Which data elements are present in the message', 'Whether the bank has enough cash', 'The settlement date for every network', 'The cryptographic key used by the chip'], correctIndex: 0, hint: 'It is a presence map for fields.', explanation: 'The bitmap marks which data elements are included after the MTI. Profiles define the exact use of those elements.' }} />,
  }} />;
}
