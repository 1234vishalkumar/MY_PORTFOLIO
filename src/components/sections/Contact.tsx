import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { profile, socials } from '../../data';
import { useResumeDownload } from '../../hooks/useResumeDownload';
import { Badge } from '../ui/Badge';
import { MotionReveal } from '../ui/MotionReveal';
import { SectionHeading } from '../ui/SectionHeading';

/** Public FastAPI backend base URL (set via Render env var VITE_API_URL). No secrets in frontend. */
const API_BASE_URL = (import.meta.env.VITE_API_URL?.trim() || '').replace(/\/+$/, '');
const REQUEST_TIMEOUT_MS = 35_000;

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type SubmitState = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);
  const { status: resumeStatus, handleDownload } = useResumeDownload();

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (form.name.trim().length < 2) next.name = 'Please enter at least 2 characters.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 2) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      next.message = 'Please write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`,
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');
    if (!validate()) return;

    if (!API_BASE_URL) {
      setSubmitState('unconfigured');
      setFeedback(
        'The contact API (VITE_API_URL) is not configured yet for this deployment. Use the button below to open your email app with your message pre-filled, or copy my email address directly.',
      );
      return;
    }

    setSubmitState('submitting');
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
        }),
        signal: controller.signal,
      });

      const data = (await response.json().catch(() => null)) as {
        message?: string;
        detail?: string;
      } | null;

      if (!response.ok) {
        setSubmitState('error');
        setFeedback(
          data?.detail ||
            'The server could not deliver your message right now. Please try emailing me directly.',
        );
        return;
      }

      setSubmitState('success');
      setFeedback(data?.message || 'Message sent successfully. Thank you for reaching out.');
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setSubmitState('error');
      const isTimeout = err instanceof DOMException && err.name === 'AbortError';
      setFeedback(
        isTimeout
          ? 'The contact service took too long to respond (it may be waking up from sleep). Please try again in a moment or email me directly.'
          : 'Unable to reach the contact service right now. Please use the email fallback below.',
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-zinc-200/70 bg-zinc-100/50 py-24 dark:border-zinc-800/70 dark:bg-zinc-950/60 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's build something"
          accent="worthwhile."
          description="Open to full-time roles, internships, and collaborative projects in data analytics, data quality, BI, and software development."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left contact details */}
          <MotionReveal className="flex flex-col gap-5 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800 dark:bg-surface-darkCard">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-accent" />
                <span className="font-mono text-xs uppercase tracking-wider text-accent-dark dark:text-accent">
                  Available for opportunities
                </span>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-left transition-colors hover:border-accent dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <span className="truncate">{profile.email}</span>
                </span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-accent" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-zinc-400" />
                )}
              </button>

              <div className="mt-4 flex flex-col gap-2">
                {socials
                  .filter((s) => s.id !== 'email')
                  .map((s) => {
                    const Icon = s.id === 'github' ? Github : Linkedin;
                    return (
                      <a
                        key={s.id}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm font-medium text-zinc-800 transition-colors hover:border-accent hover:text-accent-dark dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-accent"
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="h-4 w-4 text-zinc-500" />
                          {s.label}
                        </span>
                        <span className="font-mono text-xs text-zinc-500">{s.handle}</span>
                      </a>
                    );
                  })}
              </div>

              <button
                type="button"
                onClick={handleDownload}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-900 bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-accent"
              >
                <Download className="h-4 w-4" />
                {resumeStatus === 'missing' ? 'Add PDF to public/resume' : 'Download Resume'}
              </button>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white/80 p-6 dark:border-zinc-800 dark:bg-surface-darkCard">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Target Roles
              </div>
              <div className="flex flex-wrap gap-2">
                {profile.openToRoles.map((role) => (
                  <Badge key={role}>{role}</Badge>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Right validated form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-zinc-200 bg-white/80 p-6 sm:p-8 dark:border-zinc-800 dark:bg-surface-darkCard"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-accent focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-accent focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Role opportunity, collaboration, or question"
                  className="w-full rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-accent focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Share details about the role, project, or timeline..."
                  className="w-full resize-y rounded-xl border border-zinc-300 bg-zinc-50 px-4 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-accent focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">{errors.message}</p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-accent-soft disabled:opacity-60"
                >
                  {submitState === 'submitting' ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  <span>{submitState === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>

                {!API_BASE_URL && (
                  <span className="font-mono text-[11px] text-zinc-500">
                    Configure <code>VITE_API_URL</code> on Render for direct delivery
                  </span>
                )}
              </div>

              {submitState === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-800 dark:text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              {(submitState === 'error' || submitState === 'unconfigured') && (
                <div
                  role="alert"
                  className="mt-5 flex flex-col gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                  <a
                    href={buildMailtoHref()}
                    className="inline-flex w-fit items-center gap-2 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-950"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Open in Email App
                  </a>
                </div>
              )}
            </form>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
