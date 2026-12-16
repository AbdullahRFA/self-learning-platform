import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeToggle } from "./theme-toggle";
import { SearchLauncher } from "@/components/search/search-launcher";
import { ProfileAvatarLink } from "./profile-avatar-link";

const navigation = [
  { href: "/dashboard", label: "Dashboard", icon: "⌂" },
  { href: "/analytics", label: "Analytics", icon: "▥" },
  { href: "/it-bank", label: "IT Bank", icon: "▤" },
  { href: "/general-bank", label: "General Bank", icon: "▧" },
  { href: "/profile", label: "Profile", icon: "◉" },
];

function NavigationLinks() {
  return (
    <nav aria-label="Student navigation" className="space-y-1">
      {navigation.map((item) => (
        <Link
          className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium text-muted hover:bg-surface-muted hover:text-foreground"
          href={item.href}
          key={item.href}
        >
          <span aria-hidden="true" className="w-5 text-center text-base">
            {item.icon}
          </span>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

export function SignedInShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <aside className="hidden w-64 shrink-0 border-r border-border bg-surface p-5 md:block">
        <Link
          className="mb-8 block px-3 text-lg font-bold tracking-tight"
          href="/dashboard"
        >
          <span className="text-accent">Bank</span>Prep
        </Link>
        <NavigationLinks />
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex min-h-16 items-center justify-between gap-3 border-b border-border bg-surface px-4 sm:px-6">
          <details className="group relative md:hidden">
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg px-3 font-semibold hover:bg-surface-muted [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true">☰</span> Menu
            </summary>
            <div className="absolute left-0 top-full z-20 mt-2 w-64 rounded-2xl border border-border bg-surface p-3 shadow-[var(--shadow)]">
              <NavigationLinks />
            </div>
          </details>
          <span className="hidden text-sm text-muted md:inline">
            Your learning space
          </span>
          <div className="ml-auto flex items-center gap-2">
            <SearchLauncher />
            <ThemeToggle />
            <ProfileAvatarLink />
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
