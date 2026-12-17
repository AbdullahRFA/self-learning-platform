import Link from "next/link";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function BlockchainLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Data mining">Finding useful patterns, associations, or predictive relationships in data. The KDD preparation, classification, clustering, and association-rule topics are expanded in <Link href="/it-bank/20-big-data/20-2-data-mining">Chapter 20</Link>; data mining is distinct from blockchain, which records shared state.</Definition>
      <Definition term="Distributed ledger technology (DLT)">A ledger replicated across participating nodes and updated under agreed rules. A blockchain is one type of DLT that groups records into hash-linked blocks.</Definition>
      <p>A cryptographic hash maps input to a fixed-length digest. Bitcoin uses double SHA-256 (SHA-256d) in its block-header proof-of-work and transaction Merkle construction. A block header commits to its Merkle root and previous block hash. Changing a transaction changes its leaf and propagates to the root; changing a block invalidates later links and requires consensus work to rebuild accepted history. This makes alteration detectable and costly, not mathematically impossible.</p>
      <Definition term="Merkle tree">A binary hash tree whose leaves represent transaction identifiers and whose parent nodes hash child digests. Its root compactly commits to the ordered leaves; inclusion proofs need only a path of sibling hashes.</Definition>
      <ComparisonTable caption="Consensus mechanisms" headers={["Aspect", "Proof of Work (PoW)", "Proof of Stake (PoS)"]} rows={[
        ["Block proposal", "Participants search for a header hash meeting a target", "Selected validators propose or attest using staked value"],
        ["Resource / security basis", "Computational work and energy", "Locked stake and protocol penalties"],
        ["Typical consideration", "Hardware and energy demand", "Stake concentration and validator incentives"],
      ]} />
      <p>A smart contract is program logic executed by nodes under a blockchain’s rules; execution does not by itself guarantee correct code or external data. Public chains allow broad participation and read access, while private/permissioned chains restrict roles to approved participants. Bitcoin in a banking ICT context is listed in <Link href="/it-bank/29-ict-in-banking-sector/29-3-bitcoin">Chapter 29</Link>.</p>
      <p>For four transaction hashes A, B, C, D: H(A‖B) and H(C‖D) are the next level, and their hash is the root. If a level has an odd number of nodes, Bitcoin duplicates the final hash for pairing.</p>
      <ExamTip>Bitcoin uses PoW and SHA-256d; do not generalize those choices to every blockchain. Consensus verifies protocol rules, not the truth of off-chain claims.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> block headers commit to the previous block and a transaction Merkle root. Edits change hashes and break the link.</p>
      <svg role="img" aria-label="Three blocks linked by previous hash; block two includes a Merkle root summarizing transactions" viewBox="0 0 620 190" className="w-full rounded-xl border border-border"><title>Hash-linked blockchain and Merkle tree</title><g fill="var(--background)" stroke="currentColor" strokeWidth="2"><rect x="15" y="20" width="160" height="70" rx="8"/><rect x="230" y="20" width="160" height="70" rx="8"/><rect x="445" y="20" width="160" height="70" rx="8"/><rect x="230" y="120" width="70" height="42"/><rect x="320" y="120" width="70" height="42"/></g><g stroke="currentColor" strokeWidth="2" fill="none"><path d="M175 55h55M390 55h55M265 120V95M355 120V95"/></g><g fontSize="12" fill="currentColor"><text x="55" y="48">Block 1</text><text x="35" y="70">Hash: h₁</text><text x="270" y="48">Block 2</text><text x="240" y="70">Prev: h₁ · Root: r₂</text><text x="490" y="48">Block 3</text><text x="455" y="70">Prev: h₂</text><text x="242" y="145">H(A‖B)</text><text x="332" y="145">H(C‖D)</text><text x="280" y="180">Merkle parents combine into root r₂</text></g></svg>
      <LazyVisualizer title="Hash-linked blocks and Merkle tree" steps={[
        { description: "Hash each transaction", content: <p>Transactions A, B, C, and D become leaf hashes hA, hB, hC, and hD.</p> },
        { description: "Pair and hash", content: <p>Combine adjacent hashes: hAB = H(hA‖hB), hCD = H(hC‖hD).</p> },
        { description: "Compute the Merkle root", content: <p>Hash the two parent digests: root = H(hAB‖hCD). The block header stores this commitment.</p> },
        { description: "Link blocks and check proof of work", content: <p>The next header includes the prior header hash. Bitcoin miners vary a nonce and hash the header until it meets the network target.</p> },
      ]} />
    </>,
    workedExamples: <>
      <WorkedExample problem="Four leaves have toy hash labels A, B, C, and D. Show the Merkle root structure (H is a hash function; concatenation is denoted ‖)." steps={["First level: P = H(A‖B), Q = H(C‖D).", "Second level: R = H(P‖Q).", "If C changes to C′, then Q and R change; the stored root no longer matches unless the commitment is updated."]} answer="Root = H(H(A‖B)‖H(C‖D)). Labels illustrate structure; they are not actual SHA-256 outputs." />
      <WorkedExample problem="Compare PoW and PoS for an exam answer. Which uses nonce search, and which uses staked capital?" steps={["PoW miners repeatedly hash candidate block headers, changing a nonce or other permitted data until the digest is at or below the target.", "PoS protocols select validators under protocol rules; validators lock stake and may face penalties for specified misconduct.", "The mechanisms differ in security resource and operational trade-offs; neither alone guarantees application correctness."]} answer="Nonce/hash search: PoW. Staked validator participation: PoS." />
    </>,
    practice: <SelfCheckMcq item={{ question: "What is the main role of a Merkle root in a block?", options: ["Encrypt each transaction", "Commit compactly to the block's transaction set", "Select the next validator", "Store the user's private key"], correctIndex: 1, hint: "It is the top digest computed from transaction hashes.", explanation: "The root summarizes the transaction leaves and lets a verifier check inclusion with a Merkle proof." }} />,
  }} />;
}
