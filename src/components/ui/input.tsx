import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className = "", ...props }: InputProps) {
  return (
    <input
      className={`min-h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-foreground placeholder:text-muted focus-visible:border-accent ${className}`}
      {...props}
    />
  );
}
