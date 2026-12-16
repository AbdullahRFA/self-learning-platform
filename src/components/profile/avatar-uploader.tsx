"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createAvatarUpload, finishAvatarUpload, getAvatarNavigationData } from "@/features/profile/actions";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function AvatarUploader() {
  const [url, setUrl] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    void getAvatarNavigationData().then((data) => {
      if (active) setUrl(data.url);
    }).catch(() => {
      if (active) setMessage("Avatar could not be loaded.");
    });
    return () => { active = false; };
  }, []);

  async function upload(file: File | undefined) {
    if (!file) return;
    setMessage("");
    setBusy(true);
    try {
      const signed = await createAvatarUpload({ fileName: file.name, contentType: file.type, size: file.size });
      if ("error" in signed) {
        setMessage(signed.error);
        return;
      }
      const { error } = await createSupabaseBrowserClient().storage.from("avatars").uploadToSignedUrl(signed.path, signed.token, file, { contentType: file.type, upsert: false });
      if (error) {
        setMessage("Upload failed. Check that the image is under 2 MB and try again.");
        return;
      }
      const completed = await finishAvatarUpload({ path: signed.path, contentType: file.type });
      if ("error" in completed) {
        setMessage(completed.error);
        return;
      }
      const latest = await getAvatarNavigationData();
      setUrl(latest.url);
      setMessage("Avatar updated.");
    } catch {
      setMessage("Upload failed. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="avatar-heading" className="mt-8 border-t border-border pt-6">
      <h2 className="text-lg font-semibold" id="avatar-heading">Profile photo</h2>
      <p className="mt-1 text-sm text-muted">JPG, PNG, or WebP, up to 2 MB.</p>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <div className="flex size-20 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-muted text-2xl font-semibold text-muted" aria-label={url ? "Current profile photo" : "No profile photo"}>
          {url ? <Image alt="Your profile photo" className="size-full object-cover" height={80} unoptimized src={url} width={80} /> : "☺"}
        </div>
        <label className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-border px-4 py-2 text-sm font-semibold hover:bg-surface-muted focus-within:outline focus-within:outline-2 focus-within:outline-offset-2">
          {busy ? "Uploading…" : "Choose image"}
          <input accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={busy} onChange={(event) => { void upload(event.target.files?.[0]); event.currentTarget.value = ""; }} type="file" />
        </label>
      </div>
      <p aria-live="polite" className="mt-3 min-h-5 text-sm text-muted">{message}</p>
    </section>
  );
}
