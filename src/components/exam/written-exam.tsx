"use client";

import katex from "katex";
import Link from "next/link";
import { useState } from "react";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import {
  createWrittenUpload,
  gradeWrittenAttempt,
  submitWrittenAttempt,
} from "@/features/written/actions";

type Question = { id: string; marks: number; question: string };
type HistoryItem = {
  id: string;
  attempt_number: number;
  self_assessed_score: number | null;
  max_score: number;
  created_at: string;
};
type ReviewItem = {
  id: string;
  question: string;
  marks: number;
  answer: string;
  files: string[];
  modelAnswer: string;
  rubric: readonly { criterion: string; points: number }[];
  criterionScores?: number[];
  selfScore?: number;
};

export function WrittenExam({
  chapterSlug,
  chapterTitle,
  questions,
  history: initialHistory,
}: {
  chapterSlug: string;
  chapterTitle: string;
  questions: Question[];
  history: HistoryItem[];
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [files, setFiles] = useState<Record<string, string[]>>({});
  const [modes, setModes] = useState<Record<string, "text" | "code" | "math">>(
    {},
  );
  const [review, setReview] = useState<ReviewItem[] | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [history, setHistory] = useState(initialHistory);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function startClock() {
    if (seconds === 0) setSeconds(Math.floor(Date.now() / 1000));
  }
  async function upload(questionId: string, file: File) {
    setError("");
    setBusy(true);
    try {
      const signed = await createWrittenUpload({
        chapterSlug,
        questionId,
        fileName: file.name,
        contentType: file.type,
        size: file.size,
      });
      if ("error" in signed) {
        setError(signed.error);
        return;
      }
      const client = createSupabaseBrowserClient();
      const { error: uploadError } = await client.storage
        .from("written-answers")
        .uploadToSignedUrl(signed.path, signed.token, file, {
          contentType: file.type,
          upsert: false,
        });
      if (uploadError) {
        setError("Upload failed. Please try again.");
        return;
      }
      setFiles((value) => ({
        ...value,
        [questionId]: [...(value[questionId] ?? []), signed.path],
      }));
    } catch {
      setError("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }
  async function submit() {
    if (
      !window.confirm(
        "Submit your written answers? Model answers and the rubric will be revealed after saving.",
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      const result = await submitWrittenAttempt({
        chapterSlug,
        answers,
        files,
        timeTakenSeconds: seconds
          ? Math.min(86400, Math.floor(Date.now() / 1000) - seconds)
          : 0,
      });
      if ("error" in result) {
        setError(result.error);
        return;
      }
      setReview(result.review);
      setHistory((items) =>
        [
          {
            id: result.attemptId,
            attempt_number: result.attemptNumber,
            self_assessed_score: null,
            max_score: result.maxScore,
            created_at: new Date().toISOString(),
          },
          ...items,
        ].slice(0, 10),
      );
    } catch {
      setError("Your answers could not be submitted. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  async function grade() {
    if (!review) return;
    setBusy(true);
    setError("");
    try {
      const scores = Object.fromEntries(
        review.map((item) => [
          item.id,
          item.criterionScores ?? item.rubric.map(() => 0),
        ]),
      );
      const result = await gradeWrittenAttempt({
        attemptId: history[0]?.id,
        scores,
      });
      if ("error" in result) {
        setError(result.error);
        return;
      }
      setReview(
        (items) =>
          items?.map((item) => {
            const criterionScores = scores[item.id] ?? [];
            return {
              ...item,
              criterionScores,
              selfScore: criterionScores.reduce((sum, score) => sum + score, 0),
            };
          }) ?? null,
      );
      setHistory((items) =>
        items.map((item, index) =>
          index === 0 ? { ...item, self_assessed_score: result.total } : item,
        ),
      );
    } catch {
      setError("Your self-assessment could not be saved.");
    } finally {
      setBusy(false);
    }
  }
  function retake() {
    setAnswers({});
    setFiles({});
    setReview(null);
    setSeconds(0);
  }

  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_17rem]">
      <section className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
        {review ? (
          <>
            <h2 className="text-2xl font-bold">Model answers and rubric</h2>
            <ol className="mt-6 space-y-6">
              {review.map((item, index) => (
                <li
                  className="rounded-xl border border-border p-4"
                  key={item.id}
                >
                  <h3 className="font-semibold">
                    {index + 1}. {item.question}{" "}
                    <span className="text-sm text-muted">
                      ({item.marks} marks)
                    </span>
                  </h3>
                  <p className="mt-3 whitespace-pre-wrap text-sm">
                    Your answer: {item.answer || "No text response"}
                  </p>
                  {item.files.map((path) => (
                    <a
                      className="mt-2 block break-all text-sm text-accent underline"
                      href={`/api/written-file?path=${encodeURIComponent(path)}`}
                      key={path}
                    >
                      Open uploaded file
                    </a>
                  ))}
                  <p className="mt-4 whitespace-pre-wrap rounded-xl bg-surface-muted p-3 text-sm">
                    {item.modelAnswer}
                  </p>
                  <h4 className="mt-4 font-semibold">
                    Self-grade each criterion
                  </h4>
                  <div className="mt-2 space-y-3">
                    {item.rubric.map((criterion, criterionIndex) => (
                      <label
                        className="flex flex-wrap items-center justify-between gap-3 text-sm"
                        key={criterion.criterion}
                      >
                        <span>
                          {criterion.criterion}{" "}
                          <span className="text-muted">
                            (max {criterion.points})
                          </span>
                        </span>
                        <input
                          aria-label={`${criterion.criterion} score`}
                          className="min-h-10 w-20 rounded-lg border border-border bg-background px-2"
                          type="number"
                          min="0"
                          max={criterion.points}
                          value={item.criterionScores?.[criterionIndex] ?? ""}
                          onChange={(event) => {
                            const scores = [
                              ...(item.criterionScores ??
                                item.rubric.map(() => 0)),
                            ];
                            scores[criterionIndex] = Math.max(
                              0,
                              Math.min(
                                criterion.points,
                                Number(event.target.value) || 0,
                              ),
                            );
                            setReview(
                              (items) =>
                                items?.map((entry, entryIndex) =>
                                  entryIndex === index
                                    ? {
                                        ...entry,
                                        criterionScores: scores,
                                        selfScore: scores.reduce(
                                          (sum, score) => sum + score,
                                          0,
                                        ),
                                      }
                                    : entry,
                                ) ?? null,
                            );
                          }}
                        />
                      </label>
                    ))}
                  </div>
                  {item.selfScore !== undefined ? (
                    <p className="mt-2 text-sm">
                      Question score: {item.selfScore}/{item.marks}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                className="min-h-11 rounded-xl bg-accent px-4 py-2 font-semibold text-white"
                disabled={busy}
                onClick={() => void grade()}
              >
                {busy ? "Saving…" : "Save self-grades"}
              </button>
              <button
                className="min-h-11 rounded-xl border border-border px-4 py-2"
                onClick={retake}
              >
                Retake exam
              </button>
            </div>
          </>
        ) : questions.length ? (
          <>
            <h2 className="text-xl font-bold">Written questions</h2>
            <p className="mt-2 text-sm text-muted">
              Answer in text, code, or math. You may also attach JPG, PNG, WebP,
              or PDF files up to 5 MB.
            </p>
            <ol className="mt-6 space-y-6">
              {questions.map((question, index) => {
                const mode = modes[question.id] ?? "text";
                const answer = answers[question.id] ?? "";
                const preview =
                  mode === "math"
                    ? katex.renderToString(
                        answer || "\\text{Your formula preview}",
                        {
                          displayMode: true,
                          throwOnError: false,
                          strict: "warn",
                          trust: false,
                        },
                      )
                    : "";
                return (
                  <li
                    className="rounded-xl border border-border p-4"
                    key={question.id}
                  >
                    <h3 className="font-semibold">
                      {index + 1}. {question.question}{" "}
                      <span className="text-sm text-muted">
                        ({question.marks} marks)
                      </span>
                    </h3>
                    <label className="mt-4 block text-sm font-medium">
                      Answer format
                      <select
                        className="mt-2 min-h-11 w-full rounded-xl border border-border bg-background px-3"
                        onChange={(event) =>
                          setModes((value) => ({
                            ...value,
                            [question.id]: event.target.value as
                              "text" | "code" | "math",
                          }))
                        }
                        value={mode}
                      >
                        <option value="text">Text</option>
                        <option value="code">Code</option>
                        <option value="math">Math formula</option>
                      </select>
                    </label>
                    <label className="mt-3 block text-sm font-medium">
                      Your answer
                      <textarea
                        aria-label={`Answer to question ${index + 1}`}
                        className="mt-2 min-h-36 w-full rounded-xl border border-border bg-background p-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        onFocus={startClock}
                        onChange={(event) =>
                          setAnswers((value) => ({
                            ...value,
                            [question.id]: event.target.value,
                          }))
                        }
                        value={answer}
                        placeholder={
                          mode === "math"
                            ? "Enter a KaTeX expression, e.g. \\frac{a}{b}"
                            : mode === "code"
                              ? "Write code here"
                              : "Write your answer"
                        }
                      />
                    </label>
                    {mode === "math" ? (
                      <div
                        className="mt-3 overflow-x-auto rounded-xl border border-border p-3"
                        aria-label="Formula preview"
                      >
                        <span dangerouslySetInnerHTML={{ __html: preview }} />
                      </div>
                    ) : null}
                    <label className="mt-4 block text-sm font-medium">
                      Attach a photo or PDF
                      <input
                        accept="image/jpeg,image/png,image/webp,application/pdf"
                        className="mt-2 block min-h-11 w-full text-sm file:mr-3 file:min-h-10 file:rounded-lg file:border-0 file:bg-accent file:px-3 file:text-white"
                        disabled={busy}
                        onChange={(event) => {
                          const file = event.target.files?.[0];
                          if (file) void upload(question.id, file);
                          event.currentTarget.value = "";
                        }}
                        onFocus={startClock}
                        type="file"
                      />
                    </label>
                    {(files[question.id] ?? []).length ? (
                      <p className="mt-2 text-sm text-muted">
                        {files[question.id]?.length} file(s) uploaded
                      </p>
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <button
              className="mt-6 min-h-11 rounded-xl bg-accent px-5 py-2 font-semibold text-white"
              disabled={busy}
              onClick={() => void submit()}
            >
              {busy ? "Working…" : "Submit answers"}
            </button>
          </>
        ) : (
          <p className="rounded-xl border border-border bg-surface-muted p-5">
            Written questions are being prepared for this chapter.
          </p>
        )}
        {error ? (
          <p className="mt-4 text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
      </section>
      <aside className="h-fit rounded-2xl border border-border bg-surface p-5">
        <h2 className="font-bold">Written exam history</h2>
        {history.length ? (
          <ul className="mt-3 space-y-3 text-sm">
            {history.map((item) => (
              <li key={item.id}>
                <Link
                  className="font-semibold text-accent underline"
                  href={`/it-bank/${chapterSlug}/written-exam/${item.id}`}
                >
                  Attempt {item.attempt_number}
                </Link>
                <p>
                  {item.self_assessed_score ?? "Not self-graded"} /{" "}
                  {item.max_score}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">No attempts yet.</p>
        )}
        <Link
          className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-accent hover:underline"
          href={`/it-bank/${chapterSlug}`}
        >
          Back to {chapterTitle}
        </Link>
      </aside>
    </div>
  );
}
