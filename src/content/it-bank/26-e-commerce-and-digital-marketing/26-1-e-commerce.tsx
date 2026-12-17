import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function Ecommerce() {
  return (
    <LessonLayout sections={{
      concept: <>
        <Definition term="E-commerce">Buying, selling, or exchanging goods, services, and related information through electronic networks.</Definition>
        <ComparisonTable caption="E-commerce relationship models" headers={["Model", "Participants", "Example"]} rows={[
          ["B2B", "Business to business", "A supplier sells inventory to a bank"],
          ["B2C", "Business to consumer", "A retailer sells a phone to an individual"],
          ["C2C", "Consumer to consumer", "A person sells a used book through a marketplace"],
          ["C2B", "Consumer to business", "A photographer licenses an image to a company"],
          ["B2G", "Business to government", "A vendor submits a bid to a public agency"],
          ["M-commerce", "Commerce using mobile devices", "A customer orders and pays in a phone app"],
        ]} />
        <Definition term="Payment gateway">A service that securely passes payment data between a merchant, payment processor or acquirer, card network, and issuer, and returns an authorization result. Authorization is not the same as final settlement.</Definition>
        <Definition term="TLS">Transport Layer Security encrypts and authenticates a network connection. HTTPS uses TLS to protect data in transit; it does not by itself prove that a merchant is honest.</Definition>
        <Definition term="SET">Secure Electronic Transaction was a card-payment security protocol developed by Visa and Mastercard in the 1990s. It is historical and not in common use today; modern payment flows generally rely on TLS, tokenization, and processor controls.</Definition>
        <ComparisonTable caption="Payment security concepts" headers={["Mechanism", "Main role", "Limit"]} rows={[["TLS/HTTPS", "Protects the channel in transit", "Does not guarantee merchant legitimacy"], ["Gateway", "Routes payment and authorization messages", "Does not itself guarantee funds settle"], ["SET", "Historical certificate-based card protocol", "Not commonly deployed today"]]} />
        <p>There is no single e-commerce volume formula. In a simple transaction, <strong>amount due = item price + delivery + applicable fees − discounts</strong>; the gateway then requests authorization for the amount.</p>
        <ExamTip>Classify a model by who sells to whom. M-commerce describes the device/channel and can overlap with B2C or other models.</ExamTip>
      </>,
      visualize: <>
        <p><strong>Diagram:</strong> customer data travels through the merchant and gateway to the payment network and issuer; the response returns to the merchant.</p>
        <svg role="img" aria-label="Customer to merchant to payment gateway to issuer; authorization response returns" viewBox="0 0 520 110" className="w-full max-w-3xl rounded-xl border border-border">
          <title>Payment authorization route</title>
          {[[8,"Customer"],[135,"Merchant"],[262,"Gateway"],[389,"Issuer"]].map(([x,label]) => <g key={label as string}><rect x={x as number} y="28" width="112" height="44" rx="8" fill="none" stroke="currentColor"/><text x={(x as number)+18} y="54" fontSize="14">{label as string}</text></g>)}
          <path d="M120 50h14m112 0h14m112 0h14" stroke="currentColor" markerEnd="url(#arrow)"/><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L0 6L7 3z" fill="currentColor"/></marker></defs>
        </svg>
        <LazyVisualizer title="Payment gateway authorization" steps={[
          {description:"Customer checks out",content:<p>The customer chooses a payment method and confirms the amount.</p>},
          {description:"Merchant sends a protected request",content:<p>The merchant sends payment details or a token to its gateway over a TLS-protected connection.</p>},
          {description:"Gateway requests authorization",content:<p>The processor routes an authorization request through the payment network to the card issuer.</p>},
          {description:"Issuer responds",content:<p>The issuer approves or declines; the response returns through the network and gateway.</p>},
          {description:"Merchant completes fulfillment",content:<p>The merchant records the result. Capture and settlement may occur later.</p>},
        ]}/>
      </>,
      workedExamples: <WorkedExample problem="A craft seller lists handmade products on a marketplace, where individuals buy them using a phone app. Identify the models involved." steps={["The seller is a business selling directly to individual customers, so the sale is B2C.","Using the phone app makes the transaction mobile commerce (M-commerce).","The marketplace is an intermediary; its presence does not change the buyer-seller relationship." ]} answer="B2C conducted through an M-commerce channel." />,
      practice: <SelfCheckMcq item={{question:"A person licenses a design to a company. Which model best describes the exchange?",options:["B2C","C2B","B2G","C2C"],correctIndex:1,hint:"Identify the direction of value from the individual and the business.",explanation:"An individual provides a product or service to a business, which is consumer-to-business (C2B)."}} />,
    }} />
  );
}
