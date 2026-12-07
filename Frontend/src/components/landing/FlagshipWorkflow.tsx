'use client';

import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CUSTOMER_OUTCOMES } from '../../data/eluntraData';
import type { WorkspaceModuleId } from '../../types/eluntra';
import { FanGallery, type FanGalleryItem } from '../fan-gallery';
import { ScrollReveal } from './ScrollReveal';

const TEAM_SAVINGS_CARD_ITEMS: FanGalleryItem[] = CUSTOMER_OUTCOMES.map((item, idx) => ({
  alt: `${item.metric} — ${item.context} (${item.author}, ${item.organisation})`,
  content: (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[inherit] border border-slate-200/90 bg-white/95 p-[8cqw] text-left dark:border-white/15 dark:bg-[#0B172A]/95">
      {/* Subtle architectural top accent bar & ambient prism highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#0A2239] via-[#088395] to-cyan-400 dark:from-cyan-500 dark:via-teal-400 dark:to-sky-400"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#088395]/10 blur-2xl dark:bg-cyan-400/12"
      />

      <div className="relative z-10">
        <p className="font-mono text-[3.5cqw] font-medium tracking-wider text-slate-400 tabular-nums dark:text-slate-500">
          0{idx + 1} / 0{CUSTOMER_OUTCOMES.length}
        </p>
        <p className="mt-[2.5cqw] font-mono text-[8.4cqw] font-bold leading-[1.1] tracking-tight text-[#0A2239] tabular-nums dark:text-white">
          {item.metric}
        </p>
        <p className="mt-[2.2cqw] text-[4.1cqw] font-semibold leading-snug text-[#088395] dark:text-cyan-400">
          {item.context}
        </p>
        <blockquote className="mt-[4.8cqw] text-[4.35cqw] leading-[1.52] text-slate-600 dark:text-slate-300">
          “{item.quote}”
        </blockquote>
      </div>

      <div className="relative z-10 mt-[4cqw] border-t border-slate-200/80 pt-[3.4cqw] text-[3.7cqw] leading-[1.42] text-slate-500 dark:border-white/10 dark:text-slate-400">
        <span className="font-semibold text-[#0A2239] dark:text-white">{item.author}</span>{' '}
        <span aria-hidden="true">·</span> {item.role}, {item.organisation}
      </div>
    </div>
  ),
}));

interface FlagshipWorkflowProps {
  onOpenWorkspace: (module?: WorkspaceModuleId) => void;
}

const SIMPLE_WORKFLOW_STEPS = [
  {
    id: 'w-1',
    number: '01',
    title: 'Upload Your File or Notes',
    subtitle: 'Word, PDF, images, or video',
    summary:
      'Drop in a Word document, PDF report, images, or video clip—or paste your notes directly into the workspace. Eluntra detects your file format automatically.',
    highlights: ['Supports DOCX, PDF, JPG, PNG, WebP, and MP4', 'Private encrypted upload'],
    percent: 25,
  },
  {
    id: 'w-2',
    number: '02',
    title: 'Pick Your Tool or Brand Style',
    subtitle: 'Templates & clear presets',
    summary:
      'Choose a saved company PowerPoint template for slides, select compact or high-clarity presets for PDFs and videos, or apply your brand colours for flyers and covers.',
    highlights: ['Save your company PowerPoint master once', 'Clear file size & quality choices'],
    percent: 50,
  },
  {
    id: 'w-3',
    number: '03',
    title: 'Review & Fine-Tune Live',
    subtitle: 'Instant visual preview',
    summary:
      'Edit slide headlines, bullets, and presenter notes directly, inspect exact PDF or image file size reductions, and adjust layouts before exporting.',
    highlights: ['Live before-and-after file size metrics', 'Reorder, duplicate, or edit any slide'],
    percent: 75,
  },
  {
    id: 'w-4',
    number: '04',
    title: 'Download & Share Immediately',
    subtitle: 'Ready-to-use files',
    summary:
      'Export genuinely editable PowerPoint (.pptx) decks, email-ready PDFs, compressed videos, or crisp PNG graphics—and access every file later from your Workspace.',
    highlights: ['Zero watermarks on downloaded files', 'Saved in your private project folders'],
    percent: 100,
  },
];

export function FlagshipWorkflow({ onOpenWorkspace }: FlagshipWorkflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = SIMPLE_WORKFLOW_STEPS[activeIndex];

  return (
    <section
      id="workflow"
      className="scroll-mt-16 overflow-x-clip border-b border-slate-200/80 bg-[#F7FAFC] py-20 transition-colors dark:border-white/10 dark:bg-[#07101E] lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#088395] dark:text-cyan-400">
              03. How It Works
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              From raw file to finished deliverable,{' '}
              <span className="text-slate-400 dark:text-slate-500">in four simple steps.</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onOpenWorkspace('present')}
            className="group inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white/80 px-4 py-2.5 text-sm font-semibold text-[#0A2239] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50 whitespace-nowrap shrink-0 cursor-pointer lg:self-auto"
          >
            Try Present Studio
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
        </ScrollReveal>

        {/* Interactive 4-Step Walkthrough */}
        <ScrollReveal delay={80} className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col divide-y divide-slate-200/80 border-y border-slate-200/80 dark:divide-white/10 dark:border-white/10 lg:col-span-5">
            {SIMPLE_WORKFLOW_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center justify-between gap-4 px-4 py-4 text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/90 backdrop-blur-md dark:bg-white/[0.08]'
                      : 'bg-transparent hover:bg-white/50 dark:hover:bg-white/[0.04]'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isActive
                          ? 'text-[#088395] dark:text-cyan-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                    >
                      {step.number}.
                    </span>
                    <div>
                      <p
                        className={`text-sm font-semibold ${
                          isActive
                            ? 'text-[#0A2239] dark:text-white'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                        {step.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-400 tabular-nums dark:text-cyan-300">
                    {isActive ? `${step.percent}%` : ''}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="glass-prism flex flex-col justify-between rounded-2xl border border-slate-200/80 p-7 dark:border-white/10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-4 dark:border-white/10">
                <div>
                  <p className="font-mono text-xs text-[#088395] dark:text-cyan-400">
                    Step {current.number} of 04 · {current.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                    {current.title}
                  </h3>
                </div>
                <span className="font-mono text-xl font-semibold text-[#0A2239] tabular-nums dark:text-white">
                  {current.percent}%
                </span>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                <div
                  className="h-full rounded-full bg-[#088395] transition-transform duration-200 origin-left dark:bg-cyan-400"
                  style={{ transform: `scaleX(${current.percent / 100})` }}
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {current.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5 dark:border-white/10">
                {current.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm text-[#0A2239] dark:text-slate-100"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#088395] dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-slate-200/80 pt-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
              <span>Works in every modern desktop and mobile browser</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1 font-medium text-slate-700 disabled:opacity-40 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={activeIndex === SIMPLE_WORKFLOW_STEPS.length - 1}
                  onClick={() =>
                    setActiveIndex((i) => Math.min(SIMPLE_WORKFLOW_STEPS.length - 1, i + 1))
                  }
                  className="rounded-lg bg-[#0A2239] px-3 py-1 font-medium text-white disabled:opacity-40 dark:bg-cyan-400 dark:text-[#050C16] cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Step
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Claim-to-Proof Adjacency: Interactive Fan Gallery & Quantified Customer Outcomes */}
        <div
          id="team-savings"
          className="mt-16 border-t border-slate-200/80 pt-12 dark:border-white/10"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#088395] dark:text-cyan-400">
                What teams save with Eluntra
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-3xl">
                Deliverables that ship faster across every department.
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Hover or use arrow keys to read each team outcome
            </p>
          </div>

          <div className="mt-6">
            <FanGallery
              items={TEAM_SAVINGS_CARD_ITEMS}
              cardWidth={304}
              aspectRatio={0.85}
              spacing={0.8}
              curve={0.14}
              tilt={12.5}
              lift={42}
              spread={0.18}
              stackFrom="left"
              speed={0.7}
              stagger={0.09}
              bounce={0.35}
              hoverSpeed={0.28}
              radius={18}
              entrance="stack"
              trigger="scroll"
              viewportStart={75}
              once={true}
              showTitle={false}
              ariaLabel="What teams save with Eluntra"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
