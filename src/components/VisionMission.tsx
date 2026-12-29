import { Compass, Target, CheckCircle2 } from 'lucide-react';
import type { VisionMissionData } from '../types/company';

export interface VisionMissionProps {
  data: VisionMissionData;
}

export function VisionMission({ data }: VisionMissionProps) {
  return (
    <section
      id="vision-mission"
      aria-labelledby="vision-mission-heading"
      className="py-5 border-t border-slate-border space-y-4"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="vision-mission-heading"
          className="text-lg font-bold text-navy-900"
        >
          Visi, Misi &amp; Tujuan
        </h2>
        {data.needsVerification && (
          <span className="rounded bg-slate-surface-alt border border-slate-border px-2 py-0.5 text-[10px] font-semibold text-slate-muted">
            [VERIFY 2026]
          </span>
        )}
      </div>

      <div className="rounded-lg bg-navy-900 text-white p-4">
        <div className="flex items-center gap-2 text-safety-500 mb-1.5">
          <Compass className="w-4 h-4" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Visi
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-100">
          {data.visionSlot}
        </p>
      </div>

      <div className="rounded-lg bg-white border border-slate-border p-4">
        <div className="flex items-center gap-2 text-navy-900 mb-2.5">
          <Target className="w-4 h-4 text-safety-500" aria-hidden="true" />
          <span className="text-xs font-semibold uppercase tracking-wider">
            Misi
          </span>
        </div>
        <ul className="space-y-2">
          {data.missionSlots.map((item: string, idx: number) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2
                className="w-4 h-4 text-safety-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-lg bg-slate-surface-alt border border-slate-border p-4">
        <span className="block text-xs font-semibold uppercase tracking-wider text-navy-900 mb-2">
          Tujuan Operasional
        </span>
        <ul className="space-y-1.5">
          {data.goalsSlots.map((goal: string, idx: number) => (
            <li key={idx} className="text-xs leading-relaxed text-slate-700">
              • {goal}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
