type ProgressBarProps = {
  value: number;
  max?: number;
  label: string;
  showValue?: boolean;
};

export function ProgressBar({ value, max = 100, label, showValue = false }: ProgressBarProps) {
  const safeMax = max > 0 ? max : 100;
  const percent = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="font-medium">{label}</span>
        {showValue ? <span className="text-muted">{Math.round(percent)}%</span> : null}
      </div>
      <div
        aria-label={label}
        aria-valuemax={safeMax}
        aria-valuemin={0}
        aria-valuenow={Math.min(safeMax, Math.max(0, value))}
        className="h-2.5 overflow-hidden rounded-full bg-surface-muted"
        role="progressbar"
      >
        <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
