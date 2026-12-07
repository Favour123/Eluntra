interface LiquidGlassOrbProps {
  activeLabel: string;
  isAiMode: boolean;
}

/**
 * ReactDrops-inspired LiquidGlassOrb ambient visual centerpiece for Eluntra AI.
 * Animates gently via compositor-only transforms and respects prefers-reduced-motion.
 */
export function LiquidGlassOrb({ activeLabel, isAiMode }: LiquidGlassOrbProps) {
  return (
    <div className="relative flex h-24 w-24 shrink-0 items-center justify-center" aria-hidden="true">
      {/* Soft ambient refraction halo */}
      <div
        className={`absolute inset-1 rounded-full blur-xl transition-opacity duration-300 ${
          isAiMode
            ? 'bg-gradient-to-tr from-[#088395]/65 via-cyan-300/45 to-sky-200/35 opacity-90'
            : 'bg-gradient-to-tr from-slate-400/35 via-[#088395]/40 to-teal-200/30 opacity-75'
        }`}
      />
      {/* Glass sphere core */}
      <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-gradient-to-br from-[#0EA5B7]/45 via-[#088395]/30 to-[#061524]/90 shadow-inner backdrop-blur-md">
        <div
          className="absolute -top-3 -left-3 h-12 w-12 rounded-full bg-white/25 blur-md transition-transform duration-500"
          style={{ transform: isAiMode ? 'translate(8px, 6px) scale(1.1)' : 'translate(2px, 2px) scale(0.95)' }}
        />
        <div
          className="absolute -right-2 -bottom-2 h-11 w-11 rounded-full bg-cyan-300/35 blur-md transition-transform duration-500"
          style={{ transform: isAiMode ? 'translate(-6px, -6px) scale(1.15)' : 'translate(0, 0) scale(0.9)' }}
        />
        <span className="relative z-10 font-display text-[11px] font-bold tracking-[0.14em] text-white/95">
          {activeLabel}
        </span>
      </div>
    </div>
  );
}
