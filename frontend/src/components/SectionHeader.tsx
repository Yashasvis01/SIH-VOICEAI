interface SectionHeaderProps {
  index: string
  tag: string
  rightCode?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

/**
 * Architectural section header featuring hairline dividers and index metadata
 * inspired by precision dark-mode instrumentation interfaces.
 */
export function SectionHeader({
  index,
  tag,
  rightCode = 'VOXSHIELD AI',
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  return (
    <div className={align === 'center' ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      <div className="flex items-center justify-between gap-4 border-t border-slate-800/90 pt-3 mb-5 font-mono text-[11px] uppercase tracking-widest text-slate-400">
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5 text-cyan-400">
            <span className="w-1 h-1 rounded-full bg-cyan-400" />
            {index}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-slate-500" />
            ({tag})
          </span>
        </div>
        <span className="hidden sm:inline text-slate-500">{rightCode}</span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
