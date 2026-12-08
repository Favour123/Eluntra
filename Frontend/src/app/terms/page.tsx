import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolShell } from '@/components/playground/ToolShell';

export const metadata: Metadata = {
  title: 'Terms of Service — Eluntra',
  description:
    'Terms and conditions governing your use of Eluntra online PDF, image, video, and document tools.',
};

const LAST_UPDATED = 'December 8, 2026';

export default function TermsOfServicePage() {
  return (
    <ToolShell>
      <article className="mx-auto w-full max-w-3xl px-6 py-14 sm:py-20">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#088395] uppercase dark:text-cyan-400">
          Legal
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2239] sm:text-4xl dark:text-white">
          Terms of Service
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using Eluntra&apos;s website, file-processing tools, and document
              playground (collectively, the &ldquo;Service&rdquo;), you agree to be bound by these
              Terms of Service. If you do not agree, please discontinue use of the Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              2. Description of the Service
            </h2>
            <p>
              Eluntra provides online utilities for compressing, merging, and converting PDFs,
              images, and videos, as well as a text-to-document editor for exporting PDF, Word, and
              PowerPoint files. We may update, improve, or modify features at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              3. Your Files &amp; Ownership
            </h2>
            <p>
              You retain 100% ownership and intellectual property rights over all files, text, and
              media you process or create using Eluntra. You are solely responsible for ensuring you
              have the legal right to process, convert, or distribute any content you load into the
              Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              4. Acceptable Use
            </h2>
            <p>You agree not to use Eluntra to:</p>
            <ul className="list-disc space-y-2 pl-5">
              <li>Process or distribute unlawful, harmful, or infringing material.</li>
              <li>
                Attempt to disrupt, reverse-engineer, overload, or bypass security controls of the
                Service or its API endpoints.
              </li>
              <li>Use automated scrapers or bots in a way that degrades service availability.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              5. Disclaimer &amp; Limitation of Liability
            </h2>
            <p>
              The Service is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
              without warranties of any kind. Always keep backups of important original files before
              compressing or converting them. To the maximum extent permitted by law, Eluntra shall
              not be liable for any indirect, incidental, or consequential damages resulting from
              your use of the Service.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              6. Changes &amp; Contact
            </h2>
            <p>
              We may revise these Terms periodically by updating the date above. Questions about
              these Terms can be sent through our{' '}
              <Link
                href="/#contact"
                className="font-semibold text-[#088395] underline underline-offset-4 hover:text-[#0A2239] dark:text-cyan-400 dark:hover:text-white"
              >
                Contact section
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </ToolShell>
  );
}
