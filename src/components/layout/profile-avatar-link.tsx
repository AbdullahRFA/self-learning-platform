"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getAvatarNavigationData } from "@/features/profile/actions";

type AvatarData = { name: string; url: string | null };

export function ProfileAvatarLink() {
  const [profile, setProfile] = useState<AvatarData | null>(null);

  useEffect(() => {
    let active = true;
    void getAvatarNavigationData().then((data) => {
      if (active) setProfile(data);
    }).catch(() => {
      if (active) setProfile({ name: "Profile", url: null });
    });
    return () => { active = false; };
  }, []);

  const initials = profile?.name.trim().slice(0, 1).toUpperCase() || "P";
  return (
    <Link aria-label="Open profile settings" className="flex min-h-11 items-center gap-2 rounded-xl px-2 hover:bg-surface-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" href="/profile">
      <span className="flex size-9 items-center justify-center overflow-hidden rounded-full border border-border bg-surface-muted text-sm font-semibold text-muted" aria-hidden="true">
        {profile?.url ? <Image alt="" className="size-full object-cover" height={36} unoptimized src={profile.url} width={36} /> : initials}
      </span>
      <span className="hidden max-w-32 truncate text-sm font-medium sm:inline">{profile?.name ?? "Profile"}</span>
    </Link>
  );
}
