"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className = "" }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      aria-label="Toggle color theme"
      className={className}
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      size="sm"
      variant="secondary"
    >
      <span aria-hidden="true">◐</span>
      <span className="hidden sm:inline">Theme</span>
    </Button>
  );
}
