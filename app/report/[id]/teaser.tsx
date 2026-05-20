'use client';

import { useRouter } from 'next/navigation';
import { ArrowRight, Lock, Share2, Users, Zap } from 'lucide-react';
import { Brand } from '@/components/brand-mark';
import { SurfaceCard } from '@/components/surface-card';
import { QuickWinTeaser } from '@/components/quick-win-item';
import {
  AUDIT,
  COMPETITORS,
  QUICK_WINS,
  TEASER_LOCKED,
  TEASER_VISIBLE,
  surface,
} from '@/lib/mock-data';

type Props = {
  auditId: string;
};

export function AuditTeaser({ auditId }: Props) {
  const router = useRouter();
  const goSignup = () => router.push(`/signup?audit=${auditId}`);

  return (
    <div className="min-h-screen pb-20">
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-white/[0.06] bg-navy-950 px-10 py-5 max-md:px-5">
        <Brand />
        <div className="font-mono text-[12px] text-gray-400">
          Audit · <strong className="font-medium text-white">{AUDIT.url}</strong> · {AUDIT.date}
        </div>
      </header>

      <main className="mx-auto max-w-[1080px] px-10 pb-[60px] pt-8 max-md:px-5 max-md:pb-20">
        {/* Score hero */}
        <div className="mb-7 grid grid-cols-[200px_1fr_auto] items-center gap-8 rounded-[16px] border border-white/[0.08] bg-navy-900 p-9 max-md:grid-cols-1 max-md:p-6 max-md:text-center">
          <ScoreRing />
          <div className="max-md:order-2">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-red-400">
              RackSpot Score™ — Poor
            </div>
            <h1 className="mb-[10px] text-[24px] font-bold leading-[1.25] tracking-[-0.01em]">
              Your digital presence has room to grow.
            </h1>
            <p className="max-w-[380px] text-[14px] leading-[1.6] text-gray-300 max-md:mx-auto">
              Your score of {AUDIT.score} places you in the bottom third of European colo operators.
              The good news: most of what&apos;s broken is fixable in 2–4 weeks. Here&apos;s what we
              found.
            </p>
          </div>
          <div className="min-w-[160px] rounded-[12px] border border-red-400/20 bg-navy-800 px-[22px] py-[18px] text-center max-md:order-3">
            <div className="text-[28px] font-extrabold tracking-[-0.02em] text-red-400">
              {AUDIT.percentile}
            </div>
            <div className="mt-1 text-[11px] font-medium text-gray-400">
              percentile
              <br />
              vs EU operators
            </div>
          </div>
        </div>

        {/* Surfaces 3+5 */}
        <h2 className="mb-2 text-[22px] font-bold tracking-[-0.01em]">Your 8-surface breakdown</h2>
        <p className="mb-5 text-[14px] text-gray-400">
          3 of 8 surfaces shown. Sign up to unlock the rest — including the surfaces where you score
          better.
        </p>

        <div className="mb-8 grid grid-cols-2 gap-3 max-md:grid-cols-1">
          {TEASER_VISIBLE.map((key) => (
            <SurfaceCard key={key} surface={surface(key)} />
          ))}
          {TEASER_LOCKED.map((key) => (
            <SurfaceCard key={key} surface={surface(key)} locked />
          ))}
        </div>

        {/* Quick wins */}
        <div className="mb-7 rounded-[14px] border border-white/[0.08] bg-navy-900 p-6">
          <div className="mb-[18px] flex items-center gap-[10px]">
            <Zap size={20} strokeWidth={2} className="text-teal-400" />
            <span className="text-[18px] font-bold">Top 5 quick wins</span>
          </div>
          <div className="flex flex-col gap-[10px]">
            <QuickWinTeaser win={QUICK_WINS[0]} />
            <QuickWinTeaser win={QUICK_WINS[1]} />
            <QuickWinTeaser win={QUICK_WINS[2]} locked />
            <QuickWinTeaser win={QUICK_WINS[3]} locked />
            <QuickWinTeaser win={QUICK_WINS[4]} locked />
          </div>
        </div>

        {/* Competitor preview */}
        <div className="mb-7 rounded-[14px] border border-white/[0.08] bg-navy-900 p-6">
          <div className="mb-[18px] flex items-center gap-[10px]">
            <Users size={20} strokeWidth={2} className="text-teal-400" />
            <span className="text-[18px] font-bold">How you compare</span>
          </div>
          {COMPETITORS.map((c, i) => {
            const isLast = i === COMPETITORS.length - 1;
            return (
              <div
                key={i}
                className={[
                  'relative flex items-center gap-[18px] py-[14px] max-md:flex-wrap',
                  c.locked ? 'opacity-50' : '',
                  !isLast ? 'border-b border-white/[0.05]' : '',
                ].join(' ')}
              >
                <div
                  className={[
                    'flex h-[38px] w-[38px] flex-shrink-0 items-center justify-center rounded-lg text-[11px] font-bold',
                    c.initials === 'YOU'
                      ? 'bg-red-400/[0.15] text-red-400'
                      : 'bg-navy-800 text-gray-300',
                    c.locked ? '[filter:blur(5px)]' : '',
                  ].join(' ')}
                >
                  {c.initials}
                </div>
                <div className="flex-1">
                  <h4 className={`text-[14px] font-semibold ${c.locked ? '[filter:blur(4px)]' : ''}`}>
                    {c.name}
                  </h4>
                  <p className="text-[12px] text-gray-400">{c.subtitle}</p>
                </div>
                <div className="h-[6px] w-[200px] flex-shrink-0 overflow-hidden rounded-[3px] bg-white/[0.06] max-md:order-[99] max-md:w-full">
                  <div
                    className="h-full rounded-[3px]"
                    style={{
                      width: `${c.score}%`,
                      background:
                        c.initials === 'YOU'
                          ? '#DC2626'
                          : c.locked
                            ? '#4B5563'
                            : '#00C49A',
                    }}
                  />
                </div>
                {c.locked ? (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 transform">
                    <div className="flex items-center gap-[6px] rounded-md border border-teal-400/20 bg-navy-800 px-[10px] py-[4px] text-[11px] font-semibold text-teal-400">
                      <Lock size={11} strokeWidth={2} />
                      Locked
                    </div>
                  </div>
                ) : (
                  <div
                    className="flex-shrink-0 text-right font-mono text-[18px] font-bold min-w-[60px]"
                    style={{ color: c.initials === 'YOU' ? '#DC2626' : '#00C49A' }}
                  >
                    {c.score}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Revenue teaser */}
        <div
          className="mb-8 rounded-[14px] border border-amber-400/25 p-7 text-center"
          style={{
            background:
              'linear-gradient(135deg, rgba(245,166,35,.08), rgba(220,38,38,.06))',
          }}
        >
          <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber-400">
            Revenue impact estimate
          </div>
          <div className="mb-[14px] text-[17px] font-semibold">
            Estimated annual revenue at risk from your current digital presence
          </div>
          <div
            className="mb-2 select-none text-[56px] font-extrabold leading-none tracking-[-0.03em] text-amber-400"
            style={{ filter: 'blur(8px)' }}
          >
            €███,███
          </div>
          <div className="text-[13px] text-gray-300">
            Based on stranded-capacity modelling ·{' '}
            <strong className="text-white">Sign up to see the full number</strong>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-[16px] border-2 border-teal-400 bg-navy-900 p-8 text-center">
          <div className="mb-4 inline-flex items-center gap-[6px] rounded-full bg-teal-400/10 px-3 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em] text-teal-400">
            <Lock size={10} strokeWidth={2} />
            5 surfaces · 3 quick wins · 2 competitors locked
          </div>
          <h2 className="mb-2 text-[26px] font-bold tracking-[-0.01em]">
            Unlock your full <em className="not-italic text-teal-400">8-surface report</em>
          </h2>
          <p className="mx-auto mb-[22px] max-w-[480px] text-[14px] text-gray-300">
            See the 5 hidden surfaces, all quick wins with difficulty ratings, all 3 competitor
            benchmarks, and the full revenue impact estimate. Free during design partner phase.
          </p>
          <button
            onClick={goSignup}
            className="inline-flex items-center gap-2 rounded-[10px] bg-teal-400 px-8 py-[14px] text-[14px] font-bold text-navy-950 transition-colors hover:bg-teal-300"
          >
            Get my full report — Free
            <ArrowRight size={14} strokeWidth={2} />
          </button>
          <button
            onClick={() => alert('Share link copied to clipboard (mockup)')}
            className="ml-[10px] inline-flex items-center gap-[6px] rounded-[10px] border border-white/10 bg-transparent px-[22px] py-[14px] text-[13px] text-gray-300 hover:border-white/25 hover:text-white max-md:ml-0 max-md:mt-[10px]"
          >
            <Share2 size={14} strokeWidth={2} />
            Share this score
          </button>
          <p className="mt-[18px] text-[12px] text-gray-400">
            <strong className="text-teal-400">87% of operators</strong> who see their score unlock
            the full report
          </p>
        </div>
      </main>

      {/* Sticky mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-[100] hidden items-center justify-between gap-3 border-t border-teal-400/25 bg-navy-900/[0.97] px-5 py-3 backdrop-blur-[12px] max-md:flex">
        <div className="text-[12px] text-gray-300">
          Score: <strong className="text-red-400">{AUDIT.score}/100</strong> · 5 surfaces locked
        </div>
        <button
          onClick={goSignup}
          className="flex-1 rounded-lg bg-teal-400 px-[18px] py-[10px] text-[13px] font-bold text-navy-950"
        >
          Unlock full report
        </button>
      </div>
    </div>
  );
}

function ScoreRing() {
  /* Static red ring at 34% with red glow. */
  const stroke = 10;
  const size = 200;
  const radius = (size - stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;
  const dash = (AUDIT.score / 100) * circumference;
  const center = size / 2;

  return (
    <div className="relative h-[200px] w-[200px] max-md:mx-auto">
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
          style={{
            transition: 'stroke-dasharray 1.5s cubic-bezier(.4,.2,.2,1)',
            filter: 'drop-shadow(0 0 8px rgba(220,38,38,.4))',
          }}
        />
      </svg>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-[56px] font-extrabold leading-none tracking-[-0.03em] text-red-400">
          {AUDIT.score}
        </div>
        <div className="mt-[6px] font-mono text-[16px] text-gray-500">/ 100</div>
      </div>
    </div>
  );
}
