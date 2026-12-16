"use client";

import { useMemo, useState } from "react";
import { evaluateProposition, truthTable } from "./logic";

const universe = ["a", "b", "c", "d"] as const;
type Operation = "union" | "intersection" | "difference" | "symmetric" | "complement";

export function SetExplorer() {
  const [a, setA] = useState<string[]>(["a", "b"]);
  const [b, setB] = useState<string[]>(["b", "c"]);
  const [operation, setOperation] = useState<Operation>("union");
  const A = new Set(a); const B = new Set(b);
  const result = universe.filter((item) => operation === "union" ? A.has(item) || B.has(item) : operation === "intersection" ? A.has(item) && B.has(item) : operation === "difference" ? A.has(item) && !B.has(item) : operation === "symmetric" ? A.has(item) !== B.has(item) : !A.has(item));
  const toggle = (set: string[], update: (next: string[]) => void, item: string) => update(set.includes(item) ? set.filter((value) => value !== item) : [...set, item]);
  return <div className="space-y-4 rounded-xl border border-border p-4">
    <p>Choose elements with the checkboxes, then select an operation. The universal set is U = &#123;a, b, c, d&#125;.</p>
    <div className="grid gap-4 sm:grid-cols-2">
      {[{ label: "Set A", value: a, update: setA }, { label: "Set B", value: b, update: setB }].map(({ label, value, update }) => <fieldset className="rounded-lg bg-surface-muted p-3" key={label}><legend className="font-semibold">{label}</legend><div className="flex flex-wrap gap-3">{universe.map((item) => <label className="flex min-h-11 items-center gap-2" key={item}><input checked={value.includes(item)} onChange={() => toggle(value, update, item)} type="checkbox" />{item}</label>)}</div><p>{label} = &#123;{value.join(", ")}&#125;</p></fieldset>)}
    </div>
    <label className="grid max-w-md gap-1 font-medium">Operation<select className="min-h-11 rounded-lg border border-border bg-surface px-3" onChange={(event) => setOperation(event.target.value as Operation)} value={operation}><option value="union">Union (A ∪ B)</option><option value="intersection">Intersection (A ∩ B)</option><option value="difference">Difference (A − B)</option><option value="symmetric">Symmetric difference (A △ B)</option><option value="complement">Complement of A (Aᶜ)</option></select></label>
    <p aria-live="polite" className="rounded-lg bg-surface-muted p-3 font-semibold">Result: &#123;{result.join(", ")}&#125;</p>
    <p className="text-sm text-muted">Region guide: A-only = &#123;{universe.filter((x) => A.has(x) && !B.has(x)).join(", ")}&#125;; overlap = &#123;{universe.filter((x) => A.has(x) && B.has(x)).join(", ")}&#125;; B-only = &#123;{universe.filter((x) => B.has(x) && !A.has(x)).join(", ")}&#125;; outside A = &#123;{universe.filter((x) => !A.has(x)).join(", ")}&#125;.</p>
  </div>;
}

export function TruthTableExplorer() {
  const [expression, setExpression] = useState("(p -> q) <-> (!q -> !p)");
  const [submitted, setSubmitted] = useState(expression);
  const result = useMemo(() => { try { return { rows: truthTable(submitted), error: "" }; } catch (error) { return { rows: [], error: error instanceof Error ? error.message : "Invalid proposition." }; } }, [submitted]);
  const classification = result.rows.length ? result.rows.every((row) => row.result) ? "Tautology" : result.rows.every((row) => !row.result) ? "Contradiction" : "Contingency" : "";
  return <div className="space-y-4 rounded-xl border border-border p-4">
    <label className="grid gap-1 font-medium" htmlFor="truth-expression">Proposition <span className="text-sm font-normal text-muted">Use p, q, r; ! not; & and; | or; ^ XOR; -&gt; implies; &lt;-&gt; iff.</span><input className="min-h-11 w-full rounded-lg border border-border bg-surface px-3 font-mono" id="truth-expression" onChange={(event) => setExpression(event.target.value)} value={expression} /></label>
    <button className="min-h-11 rounded-lg bg-accent px-4 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" onClick={() => setSubmitted(expression)} type="button">Generate truth table</button>
    {result.error ? <p aria-live="polite" className="text-danger">{result.error}</p> : <><div className="overflow-x-auto"><table className="w-full border-collapse text-center"><caption className="p-2 text-left">Rows for <code>{submitted}</code></caption><thead><tr>{Object.keys(result.rows[0]?.values ?? {}).filter((name) => new RegExp(`\\b${name}\\b`).test(submitted)).map((name) => <th className="border border-border p-2" key={name} scope="col">{name}</th>)}<th className="border border-border p-2" scope="col">Result</th></tr></thead><tbody>{result.rows.map((row, index) => <tr key={index}>{(["p", "q", "r"] as const).filter((name) => new RegExp(`\\b${name}\\b`).test(submitted)).map((name) => <td className="border border-border p-2" key={name}>{row.values[name] ? "T" : "F"}</td>)}<td className="border border-border p-2 font-semibold">{row.result ? "T" : "F"}</td></tr>)}</tbody></table></div><p aria-live="polite" className="font-semibold">Classification: {classification}</p></>}
    <p className="text-sm text-muted">Check one row directly: when p = true, q = false, the expression evaluates to {evaluateProposition("p -> q", { p: true, q: false, r: false }) ? "true" : "false"}.</p>
  </div>;
}
