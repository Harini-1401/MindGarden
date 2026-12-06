interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  label?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function ProgressBar({
  value,
  max,
  color = '#5a9e5a',
  label,
  showText = true,
  size = 'md',
}: ProgressBarProps) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  const heights = { sm: 'h-2', md: 'h-3', lg: 'h-4' };

  return (
    <div className="w-full">
      {(label || showText) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-xs font-semibold text-gray-600">{label}</span>}
          {showText && <span className="text-xs font-bold text-gray-500">{value}/{max}</span>}
        </div>
      )}
      <div className={`w-full bg-gray-200 rounded-full overflow-hidden ${heights[size]}`}>
        <div
          className={`${heights[size]} rounded-full transition-all duration-700`}
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}bb, ${color})`,
          }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label}
        />
      </div>
    </div>
  );
}
