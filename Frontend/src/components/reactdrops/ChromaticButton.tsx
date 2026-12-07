'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ChromaticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: 'primary' | 'teal';
}

/**
 * ReactDrops-inspired tactile button with directional glass-edge sheen and crisp hover settle.
 */
export function ChromaticButton({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ChromaticButtonProps) {
  const baseSurface =
    variant === 'teal'
      ? 'bg-[#088395] hover:bg-[#0A2239] text-white border-cyan-300/30'
      : 'bg-[#0A2239] hover:bg-[#0D2E4C] text-white border-cyan-400/25';

  return (
    <button
      {...props}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg border px-5 py-2.5 text-sm font-semibold transition-all duration-150 ease-out active:scale-[0.985] whitespace-nowrap shrink-0 cursor-pointer ${baseSurface} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-60 transition-opacity duration-150 group-hover:opacity-100"
      />
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}
