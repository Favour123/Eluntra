import type { Metadata } from 'next';
import Link from 'next/link';
import { ToolShell } from '@/components/playground/ToolShell';

export const metadata: Metadata = {
  title: 'Privacy Policy — Eluntra',
  description:
    'Learn how Eluntra handles your files, browser-side processing, anonymous analytics, and contact information.',
};

const LAST_UPDATED = 'December 8, 2026';

export default function PrivacyPolicyPage() {
  return (
    <ToolShell>
      <article className="mx-auto w-full max-w-3xl px-6 py-14 sm:py-20">
        <p className="text-xs font-semibold tracking-[0.14em] text-[#088395] uppercase dark:text-cyan-400">
          Legal
        </p>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0A2239] sm:text-4xl dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              1. Overview
            </h2>
            <p>
              Eluntra (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) respects your
              privacy. This Privacy Policy explains what information is collected when you use our
              file tools, text playground, and website, and how we protect it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              2. File &amp; Document Processing
            </h2>
            <p>
              Our standalone PDF, image, video, and text-editor tools run directly inside your web
              browser. Files you select or drop into these tools are processed locally in your
              device&apos;s temporary memory and are not permanently stored on our servers. When you
              close or refresh the tab, those temporary buffers are released automatically.
            </p>
            <p>
              If you import a file using an external link (such as a shared Google Drive link), your
              browser requests that file directly from the source you provide.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              3. Information You Voluntarily Provide
            </h2>
            <p>
              When you submit our contact or workspace onboarding form, we collect the details you
              enter—such as your name, work email address, company name, team size, and project
              notes—solely to respond to your inquiry and provide access to Eluntra services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              4. Anonymous Presence &amp; Preferences
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                <strong>Theme preference:</strong> Stored locally in your browser so light or dark
                mode persists between visits.
              </li>
              <li>
                <strong>Live global activity map:</strong> Uses a temporary random session ID and
                approximate region/country geolocation to display anonymized active usage counts. No
                names, emails, or personal identifiers are linked to this data, and entries expire
                automatically after a few minutes of inactivity.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              5. Data Sharing &amp; Security
            </h2>
            <p>
              We do not sell or rent your personal information to third parties. We apply reasonable
              technical and organizational safeguards to protect any contact details you submit to
              us.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
              6. Your Rights &amp; Contact
            </h2>
            <p>
              You may request access to, correction of, or deletion of any contact information you
              have submitted to us at any time by reaching out via our{' '}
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
