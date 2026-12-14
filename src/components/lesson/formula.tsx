import katex from "katex";

export function Formula({ expression, display = false, label }: { expression: string; display?: boolean; label: string }) {
  const html = katex.renderToString(expression, { displayMode: display, throwOnError: false, strict: "warn", trust: false });
  return <span aria-label={label} className={display ? "block overflow-x-auto py-2" : "inline-block"} dangerouslySetInnerHTML={{ __html: html }} role="math" />;
}
