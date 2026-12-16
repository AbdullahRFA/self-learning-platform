"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import type { AnswerMap } from "@/features/mcq/scoring";
import { submitMcqAttempt } from "@/features/mcq/actions";

export interface PublicMcq {
  id: string;
  subtopicSlug: string;
  question: string;
  options: readonly string[];
}

interface ReviewItem extends PublicMcq {
  selectedIndex: number | null;
  correctIndex: number;
  explanation: string;
}

export function McqExam({ chapterSlug, chapterTitle, questions, history, mode = "exam" }: {
  chapterSlug: string;
  chapterTitle: string;
  questions: readonly PublicMcq[];
  history: readonly { id: string; attempt_number: number; score: number; max_score: number; created_at: string }[];
  mode?: "exam" | "mistake_review";
}) {
  const [count, setCount] = useState(Math.min(20, questions.length));
  const [timed, setTimed] = useState(false);
  const [negative, setNegative] = useState(false);
  const [active, setActive] = useState(false);
  const [items, setItems] = useState<PublicMcq[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [seconds, setSeconds] = useState(0);
  const [submissionId, setSubmissionId] = useState("");
  const [review, setReview] = useState<ReviewItem[] | null>(null);
  const [result, setResult] = useState<{ score: number; correct: number; wrong: number; skipped: number; attemptNumber: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submitRef = useRef<(automatic?: boolean) => Promise<void>>(async () => undefined);
  const autoSubmitted = useRef(false);
  const submitting = useRef(false);
  const [attemptHistory, setAttemptHistory] = useState(history);
  const storageKey = `mcq-progress:${chapterSlug}`;

  useEffect(() => { submitRef.current = submit; });

  useEffect(() => {
    if (!active || review) return;
    const interval = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(interval);
  }, [active, review]);

  useEffect(() => {
    if (active && timed && seconds >= 1800 && !autoSubmitted.current) {
      autoSubmitted.current = true;
      void submitRef.current(true);
    }
  }, [seconds, active, timed]);

  useEffect(() => {
    if (!active || review) return;
    sessionStorage.setItem(storageKey, JSON.stringify({ answers, items, seconds, timed, negative, submissionId }));
  }, [active, answers, items, review, seconds, storageKey, submissionId, timed, negative]);

  useEffect(() => {
    if (!active || review) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [active, review]);

  const answered = useMemo(() => items.filter((item) => answers[item.id] !== null && answers[item.id] !== undefined).length, [answers, items]);
  const shownOptions = Object.fromEntries(items.map((item) => [item.id, item.options]));
  const activeQuestion = items[current];

  function startExam() {
    autoSubmitted.current = false;
    setSubmissionId(crypto.randomUUID());
    const shuffled = [...questions].sort(() => Math.random() - 0.5).slice(0, count).map((question) => ({ ...question, options: [...question.options].sort(() => Math.random() - 0.5) }));
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      try {
        const parsed: unknown = JSON.parse(saved);
        if (typeof parsed === "object" && parsed !== null && "items" in parsed && Array.isArray(parsed.items) && parsed.items.every((item: unknown) => typeof item === "object" && item !== null && "id" in item && typeof item.id === "string" && "question" in item && typeof item.question === "string" && "options" in item && Array.isArray(item.options) && item.options.every((option: unknown) => typeof option === "string"))) {
          const previous = new Map(questions.map((item) => [item.id, item]));
          const restored = parsed.items.flatMap((item) => previous.has(item.id) ? [{ ...previous.get(item.id)!, options: item.options as string[] }] : []);
          if (restored.length && restored.length === parsed.items.length) setItems(restored);
          else setItems(shuffled);
          if ("answers" in parsed && typeof parsed.answers === "object" && parsed.answers !== null && Object.values(parsed.answers).every((answer) => answer === null || typeof answer === "number")) setAnswers(parsed.answers as AnswerMap);
          if ("seconds" in parsed && typeof parsed.seconds === "number") setSeconds(parsed.seconds);
          if ("timed" in parsed && typeof parsed.timed === "boolean") setTimed(parsed.timed);
          if ("negative" in parsed && typeof parsed.negative === "boolean") setNegative(parsed.negative);
          if ("submissionId" in parsed && typeof parsed.submissionId === "string") setSubmissionId(parsed.submissionId);
        } else setItems(shuffled);
      } catch { setItems(shuffled); }
    } else setItems(shuffled);
    setActive(true);
  }

  async function submit(automatic = false) {
    if (submitting.current || review || !items.length) return;
    if (!automatic && !window.confirm("Submit this exam now? You can review your answers after submission.")) return;
    submitting.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await submitMcqAttempt({ chapterSlug, submissionId, questionIds: items.map((item) => item.id), answers, shownOptions, negativeMark: mode === "mistake_review" ? 0 : negative ? 0.25 : 0, mode, timeLimitSeconds: mode === "mistake_review" || !timed ? null : 1800, timeTakenSeconds: seconds });
      if ("error" in response) { setError(response.error); return; }
      const reviewItems = response.review as ReviewItem[];
      setReview(reviewItems);
      setResult({ score: response.score, correct: response.correct, wrong: response.wrong, skipped: response.skipped, attemptNumber: response.attemptNumber });
      setAttemptHistory((previous) => [{ id: response.attemptId, attempt_number: response.attemptNumber, score: response.score, max_score: reviewItems.length, created_at: new Date().toISOString() }, ...previous].slice(0, 10));
      sessionStorage.removeItem(storageKey);
    } catch {
      setError("Your attempt could not be submitted. Your answers are saved for this session; try again.");
    } finally {
      submitting.current = false;
      setBusy(false);
    }
  }
  if (!questions.length) return <p className="mt-8 rounded-xl border border-border bg-surface p-5 text-muted">Coming soon — this chapter’s MCQ exam is being prepared.</p>;

  return <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_17rem]" onClickCapture={(event) => {
    if (!active || review || !(event.target instanceof Element)) return;
    const anchor = event.target.closest("a[href]");
    if (!(anchor instanceof HTMLAnchorElement) || anchor.target || anchor.origin !== window.location.origin) return;
    event.preventDefault();
    event.stopPropagation();
    if (window.confirm("Leave this exam? Your answers are saved for this session.")) window.location.assign(anchor.href);
  }}>
    <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
      {review && result ? <>
        <h2 className="text-2xl font-bold">Attempt {result.attemptNumber} result</h2>
        <p className="mt-3 text-lg">Score: <strong>{result.score}</strong> / {review.length}</p>
        <p className="mt-1 text-sm text-muted">Accuracy {result.correct + result.wrong ? Math.round(result.correct / (result.correct + result.wrong) * 100) : 0}% · {result.correct} correct · {result.wrong} wrong · {result.skipped} skipped · {Math.floor(seconds / 60)}m {seconds % 60}s</p>
        <ol className="mt-6 space-y-5">{review.map((item, index) => <li className="rounded-xl border border-border p-4" key={item.id}>
          <p className="font-semibold">{index + 1}. {item.question}</p>
          <p className="mt-2 text-sm">Your answer: {item.selectedIndex === null ? "Skipped" : item.options[item.selectedIndex]}</p>
          <p className="text-sm text-accent">Correct: {item.options[item.correctIndex]}</p>
          <p className="mt-2 text-sm text-muted">{item.explanation}</p>
        </li>)}</ol>
        <button className="mt-6 min-h-11 rounded-xl bg-accent px-4 py-2 font-semibold text-white" onClick={() => { setActive(false); setReview(null); setResult(null); setAnswers({}); setSeconds(0); setItems([]); setSubmissionId(""); }}>Retake exam</button>
      </> : active ? <>
        <div className="flex flex-wrap justify-between gap-3"><h2 className="text-xl font-bold">Question {current + 1} of {items.length}</h2><p aria-live="polite" className="font-semibold">{timed ? `${Math.floor(Math.max(0, 1800 - seconds) / 60)}:${String(Math.max(0, 1800 - seconds) % 60).padStart(2, "0")} remaining` : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")} elapsed`}</p></div>
        <p className="mt-6 text-lg font-medium">{activeQuestion?.question}</p>
        <fieldset className="mt-5 space-y-3"><legend className="sr-only">Choose an answer</legend>{activeQuestion?.options.map((option, index) => <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-border p-3 hover:bg-surface-muted" key={`${index}-${option}`}><input checked={answers[activeQuestion.id] === index} className="size-4 accent-accent" name={`answer-${activeQuestion.id}`} onChange={() => setAnswers((value) => ({ ...value, [activeQuestion.id]: index }))} type="radio" />{option}</label>)}</fieldset>
        <div className="mt-6 flex flex-wrap gap-2"><button className="min-h-11 rounded-xl border border-border px-4 py-2" disabled={current === 0} onClick={() => setCurrent((value) => value - 1)}>Previous</button><button className="min-h-11 rounded-xl border border-border px-4 py-2" disabled={current === items.length - 1} onClick={() => setCurrent((value) => value + 1)}>Next / Skip</button><button className="min-h-11 rounded-xl bg-accent px-4 py-2 font-semibold text-white" disabled={busy} onClick={() => void submit()}>{busy ? "Submitting…" : "Submit exam"}</button></div>
        <p className="mt-3 text-sm text-muted">{answered} of {items.length} answered. Skipped questions score zero.</p>
        {error ? <p className="mt-3 text-sm text-red-600" role="alert">{error}</p> : null}
      </> : <>
        <h2 className="text-xl font-bold">{mode === "mistake_review" ? "Practice My Mistakes" : "Exam setup"}</h2><p className="mt-2 text-sm text-muted">{questions.length} {mode === "mistake_review" ? "open mistakes · no negative marking" : "available questions · questions and options shuffle on each attempt."}</p>
        {mode === "exam" ? <>
          <label className="mt-5 block text-sm font-medium">Question count<select className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3" onChange={(event) => setCount(Number(event.target.value))} value={count}>{[10, 20, 30, questions.length].filter((value, index, values) => value <= questions.length && values.indexOf(value) === index).map((value) => <option key={value} value={value}>{value} questions</option>)}</select></label>
          <label className="mt-4 flex min-h-11 items-center gap-3"><input checked={timed} onChange={(event) => setTimed(event.target.checked)} type="checkbox" />Timed exam (30 minutes)</label>
          <label className="mt-2 flex min-h-11 items-center gap-3"><input checked={negative} onChange={(event) => setNegative(event.target.checked)} type="checkbox" />Negative marking (−0.25 per wrong answer)</label>
        </> : null}
        <button className="mt-5 min-h-11 rounded-xl bg-accent px-5 py-2 font-semibold text-white" onClick={mode === "mistake_review" ? () => { setItems([...questions].map((question) => ({ ...question, options: [...question.options].sort(() => Math.random() - 0.5) }))); setSubmissionId(crypto.randomUUID()); setActive(true); } : startExam}>{mode === "mistake_review" ? "Start mistake review" : "Start exam"}</button>
      </>}
    </section>
    <aside className="h-fit rounded-2xl border border-border bg-surface p-5"><h2 className="font-bold">Question navigator</h2>{active && !review ? <div className="mt-4 grid grid-cols-5 gap-2">{items.map((item, index) => <button aria-label={`Question ${index + 1}${answers[item.id] == null ? ", unanswered" : ", answered"}`} className={`min-h-10 rounded-lg border border-border ${current === index ? "bg-accent text-white" : answers[item.id] == null ? "bg-background" : "bg-accent/15"}`} key={item.id} onClick={() => setCurrent(index)}>{index + 1}</button>)}</div> : null}<h3 className="mt-6 font-semibold">Attempt history</h3>{attemptHistory.length ? <ul className="mt-2 space-y-2 text-sm">{attemptHistory.map((attempt) => <li key={attempt.id}>Attempt {attempt.attempt_number}: {attempt.score}/{attempt.max_score}</li>)}</ul> : <p className="mt-2 text-sm text-muted">No attempts yet.</p>}<Link className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline" href={`/it-bank/${chapterSlug}`}>Back to {chapterTitle}</Link></aside>
  </div>;
}
