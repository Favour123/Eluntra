'use client';

import { useEffect, useRef, useState } from 'react';
import { computeEyeOffset } from '../../lib/eluntraLogic';

interface AliveEyesProps {
  excited?: boolean;
  className?: string;
}

/**
 * Interactive live-tracking cartoon/editorial eyes inspired by the floating
 * Stackgate CTA pill. Tracks cursor coordinates smoothly in real time, blinks
 * organically, and performs subtle curious idle glances when the pointer rests.
 */
export function AliveEyes({ excited = false, className = '' }: AliveEyesProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0.8, y: 0.3 });
  const lastMoveRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    function handleMouseMove(event: MouseEvent) {
      lastMoveRef.current = Date.now();
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width / 2;
        const eyeCenterY = rect.top + rect.height / 2;
        const next = computeEyeOffset(event.clientX, event.clientY, eyeCenterX, eyeCenterY, 3.1);
        setOffset(next);
      });
    }

    // Subtle curious idle glance when user hasn't moved the pointer for 3.2s
    const idleTimer = window.setInterval(() => {
      if (Date.now() - lastMoveRef.current < 3200) return;
      const idleGlances = [
        { x: 1.8, y: 0.4 },
        { x: -1.6, y: 0.5 },
        { x: 0.6, y: -1.1 },
        { x: 1.4, y: 1.2 },
      ];
      const pick = idleGlances[Math.floor(Date.now() / 2800) % idleGlances.length];
      setOffset(pick);
    }, 2800);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.clearInterval(idleTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const pupilRadius = excited ? 3.55 : 3.05;

  return (
    <span
      ref={containerRef}
      data-testid="alive-eyes"
      data-pupil-offset={`${offset.x},${offset.y}`}
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center gap-[3px] select-none ${className}`}
    >
      {[0, 1].map((eyeIndex) => (
        <svg
          key={eyeIndex}
          width="15"
          height="17"
          viewBox="0 0 16 18"
          className="overflow-visible"
        >
          <g className="animate-eyelid-blink">
            {/* Crisp oval white sclera */}
            <ellipse
              cx="8"
              cy="9"
              rx="6.9"
              ry="8.1"
              className="fill-white stroke-slate-900/20 dark:stroke-white/25"
              strokeWidth="0.9"
            />
            {/* Tracking pupil + cyan catchlight */}
            <g
              style={{
                transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
                transition: 'transform 110ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              <circle
                cx="8"
                cy="9.2"
                r={pupilRadius}
                className="fill-[#050C16] transition-all duration-150"
              />
              {/* Tiny bright specular glint */}
              <circle
                cx={8 + 1.15}
                cy={9.2 - 1.2}
                r={excited ? 1.15 : 0.95}
                className={excited ? 'fill-cyan-300' : 'fill-white'}
              />
            </g>
          </g>
        </svg>
      ))}
    </span>
  );
}
