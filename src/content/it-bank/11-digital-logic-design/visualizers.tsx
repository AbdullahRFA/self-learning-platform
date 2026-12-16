"use client";

import { useState } from "react";
import { binaryToGray, convertRadix, groupKMapMinterms, fullAdder, nextFlipFlopState, shiftBits, requiredFlipFlops } from "./digital-logic";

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

export function AdderPlayground() {
  const [a, setA] = useState(false);
  const [b, setB] = useState(false);
  const [carry, setCarry] = useState(false);
  const result = fullAdder(Number(a), Number(b), Number(carry));
  return <fieldset className="grid gap-3 rounded-lg border border-border p-4"><legend>Full-adder inputs</legend>
    {[ ["A", a, setA], ["B", b, setB], ["Carry in", carry, setCarry] ] .map(([name, value, setter]) => <label key={String(name)}><input type="checkbox" checked={Boolean(value)} onChange={(event) => (setter as (value: boolean) => void)(event.target.checked)}/> {String(name)}</label>)}
    <output aria-live="polite">Sum {result.sum}; carry out {result.carry}</output></fieldset>;
}

export function MuxPlayground() {
  const [select, setSelect] = useState(2);
  const [bits, setBits] = useState([0, 1, 1, 0]);
  return <fieldset className="grid gap-3 rounded-lg border border-border p-4"><legend>4:1 MUX and 1:4 DEMUX</legend>
    <label className="grid max-w-xs gap-1">Select input
      <select className={fieldClass} value={select} onChange={(event) => setSelect(Number(event.target.value))}>{[0,1,2,3].map((item)=><option key={item} value={item}>I{item} (S₁S₀={item.toString(2).padStart(2,"0")})</option>)}</select></label>
    <div className="flex flex-wrap gap-3">{bits.map((bit,index)=><button type="button" key={index} aria-pressed={Boolean(bit)} className="min-h-11 rounded border border-border px-3 aria-pressed:bg-primary aria-pressed:text-primary-foreground" onClick={()=>setBits((current)=>current.map((value,i)=>i===index?1-value:value))}>I{index}={bit}</button>)}</div>
    <output aria-live="polite">MUX output={bits[select]}; DEMUX destination Y{select} receives input, other outputs are 0.</output></fieldset>;
}

export function FlipFlopPlayground() {
  const [kind, setKind] = useState<"D"|"T"|"JK">("D");
  const [q, setQ] = useState(0);
  const [input, setInput] = useState(1);
  const next = nextFlipFlopState(kind, q, input, input);
  return <fieldset className="grid gap-3 rounded-lg border border-border p-4"><legend>Clock-edge state simulator</legend>
    <label>Type <select className={fieldClass} value={kind} onChange={(event)=>setKind(event.target.value as typeof kind)}><option>D</option><option>T</option><option>JK</option></select></label>
    <label>Input (D/T or J=K) <select className={fieldClass} value={input} onChange={(event)=>setInput(Number(event.target.value))}><option value={0}>0</option><option value={1}>1</option></select></label>
    <output aria-live="polite">Present Q={q}; next clock edge gives Q⁺={next}.</output><button type="button" className="min-h-11 rounded border border-border px-3" onClick={()=>setQ(next)}>Apply active clock edge</button></fieldset>;
}

export function CodeConverterPlayground() {
  const [line, setLine] = useState(5);
  const [requests, setRequests] = useState([false,false,false,false,false,false,false,false]);
  const priority = requests.lastIndexOf(true);
  return <section className="grid gap-3 rounded-lg border border-border p-4"><label className="grid max-w-xs gap-1">3-to-8 decoder input <select className={fieldClass} value={line} onChange={(event)=>setLine(Number(event.target.value))}>{Array.from({length:8},(_,i)=><option value={i} key={i}>{i.toString(2).padStart(3,"0")}</option>)}</select></label>
    <p aria-live="polite">Active decoder output: Y{line}. BCD 0101 selects digit 5; a standard 7-segment display lights segments a, c, d, f, g for 5.</p>
    <fieldset className="grid grid-cols-4 gap-2"><legend>Priority encoder requests (X7 highest)</legend>{requests.map((active,i)=><label key={i}><input type="checkbox" checked={active} onChange={(event)=>setRequests((current)=>current.map((value,index)=>index===i?event.target.checked:value))}/> X{i}</label>)}</fieldset>
    <output aria-live="polite">{priority < 0 ? "No request" : `Highest active input X${priority}, code ${priority.toString(2).padStart(3,"0")}`}</output></section>;
}

export function RegisterCounterPlayground() {
  const [bits, setBits] = useState([1,0,1,1]);
  const [serial, setSerial] = useState(0);
  const count = parseInt(bits.join(""),2);
  const needed = requiredFlipFlops(12);
  return <section className="grid gap-3 rounded-lg border border-border p-4"><p>Shift register (SISO/SIPO): {bits.join("")}</p><label>Serial input <select className={fieldClass} value={serial} onChange={(event)=>setSerial(Number(event.target.value))}><option value={0}>0</option><option value={1}>1</option></select></label>
    <button type="button" className="min-h-11 rounded border border-border px-3" onClick={()=>setBits((current)=>shiftBits(current,serial))}>Clock shift</button>
    <output aria-live="polite">4-bit counter {bits.join("")} = {count}; next count = {(count+1)%16}. MOD-12 requires {needed} flip-flops. PISO loads parallel then shifts; PIPO loads and reads all bits together.</output></section>;
}
