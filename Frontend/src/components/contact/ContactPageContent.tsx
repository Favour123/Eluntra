'use client';

import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  Paperclip,
  Sparkles,
  X,
} from 'lucide-react';

interface ContactErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const REFERRAL_SOURCES = [
  'Google Search',
  'ChatGPT',
  'Gemini / Google AI',
  'Perplexity',
  'YouTube',
  'Reddit',
  'Friend / Colleague',
  'Other',
] as const;

export function ContactPageContent() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [referralSource, setReferralSource] = useState('');
  const [message, setMessage] = useState('');
  const [attachments, setAttachments] = useState<File[]>([]);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  function validate(): ContactErrors {
    const next: ContactErrors = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 2) next.subject = 'Please add a short subject.';
    if (message.trim().length < 8) next.message = 'Please write a brief message (at least 8 characters).';
    return next;
  }

  function handleFileAdd(files: FileList | null) {
    if (!files) return;
    const valid = Array.from(files).filter((f) => f.size <= 10 * 1024 * 1024);
    setAttachments((prev) => [...prev, ...valid].slice(0, 3));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/v1/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          organisation: subject.trim(),
          referralSource: referralSource || undefined,
          attachmentCount: attachments.length,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not send your message right now.');
      }
      setSubmittedId(data.id);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setFullName('');
    setEmail('');
    setSubject('');
    setReferralSource('');
    setMessage('');
    setAttachments([]);
    setErrors({});
    setSubmitError(null);
    setSubmittedId(null);
  }

  return (
    <section className="flex flex-1 items-center bg-white py-14 transition-colors sm:py-20 dark:bg-[#050C16]">
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-0">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between lg:col-span-5 lg:pr-14">
          <div>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0A2239] sm:text-5xl dark:text-white">
              Contact us.
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Fast support from our team. Send us a message and we will get back to you directly.
            </p>

            <div className="mt-10">
              <p className="text-xs font-bold tracking-[0.06em] text-[#0A2239] dark:text-slate-200">
                Reach us directly
              </p>

              <ul className="mt-5 space-y-5">
                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#088395] dark:border-white/10 dark:bg-white/5 dark:text-cyan-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                      Email
                    </p>
                    <a
                      href="mailto:support@eluntra.ai"
                      className="text-sm font-semibold text-[#0A2239] transition-colors hover:text-[#088395] dark:text-white dark:hover:text-cyan-300"
                    >
                      support@eluntra.ai
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#088395] dark:border-white/10 dark:bg-white/5 dark:text-cyan-400">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                      Response time
                    </p>
                    <p className="text-sm font-semibold text-[#0A2239] dark:text-white">
                      Within one business day
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-[#088395] dark:border-white/10 dark:bg-white/5 dark:text-cyan-400">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.1em] text-slate-400 uppercase">
                      Enterprise &amp; Teams
                    </p>
                    <p className="text-sm font-semibold text-[#0A2239] dark:text-white">
                      Custom PowerPoint templates &amp; onboarding
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Form Column with subtle vertical divider */}
        <div className="border-t border-slate-200/80 pt-10 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-14 dark:border-white/10">
          {submittedId ? (
            <div
              role="status"
              className="rounded-3xl border border-emerald-500/25 bg-emerald-50/60 p-8 dark:bg-emerald-950/20"
            >
              <CheckCircle2 className="h-9 w-9 text-emerald-600 dark:text-emerald-400" />
              <h2 className="mt-4 font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                Message sent successfully
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Thanks, <span className="font-semibold text-[#0A2239] dark:text-white">{fullName}</span>.
                We&apos;ve logged your inquiry (Ref:{' '}
                <span className="font-semibold text-[#088395] dark:text-cyan-300">{submittedId}</span>
                ) and will reply to{' '}
                <span className="font-semibold text-[#0A2239] dark:text-white">{email}</span> shortly.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0A2239] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#088395] dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0A2239] dark:text-white">
                Send us a message
              </h2>
              <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
                We&apos;ll review your message and follow up by email.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Amara Okafor"
                    className="mt-2 w-full rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#081322] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. amara@company.com"
                    className="mt-2 w-full rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#081322] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="How can we help you?"
                    className="mt-2 w-full rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#081322] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                  {errors.subject && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-referral"
                    className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                  >
                    How did you hear about Eluntra?{' '}
                    <span className="font-normal text-slate-400">(Optional)</span>
                  </label>
                  <select
                    id="contact-referral"
                    value={referralSource}
                    onChange={(e) => setReferralSource(e.target.value)}
                    className="mt-2 w-full cursor-pointer rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 transition-colors focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#081322] dark:text-white dark:focus:border-cyan-400"
                  >
                    <option value="">Select an option...</option>
                    {REFERRAL_SOURCES.map((source) => (
                      <option key={source} value={source}>
                        {source}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#0A2239] dark:text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type your message here..."
                    className="mt-2 w-full resize-y rounded-2xl border border-slate-200/90 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#088395] focus:outline-none dark:border-white/15 dark:bg-[#081322] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-cyan-400"
                  />
                  {errors.message && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Optional attachments */}
                <div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => {
                      handleFileAdd(e.target.files);
                      e.target.value = '';
                    }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0A2239] dark:text-slate-200">
                      Attachments{' '}
                      <span className="font-normal text-slate-400">(Optional, max 3 files, 10MB each)</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-[#088395] hover:text-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400 dark:hover:text-cyan-300 cursor-pointer"
                    >
                      <Paperclip className="h-3.5 w-3.5" />
                      <span>Attach file</span>
                    </button>
                  </div>

                  {attachments.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {attachments.map((file, idx) => (
                        <span
                          key={`${file.name}-${idx}`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                        >
                          <span className="max-w-[180px] truncate">{file.name}</span>
                          <button
                            type="button"
                            aria-label={`Remove ${file.name}`}
                            onClick={() =>
                              setAttachments((prev) => prev.filter((_, i) => i !== idx))
                            }
                            className="text-slate-400 hover:text-rose-500 cursor-pointer"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {submitError && (
                  <p role="alert" className="text-xs font-medium text-rose-600 dark:text-rose-400">
                    {submitError}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-[#0A2239] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0A2239]/20 transition-all hover:-translate-y-0.5 hover:bg-[#088395] disabled:opacity-50 dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Sending message…</span>
                      </>
                    ) : (
                      <>
                        <span>Send message</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
