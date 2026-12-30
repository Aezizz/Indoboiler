import type { KpiStat } from '../types/indoboiler';

export interface StatsGridProps {
  metrics: KpiStat[];
}

export function StatsGrid({ metrics }: StatsGridProps) {
  return (
    <section aria-label="Company key metrics" className="py-4">
      <div className="grid grid-cols-3 gap-2">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className="min-w-0 rounded-lg bg-[var(--bg)] border border-[var(--border)] px-2.5 py-3 flex flex-col justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-[22px] font-bold leading-none tracking-tight text-[var(--text)] tabular-nums">
                {metric.value}
              </p>
              <p className="text-[11px] font-medium text-[var(--text-2)] mt-1.5 leading-[1.3] h-[2.6em] overflow-hidden break-words">
                {metric.label}
              </p>
            </div>
            {metric.needsVerification && (
              <span
                title={metric.verificationNote}
                className="inline-flex self-start items-center rounded bg-[#FFFBEB] border border-[var(--warning)]/45 px-1.5 py-0.5 text-[8.5px] font-bold tracking-tight text-[#92400E] whitespace-nowrap"
              >
                [VERIFY 2026]
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
