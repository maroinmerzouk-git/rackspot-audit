'use client';

import { useState } from 'react';
import { Lock } from 'lucide-react';
import type { QuickWin } from '@/lib/mock-data';

const TONE: Record<QuickWin['difficultyTone'], string> = {
  easy: 'bg-teal-400/[0.12] text-teal-400',
  medium: 'bg-amber-400/[0.12] text-amber-400',
  hard: 'bg-red-400/[0.12] text-red-400',
};

type TeaserProps = {
  win: QuickWin;
  locked?: boolean;
  variant?: 'teaser';
};

export function QuickWinTeaser({ win, locked = false }: TeaserProps) {
  return (
    <div
      className={[
        'flex items-start gap-3 rounded-[10px] border border-white/[0.05] bg-navy-800 px-4 py-[14px]',
        locked ? 'relative overflow-hidden' : '',
      ].join(' ')}
    >
      <div className="mt-[2px] font-mono text-[12px] font-medium text-teal-400">{win.num}</div>
      <div
        className={`flex-1 ${
          locked ? 'pointer-events-none select-none [filter:blur(3px)]' : ''
        }`}
      >
        <h4 className="mb-1 text-[14px] font-semibold">
          {locked ? `Quick win #${parseInt(win.num)} — locked` : win.title}
        </h4>
        <p className="text-[13px] leading-[1.5] text-gray-300">
          {locked ? 'Hidden — sign up to view.' : win.body}
        </p>
      </div>
      {!locked ? (
        <span className={`ml-auto mt-[2px] flex-shrink-0 rounded-md px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.04em] ${TONE[win.difficultyTone]}`}>
          {win.difficulty}
        </span>
      ) : null}
      {locked ? (
        <div
          className="absolute inset-0 flex items-center justify-center gap-[10px] px-5"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(13,26,46,.95) 30%)',
          }}
        >
          <Lock size={14} strokeWidth={2} className="text-teal-400" />
          <span className="text-[13px] font-semibold">Locked</span>
        </div>
      ) : null}
    </div>
  );
}

type FullProps = {
  win: QuickWin;
};

/* Full-report variant: checkable list item with surface tag. */
export function QuickWinFull({ win }: FullProps) {
  const [checked, setChecked] = useState(false);
  return (
    <div className="flex items-start gap-3 rounded-[10px] border border-white/[0.05] bg-navy-800 px-4 py-[14px]">
      <button
        onClick={() => setChecked((c) => !c)}
        aria-pressed={checked}
        aria-label={`Mark "${win.title}" as ${checked ? 'incomplete' : 'complete'}`}
        className={[
          'mt-[2px] flex h-[18px] w-[18px] flex-shrink-0 items-center justify-center rounded-[4px] border-[1.5px]',
          checked
            ? 'border-teal-400 bg-teal-400 text-navy-950'
            : 'border-white/20 bg-transparent',
        ].join(' ')}
      >
        {checked ? <span className="text-[11px] font-extrabold leading-none">✓</span> : null}
      </button>
      <div className="flex-1">
        <h4 className="mb-1 text-[14px] font-semibold">{win.title}</h4>
        <p className="text-[13px] leading-[1.5] text-gray-300">{win.body}</p>
        <div className="mt-2 flex gap-2">
          <span className={`rounded-[5px] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.04em] ${TONE[win.difficultyTone]}`}>
            {win.difficultyTone === 'easy' ? 'Easy' : win.difficultyTone === 'medium' ? 'Medium' : 'Hard'} · {win.difficulty}
          </span>
          <span className="rounded-[5px] bg-white/[0.05] px-2 py-[3px] text-[10px] font-semibold uppercase tracking-[0.04em] text-gray-300">
            {win.surface}
          </span>
        </div>
      </div>
    </div>
  );
}
