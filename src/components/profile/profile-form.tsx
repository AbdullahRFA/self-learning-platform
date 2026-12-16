"use client";

import { useState, useTransition } from "react";
import { updateProfile } from "@/features/profile/actions";
import { targetExams, type TargetExam } from "@/features/profile/validation";

export function ProfileForm({
  fullName,
  targetExam,
}: {
  fullName: string;
  targetExam: TargetExam;
}) {
  const [name, setName] = useState(fullName);
  const [exam, setExam] = useState<TargetExam>(targetExam);
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    startTransition(async () => {
      const result = await updateProfile({ fullName: name, targetExam: exam });
      setMessage("error" in result ? result.error : "Profile saved.");
    });
  }

  return (
    <form className="mt-6 space-y-5" onSubmit={submit}>
      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="full-name">Full name</label>
        <input autoComplete="name" className="min-h-11 w-full rounded-xl border border-border bg-background px-3" id="full-name" maxLength={100} onChange={(event) => setName(event.target.value)} required value={name} />
      </div>
      <div>
        <label className="mb-2 block text-sm font-medium" htmlFor="target-exam">Target exam</label>
        <select className="min-h-11 w-full rounded-xl border border-border bg-background px-3" id="target-exam" onChange={(event) => setExam(event.target.value as TargetExam)} value={exam}>
          {targetExams.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </div>
      <div aria-live="polite" className="min-h-5 text-sm text-muted">{message}</div>
      <button className="min-h-11 rounded-xl bg-accent px-5 font-semibold text-white disabled:opacity-60" disabled={pending} type="submit">{pending ? "Saving…" : "Save profile"}</button>
    </form>
  );
}
