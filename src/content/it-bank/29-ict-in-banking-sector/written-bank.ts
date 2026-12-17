export const written = [
  {
    id: "29-wr-01", subtopicSlug: "29-1-introduction", marks: 5,
    question: "Distinguish NPSB, BEFTN, BD-RTGS, BACPS and BACH by their roles.",
    modelAnswer: "NPSB provides participating-bank interoperability for ATM, POS and internet fund transfers. BEFTN processes batch electronic credit and debit transfers. BD-RTGS settles eligible payments individually in real time. BACPS processes cheque images and truncation. BACH is the umbrella comprising BACPS and BEFTN.",
    rubric: [{ criterion: "NPSB role", points: 1 }, { criterion: "BEFTN role", points: 1 }, { criterion: "BD-RTGS role", points: 1 }, { criterion: "BACPS role", points: 1 }, { criterion: "BACH relationship", points: 1 }],
  },
  {
    id: "29-wr-02", subtopicSlug: "29-2-atm-card", marks: 5,
    question: "Describe an off-us ATM authorization and state two security differences between a magnetic-stripe and EMV chip card.",
    modelAnswer: "The ATM/acquirer sends an authorization through a card network or switch to the issuer. The issuer checks card status, authentication, funds and controls, then returns approval or decline through the route. A stripe stores static data that is more susceptible to copying and replay. An EMV chip can generate transaction-specific cryptographic data, making simple cloning harder. Authorization approval and interbank settlement are distinct stages.",
    rubric: [{ criterion: "ATM/acquirer request", points: 1 }, { criterion: "Network routing and issuer checks", points: 1 }, { criterion: "Response path", points: 1 }, { criterion: "Correct stripe weakness", points: 1 }, { criterion: "Dynamic EMV cryptogram distinction", points: 1 }],
  },
  {
    id: "29-wr-03", subtopicSlug: "29-4-switching-software", marks: 10,
    question: "Explain the role of a payment switch in an ATM/POS transaction, outline an ISO 8583 message, and explain reconciliation and settlement.",
    modelAnswer: "A switch validates participant and message requirements, selects a route, forwards an authorization request and returns the response. A common ISO 8583 message has an MTI, bitmap and data elements; the MTI identifies the message class/function, the bitmap indicates which fields follow, and fields may carry processing code, amount, trace number, terminal, response and currency data according to the network profile. The issuer/CBS makes the account decision. Reconciliation compares participant records and settlement positions, with mismatches sent to exception handling. Settlement discharges net or gross obligations by transferring funds; it is separate from message authorization.",
    rubric: [{ criterion: "Switch validation and routing", points: 2 }, { criterion: "Issuer/CBS authorization role", points: 1 }, { criterion: "MTI purpose", points: 1 }, { criterion: "Bitmap purpose", points: 1 }, { criterion: "Examples of data elements", points: 1 }, { criterion: "Reconciliation and mismatch handling", points: 2 }, { criterion: "Settlement distinguished from authorization", points: 2 }],
  },
  {
    id: "29-wr-04", subtopicSlug: "29-5-agent-banking", marks: 10,
    question: "Describe a secure agent-banking cash-in/cash-out flow and explain how biometric authentication, CBS integration and float management support it.",
    modelAnswer: "The agent selects the service and authenticates the customer under bank controls; a fingerprint may be used with privacy, quality and fallback safeguards. The registered POS/mobile terminal sends a protected, uniquely referenced request to the bank CBS. CBS checks account state and applicable controls, posts or declines, and returns a result. Cash-in requires the agent to accept physical cash and have electronic capacity to credit value; cash-out requires sufficient physical cash after the customer account is debited. Only confirmed transactions are completed and receipted. Agents monitor both cash and electronic float, rebalance through approved channels, and reconcile terminal/CBS records. MFS interoperability works only among connected participants under current scheme rules.",
    rubric: [{ criterion: "Customer authentication and biometric safeguards", points: 2 }, { criterion: "Secure terminal request and unique reference", points: 1 }, { criterion: "Real-time CBS validation and result", points: 2 }, { criterion: "Cash-in and cash-out value directions", points: 2 }, { criterion: "Two-sided float management", points: 2 }, { criterion: "Interoperability qualification / reconciliation", points: 1 }],
  },
];
