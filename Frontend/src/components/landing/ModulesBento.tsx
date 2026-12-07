'use client';

import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ELUNTRA_LOGO_MARK } from '../../data/eluntraData';
import { classifyEluntraCommand } from '../../lib/eluntraLogic';
import type { WorkspaceModuleId } from '../../types/eluntra';
import { ChromaticButton } from '../reactdrops/ChromaticButton';
import { DepthFieldCard } from '../reactdrops/DepthFieldCard';
import { LiquidGlassOrb } from '../reactdrops/LiquidGlassOrb';
import { ScrollReveal } from './ScrollReveal';

interface ModulesBentoProps {
  onOpenWorkspace: (module?: WorkspaceModuleId, initialPrompt?: string) => void;
}

const ROUTER_COMMANDS = [
  'Convert this Word report into 15 slides using our company template',
  'Merge 3 PDFs and compress the final file below 2 MB',
  'Create a branded presentation cover in navy and ocean teal',
  'Reduce this product video size and turn a clip into a GIF',
];

export function ModulesBento({ onOpenWorkspace }: ModulesBentoProps) {
  const [selectedCmd, setSelectedCmd] = useState(ROUTER_COMMANDS[0]);
  const plan = classifyEluntraCommand(selectedCmd);

  return (
    <section
      id="modules"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#050C16] lg:py-24"
    >
      {/* Subtle drifting ambient glow so glass cards refract cleanly */}
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute top-1/3 left-1/4 h-96 w-96 rounded-full bg-cyan-200/25 blur-3xl dark:bg-cyan-500/10"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* SupportIQ-inspired Split-Tone Editorial Header */}
        <ScrollReveal className="max-w-2xl">
          <p className="text-sm font-medium text-[#088395] dark:text-cyan-400">
            02. Creative &amp; File Studios
          </p>
          <h2
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Six focused tools that work together,{' '}
            <span className="text-slate-400 dark:text-slate-500">
              without switching five tabs.
            </span>
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Stop juggling separate websites to convert an image to PDF, shrink a video, and prepare
            a client slide deck. Everything lives in one fast workspace.
          </p>
        </ScrollReveal>

        {/* Asymmetric Glassmorphic Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Eluntra Present */}
          <ScrollReveal className="lg:col-span-7" delay={40}>
            <DepthFieldCard className="h-full">
            <article className="flex h-full flex-col justify-between p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Presentations <span aria-hidden="true">·</span> Word to PowerPoint
                  </p>
                  <span className="font-mono text-xs text-[#088395] dark:text-cyan-400">
                    DOCX → PPTX
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                  Eluntra Present
                </h3>
                <p className="mt-2 max-w-[54ch] text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Upload your company PowerPoint template once. Turn Word documents or written
                  notes into clean, editable presentations complete with your brand colours, fonts,
                  and speaker notes.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-5 dark:border-white/10 sm:grid-cols-3">
                  <div>
                    <p className="text-xs font-semibold text-[#0A2239] dark:text-white">
                      Reusable Brand Style
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Keeps your logo, fonts, and slide layouts consistent on every deck
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0A2239] dark:text-white">
                      Easy Slide Edits
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Reorder, duplicate, rewrite single slides, and edit speaker notes
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#0A2239] dark:text-white">
                      Editable Export
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      Download a real PowerPoint (.pptx) file ready for your meeting
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-slate-200/60 pt-5 dark:border-white/10">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Editable .pptx · Speaker notes included
                </span>
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('present')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2239] hover:text-[#088395] dark:text-cyan-300 dark:hover:text-white whitespace-nowrap cursor-pointer"
                >
                  Open Present Studio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
            </DepthFieldCard>
          </ScrollReveal>

          {/* Card 2: Eluntra PDF */}
          <ScrollReveal className="lg:col-span-5" delay={110}>
            <DepthFieldCard className="h-full">
            <article className="flex h-full flex-col justify-between p-7">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Everyday PDF Tools <span aria-hidden="true">·</span> Instant Results
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                  Eluntra PDF
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Convert images to PDF, merge multiple PDFs, compress large reports under email
                  size limits, split pages, or rotate crooked scans in seconds.
                </p>

                <div className="mt-6 border-t border-slate-200/80 pt-4 dark:border-white/10">
                  <div className="flex items-center justify-between py-1.5 text-xs">
                    <span className="text-slate-500 dark:text-slate-400">Original PDF</span>
                    <span className="font-mono font-medium text-slate-800 tabular-nums dark:text-slate-200">
                      18.40 MB
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/60 py-1.5 text-xs dark:border-white/10">
                    <span className="text-slate-500 dark:text-slate-400">After Compression</span>
                    <span className="font-mono font-semibold text-[#088395] tabular-nums dark:text-cyan-400">
                      1.72 MB
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-200/60 py-1.5 text-xs dark:border-white/10">
                    <span className="text-slate-500 dark:text-slate-400">AI Credit Cost</span>
                    <span className="font-mono font-medium text-emerald-700 tabular-nums dark:text-emerald-400">
                      0 credits
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-slate-200/60 pt-5 dark:border-white/10">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Image to PDF · Merge · Compress
                </span>
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('pdf')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2239] hover:text-[#088395] dark:text-cyan-300 dark:hover:text-white whitespace-nowrap cursor-pointer"
                >
                  Open PDF Tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
            </DepthFieldCard>
          </ScrollReveal>

          {/* Card 3: Eluntra Design */}
          <ScrollReveal className="lg:col-span-5" delay={60}>
            <DepthFieldCard className="h-full">
            <article className="flex h-full flex-col justify-between p-7">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Brand &amp; Graphics <span aria-hidden="true">·</span> Always On-Brand
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                  Eluntra Design
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Save your logo, brand colours, and font choices once. Generate presentation
                  covers, event flyers, and social posts that match your identity automatically.
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-5 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-white p-0.5">
                      <img
                        src={ELUNTRA_LOGO_MARK}
                        alt="Saved brand profile logo"
                        referrerPolicy="no-referrer"
                        className="h-9 w-9 scale-125 object-contain mix-blend-multiply"
                      />
                    </span>
                    <div>
                      <p className="text-xs font-semibold text-[#0A2239] dark:text-white">
                        Saved Brand Kit
                      </p>
                      <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        #0A2239 · #088395 · Plus Jakarta Sans
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5" aria-label="Brand color palette swatches">
                    <span className="h-5 w-5 rounded border border-slate-300 bg-[#0A2239] dark:border-white/20" />
                    <span className="h-5 w-5 rounded border border-slate-300 bg-[#088395] dark:border-white/20" />
                    <span className="h-5 w-5 rounded border border-slate-300 bg-[#0EA5B7] dark:border-white/20" />
                    <span className="h-5 w-5 rounded border border-slate-300 bg-[#F8FAFC] dark:border-white/20" />
                  </div>
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-slate-200/60 pt-5 dark:border-white/10">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Covers · Flyers · Social Graphics
                </span>
                <button
                  type="button"
                  onClick={() => onOpenWorkspace('design')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2239] hover:text-[#088395] dark:text-cyan-300 dark:hover:text-white whitespace-nowrap cursor-pointer"
                >
                  Open Design Studio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
            </DepthFieldCard>
          </ScrollReveal>

          {/* Card 4: Eluntra Image & Video */}
          <ScrollReveal className="lg:col-span-7" delay={130}>
            <DepthFieldCard className="h-full">
            <article className="flex h-full flex-col justify-between p-7">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:divide-x md:divide-slate-200/80 dark:md:divide-white/10">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Fast Image Tools <span aria-hidden="true">·</span> JPG · PNG · WebP
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                    Eluntra Image
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Compress heavy photos, convert between JPG, PNG, and WebP, resize images to
                    exact dimensions, or rotate pictures in one click.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenWorkspace('image')}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#088395] hover:text-[#0A2239] dark:text-cyan-400 dark:hover:text-white cursor-pointer"
                  >
                    Open Image Tools
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="md:pl-8">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Fast Video Tools <span aria-hidden="true">·</span> MP4 · GIF · Audio
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                    Eluntra Video
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    Reduce video file size for email and chat, trim clips to the right timestamps,
                    extract clean audio tracks, or turn short demos into smooth GIFs.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenWorkspace('video')}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#088395] hover:text-[#0A2239] dark:text-cyan-400 dark:hover:text-white cursor-pointer"
                  >
                    Open Video Tools
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/60 pt-5 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
                <span>Supports JPG · PNG · WebP · MP4 · WebM · GIF · WAV</span>
                <span>No watermarks on exports</span>
              </div>
            </article>
            </DepthFieldCard>
          </ScrollReveal>

          {/* Card 5: Eluntra AI Assistant (Frosted Dark Glass Band with ReactDrops LiquidGlassOrb) */}
          <ScrollReveal className="lg:col-span-12" delay={80}>
            <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0A2239] via-[#081A2E] to-[#05101E] p-7 text-white shadow-xl lg:p-9">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-3xl"
            />
            <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-5">
                  <LiquidGlassOrb
                    activeLabel={plan.targetModule.toUpperCase()}
                    isAiMode={plan.requiresAi}
                  />
                  <div>
                    <p className="text-xs font-medium tracking-wide text-cyan-300">
                      Eluntra AI Assistant
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold tracking-wide text-white">
                      Just say what you want done.
                    </h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Type a plain instruction—like merging PDFs, shrinking a video, or building a
                  12-slide presentation—and Eluntra opens the exact right tool automatically.
                </p>
                <div className="mt-6">
                  <ChromaticButton
                    type="button"
                    variant="teal"
                    onClick={() => onOpenWorkspace('ai', selectedCmd)}
                  >
                    Try Eluntra AI
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ChromaticButton>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {ROUTER_COMMANDS.map((cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => setSelectedCmd(cmd)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs leading-snug backdrop-blur-md transition-colors cursor-pointer ${
                        selectedCmd === cmd
                          ? 'border-cyan-400 bg-white/12 text-white'
                          : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      “{cmd}”
                    </button>
                  ))}
                </div>

                <div className="mt-4 rounded-xl border border-white/15 bg-[#050E1B]/80 p-5 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">{plan.operationName}</p>
                    <span className="font-mono text-xs text-cyan-300 tabular-nums">
                      {plan.requiresAi
                        ? `AI Assisted · ${plan.estimatedCredits} credits`
                        : 'Instant File Tool · 0 AI credits'}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                    {plan.steps[0]}. {plan.steps[plan.steps.length - 1]}.
                  </p>
                </div>
              </div>
            </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
