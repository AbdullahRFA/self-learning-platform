export const mcqs = [
  {
    id: "19-mcq-001",
    subtopicSlug: "19-1-information-security",
    question:
      "Which standard specifies requirements for an information security management system?",
    options: ["ISO/IEC 27001", "ISO 9001", "IEEE 802.11", "RFC 1918"],
    correctIndex: 0,
    explanation:
      "ISO/IEC 27001 specifies ISMS requirements and continual improvement.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-002",
    subtopicSlug: "19-1-information-security",
    question: "A weakness in a system that could be exploited is a:",
    options: ["Vulnerability", "Threat", "Impact", "Control"],
    correctIndex: 0,
    explanation:
      "A vulnerability is a weakness; a threat can cause harm by exploiting it.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-003",
    subtopicSlug: "19-1-information-security",
    question: "In a simple qualitative model, risk is commonly estimated as:",
    options: [
      "Likelihood × impact",
      "Threat + asset",
      "RPO × RTO",
      "Cost ÷ control",
    ],
    correctIndex: 0,
    explanation:
      "A basic risk model combines likelihood and impact; organizations may use richer methods.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-004",
    subtopicSlug: "19-1-information-security",
    question:
      "Which plan focuses on maintaining priority business services during disruption?",
    options: ["BCP", "DRP", "RPO", "IDS"],
    correctIndex: 0,
    explanation: "A BCP addresses continuity of priority business operations.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-005",
    subtopicSlug: "19-1-information-security",
    question: "A four-hour RTO specifies:",
    options: [
      "Target time to restore a service",
      "Maximum data-loss interval",
      "Backup frequency",
      "Maximum outage cost",
    ],
    correctIndex: 0,
    explanation:
      "RTO is the target duration for service recovery after disruption.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-006",
    subtopicSlug: "19-2-network-attacks",
    question: "A false IP-to-MAC mapping on a local network indicates:",
    options: ["ARP spoofing", "IP fragmentation", "Replay", "Packet filtering"],
    correctIndex: 0,
    explanation: "ARP spoofing poisons local address resolution mappings.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-007",
    subtopicSlug: "19-2-network-attacks",
    question:
      "Resending a previously captured valid authentication message is a:",
    options: ["Replay attack", "MAC flooding", "Evil twin", "Sniffing attack"],
    correctIndex: 0,
    explanation:
      "Replay attacks reuse captured messages; freshness checks help prevent acceptance.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-008",
    subtopicSlug: "19-2-network-attacks",
    question: "Which attack overwhelms a switch's MAC address learning table?",
    options: ["MAC flooding", "IP spoofing", "Replay", "ARP inspection"],
    correctIndex: 0,
    explanation:
      "MAC flooding attempts to fill a switch forwarding database with many source addresses.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-009",
    subtopicSlug: "19-2-network-attacks",
    question:
      "A rogue Wi-Fi access point imitating a trusted network is called:",
    options: ["Evil twin", "Botnet", "Proxy", "DMZ"],
    correctIndex: 0,
    explanation:
      "An evil twin impersonates a legitimate wireless access point.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-010",
    subtopicSlug: "19-2-network-attacks",
    question:
      "Which measure most directly reduces exposure of captured network payloads?",
    options: [
      "End-to-end encryption",
      "MAC flooding",
      "IP spoofing",
      "Open guest Wi-Fi",
    ],
    correctIndex: 0,
    explanation:
      "Encryption protects payload confidentiality even if traffic is captured, when configured securely.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-011",
    subtopicSlug: "19-3-different-types-of-malwares",
    question:
      "Malware that encrypts documents while the computer remains usable is most likely:",
    options: ["Crypto-ransomware", "Locker ransomware", "Load balancer", "WAF"],
    correctIndex: 0,
    explanation:
      "Crypto-ransomware targets files through encryption; locker malware blocks device access.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-012",
    subtopicSlug: "19-3-different-types-of-malwares",
    question: "A coordinated group of compromised devices is a:",
    options: ["Botnet", "DMZ", "Hash", "Proxy"],
    correctIndex: 0,
    explanation:
      "A botnet is a network of compromised devices under coordinated control.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-013",
    subtopicSlug: "19-3-different-types-of-malwares",
    question: "In botnet terminology, C2 means:",
    options: [
      "Command and control",
      "Cipher and certificate",
      "Continuity and recovery",
      "Cache to client",
    ],
    correctIndex: 0,
    explanation:
      "Command-and-control infrastructure coordinates compromised devices.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-014",
    subtopicSlug: "19-3-different-types-of-malwares",
    question:
      "Malware that primarily abuses legitimate tools or memory with little conventional disk payload is often called:",
    options: [
      "Fileless malware",
      "Boot sector only malware",
      "WAF malware",
      "Firmware update",
    ],
    correctIndex: 0,
    explanation:
      "Fileless malware relies heavily on memory or legitimate system tools, though artifacts may still exist.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-015",
    subtopicSlug: "19-3-different-types-of-malwares",
    question:
      "Which component commonly installs or delivers another malicious payload?",
    options: ["Dropper", "IDS", "Proxy", "Certificate authority"],
    correctIndex: 0,
    explanation:
      "A dropper delivers or installs a payload; a loader prepares or runs it.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-016",
    subtopicSlug: "19-4-network-infrastructure-devices",
    question:
      "Which firewall type tracks active connection state in addition to packet headers?",
    options: [
      "Stateful inspection firewall",
      "Stateless packet filter",
      "WAF only",
      "Load balancer",
    ],
    correctIndex: 0,
    explanation:
      "Stateful inspection tracks connection context when making filtering decisions.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-017",
    subtopicSlug: "19-4-network-infrastructure-devices",
    question:
      "Which system is usually passive and alerts on suspicious traffic?",
    options: ["IDS", "IPS", "NAT", "Load balancer"],
    correctIndex: 0,
    explanation:
      "An IDS monitors and alerts; an IPS is typically inline and can block.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-018",
    subtopicSlug: "19-4-network-infrastructure-devices",
    question:
      "Which intrusion control is normally deployed inline to block traffic?",
    options: ["IPS", "Passive IDS sensor", "Syslog server", "DNS resolver"],
    correctIndex: 0,
    explanation:
      "An inline IPS can prevent or block traffic based on policy and detection.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-019",
    subtopicSlug: "19-4-network-infrastructure-devices",
    question: "A DMZ is best described as:",
    options: [
      "A segmented network zone for services with controlled external access",
      "A cryptographic key",
      "A malware family",
      "A load-balancing algorithm",
    ],
    correctIndex: 0,
    explanation:
      "A DMZ separates public-facing systems from trusted internal networks.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-020",
    subtopicSlug: "19-4-network-infrastructure-devices",
    question:
      "Which appliance specifically inspects and filters HTTP application requests?",
    options: ["WAF", "Packet sniffer", "RPO monitor", "Certificate"],
    correctIndex: 0,
    explanation:
      "A Web Application Firewall applies protections to web application traffic.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-021",
    subtopicSlug: "19-5-cryptography",
    question: "A Caesar cipher is a type of:",
    options: [
      "Substitution cipher",
      "Transposition cipher",
      "Hash function",
      "Block mode",
    ],
    correctIndex: 0,
    explanation:
      "Caesar replaces each letter with another at a fixed alphabet shift.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-022",
    subtopicSlug: "19-5-cryptography",
    question: "A transposition cipher primarily:",
    options: [
      "Reorders symbol positions",
      "Replaces each symbol with a new symbol",
      "Creates a digital certificate",
      "Hashes a file",
    ],
    correctIndex: 0,
    explanation:
      "Transposition changes positions while retaining the plaintext symbols.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-023",
    subtopicSlug: "19-5-cryptography",
    question: "Why is ECB mode unsuitable for many data-encryption uses?",
    options: [
      "Identical plaintext blocks produce identical ciphertext blocks",
      "It requires no key",
      "It is a stream cipher",
      "It authenticates every message",
    ],
    correctIndex: 0,
    explanation:
      "ECB reveals repeated-block patterns because each block is processed independently.",
    difficulty: "medium",
  },
  {
    id: "19-mcq-024",
    subtopicSlug: "19-5-cryptography",
    question: "A cryptographic hash is normally:",
    options: [
      "A fixed-length digest with no decryption key",
      "A reversible cipher using a public key",
      "A transposition table",
      "An SSL certificate",
    ],
    correctIndex: 0,
    explanation:
      "A cryptographic hash maps input to a fixed-length digest and is not encryption.",
    difficulty: "easy",
  },
  {
    id: "19-mcq-025",
    subtopicSlug: "19-5-cryptography",
    question:
      "In a simplified TLS handshake, a server certificate primarily helps the client:",
    options: [
      "Authenticate the server identity and public key binding",
      "Recover a forgotten password",
      "Choose a backup RPO",
      "Block malware automatically",
    ],
    correctIndex: 0,
    explanation:
      "Certificate validation helps authenticate the server identity and bind it to a public key.",
    difficulty: "medium",
  },
];
