import { STEPS } from '@/lib/audit-steps';

type Props = {
  currentStep: number;
  done: boolean;
};

export function ServerRack({ currentStep, done }: Props) {
  return (
    <aside className="relative overflow-hidden rounded-[16px] border border-white/[0.08] bg-navy-900 p-6">
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />

      <div className="mb-[18px] flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
        <span
          className="h-[6px] w-[6px] animate-rack-pulse rounded-full bg-teal-400"
          style={{ boxShadow: '0 0 8px rgba(0,196,154,.6)' }}
        />
        Audit rack · live
      </div>

      <div className="mb-5 flex flex-col gap-[6px]">
        {STEPS.map((step, idx) => {
          const isActive = !done && idx === currentStep;
          const isDone = done || idx < currentStep;
          return (
            <div
              key={step.id}
              className={[
                'flex items-center gap-3 rounded-[6px] border px-3 py-[10px] transition-all duration-300',
                isActive
                  ? 'border-teal-400/30 bg-navy-700 opacity-100'
                  : isDone
                    ? 'border-teal-400/20 bg-navy-800 opacity-[0.85]'
                    : 'border-white/[0.06] bg-navy-800 opacity-40',
              ].join(' ')}
            >
              <div
                className={[
                  'h-2 w-2 flex-shrink-0 rounded-full transition-all',
                  isActive
                    ? 'animate-led-blink bg-amber-400 [box-shadow:0_0_8px_rgba(245,166,35,.6)]'
                    : isDone
                      ? 'bg-teal-400 [box-shadow:0_0_6px_rgba(0,196,154,.5)]'
                      : 'bg-gray-500',
                ].join(' ')}
              />
              <div
                className={`flex-1 font-mono text-[10px] font-medium uppercase tracking-[0.04em] ${
                  isActive || isDone ? 'text-white' : 'text-gray-300'
                }`}
              >
                {step.label}
              </div>
              <div className="flex flex-shrink-0 gap-[2px]">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className={[
                      'h-2 w-[2px] rounded-[1px]',
                      isActive
                        ? 'animate-bar-flux bg-teal-400'
                        : isDone
                          ? 'bg-teal-400 opacity-50'
                          : 'bg-gray-500',
                    ].join(' ')}
                    style={isActive ? { animationDelay: `${i * 0.15}s` } : undefined}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between border-t border-white/[0.06] pt-3 font-mono text-[10px] text-gray-400">
        <span>STEPS</span>
        <span>
          <strong className="font-medium text-teal-400">
            {done ? STEPS.length : currentStep}
          </strong>{' '}
          / {STEPS.length}
        </span>
      </div>
    </aside>
  );
}
