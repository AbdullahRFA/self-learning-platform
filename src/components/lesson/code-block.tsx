export function CodeBlock({ code, language, title }: { code: string; language: string; title?: string }) {
  return <figure className="overflow-hidden rounded-xl border border-border"><figcaption className="bg-surface-muted px-4 py-2 text-xs font-semibold">{title ?? language}</figcaption><pre className="overflow-x-auto bg-[#111b17] p-4 text-sm text-[#e7f2eb]"><code>{code}</code></pre></figure>;
}
