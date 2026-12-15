"use client";

import { useMemo, useState } from "react";

import { encodeLineCode, type LineCodeScheme } from "./line-code-logic";

const schemes: ReadonlyArray<{ value: LineCodeScheme; label: string }> = [
  { value: "nrz-l", label: "Polar NRZ-L" },
  { value: "nrz-i", label: "Polar NRZ-I" },
  { value: "manchester", label: "Manchester" },
  { value: "ami", label: "Bipolar AMI" },
];

function makePath(levels: readonly number[], widthPerCell: number) {
  const yFor = (level: number) => (level === 1 ? 28 : level === -1 ? 96 : 62);
  if (levels.length === 0) return "";

  let path = `M 12 ${yFor(levels[0]!)}`;
  levels.forEach((level, index) => {
    const cellEnd = 12 + (index + 1) * widthPerCell;
    path += ` H ${cellEnd}`;
    const nextLevel = levels[index + 1];
    if (nextLevel !== undefined && nextLevel !== level) {
      path += ` V ${yFor(nextLevel)}`;
    }
  });

  return path;
}

export function LineCodeWaveform() {
  const [bits, setBits] = useState("101100");
  const [scheme, setScheme] = useState<LineCodeScheme>("ami");
  const normalizedBits = bits.replace(/[^01]/g, "").slice(0, 12);
  const levels = useMemo(
    () => encodeLineCode(normalizedBits, scheme),
    [normalizedBits, scheme],
  );
  const cellsPerBit = scheme === "manchester" ? 2 : 1;
  const widthPerCell = 52 / cellsPerBit;
  const width = 24 + normalizedBits.length * 52;
  const path = makePath(levels, widthPerCell);

  return (
    <section
      aria-label="Line coding waveform drawer"
      className="space-y-3 rounded-lg border border-border p-3"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">
          Bit pattern
          <input
            aria-label="Bit pattern"
            className="min-h-11 rounded-md border border-border bg-surface px-3 font-mono"
            inputMode="numeric"
            maxLength={12}
            onChange={(event) =>
              setBits(event.target.value.replace(/[^01]/g, "").slice(0, 12))
            }
            value={bits}
          />
        </label>
        <label className="grid gap-1 text-sm font-medium">
          Line coding scheme
          <select
            aria-label="Line coding scheme"
            className="min-h-11 rounded-md border border-border bg-surface px-3"
            onChange={(event) =>
              setScheme(event.target.value as LineCodeScheme)
            }
            value={scheme}
          >
            {schemes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="text-sm text-muted">
        Waveform for {normalizedBits || "no bits"} using{" "}
        {schemes.find((item) => item.value === scheme)?.label}.
      </p>
      {normalizedBits ? (
        <svg
          aria-label={`${scheme} waveform for bits ${normalizedBits}`}
          className="h-auto w-full"
          role="img"
          viewBox={`0 0 ${width} 124`}
        >
          <line
            stroke="currentColor"
            strokeDasharray="3 3"
            strokeOpacity="0.35"
            x1="8"
            x2={width - 4}
            y1="62"
            y2="62"
          />
          {normalizedBits.split("").map((bit, index) => (
            <text
              key={`${index}-${bit}`}
              fill="currentColor"
              fontSize="12"
              textAnchor="middle"
              x={38 + index * 52}
              y="119"
            >
              {bit}
            </text>
          ))}
          <path
            d={path}
            fill="none"
            stroke="currentColor"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        </svg>
      ) : (
        <p role="status" className="text-sm text-muted">
          Enter at least one 0 or 1 to draw a waveform.
        </p>
      )}
    </section>
  );
}
