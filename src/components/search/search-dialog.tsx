"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useRouter } from "next/navigation";
import { getSearchChapters, searchSubtopics } from "@/features/search/search";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

export default function SearchDialog({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [chapterSlug, setChapterSlug] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const chapters = useMemo(() => getSearchChapters(), []);
  const results = useMemo(
    () => searchSubtopics(query, chapterSlug || undefined),
    [chapterSlug, query],
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function navigateToActiveResult() {
    const result = results[activeIndex];
    if (!result) return;
    onClose();
    router.push(result.href);
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Home" && results.length > 0) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && results.length > 0) {
      event.preventDefault();
      setActiveIndex(results.length - 1);
    } else if (event.key === "Enter") {
      event.preventDefault();
      navigateToActiveResult();
    }
  }

  return (
    <Dialog
      description="Search IT Bank topics by title or keyword. Use the arrow keys to move through results."
      onOpenChange={(isOpen) => {
        if (!isOpen) onClose();
      }}
      open
      title="Search topics"
    >
      <div className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor={inputId}>Topic or keyword</Label>
          <input
            aria-activedescendant={
              results[activeIndex]
                ? `${listId}-option-${activeIndex}`
                : undefined
            }
            aria-controls={query.trim() && results.length ? listId : undefined}
            aria-expanded="true"
            aria-autocomplete="list"
            autoFocus
            autoComplete="off"
            className="min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2 text-foreground placeholder:text-muted focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            id={inputId}
            onChange={(event) => {
              setQuery(event.currentTarget.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Try Normalization or Dijkstra"
            ref={inputRef}
            role="combobox"
            type="search"
            value={query}
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor={`${inputId}-chapter`}>Filter by chapter</Label>
          <select
            className="min-h-11 w-full rounded-xl border border-border bg-background px-3 py-2 text-foreground focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            id={`${inputId}-chapter`}
            onChange={(event) => {
              setChapterSlug(event.currentTarget.value);
              setActiveIndex(0);
            }}
            value={chapterSlug}
          >
            <option value="">All IT Bank chapters</option>
            {chapters.map((chapter) => (
              <option key={chapter.slug} value={chapter.slug}>
                {String(chapter.number).padStart(2, "0")}. {chapter.title}
              </option>
            ))}
          </select>
        </div>

        <div
          aria-live="polite"
          className="max-h-80 overflow-y-auto rounded-xl border border-border"
        >
          {query.trim() ? (
            results.length ? (
              <ul
                aria-label="Search results"
                className="p-1"
                id={listId}
                role="listbox"
              >
                {results.map((result, index) => (
                  <li key={result.href} role="presentation">
                    <a
                      aria-selected={index === activeIndex}
                      className={`block rounded-lg px-3 py-2 text-sm focus-visible:outline-3 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ring)] ${index === activeIndex ? "bg-surface-muted" : "hover:bg-surface-muted"}`}
                      href={result.href}
                      id={`${listId}-option-${index}`}
                      onClick={(event) => {
                        event.preventDefault();
                        onClose();
                        router.push(result.href);
                      }}
                      onMouseEnter={() => setActiveIndex(index)}
                      role="option"
                      tabIndex={-1}
                    >
                      <span className="block font-semibold">
                        {result.subtopicTitle}
                      </span>
                      <span className="block text-xs text-muted">
                        {String(result.chapterNumber).padStart(2, "0")}.{" "}
                        {result.chapterTitle}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-4 py-6 text-center text-sm text-muted">
                No topics found. Try another title or keyword.
              </p>
            )
          ) : (
            <p className="px-4 py-6 text-center text-sm text-muted">
              Start typing to search the IT Bank syllabus.
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-3 text-xs text-muted">
          <span>↑ ↓ to move · Enter to open · Esc to close</span>
          <Button onClick={onClose} size="sm" variant="ghost">
            Close
          </Button>
        </div>
      </div>
    </Dialog>
  );
}
