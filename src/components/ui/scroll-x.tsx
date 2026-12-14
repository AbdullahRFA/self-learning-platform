import type { HTMLAttributes, ReactNode } from "react";

type ScrollXProps = Omit<HTMLAttributes<HTMLDivElement>, "children"> & {
  children: ReactNode;
  label: string;
};

export function ScrollX({ children, label, className = "", ...props }: ScrollXProps) {
  return (
    <div
      aria-label={label}
      className={`max-w-full overflow-x-auto overscroll-x-contain rounded-lg focus-visible:outline-offset-2 ${className}`}
      role="region"
      tabIndex={0}
      {...props}
    >
      {children}
    </div>
  );
}
