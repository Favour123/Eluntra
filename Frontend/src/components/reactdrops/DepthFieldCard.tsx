'use client';

import { useState, type MouseEvent, type ReactNode } from 'react';

interface DepthFieldCardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Glassmorphic DepthFieldCard with frosted translucent surface, specular top rim,
 * and pointer-tracking ocean-teal prism highlight across Light and Dark modes.
 */
export function DepthFieldCard({ children, className = '' }: DepthFieldCardProps) {
  const [coords, setCoords] = useState<{ x: number; y: number } | null>(null);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords(null)}
      className={`glass-prism relative overflow-hidden rounded-2xl border border-slate-200/80 transition-all duration-200 hover:border-[#088395]/55 dark:border-white/10 dark:hover:border-cyan-400/45 ${className}`}
    >
      {coords && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            background: `radial-gradient(300px circle at ${coords.x}px ${coords.y}px, rgba(14, 165, 183, 0.14), rgba(56, 189, 248, 0.04) 45%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
