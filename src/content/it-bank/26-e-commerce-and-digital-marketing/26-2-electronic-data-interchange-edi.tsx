import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function ElectronicDataInterchange() {
  return (
    <LessonLayout sections={{
      concept: <>
        <Definition term="Electronic Data Interchange (EDI)">Computer-to-computer exchange of structured business documents in an agreed, machine-processable format, with little or no manual re-entry.</Definition>
        <p>Common documents include a <strong>purchase order</strong> (buyer requests goods or services) and an <strong>invoice</strong> (seller requests payment for supplied goods or services). EDI defines the document structure and data meaning; it is more than sending an ordinary email attachment.</p>
        <ComparisonTable caption="EDI formats and networks" headers={["Term", "Meaning", "Typical scope"]} rows={[
          ["ANSI X12", "A family of standardized EDI transaction sets", "Widely used in North America"],
          ["UN/EDIFACT", "United Nations rules for electronic data interchange", "International and cross-industry use"],
          ["VAN", "Value-Added Network: a managed intermediary network for routing, storing, and tracking EDI messages", "Mailbox, routing, status, and connectivity services"],
        ]} />
        <ComparisonTable caption="Paper processing compared with EDI" headers={["Factor", "Paper-based", "EDI"]} rows={[["Entry", "Manual reading and re-keying", "Structured computer processing"], ["Speed", "Depends on printing, post, and handling", "Often near-real-time or scheduled electronic transfer"], ["Errors", "Re-entry can introduce transcription errors", "Less re-keying; validation is still needed"], ["Audit trail", "Physical filing and manual tracking", "Electronic acknowledgements and logs can support tracking"]]} />
        <p>EDI has no universal calculation formula. A simple operational comparison is <strong>processing time saved = paper workflow time − EDI workflow time</strong>, provided both times cover the same steps and volume.</p>
        <ExamTip>A VAN is a network/service intermediary, not an EDI standard. ANSI X12 and EDIFACT specify document formats and rules.</ExamTip>
      </>,
      visualize: <>
        <p><strong>Diagram:</strong> each trading partner maps its internal records to a shared EDI format; a VAN can route and track the message.</p>
        <svg role="img" aria-label="Buyer system sends a standardized EDI document through a VAN to the seller system" viewBox="0 0 520 130" className="w-full max-w-3xl rounded-xl border border-border">
          <title>EDI exchange through a VAN</title>
          <rect x="8" y="38" width="125" height="52" rx="8" fill="none" stroke="currentColor"/><text x="20" y="60" fontSize="13">Buyer system</text><text x="20" y="78" fontSize="11">map to EDI</text>
          <rect x="192" y="38" width="130" height="52" rx="8" fill="none" stroke="currentColor"/><text x="218" y="60" fontSize="13">VAN</text><text x="201" y="78" fontSize="11">route / track</text>
          <rect x="387" y="38" width="125" height="52" rx="8" fill="none" stroke="currentColor"/><text x="398" y="60" fontSize="13">Seller system</text><text x="398" y="78" fontSize="11">EDI to records</text>
          <path d="M133 64h59m130 0h65" stroke="currentColor" strokeDasharray="5 3"/>
          <text x="139" y="32" fontSize="10">Purchase order</text><text x="329" y="32" fontSize="10">Acknowledgement</text>
        </svg>
        <LazyVisualizer title="EDI purchase-order exchange" steps={[
          {description:"Buyer creates a purchase order",content:<p>The buyer&apos;s system creates the order from its internal purchasing data.</p>},
          {description:"Translate to an agreed format",content:<p>EDI software maps fields to an agreed transaction set such as an ANSI X12 or EDIFACT message.</p>},
          {description:"Route through a VAN",content:<p>The VAN can validate, route, store, and record message status for the trading partners.</p>},
          {description:"Seller receives and maps the message",content:<p>The seller&apos;s EDI software translates the standardized order into its internal application records.</p>},
          {description:"Return an acknowledgement",content:<p>The seller can return an electronic acknowledgement; business acceptance and shipment may follow as separate messages.</p>},
        ]}/>
      </>,
      workedExamples: <WorkedExample problem="A bank supplier sends a purchase order in EDIFACT through a managed mailbox service. The supplier receives an electronic acknowledgement. Name the standard, intermediary, and main operational benefit." steps={["EDIFACT is the message standard used to structure the purchase-order data.","The managed mailbox/routing service is a VAN.","Structured computer exchange reduces paper handling and manual re-entry; acknowledgement improves tracking." ]} answer="Standard: EDIFACT. Intermediary: VAN. Benefits: faster processing, less re-keying, and improved traceability." />,
      practice: <SelfCheckMcq item={{question:"Which statement best distinguishes a VAN from EDIFACT?",options:["A VAN defines international document syntax; EDIFACT routes messages","A VAN provides managed routing services; EDIFACT defines standardized message rules","Both are payment protocols","EDIFACT is a paper filing method"],correctIndex:1,hint:"One is a service/network intermediary; the other is a standard.",explanation:"A VAN may route and track EDI exchanges, while EDIFACT specifies standard electronic business message structures."}} />,
    }} />
  );
}
