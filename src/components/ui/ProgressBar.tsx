interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  label?: string;
  showText?: boolean;
  height?: string;
}

export function ProgressBar({ value, max, color = '#c0392b', label, showText = true, height = 'h-3' }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(1, value / Math.max(1, max))) * 100;
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs text-jjk-gray mb-1">
          <span>{label}</span>
          {showText && <span style={{ color }}>{Math.floor(value)}/{max}</span>}
        </div>
      )}
      <div className={`w-full ${height} rounded-full bg-jjk-border overflow-hidden`}>
        <div
          className="hp-bar-fill h-full rounded-full"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}
