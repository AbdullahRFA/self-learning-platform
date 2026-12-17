export const written = [
  {
    id: "19-wr-01",
    subtopicSlug: "19-1-information-security",
    marks: 5,
    question:
      "Define threat, vulnerability, exploit and risk. Distinguish RPO from RTO.",
    modelAnswer:
      "A threat is a potential cause of harm. A vulnerability is a weakness. An exploit is a method that uses a weakness. Risk combines likelihood and impact. RPO is the acceptable data-loss interval; RTO is the target service restoration duration.",
    rubric: [
      { criterion: "Threat and vulnerability definitions", points: 2 },
      { criterion: "Exploit and risk explanation", points: 1 },
      { criterion: "Correct RPO definition", points: 1 },
      { criterion: "Correct RTO definition", points: 1 },
    ],
  },
  {
    id: "19-wr-02",
    subtopicSlug: "19-4-network-infrastructure-devices",
    marks: 5,
    question:
      "Compare IDS and IPS and distinguish signature-based from anomaly-based detection.",
    modelAnswer:
      "An IDS monitors traffic and raises alerts, usually without being inline. An IPS is commonly inline and can block traffic. Signature detection matches known patterns and may miss novel attacks; anomaly detection identifies deviations from a baseline but may raise false positives.",
    rubric: [
      { criterion: "IDS role", points: 1 },
      { criterion: "IPS role", points: 1 },
      { criterion: "Signature-based strength/limit", points: 1 },
      { criterion: "Anomaly-based strength/limit", points: 2 },
    ],
  },
  {
    id: "19-wr-03",
    subtopicSlug: "19-1-information-security",
    marks: 10,
    question:
      "Explain how an organization can use ISO/IEC 27001-aligned risk management and continuity planning to protect a critical banking service. Include BCP, DRP, RPO and RTO.",
    modelAnswer:
      "An ISMS defines scope, responsibilities and policies; identifies assets, threats and vulnerabilities; assesses likelihood and impact; selects and monitors controls; and improves through review. The BCP maintains priority business processes during disruption, potentially using alternate procedures. The DRP restores IT infrastructure, applications and data. RPO defines acceptable data loss in time and informs backup/replication frequency. RTO sets target restoration duration and informs recovery capacity and runbooks. Exercises should validate that recovery meets both targets.",
    rubric: [
      { criterion: "ISMS governance and assessment", points: 2 },
      { criterion: "Threat/vulnerability/risk and treatment", points: 2 },
      { criterion: "BCP purpose", points: 2 },
      { criterion: "DRP purpose", points: 1 },
      { criterion: "RPO definition and implication", points: 1 },
      { criterion: "RTO definition and implication", points: 1 },
      { criterion: "Testing/review", points: 1 },
    ],
  },
  {
    id: "19-wr-04",
    subtopicSlug: "19-5-cryptography",
    marks: 10,
    question:
      "Compare substitution and transposition ciphers, stream and block ciphers, and explain why TLS uses certificates and negotiated traffic keys.",
    modelAnswer:
      "Substitution replaces symbols (Caesar and Playfair are examples); transposition rearranges positions. Both are classical teaching examples, not suitable modern protection. Stream ciphers combine data with a keystream, while block ciphers transform fixed-size blocks. ECB reveals repeated patterns; CBC chains blocks and requires careful IV handling and integrity protection. TLS negotiates protocol parameters, authenticates the server using a validated certificate, derives shared traffic keys, and protects application traffic. Certificates authenticate identity and key binding; traffic keys encrypt and integrity-protect the session.",
    rubric: [
      { criterion: "Substitution definition and examples", points: 2 },
      { criterion: "Transposition definition", points: 1 },
      { criterion: "Stream/block distinction", points: 2 },
      { criterion: "ECB/CBC distinction and caution", points: 2 },
      { criterion: "Certificate role", points: 1 },
      { criterion: "Negotiated traffic keys and protected data", points: 2 },
    ],
  },
];
