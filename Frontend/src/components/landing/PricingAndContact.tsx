'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { PRICING_TIERS } from '../../data/eluntraData';
import { calculatePlanPrice } from '../../lib/eluntraLogic';
import type { BillingCadence, WorkspaceModuleId } from '../../types/eluntra';
import { ScrollReveal } from './ScrollReveal';

interface PricingAndContactProps {
  onOpenWorkspace: (module?: WorkspaceModuleId) => void;
}

export function PricingAndContact({ onOpenWorkspace }: PricingAndContactProps) {
  const router = useRouter();
  const [cadence, setCadence] = useState<BillingCadence>('annual');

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
                      router.push('/contact');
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
      </div>
    </section>
  );
}
