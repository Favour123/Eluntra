'use client';

import { useEffect, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ELUNTRA_LOGO_MARK } from '../../data/eluntraData';
import { SEO_TOOLS, SEO_TOOL_CATEGORIES, type SeoToolItem } from '../../data/seoTools';
import type { WorkspaceModuleId } from '../../types/eluntra';

interface FooterProps {
  onLaunchTool: (tool: SeoToolItem) => void;
  onOpenWorkspace: (module?: WorkspaceModuleId) => void;
}

const TOP_NAV_LINKS = [
  { label: 'Popular Tools', href: '/#tools' },
  { label: 'Studios', href: '/#modules' },
  { label: 'How It Works', href: '/#workflow' },
  { label: 'Pricing', href: '/#pricing' },
  { label: 'Contact', href: '/contact' },
];

const WORDMARK_LETTERS = 'Eluntra'.split('');

function KineticText({ label, accentClass = 'text-cyan-300' }: { label: string; accentClass?: string }) {
  return (
    <span className="kinetic-roll">
      <span className="kinetic-roll-inner relative block">
        <span className="block">{label}</span>
        <span aria-hidden="true" className={`absolute top-full left-0 block ${accentClass}`}>
          {label}
        </span>
      </span>
    </span>
  );
}

export function Footer({ onLaunchTool, onOpenWorkspace }: FooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [glowPos, setGlowPos] = useState<{ x: number; active: boolean }>({
    x: 50,
    active: false,
  });

  useEffect(() => {
    const el = footerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function handleWordmarkMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(12, Math.min(88, ((e.clientX - rect.left) / rect.width) * 100));
    setGlowPos({ x: xPct, active: true });
  }

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden border-t border-white/15 bg-[#040A14] text-slate-200 dark:bg-[#02050B]"
    >
      {/* Row 1: Full-width Stackgate-inspired horizontal top nav + right kinetic CTA */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/15 px-6 py-5 md:flex-row md:items-center md:px-10">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
          <a href="/" className="mr-2 inline-flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5">
              <img
                src={ELUNTRA_LOGO_MARK}
                alt="Eluntra emblem"
                referrerPolicy="no-referrer"
                className="h-6 w-6 scale-125 object-contain"
              />
            </span>
            <span className="font-display text-xs font-bold tracking-[0.18em] text-white uppercase">
              ELUNTRA
            </span>
          </a>

          <nav aria-label="Footer quick links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {TOP_NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="kinetic-underline py-1 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                <KineticText label={link.label} />
              </a>
            ))}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => onOpenWorkspace('overview')}
          className="kinetic-underline inline-flex w-fit items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-white backdrop-blur-md transition-all hover:border-cyan-400/50 hover:bg-white/[0.09] cursor-pointer"
        >
          <KineticText label="Launch Workspace" />
          <ArrowUpRight className="h-4 w-4 text-cyan-300" aria-hidden="true" />
        </button>
      </div>

      {/* Row 2: Full-bleed 5-column grid with Stackgate vertical hairline dividers mirroring EVERY Homepage SEO Tool */}
      <div className="grid grid-cols-1 divide-y divide-white/10 border-b border-white/15 md:grid-cols-2 md:divide-y-0 md:divide-x lg:grid-cols-5">
        {SEO_TOOL_CATEGORIES.map((category, colIdx) => (
          <div
            key={category}
            className="flex flex-col space-y-3 p-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-8 md:p-10"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? 'translateY(0px)' : 'translateY(18px)',
              transitionDelay: `${colIdx * 70}ms`,
            }}
          >
            <h4 className="font-display text-[11px] font-bold tracking-[0.18em] text-cyan-300 uppercase">
              {category}
            </h4>
            <ul className="space-y-2.5 text-sm text-white/80">
              {SEO_TOOLS.filter((tool) => tool.category === category).map((tool) => (
                <li key={tool.id}>
                  <a
                    href={tool.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onLaunchTool(tool);
                    }}
                    className="inline-block transition-colors hover:text-white"
                  >
                    <KineticText label={tool.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Row 3: Monumental Edge-to-Edge Animated Eluntra® Stage matching the Stackgate screenshot */}
      <div
        onMouseMove={handleWordmarkMove}
        onMouseLeave={() => setGlowPos((prev) => ({ ...prev, active: false }))}
        className="group relative flex w-full items-end justify-center overflow-hidden border-b border-white/15 bg-[#02050A] pt-16 sm:pt-24 md:pt-28 lg:pt-32"
      >
        {/* Subtle SupportIQ dot-grid texture inside the obsidian stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.16) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />

        {/* Continuous ambient breathing radial glow behind Eluntra (exact screenshot glow adapted to Eluntra ocean-teal) */}
        <div
          aria-hidden="true"
          className="animate-eluntra-glow pointer-events-none absolute -bottom-24 left-1/2 h-72 w-[62vw] rounded-full bg-gradient-to-t from-[#088395]/75 via-[#0EA5B7]/35 to-transparent blur-3xl transition-all duration-500 group-hover:opacity-85"
        />

        {/* Pointer-tracked glassmorphism prism refraction spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 h-80 w-[44vw] -translate-x-1/2 rounded-full bg-gradient-to-t from-cyan-400/55 via-[#088395]/30 to-transparent blur-3xl transition-opacity duration-500"
          style={{
            left: `${glowPos.x}%`,
            opacity: glowPos.active ? 0.8 : 0,
          }}
        />

        {/* Monumental edge-to-edge Eluntra® display wordmark kissing/clipping the bottom hairline */}
        <div className="relative z-10 flex w-full items-baseline justify-center px-3 sm:px-6">
          <div
            className="relative inline-flex items-baseline font-display font-black tracking-[-0.045em] text-white select-none leading-[0.74] translate-y-[10%]"
            style={{ fontSize: 'clamp(3.6rem, 20.5vw, 22rem)' }}
            aria-label="Eluntra"
          >
            {WORDMARK_LETTERS.map((letter, idx) => (
              <span
                key={`${letter}-${idx}`}
                className="inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                style={{
                  opacity: revealed ? 1 : 0,
                  transform: revealed ? 'translateY(0%)' : 'translateY(88%)',
                  transitionDelay: `${idx * 55}ms`,
                }}
              >
                <span className="inline-block cursor-default transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-3 hover:text-cyan-200">
                  {letter}
                </span>
              </span>
            ))}

            <span
              className="ml-1 self-start font-normal text-white/90 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-cyan-300"
              style={{
                fontSize: 'clamp(1.25rem, 3.6vw, 3.5rem)',
                lineHeight: 1,
                marginTop: '0.06em',
                opacity: revealed ? 1 : 0,
                transform: revealed ? 'scale(1)' : 'scale(0.65)',
                transitionDelay: '420ms',
              }}
            >
              ®
            </span>
          </div>
        </div>
      </div>

      {/* Row 4: Crisp Stackgate-inspired bottom copyright & attribution bar */}
      <div className="flex flex-col items-center justify-between gap-3 bg-[#02050A] px-4 py-6 text-center font-mono text-[10px] tracking-[0.14em] text-white/55 uppercase sm:px-6 sm:text-[11px] sm:tracking-[0.18em] md:flex-row md:px-10 md:text-left">
        <span>© ELUNTRA | {new Date().getFullYear()}</span>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link href="/compare/eluntra-vs-ilovepdf" className="transition-colors hover:text-cyan-300">
            Eluntra vs iLovePDF
          </Link>
          <Link href="/compare/eluntra-vs-freeconvert" className="transition-colors hover:text-cyan-300">
            Eluntra vs FreeConvert
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-cyan-300">
            Privacy Policy
          </Link>
          <Link href="/terms" className="transition-colors hover:text-cyan-300">
            Terms of Service
          </Link>
          <span className="hidden sm:inline text-white/25">|</span>
          <span>PDF · IMAGE · VIDEO · AUDIO · PRESENTATIONS</span>
        </div>
      </div>
    </footer>
  );
}
