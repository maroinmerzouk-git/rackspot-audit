'use client';

import { Suspense, useState, type FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check, Lock } from 'lucide-react';
import { Brand } from '@/components/brand-mark';
import { AUDIT } from '@/lib/mock-data';

function SignupInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const auditId = searchParams.get('audit') ?? AUDIT.id;
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');

  const goReport = () => router.push(`/report/${auditId}?unlocked=true`);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    goReport();
  }

  return (
    <div className="bg-signup-backdrop relative min-h-screen">
      <header className="relative z-10 flex items-center justify-between border-b border-white/[0.06] px-10 py-5 max-md:px-5">
        <Brand />
        <Link
          href={`/report/${auditId}`}
          className="flex items-center gap-[6px] text-[13px] text-gray-400 no-underline hover:text-white"
        >
          <ArrowLeft size={14} strokeWidth={2} />
          Back to preview
        </Link>
      </header>

      <main className="relative z-[1] mx-auto grid max-w-[980px] grid-cols-2 items-center gap-12 px-10 py-12 max-md:grid-cols-1 max-md:gap-8 max-md:px-5 max-md:py-8">
        <aside className="rounded-[16px] border border-white/[0.08] bg-navy-900 p-7 max-md:order-2 max-md:p-[22px]">
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-400">
            You&apos;re unlocking
          </div>
          <h2 className="mb-5 text-[22px] font-bold leading-[1.2] tracking-[-0.01em]">
            The full 8-surface report for {AUDIT.url}
          </h2>

          <div className="mb-6 flex flex-col gap-[14px]">
            <PreviewItem
              title="5 hidden surfaces revealed"
              body="Location pages, Certifications, Sustainability, RFP intake, Directories"
            />
            <PreviewItem
              title="All 5 quick wins"
              body="With difficulty ratings and step-by-step fixes"
            />
            <PreviewItem
              title="3 competitor benchmarks"
              body="Radar chart, score table, gap analysis per surface"
            />
            <PreviewItem
              title="Revenue impact estimate"
              body="Stranded-capacity model with your real number"
            />
            <PreviewItem
              title="PDF export + shareable URL"
              body="Branded report you can send to your team"
            />
          </div>

          <div className="flex items-center gap-[14px] rounded-[12px] border border-white/[0.06] bg-navy-800 px-[18px] py-4">
            <div className="text-[34px] font-extrabold leading-none tracking-[-0.02em] text-red-400">
              {AUDIT.score}
            </div>
            <div className="flex-1">
              <h4 className="text-[13px] font-semibold">Your RackSpot Score™</h4>
              <p className="mt-[2px] text-[12px] text-gray-400">
                {AUDIT.url} · {AUDIT.percentile} percentile vs EU operators
              </p>
            </div>
          </div>
        </aside>

        <section className="px-3 max-md:px-0">
          <div className="mb-[18px] inline-flex items-center gap-[6px] rounded-full border border-teal-400/25 bg-teal-400/10 px-3 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em] text-teal-400">
            <Lock size={10} strokeWidth={2} />
            Free during design partner phase
          </div>
          <h1 className="mb-3 text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] max-md:text-[26px]">
            Sign in to <em className="not-italic text-teal-400">unlock</em> the full report
          </h1>
          <p className="mb-7 text-[15px] leading-[1.6] text-gray-300">
            No credit card. No password to invent. Takes 10 seconds.
          </p>

          <button
            type="button"
            onClick={goReport}
            className="mb-[14px] flex w-full items-center justify-center gap-[10px] rounded-[10px] bg-white px-[18px] py-[13px] text-[14px] font-semibold text-navy-950 transition-colors hover:bg-gray-300"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <div className="my-[18px] flex items-center gap-[14px] text-[11px] font-medium uppercase tracking-[0.08em] text-gray-500">
            <div className="h-px flex-1 bg-white/[0.08]" />
            or
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-[14px]">
              <label htmlFor="email" className="mb-[6px] block text-[12px] font-medium text-gray-300">
                Work email
              </label>
              <input
                id="email"
                type="email"
                required
                placeholder="you@yourcompany.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-navy-900 px-[14px] py-[11px] text-[14px] text-white outline-none transition-colors focus:border-teal-400 placeholder:text-gray-500"
              />
            </div>
            <div className="mb-[14px]">
              <label htmlFor="company" className="mb-[6px] block text-[12px] font-medium text-gray-300">
                Company name
              </label>
              <input
                id="company"
                type="text"
                required
                placeholder="Gigas Hosting"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-navy-900 px-[14px] py-[11px] text-[14px] text-white outline-none transition-colors focus:border-teal-400 placeholder:text-gray-500"
              />
            </div>
            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-[10px] bg-teal-400 px-[18px] py-[13px] text-[14px] font-bold text-navy-950 transition-colors hover:bg-teal-300"
            >
              Send me a magic link
              <ArrowRight size={14} strokeWidth={2} />
            </button>
          </form>

          <p className="mt-[14px] text-center text-[11px] leading-[1.6] text-gray-500">
            We&apos;ll email a one-click link to{' '}
            <strong className="font-mono font-medium text-gray-300">your work email</strong>. No
            password, no friction.
          </p>

          <div className="mt-[22px] flex flex-wrap justify-center gap-[18px] text-[11px] text-gray-500">
            {['EU data residency', 'GDPR compliant', 'No credit card'].map((t) => (
              <span key={t} className="flex items-center gap-[5px]">
                <Check size={12} strokeWidth={2.5} className="text-teal-400" />
                {t}
              </span>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function PreviewItem({ title, body }: { title: string; body: string }) {
  return (
    <div className="flex gap-3 text-[14px]">
      <div className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-teal-400/[0.15]">
        <Check size={11} strokeWidth={2.5} className="text-teal-400" />
      </div>
      <div>
        <strong className="font-semibold">{title}</strong>
        <p className="mt-[2px] text-[13px] text-gray-300">{body}</p>
      </div>
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-signup-backdrop relative min-h-screen">
          <header className="flex items-center justify-between border-b border-white/[0.06] px-10 py-5">
            <Brand />
          </header>
        </div>
      }
    >
      <SignupInner />
    </Suspense>
  );
}
