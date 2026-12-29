import { motion } from 'framer-motion'

interface ScoreGaugeProps {
  label: string
  sublabel?: string
  value: number | null // 0-100, or null if unavailable
  color?: string
  size?: number
  invertHint?: string
}

export function ScoreGauge({
  label,
  sublabel,
  value,
  color = '#22D3EE',
  size = 128,
}: ScoreGaugeProps) {
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const safeVal = value === null ? 0 : Math.max(0, Math.min(100, value))
  const offset = circumference - (safeVal / 100) * circumference

  return (
    <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(148, 163, 184, 0.14)"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {value !== null && (
            <motion.circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ filter: `drop-shadow(0 0 6px ${color}66)` }}
            />
          )}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-2xl font-bold tracking-tight text-white tabular-nums">
            {value === null ? 'N/A' : `${Math.round(value)}`}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
            {value === null ? 'No ref' : '/ 100'}
          </span>
        </div>
      </div>
      <div className="mt-3 text-center">
        <p className="text-xs font-semibold text-slate-200 tracking-wide">{label}</p>
        {sublabel && <p className="text-[11px] text-slate-400 mt-0.5">{sublabel}</p>}
      </div>
    </div>
  )
}
