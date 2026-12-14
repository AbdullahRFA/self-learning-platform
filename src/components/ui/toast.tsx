import type { HTMLAttributes, ReactNode } from "react";

type ToastProps = HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "success" | "error";
  title: string;
  children?: ReactNode;
};

const variants = {
  default: "border-border",
  success: "border-[var(--success)]",
  error: "border-[var(--danger)]",
};

export function Toast({
  variant = "default",
  title,
  children,
  className = "",
  ...props
}: ToastProps) {
  return (
    <div
      aria-live={variant === "error" ? "assertive" : "polite"}
      className={`rounded-xl border bg-surface px-4 py-3 shadow-md ${variants[variant]} ${className}`}
      role={variant === "error" ? "alert" : "status"}
      {...props}
    >
      <p className="font-semibold">{title}</p>
      {children ? <div className="mt-1 text-sm text-muted">{children}</div> : null}
    </div>
  );
}
