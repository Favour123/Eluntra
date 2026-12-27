import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronDown, Scale, Sparkles } from 'lucide-react';
import { ToolShell } from '@/components/playground/ToolShell';
import { COMPARE_SLUGS, getComparePage } from '@/data/comparePages';
import { SITE_URL, getSeoPage, type SeoPageEntry } from '@/data/seoPages';

interface ComparePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COMPARE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ComparePageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getComparePage(slug);
  if (!page) {
    return { title: 'Comparison Not Found — Eluntra' };
  }

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: {
      canonical: `/compare/${page.slug}`,
    },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${SITE_URL}/compare/${page.slug}`,
      siteName: 'Eluntra',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function ComparePage({ params }: ComparePageProps) {
  const { slug } = await params;
  const page = getComparePage(slug);

  if (!page) {
    notFound();
  }

  const canonicalUrl = `${SITE_URL}/compare/${page.slug}`;
  const relatedTools = page.relatedToolSlugs
    .map((toolSlug) => getSeoPage(toolSlug))
    .filter((entry): entry is SeoPageEntry => Boolean(entry));

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page.metaTitle,
        description: page.metaDescription,
        isPartOf: {
          '@id': `${SITE_URL}/#website`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Comparisons',
            item: `${SITE_URL}/compare/best-free-pdf-and-video-tools`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: page.title,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };

  return (
    <ToolShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="eluntra-dot-grid flex-1 border-t border-slate-200/80 py-12 transition-colors sm:py-16 dark:border-white/10">
        <div className="mx-auto max-w-[1120px] space-y-12 px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link href="/" className="hover:text-[#088395] dark:hover:text-cyan-300">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span>Compare</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#0A2239] dark:text-white">{page.title}</span>
          </nav>

          {/* Editorial Hero + Quick Verdict (TL;DR) */}
          <header className="space-y-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#088395]/10 px-3 py-1 text-xs font-semibold text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Side-by-Side Comparison</span>
              </div>
              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0A2239] sm:text-4xl lg:text-5xl dark:text-white">
                {page.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {page.metaDescription}
              </p>
            </div>

            {/* Quotable Quick Verdict (TL;DR) Callout */}
            <div className="glass-prism rounded-3xl border border-[#088395]/25 p-6 shadow-sm sm:p-7 dark:border-cyan-400/25">
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#088395] uppercase dark:text-cyan-300">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Quick Verdict (TL;DR)</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#0A2239] sm:text-base dark:text-slate-100">
                {page.tldrVerdict}
              </p>
            </div>
          </header>

          {/* Responsive Side-by-Side Feature Comparison Table */}
          <section aria-label="Feature comparison table">
            <h2 className="font-display text-2xl font-bold text-[#0A2239] dark:text-white">
              Feature-by-Feature Comparison
            </h2>
            <div className="mt-5 overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs dark:border-white/12 dark:bg-[#081322]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200/90 bg-slate-50/90 dark:border-white/10 dark:bg-white/[0.04]">
                      <th className="px-5 py-4 font-display text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Feature
                      </th>
                      <th className="px-5 py-4 font-display text-xs font-bold tracking-wider text-[#088395] uppercase dark:text-cyan-300">
                        Eluntra
                      </th>
                      <th className="px-5 py-4 font-display text-xs font-bold tracking-wider text-slate-600 uppercase dark:text-slate-300">
                        {page.competitorName}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80 dark:divide-white/8">
                    {page.comparisonRows.map((row) => (
                      <tr
                        key={row.feature}
                        className="transition-colors hover:bg-slate-50/60 dark:hover:bg-white/[0.02]"
                      >
                        <td className="px-5 py-4 font-semibold text-[#0A2239] dark:text-white">
                          {row.feature}
                        </td>
                        <td
                          className={`px-5 py-4 leading-relaxed ${
                            row.highlight === 'eluntra'
                              ? 'bg-[#088395]/[0.05] font-medium text-[#0A2239] dark:bg-cyan-400/[0.06] dark:text-cyan-100'
                              : 'text-slate-700 dark:text-slate-200'
                          }`}
                        >
                          {row.eluntra}
                        </td>
                        <td
                          className={`px-5 py-4 leading-relaxed ${
                            row.highlight === 'competitor'
                              ? 'bg-slate-100/80 font-medium text-[#0A2239] dark:bg-white/[0.05] dark:text-slate-100'
                              : 'text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {row.competitor}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Two-Column Decision Guide */}
          <section
            aria-label="Which tool should you choose"
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            <div className="rounded-3xl border border-[#088395]/30 bg-white p-6 shadow-xs sm:p-7 dark:border-cyan-400/25 dark:bg-[#081322]">
              <h2 className="font-display text-xl font-bold text-[#0A2239] dark:text-white">
                Choose Eluntra if…
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {page.chooseEluntraIf.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#088395] dark:text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xs sm:p-7 dark:border-white/12 dark:bg-[#081322]">
              <h2 className="font-display text-xl font-bold text-[#0A2239] dark:text-white">
                Choose {page.competitorName} if…
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {page.chooseCompetitorIf.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Native Details/Summary FAQs */}
          <section aria-label="Frequently Asked Questions">
            <h2 className="font-display text-2xl font-bold text-[#0A2239] dark:text-white">
              Frequently Asked Questions
            </h2>
            <div className="mt-5 divide-y divide-slate-200/80 overflow-hidden rounded-3xl border border-slate-200/90 bg-white dark:divide-white/10 dark:border-white/12 dark:bg-[#081322]">
              {page.faqs.map((faq) => (
                <details key={faq.question} className="group p-5 sm:p-6">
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
          </section>

          {/* Try Eluntra Free Related Tool Links */}
          {relatedTools.length > 0 && (
            <section aria-label="Try Eluntra Free">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                    Try Eluntra Free
                  </h2>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                    Launch any browser-local studio instantly — no sign-up, no watermarks.
                  </p>
                </div>
                <Link
                  href="/#tools"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#088395] hover:text-[#0A2239] dark:text-cyan-400 dark:hover:text-white"
                >
                  <span>Browse all tools</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    href={`/${tool.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#088395] hover:shadow-md dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400/60"
                  >
                    <div>
                      <p className="text-[11px] font-semibold text-[#088395] dark:text-cyan-400">
                        {tool.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-sm font-bold text-[#0A2239] transition-colors group-hover:text-[#088395] dark:text-white dark:group-hover:text-cyan-300">
                        {tool.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {tool.subtitle}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#088395] dark:text-cyan-400">
                      Open Studio
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </ToolShell>
  );
}
