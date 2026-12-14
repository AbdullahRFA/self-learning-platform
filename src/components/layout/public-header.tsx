import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { SearchLauncher } from "@/components/search/search-launcher";

const publicLinks = [
  { href: "/syllabus", label: "Syllabus" },
  { href: "/login", label: "Sign in" },
];

export function PublicHeader() {
  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link className="shrink-0 text-base font-bold tracking-tight" href="/">
          <span className="text-accent">Bank</span>Prep
        </Link>
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-1 sm:gap-2"
        >
          <SearchLauncher />
          {publicLinks.map((link) => (
            <Link
              className="hidden rounded-lg px-3 py-2 text-sm font-medium text-muted hover:bg-surface-muted hover:text-foreground sm:inline-flex"
              href={link.href}
              key={link.href}
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
      <nav
        aria-label="Mobile navigation"
        className="flex gap-2 border-t border-border px-4 py-2 sm:hidden"
      >
        {publicLinks.map((link) => (
          <Link
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted hover:bg-surface-muted hover:text-foreground"
            href={link.href}
            key={link.href}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
