export function VoxShieldLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-500/20 via-blue-500/15 to-violet-500/20 border border-cyan-400/35 shadow-[0_0_16px_rgba(34,211,238,0.18)]">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-300" fill="none" aria-hidden="true">
          <path
            d="M12 2.5L4.5 5.6V11.3C4.5 16.05 7.7 20.38 12 21.75C16.3 20.38 19.5 16.05 19.5 11.3V5.6L12 2.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.2 12H9.8L11 8.8L13 15.2L14.2 12H15.8"
            stroke="#60A5FA"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-sm sm:text-base font-bold tracking-[0.06em] text-white uppercase">
          Vox<span className="text-cyan-400">Shield</span>{' '}
          <span className="font-light text-slate-300">AI</span>
        </span>
        {!compact && (
          <span className="mt-0.5 text-[9px] font-mono tracking-[0.2em] text-slate-400 uppercase">
            Team Alphax
          </span>
        )}
      </span>
    </span>
  )
}
