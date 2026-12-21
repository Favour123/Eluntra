'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  /** Scroll distance in pixels before the button appears. */
  showAfter?: number;
}

export function BackToTopButton({ showAfter = 480 }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY >= showAfter);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [showAfter]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`fixed right-5 bottom-20 z-40 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:right-6 sm:bottom-22 ${
        visible
          ? 'translate-y-0 scale-100 opacity-100 pointer-events-auto'
          : 'translate-y-4 scale-95 opacity-0 pointer-events-none'
      }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        tabIndex={visible ? 0 : -1}
        className="kinetic-roll group/top relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-[#0A2239]/20 bg-[#0A2239] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase shadow-[0_10px_28px_-8px_rgba(10,34,57,0.55)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-[#0D2C49] hover:shadow-[0_14px_32px_-6px_rgba(8,131,149,0.5)] active:translate-y-0 dark:border-white/25 dark:bg-[#0A1525]/85 dark:text-white dark:backdrop-blur-md dark:hover:border-cyan-300/65 dark:hover:bg-[#11223A]/90 cursor-pointer"
      >
        {/* Periodic specular light sheen sweep matching Launch Workspace */}
        <span
          aria-hidden="true"
          className="animate-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
        />

        {/* Kinetic double-layer vertical text roll */}
        <span className="relative inline-block h-[1.35em] overflow-hidden align-top">
          <span className="kinetic-roll-inner">Top</span>
          <span aria-hidden="true" className="kinetic-roll-inner text-cyan-300">
            Top
          </span>
        </span>

        <ArrowUp
          className="relative z-10 h-3.5 w-3.5 text-cyan-300 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/top:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
