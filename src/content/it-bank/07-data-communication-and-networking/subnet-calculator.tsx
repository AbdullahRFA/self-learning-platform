"use client";

import { useState } from "react";

import { calculateSubnet } from "./network-logic";

export function SubnetCalculator() {
  const [address, setAddress] = useState("192.168.10.77");
  const [prefixText, setPrefixText] = useState("26");
  let result;
  let error = "";
  try {
    result = calculateSubnet(address, Number(prefixText));
  } catch (caught) {
    error = caught instanceof Error ? caught.message : "Unable to calculate this subnet.";
  }
  return (
    <section aria-label="IPv4 subnet calculator" className="space-y-3 rounded-xl border border-border bg-surface p-4">
      <h3 className="font-semibold">Subnet calculator with binary view</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">IPv4 address<input aria-label="IPv4 address" className="min-h-11 rounded-md border border-border bg-surface px-3 font-mono" inputMode="decimal" onChange={(event) => setAddress(event.target.value)} value={address} /></label>
        <label className="grid gap-1 text-sm font-medium">Prefix length<input aria-label="Prefix length" className="min-h-11 rounded-md border border-border bg-surface px-3 font-mono" inputMode="numeric" max="32" min="0" onChange={(event) => setPrefixText(event.target.value)} type="number" value={prefixText} /></label>
      </div>
      {result ? <dl className="grid gap-2 text-sm sm:grid-cols-2">
        <div><dt className="font-semibold">Network</dt><dd className="font-mono">{result.network}/{result.prefix}</dd></div>
        <div><dt className="font-semibold">Broadcast</dt><dd className="font-mono">{result.broadcast}</dd></div>
        <div><dt className="font-semibold">First usable</dt><dd className="font-mono">{result.firstHost}</dd></div>
        <div><dt className="font-semibold">Last usable</dt><dd className="font-mono">{result.lastHost}</dd></div>
        <div><dt className="font-semibold">Usable / total</dt><dd>{result.usableHosts} / {result.totalAddresses}</dd></div>
        <div className="sm:col-span-2"><dt className="font-semibold">Network in binary (1 = network bit)</dt><dd className="break-all font-mono">{result.binaryNetwork}</dd></div>
      </dl> : <p className="text-sm text-[var(--danger)]" role="alert">{error}</p>}
    </section>
  );
}
