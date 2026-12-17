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
            <Definition term="Network Infrastructure Devices">
              Security appliances enforce policy at different layers.
              Packet-filter firewalls evaluate packet headers; stateful
              firewalls also track connection state. A proxy/application gateway
              terminates and interprets application requests. An NGFW commonly
              combines stateful policy with application awareness and threat
              inspection. An IDS observes traffic and alerts; an inline IPS can
              block matching traffic. Signature detection matches known
              patterns; anomaly detection flags deviations from a baseline.
            </Definition>
            <p>
              A DMZ is a segmented zone for public-facing services. A WAF
              filters HTTP application traffic such as suspicious web requests.
              A proxy intermediates client or server requests. A load balancer
              distributes requests among servers and may check health; it is not
              by itself a firewall.
            </p>
            <ComparisonTable
              caption="Key distinctions"
              headers={["Term", "Meaning"]}
              rows={[
                ["IDS", "Passive alerting"],
                ["IPS", "Inline blocking"],
                ["WAF", "Filters web application requests"],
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
              <strong>Diagram:</strong> Network placement: Interactive sequence
              shown below.
            </p>
            <LazyVisualizer
              title="Network placement"
              steps={[
                {
                  description: "Internet → perimeter firewall → DMZ web tier.",
                  content: <p>Internet → perimeter firewall → DMZ web tier.</p>,
                },
                {
                  description:
                    "IDS sensor receives mirrored traffic and alerts analysts.",
                  content: (
                    <p>
                      IDS sensor receives mirrored traffic and alerts analysts.
                    </p>
                  ),
                },
                {
                  description:
                    "Inline IPS can inspect and block traffic on an approved path.",
                  content: (
                    <p>
                      Inline IPS can inspect and block traffic on an approved
                      path.
                    </p>
                  ),
                },
                {
                  description:
                    "WAF protects web applications; internal data tier remains separately segmented.",
                  content: (
                    <p>
                      WAF protects web applications; internal data tier remains
                      separately segmented.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="A bank wants public web access, HTTP-specific filtering, alert-only monitoring and balanced requests across healthy servers. Place the web tier in a DMZ behind the firewall, put a WAF in front of it, distribute requests with a load balancer, and use a passive IDS sensor for alerting. An inline IPS is appropriate only where blocking risk is accepted and tuned."
            steps={[
              "Separate public services in a DMZ.",
              "Filter HTTP requests with a WAF.",
              "Distribute traffic to healthy servers with a load balancer.",
            ]}
            answer="Firewall + DMZ, WAF, and load balancer; IDS for passive alerts."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question:
                "Which system is designed to detect and alert without inline blocking?",
              options: ["IDS", "IPS", "WAF", "Load balancer"],
              correctIndex: 0,
              hint: "The prevention counterpart can block inline.",
              explanation:
                "An IDS monitors and alerts; an IPS is deployed inline to prevent or block.",
            }}
          />
        ),
      }}
    />
  );
}
