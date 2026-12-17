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
            <Definition term="Information Security">
              Information security protects information and systems while
              preserving confidentiality, integrity and availability (CIA).
              Governance sets policy, assigns ownership and reviews controls.
              ISO/IEC 27001 specifies requirements for an information security
              management system (ISMS): assess risks, select controls, monitor
              and continually improve.
            </Definition>
            <p>
              Threat: a potential cause of harm. Vulnerability: a weakness.
              Exploit: a method that takes advantage of a weakness. Risk
              combines likelihood and impact; a simple qualitative model is Risk
              = Likelihood × Impact. A Business Continuity Plan (BCP) keeps
              priority services operating during disruption; a Disaster Recovery
              Plan (DRP) restores IT systems and data. RPO is the maximum
              acceptable data-loss interval measured backward from disruption.
              RTO is the target duration to restore a service.
            </p>
            <ComparisonTable
              caption="Key distinctions"
              headers={["Term", "Meaning"]}
              rows={[
                [
                  "BCP",
                  "Maintains priority business services during disruption",
                ],
                ["DRP", "Restores IT systems and data"],
                [
                  "RPO / RTO",
                  "Acceptable data-loss interval / restoration time target",
                ],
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
              <strong>Diagram:</strong> CIA triad explorer: Interactive sequence
              shown below.
            </p>
            <LazyVisualizer
              title="CIA triad explorer"
              steps={[
                {
                  description:
                    "Confidentiality: only authorized parties can read records.",
                  content: (
                    <p>
                      Confidentiality: only authorized parties can read records.
                    </p>
                  ),
                },
                {
                  description:
                    "Integrity: approved records remain accurate and complete.",
                  content: (
                    <p>
                      Integrity: approved records remain accurate and complete.
                    </p>
                  ),
                },
                {
                  description:
                    "Availability: authorized users can access services when needed.",
                  content: (
                    <p>
                      Availability: authorized users can access services when
                      needed.
                    </p>
                  ),
                },
              ]}
            />
          </>
        ),
        workedExamples: (
          <WorkedExample
            problem="A bank service has RPO 15 minutes and RTO 4 hours. Backups occur every 10 minutes; restoration takes 3 hours. Both targets are met: 10 ≤ 15 minutes of potential data loss, and 3 ≤ 4 hours recovery time. BCP also defines manual service continuity; DRP coordinates technical restoration."
            steps={[
              "Identify the target values: RPO 15 minutes and RTO 4 hours.",
              "Compare the 10-minute backup interval with RPO.",
              "Compare 3-hour restoration with RTO.",
            ]}
            answer="Both objectives are met."
          />
        ),
        practice: (
          <SelfCheckMcq
            item={{
              question:
                "Which measure states the maximum acceptable data-loss interval?",
              options: ["RPO", "RTO", "BCP", "DRP"],
              correctIndex: 0,
              hint: "It is measured as time of data that may need to be recreated.",
              explanation:
                "RPO defines the recovery point and acceptable data loss; RTO is a recovery duration.",
            }}
          />
        ),
      }}
    />
  );
}
