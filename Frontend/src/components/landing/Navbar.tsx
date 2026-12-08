'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Moon, Sun } from 'lucide-react';
import { ELUNTRA_LOGO_MARK } from '../../data/eluntraData';
import { SEO_TOOLS, SEO_TOOL_CATEGORIES, type SeoToolItem } from '../../data/seoTools';
import type { ThemeMode } from '../../hooks/useTheme';
import type { WorkspaceModuleId } from '../../types/eluntra';
import { AliveEyes } from './AliveEyes';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenWorkspace: (module?: WorkspaceModuleId) => void;
  onLaunchTool: (tool: SeoToolItem) => void;
}

const QUICK_TOOL_LINKS = [
  { href: '/compress-pdf', label: 'Compress PDF' },
  { href: '/merge-pdf', label: 'Merge PDF' },
  { href: '/compress-video', label: 'Compress Video' },
  { href: '/text-editor', label: 'Text Editor' },
] as const;

const SECTION_LINKS = [
  { id: 'modules', href: '/#modules', label: 'Studios' },
  { id: 'workflow', href: '/#workflow', label: 'How It Works' },
  { id: 'pricing', href: '/#pricing', label: 'Pricing' },
] as const;

export function Navbar({ theme, onToggleTheme, onOpenWorkspace, onLaunchTool }: NavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [mobileToolsExpanded, setMobileToolsExpanded] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [ctaHovered, setCtaHovered] = useState(false);
  const [sheenX, setSheenX] = useState<number | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const capsuleRef = useRef<HTMLDivElement>(null);

  // Close dropdown/drawer on outside click or Escape
  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setToolsOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Scroll morphing & live scroll-progress hairline
  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 24);
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(Math.max(y / maxScroll, 0), 1));
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Active section scroll-spy highlight
  useEffect(() => {
    const ids = ['tools', 'modules', 'workflow', 'pricing'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function handleCapsuleMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = capsuleRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSheenX(Math.min(Math.max(pct, 0), 100));
  }

  return (
    <header className="sticky top-2.5 z-40 px-2 transition-all duration-300 sm:top-3 sm:px-6">
      {/* Floating Rounded Glassmorphism Capsule */}
      <div
        ref={capsuleRef}
        onMouseMove={handleCapsuleMove}
        onMouseLeave={() => setSheenX(null)}
        className={`glass-nav-capsule relative mx-auto flex w-full max-w-[1200px] items-center justify-between gap-1 rounded-full border px-2 transition-all duration-300 ease-out sm:gap-3 sm:px-5 ${
          scrolled
            ? 'h-14 border-slate-300/80 dark:border-cyan-400/25'
            : 'h-15 border-slate-200/85 sm:h-16 dark:border-white/15'
        }`}
      >
        {/* Interactive pointer-tracked specular light sheen across glass rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
        >
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: sheenX !== null ? 1 : 0,
              background:
                sheenX !== null
                  ? `radial-gradient(240px circle at ${sheenX}% 50%, rgba(14, 165, 183, 0.16), transparent 72%)`
                  : undefined,
            }}
          />
          {/* Live Scroll-Progress Hairline along the bottom rim */}
          <div
            data-testid="nav-scroll-progress"
            data-progress={Math.round(scrollProgress * 100)}
            className="absolute right-6 bottom-0 left-6 h-[2px] origin-left rounded-full bg-gradient-to-r from-[#088395] via-cyan-400 to-sky-400 transition-transform duration-150 ease-out"
            style={{
              transform: `scaleX(${scrollProgress})`,
              opacity: scrollProgress > 0.01 ? 0.9 : 0,
            }}
          />
        </div>

        {/* Zone 1: Brand Wordmark with Spring Emblem Hover */}
        <Link
          href="/"
          className="group relative z-10 flex min-w-0 items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full py-1 pr-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-2.5 sm:pr-2"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-xs ring-1 ring-slate-200/80 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-105 dark:ring-white/20 sm:h-9 sm:w-9">
            <img
              src={ELUNTRA_LOGO_MARK}
              alt="Eluntra logo mark"
              referrerPolicy="no-referrer"
              className="h-7 w-7 scale-135 object-contain mix-blend-multiply sm:h-9 sm:w-9"
            />
          </span>
          <span className="font-display text-[13px] font-bold tracking-[0.08em] text-[#0A2239] transition-colors group-hover:text-[#088395] dark:text-white dark:group-hover:text-cyan-300 sm:text-lg sm:tracking-[0.15em]">
            ELUNTRA
          </span>
        </Link>

        {/* Zone 2: Direct Tool Links + Categorized All Tools Mega-Menu */}
        <nav
          aria-label="Primary"
          className="relative z-10 hidden items-center gap-1 text-sm font-medium text-slate-600 lg:flex dark:text-slate-300"
        >
          {QUICK_TOOL_LINKS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`kinetic-roll rounded-full px-3 py-1.5 whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'bg-[#088395]/12 text-[#088395] font-semibold dark:bg-cyan-400/15 dark:text-cyan-300'
                    : 'text-slate-600 hover:bg-slate-900/5 hover:text-[#0A2239] dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'
                }`}
              >
                <span className="relative inline-block h-[1.35em] overflow-hidden align-top">
                  <span className="kinetic-roll-inner">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="kinetic-roll-inner text-[#088395] dark:text-cyan-300"
                  >
                    {item.label}
                  </span>
                </span>
              </Link>
            );
          })}

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={toolsOpen}
              aria-haspopup="true"
              onClick={() => setToolsOpen((prev) => !prev)}
              className={`kinetic-roll inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                toolsOpen || activeSection === 'tools'
                  ? 'bg-[#0A2239]/8 text-[#0A2239] dark:bg-white/12 dark:text-white'
                  : 'text-slate-600 hover:bg-slate-900/5 hover:text-[#0A2239] dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'
              }`}
            >
              <span className="relative inline-block h-[1.35em] overflow-hidden align-top">
                <span className="kinetic-roll-inner">All Tools</span>
                <span
                  aria-hidden="true"
                  className="kinetic-roll-inner text-[#088395] dark:text-cyan-300"
                >
                  All Tools
                </span>
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  toolsOpen ? 'rotate-180 text-[#088395] dark:text-cyan-400' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {toolsOpen && (
              <div
                role="region"
                aria-label="All file and media tools"
                className="glass-prism animate-dropdown-in absolute top-full left-1/2 z-50 mt-4 w-[780px] max-w-[92vw] -translate-x-1/2 rounded-3xl border border-slate-200/90 p-6 shadow-2xl dark:border-white/15"
              >
                <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
                  {SEO_TOOL_CATEGORIES.map((category) => (
                    <div key={category}>
                      <p className="text-[11px] font-bold tracking-[0.12em] text-[#088395] uppercase dark:text-cyan-400">
                        {category}
                      </p>
                      <ul className="mt-3 space-y-2">
                        {SEO_TOOLS.filter((t) => t.category === category).map((tool) => {
                          const isCurrent = tool.href && pathname === tool.href;
                          return (
                            <li key={tool.id}>
                              <button
                                type="button"
                                onClick={() => {
                                  setToolsOpen(false);
                                  onLaunchTool(tool);
                                }}
                                className={`group/tool flex w-full items-center justify-between gap-1 text-left text-xs font-medium transition-colors cursor-pointer ${
                                  isCurrent
                                    ? 'font-semibold text-[#088395] dark:text-cyan-300'
                                    : 'text-slate-700 hover:text-[#088395] dark:text-slate-200 dark:hover:text-cyan-300'
                                }`}
                              >
                                <span className="flex items-center gap-1.5">
                                  <span>{tool.label}</span>
                                  {tool.href && (
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" title="Live playground" />
                                  )}
                                </span>
                                <ArrowUpRight
                                  className="h-3 w-3 shrink-0 -translate-x-1 opacity-0 transition-all duration-150 group-hover/tool:translate-x-0 group-hover/tool:opacity-100"
                                  aria-hidden="true"
                                />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-4 text-xs dark:border-white/10">
                  <span className="text-slate-500 dark:text-slate-400">
                    Green dot = live instant browser playground · no sign-up required.
                  </span>
                  <Link
                    href="/#tools"
                    onClick={() => setToolsOpen(false)}
                    className="font-semibold text-[#0A2239] hover:text-[#088395] dark:text-white dark:hover:text-cyan-300"
                  >
                    Browse all tools →
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            href="/#pricing"
            className={`kinetic-roll rounded-full px-3 py-1.5 whitespace-nowrap shrink-0 transition-all duration-200 ${
              activeSection === 'pricing'
                ? 'bg-[#0A2239]/8 text-[#0A2239] dark:bg-white/12 dark:text-white'
                : 'text-slate-600 hover:bg-slate-900/5 hover:text-[#0A2239] dark:text-slate-300 dark:hover:bg-white/8 dark:hover:text-white'
            }`}
          >
            <span className="relative inline-block h-[1.35em] overflow-hidden align-top">
              <span className="kinetic-roll-inner">Pricing</span>
              <span
                aria-hidden="true"
                className="kinetic-roll-inner text-[#088395] dark:text-cyan-300"
              >
                Pricing
              </span>
            </span>
          </Link>
        </nav>

        {/* Zone 3: Animated Theme Toggle + Alive Eye-Tracking Pill CTA + Morphing Hamburger */}
        <div className="relative z-10 flex items-center gap-1 shrink-0 sm:gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="group inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200/90 bg-white/75 text-slate-700 backdrop-blur-md transition-all duration-300 hover:border-[#088395] hover:text-[#0A2239] active:scale-95 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-400/60 dark:hover:text-white cursor-pointer sm:h-10 sm:w-10"
          >
            <span className="transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-45">
              {theme === 'dark' ? (
                <Sun className="h-3.5 w-3.5 text-amber-300 sm:h-4 sm:w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              )}
            </span>
          </button>

          {/* Alive Eye-Tracking Rounded Pill CTA (inspired by Stackgate capsule button) */}
          <button
            type="button"
            onClick={() => onOpenWorkspace('overview')}
            onMouseEnter={() => setCtaHovered(true)}
            onMouseLeave={() => setCtaHovered(false)}
            className="kinetic-roll group/cta relative inline-flex items-center gap-1 overflow-hidden rounded-full border border-[#0A2239]/20 bg-[#0A2239] px-2 py-1.5 text-[11px] font-semibold text-white shadow-[0_8px_22px_-8px_rgba(10,34,57,0.5)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-[#0D2C49] hover:shadow-[0_12px_28px_-6px_rgba(8,131,149,0.45)] active:translate-y-0 dark:border-white/25 dark:bg-white/[0.08] dark:text-white dark:backdrop-blur-md dark:hover:border-cyan-300/65 dark:hover:bg-white/[0.14] whitespace-nowrap shrink-0 cursor-pointer sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm"
          >
            {/* Periodic specular light sheen sweep */}
            <span
              aria-hidden="true"
              className="animate-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            />
            <AliveEyes excited={ctaHovered} />
            <span className="relative inline-block h-[1.35em] overflow-hidden align-top">
              <span className="kinetic-roll-inner">
                <span className="sm:hidden">Start</span>
                <span className="hidden sm:inline">Launch Workspace</span>
              </span>
              <span
                aria-hidden="true"
                className="kinetic-roll-inner text-cyan-300"
              >
                <span className="sm:hidden">Start</span>
                <span className="hidden sm:inline">Launch Workspace</span>
              </span>
            </span>
          </button>

          {/* Animated Morphing 3-Bar Hamburger Button (Mobile & Tablet) */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 flex-col items-center justify-center gap-[4px] rounded-full border border-slate-200/90 bg-white/75 text-[#0A2239] backdrop-blur-md transition-colors hover:border-[#088395] lg:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-white cursor-pointer sm:h-10 sm:w-10 sm:gap-[4.5px]"
          >
            <span
              className={`block h-[1.8px] w-3.5 rounded-full bg-current transition-all duration-300 ease-out sm:w-4 ${
                mobileMenuOpen ? 'translate-y-[5.8px] rotate-45 sm:translate-y-[6.3px]' : ''
              }`}
            />
            <span
              className={`block h-[1.8px] w-3.5 rounded-full bg-current transition-all duration-200 sm:w-4 ${
                mobileMenuOpen ? 'scale-x-0 opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-[1.8px] w-3.5 rounded-full bg-current transition-all duration-300 ease-out sm:w-4 ${
                mobileMenuOpen ? '-translate-y-[5.8px] -rotate-45 sm:-translate-y-[6.3px]' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Floating Mobile & Tablet Glass Drawer */}
      {mobileMenuOpen && (
        <div className="glass-prism animate-dropdown-in mx-auto mt-2.5 max-h-[78vh] max-w-[1200px] overflow-y-auto rounded-3xl border border-slate-200/90 px-4 py-5 shadow-2xl lg:hidden sm:px-5 dark:border-white/15">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3">
            <div>
              <button
                type="button"
                aria-expanded={mobileToolsExpanded}
                onClick={() => setMobileToolsExpanded((prev) => !prev)}
                className="flex w-full items-center justify-between py-2 text-base font-semibold text-[#0A2239] dark:text-white cursor-pointer"
              >
                <span>Tools</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileToolsExpanded ? 'rotate-180 text-[#088395] dark:text-cyan-400' : ''
                  }`}
                />
              </button>

              {mobileToolsExpanded && (
                <div className="mt-1 space-y-4 border-t border-slate-200/70 pt-3 pb-2 dark:border-white/10">
                  {SEO_TOOL_CATEGORIES.map((category) => (
                    <div key={category}>
                      <p className="text-xs font-semibold text-[#088395] dark:text-cyan-400">
                        {category}
                      </p>
                      <div className="mt-1.5 grid grid-cols-2 gap-x-3 gap-y-2">
                        {SEO_TOOLS.filter((t) => t.category === category).map((tool) => (
                          <button
                            key={tool.id}
                            type="button"
                            onClick={() => {
                              setMobileMenuOpen(false);
                              onLaunchTool(tool);
                            }}
                            className="text-left text-xs font-medium text-slate-700 hover:text-[#088395] dark:text-slate-300 dark:hover:text-cyan-300 cursor-pointer"
                          >
                            {tool.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {SECTION_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-base font-medium text-slate-700 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWorkspace('overview');
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#0A2239] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#088395] dark:bg-cyan-400 dark:text-[#050C16] cursor-pointer"
            >
              <AliveEyes />
              <span>Launch Workspace</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
