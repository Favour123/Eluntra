'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { SEO_TOOLS, SEO_TOOL_CATEGORIES, type SeoToolItem } from '../../data/seoTools';
import { DepthFieldCard } from '../reactdrops/DepthFieldCard';
import { ScrollReveal } from './ScrollReveal';

interface ToolsDirectoryProps {
  onLaunchTool: (tool: SeoToolItem) => void;
}

type ToolFilter = 'All Tools' | SeoToolItem['category'];

const FILTER_TABS: Array<{ value: ToolFilter; label: string }> = [
  { value: 'All Tools', label: 'All Tools' },
  { value: 'PDF Tools', label: 'PDF' },
  { value: 'Image Tools', label: 'Image' },
  { value: 'Video Tools', label: 'Video' },
  { value: 'Audio Tools', label: 'Audio' },
  { value: 'Presentations & Design', label: 'Slides & Design' },
];

export function ToolsDirectory({ onLaunchTool }: ToolsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<ToolFilter>('All Tools');

  const visibleTools =
    activeFilter === 'All Tools'
      ? SEO_TOOLS
      : SEO_TOOLS.filter((tool) => tool.category === activeFilter);

  return (
    <section
      id="tools"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-[#F7FAFC] py-20 transition-colors dark:border-white/10 dark:bg-[#07101E] lg:py-24"
    >
      {/* Subtle drifting ambient glow behind glass cards */}
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute top-10 right-1/4 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl dark:bg-cyan-500/10"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#088395] dark:text-cyan-400">
              01. Popular Tools
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Every everyday PDF, image, video, and slide tool{' '}
              <span className="text-slate-400 dark:text-slate-500">in one place.</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Jump straight to the exact task you need—from converting images to PDF and merging
              documents to shrinking heavy videos and turning Word files into PowerPoint decks.
            </p>
          </div>

          {/* Single-row glassmorphic category filter */}
          <div
            role="tablist"
            aria-label="Filter everyday tools by category"
            className="inline-flex max-w-full shrink-0 flex-wrap items-center gap-1 rounded-xl border border-slate-200/80 bg-white/70 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:flex-nowrap"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={activeFilter === tab.value}
                onClick={() => setActiveFilter(tab.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeFilter === tab.value
                    ? 'bg-[#0A2239] text-white shadow-xs dark:bg-cyan-400 dark:text-[#050C16]'
                    : 'text-slate-600 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Clean Glassmorphic SEO Tool Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTools.map((tool, index) => (
            <ScrollReveal key={tool.id} delay={(index % 4) * 55} y={18}>
              <DepthFieldCard className="h-full">
                <button
                  type="button"
                  onClick={() => onLaunchTool(tool)}
                  className="group/card flex h-full w-full flex-col justify-between p-5 text-left cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {tool.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-base font-bold text-[#0A2239] transition-colors group-hover/card:text-[#088395] dark:text-white dark:group-hover/card:text-cyan-300">
                      {tool.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {tool.shortDesc}
                    </p>
                  </div>

                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#088395] dark:text-cyan-400">
                    Open Tool
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover/card:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </button>
              </DepthFieldCard>
            </ScrollReveal>
          ))}
        </div>

        {/* Clean crawlable summary line */}
        <p className="mt-8 text-xs text-slate-500 dark:text-slate-400">
          Categories: {SEO_TOOL_CATEGORIES.join(' · ')} — click any tool to start immediately.
        </p>
      </div>
    </section>
  );
}
