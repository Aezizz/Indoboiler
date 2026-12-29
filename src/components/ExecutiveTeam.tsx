import { Users } from 'lucide-react';
import type { ExecutiveMember } from '../types/company';
import { SafeImage } from './SafeImage';

export interface ExecutiveTeamProps {
  executives: ExecutiveMember[];
}

export function ExecutiveTeam({ executives }: ExecutiveTeamProps) {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="py-5 border-t border-slate-border"
    >
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-4 h-4 text-safety-500" aria-hidden="true" />
        <h2 id="team-heading" className="text-lg font-bold text-navy-900">
          Leadership Roster
        </h2>
      </div>

      <div className="space-y-2.5">
        {executives.map((exec) => (
          <div
            key={exec.id}
            className="rounded-lg bg-white border border-slate-border p-3.5 flex items-center gap-3"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-slate-border">
              <SafeImage
                src={exec.photoSlot}
                alt={exec.name}
                className="w-full h-full object-cover"
                placeholderLabel="EXEC"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-navy-900 truncate">
                {exec.name}
              </p>
              <p className="text-xs text-slate-muted truncate">{exec.role}</p>
            </div>

            {exec.needsVerification && (
              <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-2 py-0.5 text-[10px] font-semibold text-slate-muted">
                VERIFY 2026
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
