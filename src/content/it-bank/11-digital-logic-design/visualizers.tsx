"use client";

import { useState } from "react";
import { binaryToGray, convertRadix, groupKMapMinterms } from "./digital-logic";

const fieldClass =
  "min-h-11 rounded-md border border-border bg-background px-3 text-foreground";

export function RadixPlayground() {
  const [value, setValue] = useState("101101");
  const [base, setBase] = useState(2);
  const [target, setTarget] = useState(10);
  let result = "";
  let steps: string[] = [];
  try {
    const converted = convertRadix(value, base, target);
    result = `${converted.integer} (base ${target}); ${converted.decimal} in decimal`;
    steps = converted.steps;
  } catch {
    result = "Enter valid digits for the selected base.";
  }
  return (
    <section
      aria-label="Number base converter"
      className="grid gap-3 rounded-lg border border-border p-4 sm:grid-cols-4"
    >
      <label className="grid gap-1">
        Digits
        <input
          className={fieldClass}
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
      </label>
      <label className="grid gap-1">
        Input base
        <select
          className={fieldClass}
          value={base}
          onChange={(event) => setBase(Number(event.target.value))}
        >
          {[2, 8, 10, 16].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <label className="grid gap-1">
        Convert to
        <select
          className={fieldClass}
          value={target}
          onChange={(event) => setTarget(Number(event.target.value))}
        >
          {[2, 8, 10, 16].map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>
      <output aria-live="polite" className="self-end">
        {result}
        <br />
        <small>{steps.join(" + ")}</small>
      </output>
    </section>
  );
}

export function GrayCodePlayground() {
  const [binary, setBinary] = useState("1011");
  let gray = "";
  try {
    gray = binaryToGray(binary);
  } catch {
    gray = "Use 0 and 1 only.";
  }
  return (
    <label className="grid gap-2 rounded-lg border border-border p-4">
      Binary word
      <input
        aria-label="Binary word"
        className={fieldClass}
        value={binary}
        onChange={(event) => setBinary(event.target.value)}
      />
      <output aria-live="polite">Gray code: {gray}</output>
    </label>
  );
}

export function BooleanPlayground() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  return (
    <fieldset className="flex flex-wrap items-center gap-4 rounded-lg border border-border p-4">
      <legend>Evaluate F = AB + A B&apos;</legend>
      <label>
        <input
          type="checkbox"
          checked={a}
          onChange={(event) => setA(event.target.checked)}
        />{" "}
        A = 1
      </label>
      <label>
        <input
          type="checkbox"
          checked={b}
          onChange={(event) => setB(event.target.checked)}
        />{" "}
        B = 1
      </label>
      <output aria-live="polite">
        F = {Number((a && b) || (a && !b))}; simplified F = A = {Number(a)}
      </output>
    </fieldset>
  );
}

export function KMapPlayground() {
  const [selected, setSelected] = useState<number[]>([0, 2, 8, 10]);
  const groups = groupKMapMinterms(selected);
  return (
    <fieldset className="rounded-lg border border-border p-4">
      <legend>Four-variable K-map: toggle minterms</legend>
      <div className="grid max-w-sm grid-cols-4 gap-2">
        {Array.from({ length: 16 }, (_, index) => (
          <button
            type="button"
            aria-pressed={selected.includes(index)}
            key={index}
            onClick={() =>
              setSelected((current) =>
                current.includes(index)
                  ? current.filter((item) => item !== index)
                  : [...current, index],
              )
            }
            className="min-h-11 rounded border border-border aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            m{index}: {selected.includes(index) ? "1" : "0"}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        Candidate adjacent groups:{" "}
        {groups.map((group) => `(${group.join(",")})`).join(" ") || "none"}.
        Adjacent groups can wrap at map edges.
      </p>
    </fieldset>
  );
}

export function GatePlayground() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  return (
    <fieldset className="grid gap-3 rounded-lg border border-border p-4">
      <legend>Gate truth table playground</legend>
      <div className="flex gap-4">
        <label>
          <input
            type="checkbox"
            checked={a}
            onChange={(event) => setA(event.target.checked)}
          />{" "}
          A
        </label>
        <label>
          <input
            type="checkbox"
            checked={b}
            onChange={(event) => setB(event.target.checked)}
          />{" "}
          B
        </label>
      </div>
      <div className="grid grid-cols-3 gap-2">
        <strong>Gate</strong>
        <strong>Output</strong>
        <strong>Equivalent</strong>
        {(
          [
            ["AND", a && b, "AB"],
            ["OR", a || b, "A + B"],
            ["NAND", !(a && b), "(AB)'"],
            ["NOR", !(a || b), "(A+B)'"],
            ["XOR", a !== b, "A ⊕ B"],
            ["XNOR", a === b, "(A ⊕ B)'"],
          ] as const
        ).map(([name, output, expression]) => (
          <div className="contents" key={name}>
            <span>{name}</span>
            <output>{Number(output)}</output>
            <span>{expression}</span>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
