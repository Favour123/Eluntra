'use client';

import { useState } from 'react';
import { ArrowRight, Check, FileSpreadsheet, FileText, Sparkles } from 'lucide-react';
import { ELUNTRA_LOGO_MARK, INITIAL_PRESENTATIONS } from '../../data/eluntraData';
import { SEO_TOOLS, type SeoToolItem } from '../../data/seoTools';
import { classifyEluntraCommand, estimatePdfCompression, formatFileSize } from '../../lib/eluntraLogic';
import type { CompressionPreset, WorkspaceModuleId } from '../../types/eluntra';
import { ChromaticButton } from '../reactdrops/ChromaticButton';
import { ScrollReveal } from './ScrollReveal';

interface HeroSectionProps {
  onOpenWorkspace: (module?: WorkspaceModuleId, initialPrompt?: string) => void;
  onLaunchTool: (tool: SeoToolItem) => void;
}

type PreviewMode = 'present' | 'pdf' | 'ai';

const AI_EXAMPLE_PROMPTS = [
  'Convert Q4_Board_Report.docx into 12 executive slides',
  'Compress Annual_Compliance_Pack.pdf below 2 MB',
  'Reduce product demo video size for email',
];

export function HeroSection({ onOpenWorkspace, onLaunchTool }: HeroSectionProps) {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('present');
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [pdfPreset, setPdfPreset] = useState<CompressionPreset>('compact');
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);

  const sampleDeck = INITIAL_PRESENTATIONS[0];
  const currentSlide = sampleDeck.slides[activeSlideIdx] ?? sampleDeck.slides[0];
  const pdfEstimate = estimatePdfCompression(18_400_000, pdfPreset);
  const activePrompt = AI_EXAMPLE_PROMPTS[selectedPromptIdx];
  const aiRoute = classifyEluntraCommand(activePrompt);
  const quickTools = SEO_TOOLS.filter((t) => t.popular).slice(0, 4);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pt-6 pb-16 transition-colors dark:bg-[#050C16] lg:pt-10 lg:pb-20"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* SupportIQ-inspired Framed Glassprism Hero Canvas */}
        <div className="eluntra-dot-grid relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-[#EFF8FA] via-[#F7FBFD] to-white px-4 pt-10 pb-6 shadow-[0_20px_70px_-30px_rgba(10,34,57,0.14)] dark:border-white/10 dark:from-[#0A1D33] dark:via-[#081526] dark:to-[#06101D] dark:shadow-[0_24px_80px_-28px_rgba(0,0,0,0.75)] sm:px-10 sm:pt-12 sm:pb-8 lg:pt-16 lg:pb-10">
          {/* Ambient Drifting Glassmorphism Prism Glow Orbs */}
          <div
            aria-hidden="true"
            className="animate-orb-float pointer-events-none absolute -top-24 left-1/2 h-80 w-[620px] rounded-full bg-gradient-to-r from-cyan-300/35 via-[#0EA5B7]/25 to-sky-300/30 blur-3xl dark:from-cyan-500/20 dark:via-[#088395]/20 dark:to-indigo-500/15"
          />
          <div
            aria-hidden="true"
            className="animate-orb-drift pointer-events-none absolute -right-24 bottom-12 h-64 w-64 rounded-full bg-teal-300/20 blur-3xl dark:bg-cyan-400/10"
          />

          {/* Centered Proposition (Choreographed Staggered Cascade) */}
          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <p
              className="animate-hero-rise text-xs font-semibold tracking-wide text-[#088395] dark:text-cyan-300"
              style={{ animationDelay: '40ms' }}
            >
              All-in-one workspace · PDF · Image · Video · PowerPoint
            </p>

            <h1
              className="animate-hero-rise mt-4 font-display font-bold tracking-tight text-[#0A2239] leading-[1.08] dark:text-white"
              style={{
                fontSize: 'clamp(1.85rem, 4.6vw, 3.95rem)',
                textWrap: 'balance',
                animationDelay: '110ms',
              }}
            >
              Convert, compress, and design all your files in{' '}
              <span className="inline-block rounded-xl bg-[#CCF2F4] px-2.5 py-0.5 text-[#0A2239] dark:bg-cyan-400/20 dark:text-cyan-200 sm:px-3">
                seconds.
              </span>
            </h1>

            <p
              className="animate-hero-rise mx-auto mt-5 max-w-[54ch] text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
              style={{ animationDelay: '190ms' }}
            >
              Convert images to PDF, merge or shrink PDFs, reduce video size, and turn Word reports
              into branded PowerPoint decks—all inside one fast glass-clean workspace.
            </p>

            {/* Primary + Frosted Glass Secondary Actions */}
            <div
              className="animate-hero-rise mt-8 flex flex-wrap items-center justify-center gap-3.5"
              style={{ animationDelay: '260ms' }}
            >
              <ChromaticButton
                type="button"
                onClick={() => onOpenWorkspace('overview')}
                className="group rounded-xl px-6 py-3"
              >
                Open Workspace Free
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ChromaticButton>
              <a
                href="#tools"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300/80 bg-white/75 px-5 py-3 text-sm font-semibold text-[#0A2239] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#088395] hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/50 dark:hover:bg-white/10 whitespace-nowrap shrink-0"
              >
                Browse All 16 Tools
              </a>
            </div>

            {/* Quiet Unboxed Popular SEO Quick Actions */}
            <div
              className="animate-hero-rise mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400"
              style={{ animationDelay: '320ms' }}
            >
              <span>Popular:</span>
              {quickTools.map((tool, index) => (
                <span key={tool.id} className="inline-flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onLaunchTool(tool)}
                    className="font-semibold text-[#0A2239] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#088395] hover:decoration-[#088395] dark:text-slate-200 dark:decoration-white/20 dark:hover:text-cyan-300 dark:hover:decoration-cyan-300 cursor-pointer"
                  >
                    {tool.label}
                  </button>
                  {index < quickTools.length - 1 && (
                    <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          {/* Floating Elevated Dark-Glass App Window Preview (SupportIQ signature motif) */}
          <div
            className="animate-hero-rise relative z-10 mx-auto mt-10 max-w-4xl overflow-hidden rounded-2xl border border-slate-900/15 bg-[#091524]/95 text-white shadow-[0_24px_60px_-15px_rgba(6,21,36,0.45)] backdrop-blur-xl transition-transform duration-500 hover:shadow-[0_32px_72px_-16px_rgba(8,131,149,0.32)] dark:border-white/15 dark:bg-[#07111F]/95"
            style={{ animationDelay: '390ms' }}
          >
            {/* Browser Window Bar + Mode Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-white/[0.04] px-4 py-3 sm:px-5">
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>
                <div
                  role="tablist"
                  aria-label="Interactive product preview modes"
                  className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-white/[0.07] p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'present'}
                    onClick={() => setPreviewMode('present')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
                      previewMode === 'present'
                        ? 'bg-white text-[#0A2239] shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Present</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'pdf'}
                    onClick={() => setPreviewMode('pdf')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
                      previewMode === 'pdf'
                        ? 'bg-white text-[#0A2239] shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>PDF</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'ai'}
                    onClick={() => setPreviewMode('ai')}
                    className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:px-3 ${
                      previewMode === 'ai'
                        ? 'bg-white text-[#0A2239] shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>AI Assistant</span>
                  </button>
                </div>
              </div>

              <span className="truncate font-mono text-xs text-slate-400">
                eluntra.app /{' '}
                {previewMode === 'present'
                  ? 'word-to-pptx'
                  : previewMode === 'pdf'
                    ? 'compress-pdf'
                    : 'assistant'}
              </span>
            </div>

            <div className="p-4 sm:p-6">
              {/* Mode 1: Interactive Slide Deck Preview */}
              {previewMode === 'present' && (
                <div className="space-y-4">
                  <div
                    className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/10 p-6 transition-colors sm:p-7 ${
                      activeSlideIdx === 0
                        ? 'bg-gradient-to-br from-[#0D2B47] to-[#081A2E] text-white'
                        : 'bg-white text-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p
                          className={`text-xs font-medium ${
                            activeSlideIdx === 0 ? 'text-cyan-300' : 'text-[#088395]'
                          }`}
                        >
                          {currentSlide.kicker}
                        </p>
                        <h2
                          className={`mt-1.5 font-display text-xl font-bold leading-snug sm:text-2xl ${
                            activeSlideIdx === 0 ? 'text-white' : 'text-[#0A2239]'
                          }`}
                        >
                          {currentSlide.title}
                        </h2>
                      </div>
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white p-1.5">
                        <img
                          src={ELUNTRA_LOGO_MARK}
                          alt="Corporate template mark"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    </div>

                    <div className="my-5 grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end">
                      <div className="sm:col-span-8">
                        <p
                          className={`text-sm leading-relaxed ${
                            activeSlideIdx === 0 ? 'text-slate-200' : 'text-slate-600'
                          }`}
                        >
                          {currentSlide.keyMessage}
                        </p>
                        <ul
                          className={`mt-3 space-y-1.5 text-xs ${
                            activeSlideIdx === 0 ? 'text-slate-300' : 'text-slate-700'
                          }`}
                        >
                          {currentSlide.bullets.slice(0, 2).map((b) => (
                            <li key={b} className="flex items-start gap-2">
                              <span
                                className={`mt-1.5 h-1 w-1 shrink-0 rounded-full ${
                                  activeSlideIdx === 0 ? 'bg-cyan-300' : 'bg-[#088395]'
                                }`}
                              />
                              <span>{b}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {currentSlide.metricValue && (
                        <div
                          className={`rounded-lg p-3.5 sm:col-span-4 ${
                            activeSlideIdx === 0
                              ? 'border border-white/10 bg-white/10 text-white backdrop-blur-md'
                              : 'bg-[#0A2239] text-white'
                          }`}
                        >
                          <p className="font-mono text-2xl font-semibold tabular-nums">
                            {currentSlide.metricValue}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-300">
                            {currentSlide.metricLabel}
                          </p>
                        </div>
                      )}
                    </div>

                    <div
                      className={`flex items-center justify-between border-t pt-3 text-[11px] ${
                        activeSlideIdx === 0
                          ? 'border-white/15 text-slate-300'
                          : 'border-slate-200 text-slate-500'
                      }`}
                    >
                      <span>Company Template Applied · Editable PPTX</span>
                      <span className="font-mono tabular-nums">
                        Slide {activeSlideIdx + 1} / {sampleDeck.slides.length}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {sampleDeck.slides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setActiveSlideIdx(idx)}
                          className={`rounded-md border px-2.5 py-1 text-xs font-mono tabular-nums transition-colors cursor-pointer ${
                            activeSlideIdx === idx
                              ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200'
                              : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          0{idx + 1}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace('present')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white whitespace-nowrap cursor-pointer"
                    >
                      Try Word to PowerPoint
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Mode 2: Interactive PDF Compression Preview */}
              {previewMode === 'pdf' && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-white">Annual_Report_2026.pdf</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          48 pages · Crisp readable text · {pdfEstimate.qualityLabel}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-medium text-cyan-300">Free Tool</span>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {(['compact', 'balanced', 'archive'] as CompressionPreset[]).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setPdfPreset(preset)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium capitalize transition-colors cursor-pointer ${
                            pdfPreset === preset
                              ? 'border-cyan-400 bg-cyan-400/20 text-cyan-200'
                              : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>

                    <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5 sm:gap-4">
                      <div>
                        <p className="text-[11px] text-slate-400 sm:text-xs">Original Size</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums sm:text-lg">
                          {formatFileSize(pdfEstimate.originalBytes)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400 sm:text-xs">New Size</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-cyan-300 tabular-nums sm:text-lg">
                          {formatFileSize(pdfEstimate.processedBytes)}
                        </p>
                      </div>
                      <div>
                        <p className="text-[11px] text-slate-400 sm:text-xs">Saved</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-emerald-400 tabular-nums sm:text-lg">
                          -{pdfEstimate.reductionPercent}%
                        </p>
                      </div>
                    </div>

                    <div className="mt-4">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-cyan-400 transition-transform duration-200 origin-left"
                          style={{
                            transform: `scaleX(${Math.max(0.06, 1 - pdfEstimate.reductionPercent / 100)})`,
                          }}
                        />
                      </div>
                      <p className="mt-2 text-xs text-slate-400 tabular-nums">
                        Saved {formatFileSize(pdfEstimate.savedBytes)} — ready to send via email
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">
                      Compress PDF · Merge PDF · Image to PDF · Split PDF
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace('pdf')}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white whitespace-nowrap cursor-pointer"
                    >
                      Open PDF Tools
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}

              {/* Mode 3: Interactive AI Assistant Preview */}
              {previewMode === 'ai' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {AI_EXAMPLE_PROMPTS.map((promptText, idx) => (
                      <button
                        key={promptText}
                        type="button"
                        onClick={() => setSelectedPromptIdx(idx)}
                        className={`rounded-lg border px-3.5 py-2.5 text-left text-xs font-medium transition-colors cursor-pointer ${
                          selectedPromptIdx === idx
                            ? 'border-cyan-400 bg-cyan-400/15 text-white'
                            : 'border-white/12 bg-white/[0.04] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        “{promptText}”
                      </button>
                    ))}
                  </div>

                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <div>
                        <p className="text-sm font-semibold text-white">{aiRoute.operationName}</p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          Opens directly in Eluntra{' '}
                          {aiRoute.targetModule.charAt(0).toUpperCase() +
                            aiRoute.targetModule.slice(1)}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-medium text-cyan-300 tabular-nums">
                        {aiRoute.requiresAi
                          ? `AI Assisted · ${aiRoute.estimatedCredits} credits`
                          : 'Instant Tool · Free'}
                      </span>
                    </div>

                    <ul className="mt-3 space-y-1.5">
                      {aiRoute.steps.slice(0, 3).map((step) => (
                        <li key={step} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400"
                            aria-hidden="true"
                          />
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">
                      Just type what you need—Eluntra opens the right tool
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace('ai', activePrompt)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-white whitespace-nowrap cursor-pointer"
                    >
                      Ask Eluntra AI
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* SupportIQ-inspired Crisp 3-Column Editorial Value Strip */}
        <div className="mt-14 grid grid-cols-1 gap-8 border-y border-slate-200 py-10 dark:border-white/10 md:grid-cols-3">
          <ScrollReveal delay={0}>
            <p className="font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white">
              In seconds
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Instant PDF, image &amp; video tools
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Convert images to PDF, merge documents, or shrink files with exact before-and-after
              size metrics.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={90}>
            <p className="font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white">
              All 16+ tools
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Documents, media &amp; slides together
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Replace five disconnected sites with one cohesive workspace covering PDF, JPG, PNG,
              WebP, MP4, GIF, and editable PPTX.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={180}>
            <p className="font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white">
              Always private
            </p>
            <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Zero watermarks, full control
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Your documents stay encrypted and private, and everyday file utilities never consume
              AI credits.
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
