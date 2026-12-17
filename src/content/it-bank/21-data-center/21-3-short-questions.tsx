import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function ShortQuestionsLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Primary Data Center (PDC)">The production facility that normally processes live workloads and holds the primary operational data.</Definition>
      <Definition term="Disaster Recovery Site (DRS)">A separate site and recovery environment designed to resume prioritized services after a disruptive event at the primary site.</Definition>
      <ComparisonTable caption="Replication choices between PDC and DRS" headers={["Method", "How updates travel", "Typical objective and trade-off"]} rows={[["Synchronous", "A write is acknowledged after it is committed at both sites (implementation-specific).", "Can approach zero data loss for acknowledged writes, but latency and distance constrain it; a network or site issue may affect write availability."], ["Asynchronous", "The primary acknowledges writes before the remote copy catches up.", "Supports greater distance and lower write latency, but a disaster can lose changes not yet replicated; this gap is the RPO exposure."]]} />
      <p><strong>RPO</strong> (Recovery Point Objective) is the maximum tolerable data-loss interval. <strong>RTO</strong> (Recovery Time Objective) is the target time to restore a service. Replication alone does not replace tested backups, failover procedures, or application recovery planning.</p>
      <p>Bangladesh’s government Tier IV National Data Center is at Kaliakoir Hi-Tech City (also called Bangabandhu Hi-Tech City), Gazipur. Official BDCCL material describes it as a Tier IV certified facility. Treat the location and current certification status as factual references that should be rechecked when used outside this study context.</p>
      <p><small>Reference: <a href="https://objectstorage.ap-dcc-gazipur-1.oraclecloud15.com/n/axvjbnqprylg/b/V2Ministry/o/office-bdccl/2024/12/473a52581ab448d880cecc9cef9a1c0c.pdf" target="_blank" rel="noreferrer">BDCCL Terms of Reference</a>.</small></p>
      <ComparisonTable caption="Common redundancy terms" headers={["Term", "Meaning", "Simple example"]} rows={[["N", "Capacity required to serve the workload", "One 100 kW UPS for a 100 kW critical load"], ["N+1", "Required capacity plus one additional unit", "Two 100 kW UPS modules for a 100 kW load"], ["2N", "Two full independent capacity systems", "Two separate 100 kW power systems for the same load"]]} />
      <ExamTip>Redundancy is useful only when components, paths, controls, and failure domains do not share the same single point of failure.</ExamTip>
    </>,
    visualize: <><p><strong>Diagram:</strong> PDC → replication link → DRS. The selected step illustrates when each copy becomes recoverable.</p><LazyVisualizer title="Primary and disaster recovery replication" steps={[
      { description: "A bank application commits a transaction at the Primary Data Center.", content: <p>Application write → PDC storage.</p> },
      { description: "Synchronous replication waits for the remote commit before acknowledging the write.", content: <p>PDC write → network → DRS commit → acknowledgement; low RPO, higher latency sensitivity.</p> },
      { description: "Asynchronous replication acknowledges locally and copies data afterward.", content: <p>PDC acknowledgement → queued replication → DRS copy; lower write latency, possible replication lag.</p> },
      { description: "During recovery, teams promote the DRS, validate service, and reconcile any data gap.", content: <p>Declare incident → activate recovery runbook → validate data and application → resume prioritized service.</p> },
    ]} /></>,
    workedExamples: <WorkedExample problem="The PDC writes a transaction at 10:00:00. With asynchronous replication, the DRS has received data only through 09:59:50 when the PDC is lost. Estimate the potential replication gap and name the recovery objective it relates to." steps={["Latest remote copy is timestamped 09:59:50.", "The primary is lost at 10:00:00, so the copy may be 10 seconds behind.", "The potential data-loss interval is approximately 10 seconds, assuming timestamps and replication status are accurate.", "This relates to RPO; it does not tell us how long service restoration takes (RTO)."]} answer="Approximately 10 seconds of potential data gap; this is RPO exposure." />,
    practice: <SelfCheckMcq item={{ question: "A question asks how stale the recovered data may be after a disaster. Which measure is being asked for?", options: ["RPO", "RTO", "PUE", "vCPU"], correctIndex: 0, hint: "This objective is measured as a tolerable data-loss interval.", explanation: "RPO describes the point in time to which data must be recovered, expressing the tolerable data-loss interval. RTO is the target recovery duration." }} />,
  }} />;
}
