import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function AgentBankingLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Agent banking">A regulated bank delivers approved services through contracted agents and supervised outlets, extending access without turning the agent into a bank. The bank remains responsible for controls, customer protection and transaction records.</Definition>
      <ComparisonTable caption="Agent banking technology and controls" headers={['Component', 'Role', 'Control focus']} rows={[
        ['POS / mobile terminal', 'Captures transaction and communicates with provider', 'Device registration, encryption, software updates and secure PIN entry'], ['Biometric fingerprint', 'Can support identity verification', 'Liveness, quality, consent, fallback and privacy controls; do not treat fingerprint as a secret password'], ['CBS integration', 'Checks account and posts approved transactions', 'Authenticated real-time request, unique reference and auditable response'], ['Agent cash float', 'Cash on hand for cash-out; electronic float for cash-in/e-float service', 'Rebalance both sides; monitor limits, liquidity and fraud'], ['MFS interoperability', 'Moves value between banks and MFS providers under enabled rules', 'Participation, routing, fees and settlement are governed by applicable schemes and current regulation'],
      ]} />
      <p>For cash-in, an agent receives physical cash, authenticates the customer, submits the transaction and the bank credits the account/wallet according to the service. For cash-out, the bank debits the customer and the agent hands over cash. If the agent&apos;s cash or electronic float is insufficient, the transaction should not be completed off-system.</p>
      <p>Bangladesh examples of MFS providers include bKash, Nagad and Rocket. Interoperability availability depends on current participant connections and rules. Bangladesh Bank&apos;s October 2025 circular enabled an NPSB-based service, but rollout and participant readiness have changed over time; banks must follow current official scheme instructions.</p>
      <p><strong>Bangladesh facts last verified: 17 December 2026.</strong> Source: <a href="https://www.bb.org.bd/en/index.php/financialsystems/paysystems">Bangladesh Bank payment systems and MFS pages</a>. Product availability can differ by provider and date.</p>
      <ExamTip>Agent banking is bank-led and supervised. MFS is a distinct provider/service model. Interoperability connects systems; it does not mean every product or transaction is universally available.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> customer authentication and a real-time CBS decision occur before the agent hands over cash or completes a cash-in.</p>
      <svg role="img" aria-label="Customer visits agent, agent terminal authenticates and checks CBS, then confirms transaction and updates float" viewBox="0 0 600 100" className="w-full rounded-xl border border-border"><title>Agent banking transaction flow</title><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M120 50h55m105 0h55m105 0h55"/></g><g fill="var(--background)" stroke="currentColor"><rect x="10" y="25" width="110" height="50"/><rect x="175" y="25" width="105" height="50"/><rect x="335" y="25" width="105" height="50"/><rect x="495" y="25" width="95" height="50"/></g><g fill="currentColor" fontSize="12"><text x="35" y="54">Customer</text><text x="192" y="54">Agent POS</text><text x="354" y="54">CBS check</text><text x="510" y="54">Receipt +</text><text x="513" y="68">float update</text></g></svg>
      <LazyVisualizer title="Agent banking cash-in and cash-out control flow" steps={[
        { description: 'Select service and authenticate', content: <p>Customer chooses cash-in or cash-out. Agent confirms identity using required controls; a fingerprint may be one factor where supported.</p> },
        { description: 'Check amount and available float', content: <p>Terminal checks transaction requirements and the agent confirms sufficient cash or e-float for the direction of service.</p> },
        { description: 'Send secure request to bank', content: <p>POS/mobile terminal sends a uniquely referenced request over the provider connection to the bank&apos;s CBS.</p> },
        { description: 'CBS authorizes and posts', content: <p>CBS validates the account, applicable limits and controls, then posts or declines the transaction and returns the result.</p> },
        { description: 'Complete, receipt and reconcile', content: <p>Only on confirmed success does the agent hand over cash or accept cash, issue a receipt and update physical/electronic float records.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="A customer requests cash-out of 4,000 taka. The CBS approves, but the agent has only 3,000 taka cash. What should happen?" steps={["Cash-out requires the agent to hand the customer physical cash after the bank debit is confirmed.", "The agent's available cash float is insufficient for the requested amount.", "Do not split or complete the transaction off-system without an approved product procedure; decline or offer an allowed smaller amount, then rebalance float."]} answer="Do not complete the 4,000 taka cash-out. Follow approved decline/adjustment procedure and rebalance agent cash float." />,
    practice: <SelfCheckMcq item={{ question: 'Why must an agent monitor both cash and electronic float?', options: ['Cash-out needs physical cash while cash-in requires electronic value capacity', 'Both balances are always identical', 'The CBS does not record agent transactions', 'Biometrics automatically create liquidity'], correctIndex: 0, hint: 'Consider the direction of value for the two services.', explanation: 'Cash-out consumes the agent’s physical cash; cash-in requires capacity to deliver electronic value. Agents need balanced liquidity.' }} />,
  }} />;
}
