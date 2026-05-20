import {
  Home,
  MapPin,
  ShieldCheck,
  Leaf,
  FileText,
  Globe,
  Search,
  Sparkles,
  Lock,
  type LucideIcon,
} from 'lucide-react';
import type { Surface, SurfaceKey, Tone } from '@/lib/mock-data';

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

const FINDING_DOT: Record<Tone, string> = {
  poor: 'bg-red-400',
  warn: 'bg-amber-400',
  good: 'bg-teal-400',
};

type Props = {
  surface: Surface;
  locked?: boolean;
};

export function SurfaceCard({ surface, locked = false }: Props) {
  const Icon = ICONS[surface.key];
  return (
    <div
      className={[
        'relative rounded-[12px] border border-white/[0.08] bg-navy-900 p-5',
        locked ? 'overflow-hidden' : '',
      ].join(' ')}
    >
      <div className={locked ? 'pointer-events-none select-none [filter:blur(3px)]' : ''}>
        <div className="mb-[14px] flex items-center gap-3">
          <div
            className={[
              'flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-[7px]',
              locked ? 'bg-white/[0.06] text-gray-500' : TONE_BG[surface.tone],
            ].join(' ')}
          >
            <Icon size={16} strokeWidth={2} />
          </div>
          <span className={`flex-1 text-[15px] font-semibold ${locked ? 'text-white/40' : ''}`}>
            {surface.name}
          </span>
          <span
            className={`rounded-md px-[9px] py-[3px] font-mono text-[14px] font-semibold ${
              TONE_BG[surface.tone]
            }`}
          >
            {locked ? surface.score : `${surface.score} / 100`}
          </span>
        </div>
        <p className="mb-3 text-[13px] leading-[1.55] text-gray-300">{surface.summary}</p>
        {!locked && surface.findings.length > 0 ? (
          <div className="flex flex-col gap-[6px]">
            {surface.findings.map((f, i) => (
              <div key={i} className="flex items-start gap-2 text-[12px] text-gray-300">
                <div
                  className={`mt-[6px] h-1 w-1 flex-shrink-0 rounded-full ${FINDING_DOT[f.tone]}`}
                />
                <span>{f.text}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {locked ? (
        <div
          className="absolute inset-0 flex flex-col items-center justify-end px-6 pb-6 backdrop-blur-[4px]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(13,26,46,.85) 50%, rgba(13,26,46,.98) 100%)',
          }}
        >
          <div className="mb-[10px] flex h-9 w-9 items-center justify-center rounded-full border border-teal-400/30 bg-teal-400/[0.15]">
            <Lock size={16} strokeWidth={2} className="text-teal-400" />
          </div>
          <div className="text-center text-[13px] font-semibold text-white">
            {surface.name} — Score hidden
          </div>
          <div className="mt-[2px] text-center text-[11px] text-gray-400">Sign up to unlock</div>
        </div>
      ) : null}
    </div>
  );
}
