'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Download,
  Globe,
  Home,
  Leaf,
  LayoutGrid,
  MapPin,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  FileText,
  Users,
  Zap,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { Brand, BrandMark } from '@/components/brand-mark';
import { QuickWinFull } from '@/components/quick-win-item';
import {
  AUDIT,
  QUICK_WINS,
  RADAR_COMPETITORS,
  REVENUE,
  SURFACES,
  type Surface,
  type SurfaceKey,
  type Tone,
} from '@/lib/mock-data';

const ICONS: Record<SurfaceKey, LucideIcon> = {
  homepage: Home,
  locations: MapPin,
  certifications: ShieldCheck,
  sustainability: Leaf,
  rfp: FileText,
  directories: Globe,
  seo: Search,
  ai: Sparkles,
};

const TONE_BG: Record<Tone, string> = {
  poor: 'bg-red-400/[0.12] text-red-400',
  warn: 'bg-amber-400/[0.12] text-amber-400',
  good: 'bg-teal-400/[0.12] text-teal-400',
};

type Props = {
  auditId: string;
};

export function AuditFullReport({ auditId }: Props) {
  return (
    <div className="min-h-screen pb-[100px]">
      {/* Sticky header */}
      <header className="sticky top-0 z-50 flex items-center justify-between gap-5 border-b border-white/[0.06] bg-navy-950/[0.95] px-10 py-4 backdrop-blur-[12px] max-md:flex-wrap max-md:gap-2 max-md:px-4 max-md:py-3">
        <div className="flex min-w-0 items-center gap-4">
          <Link href="/audit" className="flex flex-shrink-0 items-center gap-[10px] text-white no-underline">
            <BrandMark size={30} />
            <span className="font-bold text-[16px] tracking-[-0.01em]">RackSpot</span>
          </Link>
          <div className="h-6 w-px bg-white/10" />
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[7px] text-[12px] font-bold text-white"
            style={{ background: 'linear-gradient(135deg, #1E3A5C, #2D5378)' }}>
            G
          </div>
          <div className="min-w-0">
            <h1 className="text-[14px] font-semibold leading-[1.2] max-md:text-[13px]">{AUDIT.url}</h1>
            <p className="mt-[2px] font-mono text-[11px] text-gray-400 max-md:text-[10px]">
              Audited {AUDIT.date} · /report/{auditId}
            </p>
          </div>
        </div>
        <div className="flex flex-shrink-0 gap-2">
          <ActionButton icon={Share2} label="Share" />
          <ActionButton icon={Download} label="PDF" />
          <ActionButton icon={Calendar} label="Book walkthrough" primary />
        </div>
      </header>

      <main className="mx-auto max-w-[1080px] px-10 py-8 max-md:px-4">
        {/* Hero score */}
        <div className="mb-8 grid grid-cols-[220px_1fr] items-center gap-9 rounded-[16px] border border-white/[0.08] bg-navy-900 p-9 max-md:grid-cols-1 max-md:p-6 max-md:text-center">
          <HeroRing />
          <div>
            <h2 className="mb-[10px] text-[28px] font-bold leading-[1.2] tracking-[-0.015em]">
              Your RackSpot Score™ is <em className="not-italic text-red-400">{AUDIT.score}</em> —
              bottom third of EU operators.
            </h2>
            <p className="mb-[18px] text-[14px] leading-[1.65] text-gray-300">
              The audit identified {AUDIT.issuesFound} specific issues across 8 surfaces. The
              encouraging part: most score gaps are fixable in 2–4 weeks, and three of your
              competitors share the same weaknesses. Here&apos;s the full breakdown.
            </p>
            <div className="flex gap-[22px] max-md:justify-center max-md:flex-wrap">
              <HeroStat num={AUDIT.percentile} label="Percentile" />
              <HeroStat num={String(AUDIT.issuesFound)} label="Issues found" />
              <HeroStat num="5" label="Quick wins" />
              <HeroStat num={`€${(REVENUE.total / 1000).toFixed(0)}k`} label="Revenue at risk" />
            </div>
          </div>
        </div>

        {/* 8-surface accordion */}
        <Section
          icon={LayoutGrid}
          title="8-surface breakdown"
          subtitle="Click any surface to see the screenshots, findings, and recommendations."
        >
          {SURFACES.map((s, idx) => (
            <SurfaceAccordion key={s.key} surface={s} defaultOpen={idx === 0} />
          ))}
        </Section>

        {/* Quick wins */}
        <Section
          icon={Zap}
          title="Top 5 quick wins"
          subtitle="Highest score lift per hour of work. Tick as you go."
        >
          <div className="flex flex-col gap-[10px]">
            {QUICK_WINS.map((w) => (
              <QuickWinFull key={w.num} win={w} />
            ))}
          </div>
        </Section>

        {/* Competitor radar */}
        <Section
          icon={Users}
          title="How you compare"
          subtitle="2 same-city peers + Equinix as best-in-class baseline (dashed)."
        >
          <div className="grid grid-cols-2 items-center gap-7 max-md:grid-cols-1">
            <div className="flex justify-center p-3">
              <RadarChart />
            </div>
            <div className="flex flex-col gap-2">
              {RADAR_COMPETITORS.map((c, i) => {
                const isYou = i === 0;
                const dotClass = ['bg-red-400', 'bg-teal-400', 'bg-amber-400', 'border-[1.5px] border-dashed border-gray-300 bg-transparent'][i];
                const scoreColor = ['#DC2626', '#00C49A', '#F5A623', '#9CA3AF'][i];
                return (
                  <div
                    key={c.name}
                    className={[
                      'flex items-center gap-3 rounded-lg px-3 py-[10px]',
                      isYou
                        ? 'border border-red-400/30 bg-red-400/[0.04]'
                        : 'bg-navy-800',
                    ].join(' ')}
                  >
                    <div className={`h-[10px] w-[10px] flex-shrink-0 rounded-full ${dotClass}`} />
                    <div className="flex-1">
                      <h5 className="text-[13px] font-semibold">{c.name}</h5>
                      <p className="text-[11px] text-gray-400">{c.subtitle}</p>
                    </div>
                    <div
                      className="font-mono text-[16px] font-bold"
                      style={{ color: scoreColor }}
                    >
                      {c.score}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Section>

        {/* Revenue impact */}
        <Section
          icon={TrendingUp}
          title="Revenue impact estimate"
          subtitle="Stranded capacity attributable to your current digital presence gap."
        >
          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            <div
              className="rounded-[12px] border border-amber-400/30 p-[22px] text-center"
              style={{
                background:
                  'linear-gradient(135deg, rgba(245,166,35,.08), rgba(220,38,38,.06))',
              }}
            >
              <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400">
                Annual revenue at risk
              </div>
              <div className="mb-[6px] text-[44px] font-extrabold leading-none tracking-[-0.025em] text-amber-400">
                €{REVENUE.total.toLocaleString('en-US')}
              </div>
              <div className="text-[12px] text-gray-300">Per year, at current performance</div>
            </div>
            <div className="rounded-[12px] border border-amber-400/20 bg-navy-800 p-[22px]">
              <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.14em] text-amber-400">
                How we estimate
              </div>
              <div className="flex flex-col">
                <RevRow label="Estimated rack capacity" value={`${REVENUE.rackCapacity} racks`} />
                <RevRow label="Average MRC per rack" value={`€${REVENUE.mrcPerRack}`} />
                <RevRow label="Current occupancy estimate" value={REVENUE.occupancy} />
                <RevRow label="Conversion uplift from fixes" value={REVENUE.upliftPct} />
                <RevRow label="Annual recoverable" value={`€${REVENUE.total.toLocaleString('en-US')}`} bold />
              </div>
              <p className="mt-3 text-[11px] italic leading-[1.5] text-gray-500">{REVENUE.note}</p>
            </div>
          </div>
        </Section>

        {/* Final CTA */}
        <div className="mt-8 rounded-[18px] border-2 border-teal-400 bg-gradient-to-br from-navy-900 to-navy-800 p-10 text-center max-md:p-7">
          <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-teal-400">
            Ready to fix this?
          </div>
          <h3 className="mb-3 text-[28px] font-bold leading-[1.2] tracking-[-0.015em] max-md:text-[22px]">
            Let&apos;s walk through your audit in{' '}
            <em className="not-italic text-teal-400">20 minutes</em>.
          </h3>
          <p className="mx-auto mb-[26px] max-w-[520px] text-[15px] leading-[1.6] text-gray-300">
            One of our team will run through every finding with you, explain the priority order, and
            answer your questions. No pitch — just useful conversation about your DC&apos;s
            commercial surface.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-[10px] bg-teal-400 px-7 py-[14px] text-[14px] font-bold text-navy-950 hover:bg-teal-300">
              Book a 20-min walkthrough
              <ArrowRight size={14} strokeWidth={2} />
            </button>
            <button className="rounded-[10px] border border-white/15 px-[22px] py-[14px] text-[14px] font-semibold text-gray-300 hover:border-white/30 hover:text-white">
              Download PDF
            </button>
          </div>
        </div>
      </main>

      {/* Floating bottom CTA pill */}
      <div className="fixed bottom-6 left-1/2 z-40 flex -translate-x-1/2 items-center gap-4 rounded-full border border-teal-400/30 bg-navy-900 py-2 pl-[22px] pr-2 shadow-[0_10px_40px_rgba(0,0,0,.5)] max-md:left-4 max-md:right-4 max-md:translate-x-0 max-md:flex-col max-md:gap-[10px] max-md:rounded-[14px] max-md:p-3">
        <div className="text-[13px] text-gray-300">
          <strong className="font-semibold text-white">€{REVENUE.total.toLocaleString('en-US')}/yr</strong>{' '}
          recoverable · 5 quick wins identified
        </div>
        <button className="flex items-center gap-[6px] rounded-full bg-teal-400 px-5 py-[10px] text-[13px] font-bold text-navy-950 max-md:w-full max-md:justify-center">
          Book walkthrough
          <ArrowRight size={13} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}

function ActionButton({
  icon: Icon,
  label,
  primary,
}: {
  icon: LucideIcon;
  label: string;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      className={[
        'flex items-center gap-[6px] rounded-lg px-[14px] py-2 text-[12px] font-semibold max-md:px-[10px] max-md:text-[11px]',
        primary
          ? 'border border-teal-400 bg-teal-400 text-navy-950 hover:bg-teal-300'
          : 'border border-white/[0.08] bg-navy-800 text-white hover:border-white/20',
      ].join(' ')}
    >
      <Icon size={13} strokeWidth={2} />
      {label}
    </button>
  );
}

function HeroStat({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex flex-col">
      <span className="font-mono text-[22px] font-bold">{num}</span>
      <span className="mt-[2px] text-[11px] uppercase tracking-[0.06em] text-gray-400">{label}</span>
    </div>
  );
}

function HeroRing() {
  const stroke = 10;
  const size = 220;
  const radius = (size - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (AUDIT.score / 100) * circumference;
  const center = size / 2;
  return (
    <div className="relative h-[220px] w-[220px] max-md:mx-auto">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={center} cy={center} r={radius} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth={stroke} />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#DC2626"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          style={{ filter: 'drop-shadow(0 0 8px rgba(220,38,38,.4))' }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-[64px] font-extrabold leading-none tracking-[-0.03em] text-red-400">
          {AUDIT.score}
        </div>
        <div className="mt-2 font-mono text-[16px] text-gray-500">/ 100</div>
      </div>
    </div>
  );
}

function Section({
  icon: Icon,
  title,
  subtitle,
  children,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="mb-6 rounded-[16px] border border-white/[0.08] bg-navy-900 p-7 max-md:p-5">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-teal-400/10">
          <Icon size={18} strokeWidth={2} className="text-teal-400" />
        </div>
        <div className="flex-1">
          <h3 className="text-[20px] font-bold tracking-[-0.01em]">{title}</h3>
          <p className="mt-[2px] text-[13px] text-gray-400">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function SurfaceAccordion({ surface, defaultOpen }: { surface: Surface; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = ICONS[surface.key];
  return (
    <div className="mb-[10px] overflow-hidden rounded-[12px] border border-white/[0.05] bg-navy-800">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-[14px] border-none bg-transparent px-5 py-4 text-left text-white transition-colors hover:bg-white/[0.02]"
      >
        <div
          className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[7px] ${
            TONE_BG[surface.tone]
          }`}
        >
          <Icon size={16} strokeWidth={2} />
        </div>
        <div className="flex-1 text-[15px] font-semibold">{surface.name}</div>
        <div
          className={`min-w-[60px] rounded-md px-[10px] py-1 text-center font-mono text-[13px] font-bold ${
            TONE_BG[surface.tone]
          }`}
        >
          {surface.score} / 100
        </div>
        <ChevronRight
          size={16}
          strokeWidth={2}
          className={`text-gray-400 transition-transform ${open ? 'rotate-90' : ''}`}
        />
      </button>
      <div
        className={[
          'overflow-hidden px-5 transition-all duration-300',
          open ? 'max-h-[2000px] pb-6 pt-1' : 'max-h-0',
        ].join(' ')}
      >
        {surface.detail ? (
          <p className="mb-4 text-[13px] leading-[1.6] text-gray-300">{surface.detail}</p>
        ) : null}
        {surface.deepFindings?.map((f, i) => (
          <FindingCard key={i} finding={f} />
        ))}
      </div>
    </div>
  );
}

function FindingCard({ finding }: { finding: Surface['deepFindings'] extends (infer U)[] | undefined ? U : never }) {
  if (!finding) return null;
  return (
    <div className="mb-[10px] grid grid-cols-[160px_1fr] items-start gap-4 rounded-[10px] border border-white/[0.05] bg-navy-950 p-4 max-md:grid-cols-1">
      <div
        className="finding-scanlines relative h-[100px] w-full overflow-hidden rounded-md"
        style={{ background: 'linear-gradient(135deg, #0F2B4E, #1E4178)' }}
      >
        {finding.annotation === 'top' ? (
          <div
            className="absolute border-2 border-amber-400"
            style={{ top: 8, left: 12, right: 12, height: 22, borderRadius: 4, boxShadow: '0 0 0 2px rgba(245,166,35,.2)' }}
          />
        ) : null}
        {finding.annotation === 'bottom' ? (
          <div
            className="absolute border-2 border-amber-400"
            style={{ bottom: 8, left: 12, right: 12, height: 18, borderRadius: 4, boxShadow: '0 0 0 2px rgba(245,166,35,.2)' }}
          />
        ) : null}
      </div>
      <div>
        <h5 className="mb-[5px] flex items-center gap-2 text-[13px] font-semibold">
          {finding.title}
          <SeverityTag severity={finding.severity} />
        </h5>
        <p className="mb-2 text-[12px] leading-[1.55] text-gray-300">{finding.body}</p>
        <div className="mt-2 flex items-center gap-[10px] border-t border-dashed border-white/[0.06] pt-2 text-[11px] text-gray-400">
          Fix: {finding.fix} · <strong className="font-semibold text-teal-400">Difficulty: {finding.difficulty}</strong>
        </div>
      </div>
    </div>
  );
}

function SeverityTag({ severity }: { severity: 'high' | 'medium' | 'low' }) {
  const styles = {
    high: 'bg-red-400/[0.15] text-red-400',
    medium: 'bg-amber-400/[0.15] text-amber-400',
    low: 'bg-teal-400/[0.15] text-teal-400',
  };
  const label = severity === 'high' ? 'High' : severity === 'medium' ? 'Medium' : 'Low';
  return (
    <span
      className={`rounded-[4px] px-[6px] py-[2px] text-[9px] font-bold uppercase tracking-[0.04em] ${styles[severity]}`}
    >
      {label}
    </span>
  );
}

function RevRow({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div
      className={[
        'flex justify-between border-b border-white/[0.05] py-2 text-[13px] last:border-none',
        bold ? 'pt-3 font-bold last:pt-3' : '',
      ].join(' ')}
    >
      <span className="text-gray-300">{label}</span>
      <span className={`font-mono font-semibold ${bold ? 'text-amber-400' : 'text-white'}`}>
        {value}
      </span>
    </div>
  );
}

/* Hand-rolled radar SVG (6-axis hexagon — matches mockup). */
function RadarChart() {
  return (
    <svg viewBox="0 0 360 360" className="w-full max-w-[360px]">
      {/* Concentric hexagonal grids */}
      <polygon
        className="fill-none stroke-white/[0.08]"
        strokeWidth={1}
        points="180,40 297,107 297,253 180,320 63,253 63,107"
      />
      <polygon
        className="fill-none stroke-white/[0.08]"
        strokeWidth={1}
        points="180,75 269,123 269,237 180,285 91,237 91,123"
      />
      <polygon
        className="fill-none stroke-white/[0.08]"
        strokeWidth={1}
        points="180,110 240,140 240,220 180,250 120,220 120,140"
      />
      <polygon
        className="fill-none stroke-white/[0.08]"
        strokeWidth={1}
        points="180,145 211,156 211,204 180,215 149,204 149,156"
      />
      {/* Axis lines */}
      <line x1="180" y1="40" x2="180" y2="320" className="stroke-white/[0.08]" strokeWidth={1} />
      <line x1="63" y1="107" x2="297" y2="253" className="stroke-white/[0.08]" strokeWidth={1} />
      <line x1="297" y1="107" x2="63" y2="253" className="stroke-white/[0.08]" strokeWidth={1} />

      {/* YOU (gigas) */}
      <polygon
        fill="rgba(220,38,38,.2)"
        stroke="#DC2626"
        strokeWidth={2}
        points="180,200 215,165 215,225 180,250 145,225 145,165"
      />
      {/* Peer 1 (Data4 Madrid) */}
      <polygon
        fill="rgba(0,196,154,.08)"
        stroke="#00C49A"
        strokeWidth={1.5}
        points="180,90 270,140 260,210 180,265 105,225 90,130"
      />
      {/* Peer 2 (Interxion Madrid) */}
      <polygon
        fill="rgba(245,166,35,.08)"
        stroke="#F5A623"
        strokeWidth={1.5}
        points="180,120 240,155 230,225 180,255 130,220 110,150"
      />
      {/* Baseline Equinix (dashed) */}
      <polygon
        fill="none"
        stroke="rgba(255,255,255,.4)"
        strokeWidth={1.5}
        strokeDasharray="4 3"
        points="180,55 290,115 290,245 180,310 75,250 70,115"
      />

      {/* Axis labels */}
      <text x="180" y="32" textAnchor="middle" className="fill-gray-300 font-sans text-[10px] font-medium">
        Homepage
      </text>
      <text x="307" y="105" textAnchor="start" className="fill-gray-300 font-sans text-[10px] font-medium">
        Locations
      </text>
      <text x="307" y="258" textAnchor="start" className="fill-gray-300 font-sans text-[10px] font-medium">
        Certifications
      </text>
      <text x="180" y="338" textAnchor="middle" className="fill-gray-300 font-sans text-[10px] font-medium">
        RFP Intake
      </text>
      <text x="53" y="258" textAnchor="end" className="fill-gray-300 font-sans text-[10px] font-medium">
        Directories
      </text>
      <text x="53" y="105" textAnchor="end" className="fill-gray-300 font-sans text-[10px] font-medium">
        AI Citation
      </text>
    </svg>
  );
}
