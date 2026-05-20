'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Home,
  MapPin,
  ShieldCheck,
  Leaf,
  FileText,
  Globe,
  Search,
  Sparkles,
  ArrowRight,
  Check,
} from 'lucide-react';
import { Brand } from '@/components/brand-mark';

const SURFACES = [
  {
    num: '01',
    name: 'Homepage',
    desc: 'Value proposition clarity, trust signals, and CTA strength in the first 600 pixels.',
    Icon: Home,
  },
  {
    num: '02',
    name: 'Location pages',
    desc: 'Per-site detail — power capacity, connectivity options, certifications, ecosystem access.',
    Icon: MapPin,
  },
  {
    num: '03',
    name: 'Certifications',
    desc: 'SOC 2, ISO 27001, PCI-DSS visibility and freshness of compliance evidence.',
    Icon: ShieldCheck,
  },
  {
    num: '04',
    name: 'Sustainability / ESG',
    desc: 'Green energy disclosure, PUE transparency, carbon reporting — what enterprise buyers now require.',
    Icon: Leaf,
  },
  {
    num: '05',
    name: 'RFP / Quote intake',
    desc: 'Field count, friction score, response-time promise. Every extra field drops conversion by 11%.',
    Icon: FileText,
  },
  {
    num: '06',
    name: 'Third-party directories',
    desc: 'Baxtel, Cloudscene, DataCenterMap — presence, completeness, and freshness of your listings.',
    Icon: Globe,
  },
  {
    num: '07',
    name: 'Organic search',
    desc: 'Ranking position for "colocation [city]" and high-intent buyer keywords in your market.',
    Icon: Search,
  },
  {
    num: '08',
    name: 'AI citation',
    desc: 'Whether ChatGPT and Perplexity cite you for buyer-intent queries — the new SEO surface.',
    Icon: Sparkles,
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Enter your URL',
    desc: "Paste your data center's homepage. We auto-detect up to 5 key subpages.",
  },
  {
    n: '02',
    title: 'AI analysis',
    desc: 'Claude analyses each page against 8 DC-specific surfaces with OTA-derived signals.',
  },
  {
    n: '03',
    title: 'Preview score',
    desc: 'See your RackSpot Score™ and three surfaces immediately. No signup required.',
  },
  {
    n: '04',
    title: 'Full report',
    desc: 'Unlock all 8 surfaces, peer benchmark, quick wins, and revenue impact estimate.',
  },
];

const FAQS = [
  {
    q: "What's actually free, and what's behind signup?",
    a: 'The full audit runs on the free tier — we score all 8 surfaces. You see 3 surfaces (Homepage, Organic Search, AI Citation), your overall RackSpot Score™, the top 2 quick wins, and one competitor score immediately, with no signup. To see the remaining 5 surfaces, all 5 quick wins, all 3 competitor benchmarks, and the revenue impact estimate, you sign up with email + company. No credit card required.',
    open: true,
  },
  {
    q: 'How accurate is the AI compared to a human audit?',
    a: 'The audit catches 85–90% of what a senior consultant would find in a heuristic review — and does it in 60 seconds against 8 surfaces every time, instead of 2 weeks against whatever the consultant happens to notice. Where humans still win: brand-specific nuance, internal team dynamics, and judgment calls that require operator context.',
  },
  {
    q: 'What happens to my data and screenshots?',
    a: 'We capture screenshots of your publicly visible pages only — same data any visitor sees. Screenshots are stored in our EU-hosted Supabase instance (Frankfurt region) and used solely to generate your audit report. We never share, sell, or use them for AI training. GDPR-compliant by design. Full details in our privacy policy.',
  },
  {
    q: 'Can a competitor audit our site without us knowing?',
    a: 'Audit reports are private by default — only the URL submitter can see the full report. The shareable URL only renders the teaser to non-signed-in viewers. If you want to share your audit publicly (e.g. on LinkedIn), you toggle a public-share flag in your dashboard.',
  },
  {
    q: 'How is this different from a generic SEO or CRO audit?',
    a: 'Generic audit tools score "any website." We score data centers specifically — PUE disclosure, cross-connect fee visibility, board basis clarity, cloud on-ramp proximity, Baxtel/Cloudscene/DataCenterMap presence, AI citation for DC buyer queries. None of those exist in a horizontal CRO tool. The prompts, surfaces, and benchmarks are tuned for the operator world.',
  },
  {
    q: "What's the catch — why is this free?",
    a: "It's our lead-gen tool. RackSpot's paid product is a commercial OS for DC sales teams — quoting, capacity dashboards, buyer portals. The audit shows you what's broken; the platform helps you fix it. We assume some audit users will want to talk after seeing their score. No pressure if you don't.",
  },
];

const TRUST_LOGOS = ['EQUINIX', 'COLT DCS', 'GIGAS', 'CLARANET', 'PTISP', 'AIRE NETWORKS'];

export default function AuditLandingPage() {
  const router = useRouter();
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 600);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    router.push('/report/abc123?state=running');
  }

  return (
    <div className="min-h-screen pb-0">
      {/* Header */}
      <header className="sticky top-0 z-[100] flex items-center justify-between border-b border-white/[0.06] bg-navy-950/[0.92] px-10 py-4 backdrop-blur-[12px] max-md:px-5">
        <Link href="#" className="no-underline text-white">
          <Brand size={30} />
        </Link>
        <nav className="text-[13px] text-gray-400">
          <Link href="#" className="text-gray-300 no-underline hover:text-teal-400">
            Home
          </Link>
          <span className="mx-2 text-gray-500">›</span>
          <span className="text-white">Free Audit</span>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-hero-backdrop relative overflow-hidden px-10 pb-[60px] pt-20 max-md:px-5 max-md:pb-10 max-md:pt-[60px]">
        <div className="relative mx-auto max-w-[880px] text-center">
          <div className="mb-6 inline-flex items-center gap-[7px] rounded-full border border-teal-400/25 bg-teal-400/10 px-[14px] py-[6px] text-[11px] font-semibold uppercase tracking-[0.1em] text-teal-400">
            <span className="h-[5px] w-[5px] animate-pulse-dot rounded-full bg-teal-400" />
            Free · No signup to start · 60 seconds
          </div>
          <h1
            className="mb-[18px] font-extrabold leading-[1.05] tracking-[-0.025em]"
            style={{ fontSize: 'clamp(38px, 5vw, 58px)' }}
          >
            Score your DC&apos;s <em className="not-italic text-teal-400">digital presence</em>
            <br />
            in under 60 seconds.
          </h1>
          <p className="mx-auto mb-9 max-w-[580px] text-[18px] leading-[1.6] text-gray-300">
            The only audit built specifically for colocation operators. We score 8 surfaces buyers
            actually look at — and tell you where you&apos;re losing deals.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mb-4 flex max-w-[580px] gap-[10px] rounded-[12px] border-[1.5px] border-white/10 bg-navy-900 p-[6px] transition-colors focus-within:border-teal-400 max-md:flex-col max-md:p-2"
          >
            <input
              type="text"
              defaultValue="https://gigas.com"
              placeholder="https://your-datacenter.com"
              required
              className="flex-1 border-none bg-transparent px-4 py-[14px] text-[15px] text-white outline-none placeholder:text-gray-500"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-[6px] rounded-lg bg-teal-400 px-[26px] py-[14px] text-[14px] font-bold text-navy-950 transition-colors hover:bg-teal-300 max-md:w-full"
            >
              Run free audit
              <ArrowRight size={14} strokeWidth={2} />
            </button>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[12px] text-gray-400">
            {['8 surfaces analysed', '6 pages per audit', '3 competitors benchmarked', 'No credit card'].map(
              (t) => (
                <span key={t} className="flex items-center gap-[6px]">
                  <Check size={12} strokeWidth={2} className="text-teal-400" />
                  {t}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <div className="border-y border-white/[0.06] bg-navy-900 p-10">
        <div className="mx-auto max-w-[1080px] text-center">
          <div className="mb-[18px] text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">
            Methodology validated with operators from
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 opacity-50">
            {TRUST_LOGOS.map((logo) => (
              <div key={logo} className="text-[14px] font-semibold tracking-[0.02em] text-gray-300">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8 surfaces */}
      <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 px-10 py-20 max-md:px-5 max-md:py-[60px]">
        <div className="mx-auto max-w-[1080px]">
          <div className="mb-[10px] text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-400">
            What we score
          </div>
          <h2 className="mb-[14px] text-center text-[36px] font-bold leading-[1.15] tracking-[-0.02em]">
            8 surfaces every DC buyer evaluates
          </h2>
          <p className="mx-auto mb-12 max-w-[620px] text-center text-[16px] leading-[1.6] text-gray-300">
            These are the surfaces that decide whether your prospect requests a quote or closes the
            tab. Each is scored 0–100 and weighted into your overall RackSpot Score™.
          </p>

          <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1">
            {SURFACES.map(({ num, name, desc, Icon }) => (
              <div
                key={num}
                className="group rounded-[14px] border border-white/[0.08] bg-navy-900 p-6 transition-all hover:-translate-y-0.5 hover:border-teal-400/30"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-mono text-[11px] font-medium text-gray-500">{num}</span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/10">
                    <Icon size={18} strokeWidth={2} className="text-teal-400" />
                  </div>
                  <span className="ml-auto flex-1 text-[17px] font-semibold">{name}</span>
                </div>
                <p className="text-[14px] leading-[1.55] text-gray-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-10 py-20 max-md:px-5 max-md:py-[60px]">
        <div className="mx-auto max-w-[1080px]">
          <div className="mb-[10px] text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-400">
            How it works
          </div>
          <h2 className="mb-[14px] text-center text-[36px] font-bold leading-[1.15] tracking-[-0.02em]">
            From URL to insight in 60 seconds
          </h2>
          <p className="mx-auto mb-12 max-w-[620px] text-center text-[16px] leading-[1.6] text-gray-300">
            No installation, no integration, no sales call required to start.
          </p>

          <div className="grid grid-cols-4 gap-4 max-md:grid-cols-1">
            {STEPS.map(({ n, title, desc }) => (
              <div key={n} className="relative rounded-[14px] border border-white/[0.08] bg-navy-900 p-[22px]">
                <div className="mb-2 font-mono text-[32px] font-bold leading-none text-teal-400/30">
                  {n}
                </div>
                <div className="mb-[6px] text-[15px] font-semibold">{title}</div>
                <div className="text-[13px] leading-[1.5] text-gray-300">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950 px-10 py-20 max-md:px-5 max-md:py-[60px]">
        <div className="mx-auto max-w-[1080px]">
          <div className="mb-[10px] text-center text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-400">
            Frequently asked
          </div>
          <h2 className="mb-[14px] text-center text-[36px] font-bold leading-[1.15] tracking-[-0.02em]">
            Questions data center operators ask
          </h2>
          <p className="mx-auto mb-12 max-w-[620px] text-center text-[16px] leading-[1.6] text-gray-300">
            Direct answers. No marketing fluff.
          </p>

          <div className="mx-auto flex max-w-[720px] flex-col gap-2">
            {FAQS.map(({ q, a, open }) => (
              <div
                key={q}
                className="rounded-[12px] border border-white/[0.08] bg-navy-900 [&[open]]:bg-teal-400/[0.03]"
              >
                <details open={open} className="group px-[22px] py-[18px]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-medium [&::-webkit-details-marker]:hidden">
                    <span>{q}</span>
                    <span className="text-[22px] font-light leading-none text-teal-400 transition-transform group-open:rotate-180">
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-[14px] leading-[1.65] text-gray-300">{a}</p>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky CTA */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 items-center justify-center gap-[14px] border-t border-teal-400/25 bg-navy-900 px-10 py-[14px] backdrop-blur-[12px] max-md:flex-wrap max-md:px-5 max-md:py-3 ${
          showSticky ? 'flex' : 'hidden'
        }`}
      >
        <input
          type="text"
          defaultValue="https://gigas.com"
          placeholder="https://your-datacenter.com"
          className="max-w-[360px] flex-1 rounded-lg border border-white/10 bg-navy-800 px-[14px] py-[10px] text-[14px] text-white outline-none"
        />
        <button
          type="button"
          onClick={() => router.push('/report/abc123?state=running')}
          className="rounded-lg bg-teal-400 px-[22px] py-[10px] text-[13px] font-bold text-navy-950 hover:bg-teal-300"
        >
          Run free audit
        </button>
      </div>

      <footer className="border-t border-white/[0.06] p-10 text-center text-[12px] text-gray-500">
        © 2026 RackSpot. Built in Portugal 🇵🇹 · The commercial OS for data center sales.
      </footer>
    </div>
  );
}
