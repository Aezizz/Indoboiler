import type { KpiStat } from '../types/indoboiler';

export interface StatsGridProps {
  metrics: KpiStat[];
}

export function StatsGrid({ metrics }: StatsGridProps) {
  return (
    <section aria-label="Company key metrics" className="py-5">
      <div className="grid grid-cols-3 gap-2">
        {metrics.map((metric) => (
          <div
            key={metric.id}
            className="rounded-lg bg-white border border-slate-border p-3 shadow-xs flex flex-col justify-between"
          >
            <div>
              <p className="text-xl font-bold tracking-tight text-navy-900">
                {metric.value}
              </p>
              <p className="text-[11px] font-medium text-slate-muted mt-0.5 leading-tight">
                {metric.label}
              </p>
            </div>
            {metric.needsVerification && (
              <span className="mt-2 inline-block self-start rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                [VERIFY 2026]
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
