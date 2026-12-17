import { LazyVisualizer } from "../../../components/animations/lazy-visualizer";
import { ComparisonTable, Definition, ExamTip, LessonLayout, WorkedExample } from "../../../components/lesson/lesson-layout";
import { SelfCheckMcq } from "../../../components/practice/self-check-mcq";

export default function DataScienceLesson() {
  return <LessonLayout sections={{
    concept: <>
      <Definition term="Data science">An interdisciplinary process that uses data, statistics, computing, and domain knowledge to produce useful descriptions, predictions, or decisions.</Definition>
      <ComparisonTable caption="Lifecycle stages" headers={["Stage", "Purpose", "Typical output"]} rows={[
        ["Collection", "Gather relevant, lawful data from sources", "Raw data set"],
        ["Wrangling / cleaning", "Correct types, duplicates, missing or inconsistent values", "Analysis-ready data"],
        ["EDA", "Summarize and visualize distributions and relationships", "Patterns and hypotheses"],
        ["Feature engineering", "Create or transform model input variables", "Feature matrix"],
        ["Model building", "Fit a statistical or machine-learning method", "Trained model"],
        ["Evaluation", "Measure performance on suitable held-out data", "Metrics and decision"],
        ["Deployment", "Make the model available in a real workflow and monitor it", "Operational service"],
      ]} />
      <Definition term="ETL">Extract, Transform, Load: copy data from sources, clean or reshape it, then load it into a target store such as a warehouse. ETL is a data-integration pipeline and can support the broader lifecycle.</Definition>
      <p>Common formulas include mean, x̄ = Σxᵢ/n; precision = TP/(TP+FP); and recall = TP/(TP+FN). Choose metrics to match the cost of errors. Split data before fitting transformations to avoid leakage from test data.</p>
      <ExamTip>EDA describes and investigates data; evaluation measures a fitted model against an appropriate test set.</ExamTip>
    </>,
    visualize: <>
      <p><strong>Diagram:</strong> data moves through preparation, learning, checking, and use; ETL brings source records into an analysis store.</p>
      <svg role="img" aria-label="Lifecycle flows from collection through cleaning, EDA, features, model, evaluation, and deployment" viewBox="0 0 620 100" className="w-full rounded-xl border border-border"><title>Data science lifecycle</title><defs><marker id="ds-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="currentColor"/></marker></defs><g fill="none" stroke="currentColor" strokeWidth="2" markerEnd="url(#ds-arrow)"><path d="M75 50h50M165 50h50M255 50h50M345 50h50M435 50h50M525 50h40"/></g><g fill="var(--background)" stroke="currentColor"><rect x="5" y="30" width="70" height="40"/><rect x="125" y="30" width="70" height="40"/><rect x="215" y="30" width="70" height="40"/><rect x="305" y="30" width="70" height="40"/><rect x="395" y="30" width="70" height="40"/><rect x="485" y="30" width="70" height="40"/></g><g fontSize="11" fill="currentColor"><text x="15" y="54">Collect</text><text x="130" y="54">Clean + EDA</text><text x="224" y="54">Features</text><text x="316" y="54">Build</text><text x="401" y="54">Evaluate</text><text x="489" y="54">Deploy</text></g></svg>
      <LazyVisualizer title="Data science lifecycle and ETL pipeline" steps={[
        { description: "Collect and extract", content: <p>Gather relevant records from approved sources; ETL extracts them into a pipeline.</p> },
        { description: "Clean, transform, and explore", content: <p>Resolve data quality issues, transform fields, load a target store, then use EDA to inspect distributions and relationships.</p> },
        { description: "Engineer features and build", content: <p>Create model inputs from training data and fit a candidate model.</p> },
        { description: "Evaluate", content: <p>Use held-out data and task-appropriate metrics; revise if performance is unsuitable.</p> },
        { description: "Deploy and monitor", content: <p>Integrate the model into a workflow and watch for errors, drift, and changing data quality.</p> },
      ]} />
    </>,
    workedExamples: <WorkedExample problem="A bank screens 200 applications. Of 20 truly risky applications, the model identifies 15; it also incorrectly flags 10 safe applications. Find precision and recall." steps={["TP = 15 and FP = 10, so precision = 15/(15+10) = 0.60.", "FN = 20−15 = 5, so recall = 15/(15+5) = 0.75.", "Interpret both: 60% of flagged applications are risky; the model finds 75% of all risky applications."]} answer="Precision = 60%; recall = 75%." />,
    practice: <SelfCheckMcq item={{ question: "Which stage primarily examines distributions and relationships before model fitting?", options: ["Deployment", "Exploratory data analysis", "Load", "Model evaluation"], correctIndex: 1, hint: "It is the stage where summaries and plots help reveal patterns.", explanation: "EDA uses summaries and visualizations to understand data and generate hypotheses before or during modeling." }} />,
  }} />;
}
