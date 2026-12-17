import {
  ComparisonTable,
  Definition,
  ExamTip,
  LessonLayout,
  WorkedExample,
} from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function Lesson() {
  return (
    <LessonLayout
      sections={{
        concept: (
          <>
            <Definition term="Network Attacks">
              A network attack abuses addressing, traffic handling or user
              trust. Packet sniffing observes traffic; it can expose plaintext
              on an unsafe segment, while encryption reduces readable content.
              ARP spoofing sends false local IP-to-MAC mappings. MAC flooding
              overwhelms switch learning tables, potentially causing broader
              forwarding. IP spoofing forges a source address. A replay attack
              resends captured valid messages. An evil twin is a rogue access
              point impersonating a trusted Wi-Fi network.
            </Definition>
            <p>
              Defenses include authenticated encryption, switch port security,
              DHCP snooping with dynamic ARP inspection, ingress/egress
              filtering, freshness nonces or timestamps, and managed Wi-Fi with
              certificate validation. These controls reduce risk; no single
              control prevents every attack.
            </p>
            <ComparisonTable
              caption="Key distinctions"
              headers={["Term", "Meaning"]}
              rows={[
                ["ARP spoofing", "Falsifies local IP-to-MAC mapping"],
                ["IP spoofing", "Forges source IP address"],
                ["Replay", "Resends captured valid message"],
              ]}
            />
            <ExamTip>
              Use the observed behavior and the control&apos;s role to
              distinguish similar security terms.
            </ExamTip>
          </>
        ),
        visualize: (
          <>
            <p>
              <strong>Diagram:</strong> Attack symptom triage: Interactive
              sequence shown below.
            </p>
            <LazyVisualizer
              title="Attack symptom triage"
              steps={[
                {
                  description:
                    "Unexpected duplicate SSID: verify access point identity before joining.",
                  content: (
                    <p>
                      Unexpected duplicate SSID: verify access point identity
                      before joining.
                    </p>
                  ),
                },
                {
                  description:
                    "Address-to-MAC changes: inspect ARP/DHCP telemetry and isolate affected segment.",
                  content: (
                    <p>
                      Address-to-MAC changes: inspect ARP/DHCP telemetry and
                      isolate affected segment.
                    </p>
                  ),
                },
                {
                  description:
                    "Repeated valid-looking requests: check freshness tokens and replay protection.",
                  content: (
                    <p>
                      Repeated valid-looking requests: check freshness tokens
                      and replay protection.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="A workstation repeatedly resolves the bank gateway IP to an unfamiliar MAC, then users report traffic interception. The likely attack is ARP spoofing/poisoning: forged local ARP mappings redirect traffic. Verify switch and DHCP/ARP logs, isolate the endpoint, and restore trusted mappings using approved response procedures."
            steps={[
              "Map symptoms to the network layer involved.",
              "A changed local IP-to-MAC association implicates ARP.",
              "Confirm using trusted network telemetry before containment.",
            ]}
            answer="Likely ARP spoofing/poisoning."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question: "Which attack forges local IP-to-MAC mappings?",
              options: [
                "ARP spoofing",
                "Replay",
                "MAC flooding",
                "Packet sniffing",
              ],
              correctIndex: 0,
              hint: "ARP resolves local IPv4 addresses to link-layer addresses.",
              explanation:
                "ARP spoofing sends false ARP information to redirect or intercept local traffic.",
            }}
          />
        ),
      }}
    />
  );
}
