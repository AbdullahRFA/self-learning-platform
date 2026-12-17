export function mapReduceWordCount(lines: readonly string[]) {
  const mapped = lines.flatMap((line) => line.trim().split(/\s+/).filter(Boolean).map((word) => [word.toLowerCase(), 1] as const));
  const grouped = new Map<string, number[]>();
  for (const [word, count] of mapped) grouped.set(word, [...(grouped.get(word) ?? []), count]);
  return { mapped, reduced: [...grouped].map(([word, counts]) => [word, counts.reduce((a, b) => a + b, 0)] as const) };
}

export function supportConfidence(transactions: readonly (readonly string[])[], antecedent: string, consequent: string) {
  const has = (t: readonly string[], item: string) => t.includes(item);
  const both = transactions.filter((t) => has(t, antecedent) && has(t, consequent)).length;
  const body = transactions.filter((t) => has(t, antecedent)).length;
  return { support: transactions.length ? both / transactions.length : 0, confidence: body ? both / body : 0, both, body, total: transactions.length };
}
