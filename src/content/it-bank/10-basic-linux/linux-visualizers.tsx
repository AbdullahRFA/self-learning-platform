"use client";

import { useState } from "react";

import { Button } from "../../../components/ui/button";
import { permissionGroupSymbolic, permissionsToOctal, type Permission, type PermissionBits, type PermissionGroup } from "./permission-logic";

const directories = [
  ["/bin", "Essential user commands; on many modern systems this is a link into /usr/bin."],
  ["/etc", "Host-specific system configuration files."],
  ["/var", "Variable data such as logs, caches and queues."],
  ["/home", "Personal home directories for standard users."],
  ["/root", "The root administrator's home directory."],
  ["/dev", "Device files that expose devices and kernel interfaces."],
  ["/proc", "A virtual filesystem exposing process and kernel information."],
  ["/tmp", "Temporary files; persistence and cleanup policy depend on the system."],
] as const;

export function DirectoryTreeExplorer() {
  const [selected, setSelected] = useState<string>("/etc");
  const description = directories.find(([path]) => path === selected)?.[1];
  return (
    <section aria-label="Filesystem hierarchy explorer" className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <h3 className="font-semibold">Filesystem hierarchy explorer</h3>
      <p className="my-3 font-mono text-sm">/ <span aria-hidden="true">└──</span> {selected}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {directories.map(([path]) => (
          <Button aria-pressed={selected === path} key={path} onClick={() => setSelected(path)} variant={selected === path ? "primary" : "secondary"}>
            {path}
          </Button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 rounded-lg bg-surface-muted p-3 text-sm"><strong>{selected}</strong>: {description}</p>
    </section>
  );
}

const groupLabels: Record<PermissionGroup, string> = {
  owner: "Owner",
  group: "Group",
  others: "Others",
};

const permissionLabels: readonly { key: Permission; label: string }[] = [
  { key: "read", label: "Read (4)" },
  { key: "write", label: "Write (2)" },
  { key: "execute", label: "Execute (1)" },
];

const initialBits: PermissionBits = {
  owner: { read: true, write: true, execute: true },
  group: { read: true, write: false, execute: true },
  others: { read: true, write: false, execute: true },
};

export function PermissionBitsVisualizer() {
  const [bits, setBits] = useState<PermissionBits>(initialBits);
  return (
    <section aria-label="Permission bits to octal converter" className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <h3 className="font-semibold">Permission bits to octal converter</h3>
      <p className="my-2 text-sm text-muted">Toggle a permission. Read adds 4, write adds 2 and execute adds 1 within each user class.</p>
      <div className="grid gap-3 md:grid-cols-3">
        {(Object.keys(groupLabels) as PermissionGroup[]).map((group) => (
          <fieldset className="min-w-0 rounded-xl border border-border p-3" key={group}>
            <legend className="px-1 font-semibold">{groupLabels[group]}</legend>
            <div className="space-y-2">
              {permissionLabels.map(({ key, label }) => (
                <label className="flex min-h-11 items-center gap-2" key={key}>
                  <input checked={bits[group][key]} onChange={(event) => setBits((current) => ({ ...current, [group]: { ...current[group], [key]: event.target.checked } }))} type="checkbox" />
                  {label}
                </label>
              ))}
            </div>
            <p className="mt-2 font-mono text-sm">{permissionGroupSymbolic(bits, group)} = {permissionsToOctal(bits)[(Object.keys(groupLabels) as PermissionGroup[]).indexOf(group)]}</p>
          </fieldset>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 rounded-lg bg-surface-muted p-3">Symbolic: <code>{(Object.keys(groupLabels) as PermissionGroup[]).map((group) => permissionGroupSymbolic(bits, group)).join("")}</code> · Octal: <strong className="font-mono">{permissionsToOctal(bits)}</strong></p>
    </section>
  );
}

const terminalExamples = [
  { command: "pwd", output: "/home/learner", note: "Displays the current working directory." },
  { command: "ls -la", output: "drwxr-xr-x  5 learner staff 160 .\ndrwxr-xr-x  8 learner staff 256 ..\n-rw-r--r--  1 learner staff  42 .profile\ndrwxr-xr-x  4 learner staff 128 project\n-rw-r--r--  1 learner staff  42 notes.txt", note: "Illustrative listing only; dot entries and long details are included." },
  { command: "chmod 755 script.sh", output: "mode becomes rwxr-xr-x", note: "Illustrates a mode change; this simulator changes no file." },
  { command: "grep -i error app.log", output: "ERROR: service unavailable", note: "Illustrative matching line; the command is not run." },
] as const;

export function CommandTerminalSimulator() {
  const [index, setIndex] = useState(0);
  const item = terminalExamples[index];
  if (!item) return null;
  return (
    <section aria-label="Simulated Linux terminal" className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
      <h3 className="font-semibold">Simulated terminal · no commands execute</h3>
      <div className="my-3 flex flex-wrap gap-2">
        {terminalExamples.map((example, exampleIndex) => (
          <Button aria-pressed={index === exampleIndex} key={example.command} onClick={() => setIndex(exampleIndex)} variant={index === exampleIndex ? "primary" : "secondary"}>
            {example.command}
          </Button>
        ))}
      </div>
      <pre aria-live="polite" className="overflow-x-auto rounded-xl bg-surface-muted p-3 text-sm"><code>$ {item.command}{"\n"}{item.output}</code></pre>
      <p className="mt-2 text-sm text-muted">{item.note}</p>
    </section>
  );
}
