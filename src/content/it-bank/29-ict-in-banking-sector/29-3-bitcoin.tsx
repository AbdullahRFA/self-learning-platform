import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function BitcoinLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Bitcoin">A decentralized peer-to-peer payment network and its native digital asset. Participants validate transactions under shared consensus rules; no single commercial bank maintains the canonical ledger.</Definition>
      <ComparisonTable caption="Bitcoin and CBDC" headers={['Feature', 'Bitcoin', 'Central Bank Digital Currency']} rows={[
        ['Issuer', 'No central issuer; network rules and participants', 'Issued or backed as a direct central bank liability, depending on design'], ['Ledger and access', 'Public decentralized ledger; access through keys and network software', 'May use centralized or distributed infrastructure; access and privacy depend on policy'], ['Monetary design', 'Protocol-defined issuance schedule and supply cap', 'Design chosen by the central bank; not necessarily a fixed cap'], ['Legal and policy status', 'Cryptoasset; treatment depends on jurisdiction', 'Sovereign digital form of central-bank money'],
      ]} />
      <Definition term="Public/private keys and wallet">A private key authorizes control of an address or unspent outputs; it must be kept secret. A public key or derived address can be shared to receive funds. A wallet manages keys and constructs/signs transactions; it does not literally store coins, which are recorded on the ledger.</Definition>
      <Definition term="Mining and double-spending">Bitcoin miners repeatedly hash candidate block headers seeking a value below the network target (proof of work). Nodes validate blocks and transactions; accepted proof-of-work history makes rewriting costly. Confirmations reduce, but do not mathematically eliminate, reversal risk.</Definition>
      <p><strong>Conceptual formula:</strong> a block header hash is valid when H(H(header)) ≤ target. Lower targets require more expected trials. Mining is not decrypting coins; it is competitive proof-of-work and block construction.</p>
      <ExamTip>CBDC is central-bank money in digital form. A private cryptocurrency and a CBDC differ in issuer, governance and monetary authority.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> signed transactions are checked by peers, grouped by miners, then linked into a proof-of-work chain.</p>
      <svg role="img" aria-label="Wallet signs transaction; peer nodes verify; miner adds a proof-of-work block to the chain" viewBox="0 0 600 100" className="w-full rounded-xl border border-border"><title>Bitcoin transaction validation</title><g fill="none" stroke="currentColor" strokeWidth="2"><path d="M120 50h55m105 0h55m105 0h55"/></g><g fill="var(--background)" stroke="currentColor"><rect x="10" y="25" width="110" height="50"/><rect x="175" y="25" width="105" height="50"/><rect x="335" y="25" width="105" height="50"/><rect x="495" y="25" width="95" height="50"/></g><g fill="currentColor" fontSize="12"><text x="30" y="54">Wallet signs</text><text x="186" y="54">Peers verify</text><text x="342" y="54">Miner + PoW</text><text x="509" y="54">Block chain</text></g></svg>
      <LazyVisualizer title="Transaction to confirmed Bitcoin block" steps={[
        { description: 'Wallet signs', content: <p>The owner uses a private key to authorize a transaction spending controlled outputs.</p> },
        { description: 'Peers validate', content: <p>Nodes verify the signature, spending rules and that the outputs have not already been spent in accepted state.</p> },
        { description: 'Miner builds a candidate block', content: <p>A miner selects valid transactions and searches nonce/header variations for proof of work below the target.</p> },
        { description: 'Nodes check and extend history', content: <p>Peers verify the block and its proof of work before accepting it. Later blocks add confirmations and make a conflicting history more costly.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="A customer broadcasts a signed transaction, but it has no block confirmation yet. What can an exam answer safely conclude about double spending?" steps={["A valid signature proves authorization by the relevant key, not finality.", "Nodes check that the referenced value is not already spent in the ledger state they accept.", "Before inclusion and subsequent confirmations, a conflicting transaction or network reorganization remains possible; confirmations increase confidence."]} answer="The transaction is not yet confirmed; double-spending risk is reduced by validation and subsequent proof-of-work confirmations, not eliminated at broadcast." />,
    practice: <SelfCheckMcq item={{ question: 'What does a Bitcoin private key do?', options: ['Authorizes spending by producing a digital signature', 'Stores coins inside the phone', 'Guarantees a transaction has confirmations', 'Sets the global proof-of-work target'], correctIndex: 0, hint: 'It is the secret signing credential.', explanation: 'The private key signs a transaction. Ledger state records spendable outputs; confirmations are added through blocks.' }} />,
  }} />;
}
