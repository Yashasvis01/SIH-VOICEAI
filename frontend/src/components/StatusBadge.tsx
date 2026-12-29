import { ImplementationStatus, SecurityDecision } from '../types/voxshield'
import { DECISION_META } from '../data/mockScenarios'

export function ImplementationBadge({ status }: { status: ImplementationStatus }) {
  if (status === 'implemented') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium uppercase tracking-wider bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
        Implemented
      </span>
    )
  }
  if (status === 'demo-only') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium uppercase tracking-wider bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
        Demo Mode
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium uppercase tracking-wider bg-violet-500/10 text-violet-300 border border-violet-500/30">
      <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
      Planned
    </span>
  )
}

export function DecisionBadge({
  decision,
  size = 'sm',
}: {
  decision: SecurityDecision
  size?: 'sm' | 'lg'
}) {
  const meta = DECISION_META[decision]
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-mono font-semibold uppercase tracking-widest border ${meta.bgClass} ${meta.borderClass} ${meta.textClass} ${
        size === 'lg' ? 'px-4 py-1.5 text-sm' : 'px-2.5 py-0.5 text-[11px]'
      }`}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: meta.color }} />
      {meta.label}
    </span>
  )
}
