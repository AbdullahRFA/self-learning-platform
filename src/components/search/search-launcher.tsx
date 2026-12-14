"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useTransition } from "react";
import { Button } from "@/components/ui/button";

const SearchDialog = dynamic(() => import("./search-dialog"));

export function SearchLauncher() {
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function openSearch() {
    startTransition(() => setOpen(true));
  }

  useEffect(() => {
    function handleShortcut(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    }

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  return (
    <>
      <Button
        aria-haspopup="dialog"
        className="gap-2"
        onClick={openSearch}
        type="button"
        variant="secondary"
      >
        <span aria-hidden="true">⌕</span>
        <span className="hidden sm:inline">Search</span>
        <kbd className="hidden rounded border border-border px-1.5 py-0.5 text-xs text-muted sm:inline">
          Ctrl/⌘ K
        </kbd>
      </Button>
      {open ? <SearchDialog onClose={() => setOpen(false)} /> : null}
      {isPending ? (
        <span aria-live="polite" className="sr-only">
          Opening search
        </span>
      ) : null}
    </>
  );
}
