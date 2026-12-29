import { useState } from 'react';
import { ArrowLeft, ArrowRight, ChevronDown, FileText, Flame } from 'lucide-react';
import { ENERGY_SAVING_DATA } from '../data/energySavingServices';
import { SafeImage } from './SafeImage';

export interface EnergySavingViewProps {
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle: string) => void;
}

export function EnergySavingView({
  onNavigate,
  onRequestRfq,
}: EnergySavingViewProps) {
  const [openId, setOpenId] = useState<string | null>(
    ENERGY_SAVING_DATA.programs[0]?.id ?? null
  );

  return (
    <div className="py-4 space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800 hover:text-safety-600 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Kembali ke Overview</span>
      </button>

      <section className="space-y-2.5">
        <div className="flex items-center gap-2 text-safety-600">
          <Flame className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            {ENERGY_SAVING_DATA.subtitle}
          </span>
        </div>
        <h1 className="text-xl font-bold text-navy-900">
          {ENERGY_SAVING_DATA.title}
        </h1>
        <p className="text-xs leading-relaxed text-slate-700">
          {ENERGY_SAVING_DATA.summary}
        </p>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          6 Technical Energy Saving Programs
        </h2>
        <div className="space-y-2">
          {ENERGY_SAVING_DATA.programs.map((program) => {
            const isOpen = openId === program.id;
            return (
              <div
                key={program.id}
                className="rounded-lg bg-white border border-slate-border overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : program.id)}
                  className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left"
                >
                  <div className="min-w-0 flex items-center gap-2">
                    <span className="text-sm font-bold text-navy-900 truncate">
                      {program.name}
                    </span>
                    {program.needsVerification && (
                      <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                        [VERIFY 2026]
                      </span>
                    )}
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-muted shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-2 border-t border-slate-border/70 space-y-2.5">
                    <p className="text-xs leading-relaxed text-slate-700">
                      {program.summary}
                    </p>

                    {(program.verificationNote || program.unverifiedClaims) && (
                      <div className="rounded bg-slate-surface-alt border border-slate-border p-2.5 space-y-1">
                        {program.verificationNote && (
                          <p className="text-[10px] font-semibold text-safety-600">
                            {program.verificationNote}
                          </p>
                        )}
                        {program.unverifiedClaims && (
                          <ul className="text-[11px] text-slate-600 space-y-0.5">
                            {program.unverifiedClaims.map((claim, idx) => (
                              <li key={idx}>• {claim}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        onRequestRfq(`Energy Saving Services - ${program.name}`)
                      }
                      className="inline-flex items-center gap-1.5 rounded bg-navy-900 hover:bg-navy-800 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <FileText
                        className="w-3.5 h-3.5 text-safety-500"
                        aria-hidden="true"
                      />
                      <span>Request RFQ for {program.name}</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-3">
        <h2 className="text-base font-bold text-navy-900">
          Field &amp; Engineering Reference
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {ENERGY_SAVING_DATA.mediaSlots.map((media) => (
            <div
              key={media.id}
              className="rounded-lg overflow-hidden border border-slate-border bg-white"
            >
              <div className="h-32">
                <SafeImage
                  src={media.src}
                  alt={media.alt}
                  className="w-full h-full object-cover"
                  placeholderLabel={media.caption}
                />
              </div>
              <p className="px-3 py-2 text-[11px] text-slate-muted border-t border-slate-border">
                {media.caption}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <button
          type="button"
          onClick={() => onRequestRfq('Energy Saving Services')}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Request RFQ — Energy Saving Services</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('/lokasi')}
          className="w-full inline-flex items-center justify-center gap-1 rounded-md bg-white border border-slate-border px-3 py-2 text-xs font-semibold text-navy-900 hover:border-navy-800"
        >
          <span>Lihat Lokasi &amp; Kontak</span>
          <ArrowRight className="w-3.5 h-3.5 text-safety-500" />
        </button>
      </section>
    </div>
  );
}
