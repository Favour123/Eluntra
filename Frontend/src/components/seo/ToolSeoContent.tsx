import Link from 'next/link';
import { ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react';
import { getSeoPage, type SeoPageEntry } from '@/data/seoPages';

interface ToolSeoContentProps {
  page: SeoPageEntry;
}

export function ToolSeoContent({ page }: ToolSeoContentProps) {
  const relatedPages = page.relatedSlugs
    .map((slug) => getSeoPage(slug))
    .filter((entry): entry is SeoPageEntry => Boolean(entry));

  return (
    <section
      aria-label={`Guide and FAQ for ${page.title}`}
      className="border-t border-slate-200/80 bg-[#F7FAFC] py-16 transition-colors dark:border-white/10 dark:bg-[#060E1B] lg:py-20"
    >
      <div className="mx-auto max-w-[1160px] space-y-16 px-4 sm:px-6">
        {/* Editorial Intro */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.14em] text-[#088395] uppercase dark:text-cyan-400">
            {page.category}
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A2239] sm:text-3xl dark:text-white">
            {page.h1}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {page.subtitle}
          </p>
        </div>

        {/* 3-Step How-To Guide */}
        <div>
          <h3 className="font-display text-xl font-bold text-[#0A2239] dark:text-white">
            How to {page.title}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {page.howToSteps.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#088395]/12 font-mono text-xs font-bold text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                  0{index + 1}
                </span>
                <h4 className="mt-4 font-display text-base font-bold text-[#0A2239] dark:text-white">
                  {step.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Key Benefits */}
        <div>
          <h3 className="font-display text-xl font-bold text-[#0A2239] dark:text-white">
            Why use Eluntra for {page.title}
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {page.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-slate-200/90 bg-white/85 p-6 dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#088395] dark:text-cyan-400"
                    aria-hidden="true"
                  />
                  <h4 className="font-display text-base font-bold text-[#0A2239] dark:text-white">
                    {benefit.title}
                  </h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Native Details/Summary FAQ (zero client JS, instant crawler readability) */}
        <div>
          <h3 className="font-display text-xl font-bold text-[#0A2239] dark:text-white">
            Frequently Asked Questions
          </h3>
          <div className="mt-5 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/90 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-white/[0.03]">
            {page.faqs.map((faq) => (
              <details key={faq.question} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-sm font-bold text-[#0A2239] sm:text-base dark:text-white [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-[#088395] dark:group-open:text-cyan-400"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        {/* Related Tools Internal Linking */}
        {relatedPages.length > 0 && (
          <div>
            <h3 className="font-display text-xl font-bold text-[#0A2239] dark:text-white">
              Related Tools
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {relatedPages.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#088395] hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/60"
                >
                  <div>
                    <p className="text-[11px] font-semibold text-[#088395] dark:text-cyan-400">
                      {rel.category}
                    </p>
                    <h4 className="mt-1.5 font-display text-sm font-bold text-[#0A2239] transition-colors group-hover:text-[#088395] dark:text-white dark:group-hover:text-cyan-300">
                      {rel.title}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {rel.subtitle}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#088395] dark:text-cyan-400">
                    Open Tool
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
