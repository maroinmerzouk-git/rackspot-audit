'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lightbulb } from 'lucide-react';
import { Brand } from '@/components/brand-mark';
import { ProgressRing } from '@/components/progress-ring';
import { ServerRack } from '@/components/server-rack';
import { AUDIT } from '@/lib/mock-data';
import { STEPS, FACTS, PAGES, TOTAL_DURATION } from '@/lib/audit-steps';

type Props = {
  auditId: string;
};

export function AuditProgress({ auditId }: Props) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [doneSteps, setDoneSteps] = useState<number[]>([]);
  const [stepTimes, setStepTimes] = useState<Record<number, number>>({});
  const [percent, setPercent] = useState(0);
  const [shownShots, setShownShots] = useState(0);
  const [factIdx, setFactIdx] = useState(0);
  const [factFading, setFactFading] = useState(false);
  const [allDone, setAllDone] = useState(false);

  const startRef = useRef<number>(Date.now());

  /* Drive the step machine. */
  useEffect(() => {
    const start = Date.now();
    startRef.current = start;
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    let elapsed = 0;
    STEPS.forEach((step, idx) => {
      // start this step
      timeouts.push(
        setTimeout(() => {
          setCurrentStep(idx);
        }, elapsed),
      );
      elapsed += step.duration;
      // mark step done at the end of its duration
      timeouts.push(
        setTimeout(() => {
          setDoneSteps((d) => (d.includes(idx) ? d : [...d, idx]));
          setStepTimes((t) => ({ ...t, [idx]: Date.now() - start }));
        }, elapsed),
      );
    });

    // overall finish
    timeouts.push(
      setTimeout(() => {
        setAllDone(true);
      }, elapsed),
    );

    // redirect to teaser ~1.5s after final step completes
    timeouts.push(
      setTimeout(() => {
        router.replace(`/report/${auditId}`);
      }, elapsed + 1500),
    );

    return () => timeouts.forEach(clearTimeout);
  }, [router, auditId]);

  /* Reveal page screenshots during step 1 (matches original cascading reveal). */
  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    PAGES.forEach((_, i) => {
      timeouts.push(setTimeout(() => setShownShots((s) => Math.max(s, i + 1)), 400 + i * 500));
    });
    return () => timeouts.forEach(clearTimeout);
  }, []);

  /* Percent ring tick. */
  useEffect(() => {
    const tick = setInterval(() => {
      const e = Date.now() - startRef.current;
      const p = Math.min(100, (e / TOTAL_DURATION) * 100);
      setPercent(p);
      if (p >= 100) clearInterval(tick);
    }, 100);
    return () => clearInterval(tick);
  }, []);

  /* Rotate facts every 5s with a fade. */
  useEffect(() => {
    const tick = setInterval(() => {
      setFactFading(true);
      setTimeout(() => {
        setFactIdx((i) => (i + 1) % FACTS.length);
        setFactFading(false);
      }, 500);
    }, 5000);
    return () => clearInterval(tick);
  }, []);

  const fmt = (ms: number) => `${Math.floor(ms / 1000)}s`;

  return (
    <div className="bg-audit-backdrop relative min-h-screen overflow-x-hidden">
      <header className="relative z-10 flex items-center justify-between border-b border-white/[0.06] px-10 py-5 max-md:px-5">
        <Brand />
        <div className="rounded-md border border-white/[0.08] bg-white/[0.04] px-3 py-[6px] font-mono text-[12px] text-gray-300">
          analysing: {AUDIT.url}
        </div>
      </header>

      <main className="relative z-[1] mx-auto grid max-w-[1200px] grid-cols-[280px_1fr] gap-10 px-10 pb-[60px] pt-8 max-md:grid-cols-1 max-md:gap-6 max-md:px-5 max-md:pt-6">
        <ServerRack currentStep={currentStep} done={allDone} />

        <section className="flex flex-col gap-7">
          <div className="mb-2 text-center">
            <div className="mb-[10px] text-[11px] font-semibold uppercase tracking-[0.14em] text-teal-400">
              Auditing your data center
            </div>
            <h1 className="mb-2 text-[32px] font-bold leading-[1.15] tracking-[-0.02em] max-md:text-[26px]">
              {allDone ? 'Your audit is ready' : 'Analysing 8 surfaces against 24 competitors'}
            </h1>
            <p className="text-[15px] text-gray-300">
              {allDone
                ? 'Redirecting to your results…'
                : 'Typically takes 60–90 seconds. You can keep this tab open or we’ll email you when ready.'}
            </p>
          </div>

          <div className="relative my-3 flex justify-center">
            <ProgressRing percent={percent} size={200} stroke={6} />
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <div className="font-mono-tight text-[44px] font-bold leading-none tracking-[-0.03em] max-md:text-[36px]">
                {Math.round(percent)}%
              </div>
              <div className="mt-2 text-[11px] font-medium uppercase tracking-[0.08em] text-gray-400">
                Complete
              </div>
            </div>
          </div>

          {/* Step feed */}
          <div className="rounded-[14px] border border-white/[0.08] bg-navy-900 px-6 py-5">
            <div className="mb-[14px] text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
              Live status feed
            </div>
            <div className="flex flex-col gap-[10px]">
              {STEPS.map((step, idx) => {
                const isCurrent = idx === currentStep && !doneSteps.includes(idx);
                const isDone = doneSteps.includes(idx);
                const isShown = idx <= currentStep;
                return (
                  <div
                    key={step.id}
                    className={[
                      'flex items-center gap-3 text-[14px] transition-all duration-300',
                      isShown ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0',
                      isCurrent ? 'text-white' : isDone ? 'text-gray-300' : '',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-full text-[11px]',
                        isCurrent
                          ? 'animate-spinner-rotate border-[1.5px] border-amber-400 bg-amber-400/15 text-amber-400'
                          : isDone
                            ? 'bg-teal-400 text-navy-950'
                            : 'bg-transparent',
                      ].join(' ')}
                    >
                      {isCurrent ? (
                        <span
                          className="block h-[6px] w-[6px] rounded-full"
                          style={{
                            border: '1.5px solid currentColor',
                            borderBottomColor: 'transparent',
                            borderRightColor: 'transparent',
                          }}
                        />
                      ) : isDone ? (
                        <span className="text-[11px] font-bold">✓</span>
                      ) : null}
                    </div>
                    <div>{step.feed}</div>
                    <div className="ml-auto font-mono text-[11px] text-gray-500">
                      {stepTimes[idx] ? fmt(stepTimes[idx]) : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Screenshot strip */}
          <div className="rounded-[14px] border border-white/[0.08] bg-navy-900 px-6 py-5">
            <div className="mb-[14px] text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
              Pages captured
            </div>
            <div className="flex gap-[10px] overflow-x-auto pb-1">
              {PAGES.map((page, i) => {
                const isShown = i < shownShots;
                return (
                  <div
                    key={page.url}
                    className={[
                      'relative h-[88px] w-[140px] flex-shrink-0 overflow-hidden rounded-lg border border-white/[0.08] transition-all duration-500',
                      isShown ? 'scale-100 opacity-100' : 'scale-95 opacity-0',
                    ].join(' ')}
                  >
                    <div
                      className="absolute inset-0 flex items-center justify-center break-all p-1 text-center font-mono text-[8px] text-white/40"
                      style={{ background: shotGradient(i) }}
                    >
                      {page.url}
                    </div>
                    <div className="absolute left-0 right-0 top-0 z-[2] flex h-[14px] items-center gap-[3px] bg-black/40 px-[6px]">
                      <span className="h-1 w-1 rounded-full bg-white/30" />
                      <span className="h-1 w-1 rounded-full bg-white/30" />
                      <span className="h-1 w-1 rounded-full bg-white/30" />
                    </div>
                    <div className="absolute bottom-[6px] left-[6px] right-[6px] z-[2] rounded-[3px] bg-black/70 px-[6px] py-[2px] text-center text-[10px] font-medium text-white">
                      {page.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Rotating fact */}
          <div
            className="flex items-start gap-4 rounded-[14px] border border-teal-400/15 px-[22px] py-[18px]"
            style={{
              background:
                'linear-gradient(135deg, rgba(0,196,154,.06), rgba(13,26,46,.4))',
            }}
          >
            <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-teal-400/[0.12]">
              <Lightbulb size={16} strokeWidth={2} className="text-teal-400" />
            </div>
            <div className="flex-1">
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-teal-400">
                Did you know
              </div>
              <div
                className={`min-h-[42px] text-[14px] leading-[1.55] text-white/85 transition-opacity duration-500 ${
                  factFading ? 'opacity-0' : 'opacity-100'
                }`}
              >
                {FACTS[factIdx]}
              </div>
            </div>
          </div>

          <div className="mt-2 text-center text-[12px] text-gray-400">
            You can <strong className="text-gray-300">close this tab</strong> — your audit will
            continue and we’ll email you when ready.
          </div>
        </section>
      </main>
    </div>
  );
}

function shotGradient(i: number) {
  const palettes = [
    ['#0F2B4E', '#1E4178'],
    ['#1E3A5C', '#245778'],
    ['#143458', '#2C5680'],
    ['#0E2840', '#20415F'],
    ['#1A2F47', '#2A4868'],
    ['#0C1F35', '#1A3A5A'],
  ];
  const [a, b] = palettes[i % palettes.length];
  return `linear-gradient(135deg, ${a}, ${b})`;
}
