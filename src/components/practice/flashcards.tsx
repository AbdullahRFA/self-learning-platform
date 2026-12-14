"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Flashcards({ cards }: { cards: readonly { front: string; back: string }[] }) {
  const [index, setIndex] = useState(0); const [revealed, setRevealed] = useState(false); const card = cards[index];
  if (!card) return <p>No flashcards in this set.</p>;
  return <section aria-label="Flashcards" className="rounded-xl border border-border bg-surface p-4"><p className="text-sm text-muted">Card {index + 1} of {cards.length}</p><p className="my-4 text-lg font-semibold">{revealed ? card.back : card.front}</p><div className="flex gap-2"><Button onClick={() => setRevealed((value) => !value)}>{revealed ? "Show question" : "Reveal answer"}</Button><Button variant="secondary" disabled={index >= cards.length - 1} onClick={() => { setIndex((value) => value + 1); setRevealed(false); }}>Next</Button></div></section>;
}
