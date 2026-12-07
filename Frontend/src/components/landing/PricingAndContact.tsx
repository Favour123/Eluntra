'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { PRICING_TIERS } from '../../data/eluntraData';
import { calculatePlanPrice, validateLeadForm } from '../../lib/eluntraLogic';
import type { BillingCadence, LeadFormInput, WorkspaceModuleId } from '../../types/eluntra';
import { ChromaticButton } from '../reactdrops/ChromaticButton';
import { ScrollReveal } from './ScrollReveal';

interface PricingAndContactProps {
  onOpenWorkspace: (module?: WorkspaceModuleId) => void;
  selectedModuleInterest?: string;
  selectedContextNote?: string | null;
  onClearContextNote?: () => void;
}

export function PricingAndContact({
  onOpenWorkspace,
  selectedModuleInterest,
  selectedContextNote,
  onClearContextNote,
}: PricingAndContactProps) {
  const [cadence, setCadence] = useState<BillingCadence>('annual');
  const [form, setForm] = useState<LeadFormInput>({
    fullName: '',
    email: '',
    organisation: '',
    moduleInterest: selectedModuleInterest || 'Eluntra Present',
    teamSize: '11-50',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof LeadFormInput, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{ id: string; organisation: string } | null>(
    null
  );

  useEffect(() => {
    if (selectedModuleInterest) {
      setForm((prev) => ({ ...prev, moduleInterest: selectedModuleInterest }));
    }
  }, [selectedModuleInterest]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    const validation = validateLeadForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not submit request.');
      }
      setConfirmation({ id: data.id, organisation: data.organisation });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to send request right now.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="pricing"
      className="relative scroll-mt-16 overflow-hidden border-b border-slate-200/80 bg-white py-20 transition-colors dark:border-white/10 dark:bg-[#050C16] lg:py-24"
    >
      <div
        aria-hidden="true"
        className="animate-orb-drift pointer-events-none absolute top-24 left-1/3 h-80 w-96 rounded-full bg-cyan-200/20 blur-3xl dark:bg-cyan-500/10"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Pricing Header + Monthly/Annual Toggle */}
        <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#088395] dark:text-cyan-400">
              04. Plans &amp; Pricing
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Simple plans for individuals{' '}
              <span className="text-slate-400 dark:text-slate-500">and growing teams.</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Everyday file tools like Merge PDF, Image to PDF, and video compression never burn AI
              credits. Only pay for AI slide and design volume when you need more.
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cadence"
            className="inline-flex items-center gap-1 self-start rounded-xl border border-slate-200/80 bg-slate-100/80 p-1 backdrop-blur-md dark:border-white/10 dark:bg-white/5 lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setCadence('monthly')}
              aria-pressed={cadence === 'monthly'}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cadence === 'monthly'
                  ? 'bg-white text-[#0A2239] shadow-xs dark:bg-cyan-400 dark:text-[#050C16]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setCadence('annual')}
              aria-pressed={cadence === 'annual'}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                cadence === 'annual'
                  ? 'bg-white text-[#0A2239] shadow-xs dark:bg-cyan-400 dark:text-[#050C16]'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Annual (Save 20%)
            </button>
          </div>
        </ScrollReveal>

        {/* 4-Tier Glassmorphic Pricing Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRICING_TIERS.map((tier, idx) => {
            const pricing = calculatePlanPrice(tier.monthlyPrice, cadence);
            const isEnterprise = tier.monthlyPrice === null;
            return (
              <ScrollReveal key={tier.id} delay={idx * 75} className="h-full">
                <div
                  className={`glass-prism flex h-full flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                    tier.featured
                      ? 'border-[#088395] ring-1 ring-[#088395]/20 dark:border-cyan-400/70 dark:ring-cyan-400/20'
                      : 'border-slate-200/80 dark:border-white/10'
                  }`}
                >
                <div>
                  <p className="text-xs font-medium text-[#088395] dark:text-cyan-400">
                    {tier.audience}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                    {tier.name}
                  </h3>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    {pricing.displayMonthly === null ? (
                      <span className="font-display text-3xl font-bold text-[#0A2239] dark:text-white">
                        Custom
                      </span>
                    ) : (
                      <>
                        <span className="font-mono text-3xl font-bold text-[#0A2239] tabular-nums dark:text-white">
                          ${pricing.displayMonthly}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">/ month</span>
                      </>
                    )}
                  </div>
                  <p className="mt-1 min-h-4 text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {cadence === 'annual' && pricing.yearlySavings > 0
                      ? `Billed $${pricing.annualTotal}/yr · Saves $${pricing.yearlySavings}/yr`
                      : pricing.displayMonthly === 0
                        ? 'No credit card required'
                        : isEnterprise
                          ? 'Custom team agreement'
                          : 'Billed monthly'}
                  </p>

                  <p className="mt-4 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {tier.description}
                  </p>

                  <dl className="mt-6 space-y-2.5 border-t border-slate-200/80 pt-5 text-xs dark:border-white/10">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400">
                        AI Credits
                      </dt>
                      <dd className="text-right font-medium text-[#0A2239] tabular-nums whitespace-nowrap dark:text-slate-100">
                        {tier.limits.aiCredits}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400">
                        Storage
                      </dt>
                      <dd className="text-right font-medium text-[#0A2239] tabular-nums whitespace-nowrap dark:text-slate-100">
                        {tier.limits.storage}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400">
                        Templates
                      </dt>
                      <dd className="text-right font-medium text-[#0A2239] whitespace-nowrap dark:text-slate-100">
                        {tier.limits.templates}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400">
                        Seats
                      </dt>
                      <dd className="text-right font-medium text-[#0A2239] whitespace-nowrap dark:text-slate-100">
                        {tier.limits.seats}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="whitespace-nowrap shrink-0 text-slate-500 dark:text-slate-400">
                        Speed
                      </dt>
                      <dd className="text-right font-medium text-[#0A2239] whitespace-nowrap dark:text-slate-100">
                        {tier.limits.workers}
                      </dd>
                    </div>
                  </dl>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (isEnterprise) {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      onOpenWorkspace('overview');
                    }
                  }}
                  className={`mt-7 w-full rounded-xl px-4 py-2.5 text-center text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    tier.featured
                      ? 'bg-[#0A2239] text-white hover:bg-[#088395] dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300'
                      : 'border border-slate-300 bg-white/80 text-[#0A2239] hover:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400/60'
                  }`}
                >
                  {isEnterprise ? 'Contact Sales' : tier.ctaLabel}
                </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Glassmorphic Validated Contact & Team Demo Block */}
        <ScrollReveal
          delay={60}
          className="mt-20 grid scroll-mt-20 grid-cols-1 gap-10 border-t border-slate-200/80 pt-16 dark:border-white/10 lg:grid-cols-12"
        >
          <div id="contact" className="scroll-mt-24 lg:col-span-5">
            <p className="text-sm font-medium text-[#088395] dark:text-cyan-400">
              05. Team Onboarding
            </p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0A2239] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              Bring your company PowerPoint templates and team into Eluntra.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Request a guided demo to test your existing PowerPoint templates, shared brand kits,
              and high-volume PDF and video workflows with your team.
            </p>
            <div className="mt-6 space-y-2 border-t border-slate-200/80 pt-5 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
              <p className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#088395] dark:text-cyan-400" aria-hidden="true" />
                Live test with your company’s own PowerPoint template
              </p>
              <p className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#088395] dark:text-cyan-400" aria-hidden="true" />
                Shared team folders, roles, and private file security
              </p>
              <p className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[#088395] dark:text-cyan-400" aria-hidden="true" />
                Personal response from our team within one business day
              </p>
            </div>
          </div>

          <div className="glass-prism rounded-2xl border border-slate-200/80 p-5 sm:p-7 dark:border-white/10 lg:col-span-7">
            {confirmation ? (
              <div role="status" className="py-6">
                <p className="text-xs font-semibold text-[#088395] dark:text-cyan-400">
                  Request Received
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                  Demo briefing scheduled for {confirmation.organisation}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Reference ID{' '}
                  <span className="font-mono text-[#0A2239] dark:text-cyan-300">
                    {confirmation.id}
                  </span>
                  . Our team will follow up at{' '}
                  <span className="font-medium text-slate-900 dark:text-white">{form.email}</span>{' '}
                  with onboarding details and template testing instructions.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <ChromaticButton type="button" onClick={() => onOpenWorkspace('overview')}>
                    Explore Interactive Workspace
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ChromaticButton>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmation(null);
                      setForm({
                        fullName: '',
                        email: '',
                        organisation: '',
                        moduleInterest: 'Eluntra Present',
                        teamSize: '11-50',
                      });
                    }}
                    className="text-sm font-medium text-slate-600 underline underline-offset-4 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {selectedContextNote && (
                  <div
                    role="status"
                    className="flex items-center justify-between gap-3 rounded-xl border border-[#088395]/25 bg-[#088395]/8 px-3.5 py-2.5 text-xs font-medium text-[#0A2239] dark:border-cyan-400/30 dark:bg-cyan-400/10 dark:text-cyan-200"
                  >
                    <span>{selectedContextNote}</span>
                    {onClearContextNote && (
                      <button
                        type="button"
                        onClick={onClearContextNote}
                        aria-label="Clear selected tool"
                        className="shrink-0 rounded-md p-0.5 text-slate-500 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-full-name"
                      className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                    >
                      Full Name
                    </label>
                    <input
                      id="lead-full-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm((f) => ({ ...f, fullName: e.target.value }))}
                      placeholder="Amara Okafor"
                      className="mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324]/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                    >
                      Work Email
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder="amara@company.com"
                      className="mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324]/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                    />
                    {errors.email && (
                      <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="lead-organisation"
                      className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                    >
                      Organisation
                    </label>
                    <input
                      id="lead-organisation"
                      type="text"
                      value={form.organisation}
                      onChange={(e) => setForm((f) => ({ ...f, organisation: e.target.value }))}
                      placeholder="Meridian Advisory Group"
                      className="mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324]/90 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                    />
                    {errors.organisation && (
                      <p role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">
                        {errors.organisation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-module"
                      className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                    >
                      Primary Module
                    </label>
                    <select
                      id="lead-module"
                      value={form.moduleInterest}
                      onChange={(e) => setForm((f) => ({ ...f, moduleInterest: e.target.value }))}
                      className="mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324] dark:text-white dark:focus:border-cyan-400"
                    >
                      <option value="Eluntra Present">Eluntra Present (DOCX to PPTX)</option>
                      <option value="Eluntra PDF">Eluntra PDF Suite</option>
                      <option value="Eluntra Design">Eluntra Design &amp; Brand Kits</option>
                      <option value="Eluntra Image & Video">Eluntra Image &amp; Video</option>
                      <option value="Full Platform">Full Enterprise Workspace</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="lead-team"
                    className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                  >
                    Team Size
                  </label>
                  <select
                    id="lead-team"
                    value={form.teamSize}
                    onChange={(e) => setForm((f) => ({ ...f, teamSize: e.target.value }))}
                    className="mt-1.5 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#071324] dark:text-white dark:focus:border-cyan-400"
                  >
                    <option value="1-10">1 – 10 users</option>
                    <option value="11-50">11 – 50 users</option>
                    <option value="51-250">51 – 250 users</option>
                    <option value="250+">250+ enterprise seats</option>
                  </select>
                </div>

                {submitError && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {submitError}
                  </p>
                )}

                <div className="pt-2">
                  <ChromaticButton
                    type="submit"
                    disabled={submitting}
                    className="rounded-xl px-6 py-3 disabled:opacity-60"
                  >
                    {submitting ? 'Submitting Request...' : 'Request Enterprise Demo'}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </ChromaticButton>
                </div>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
