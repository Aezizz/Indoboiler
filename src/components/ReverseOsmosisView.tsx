import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Droplets,
  FileText,
} from 'lucide-react';
import { REVERSE_OSMOSIS_DATA } from '../data/reverseOsmosis';
import { SafeImage } from './SafeImage';

export interface ReverseOsmosisViewProps {
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle: string) => void;
}

export function ReverseOsmosisView({
  onNavigate,
  onRequestRfq,
}: ReverseOsmosisViewProps) {
  const [openGroupId, setOpenGroupId] = useState<string | null>(
    REVERSE_OSMOSIS_DATA.conversionGroups[0]?.id ?? null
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
          <Droplets className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider leading-snug">
            {REVERSE_OSMOSIS_DATA.subtitle}
          </span>
        </div>
        <h1 className="text-xl font-bold text-navy-900">
          {REVERSE_OSMOSIS_DATA.title}
        </h1>
      </section>

      <section className="rounded-lg bg-white border border-slate-border p-4 space-y-3">
        <h2 className="text-sm font-bold text-navy-900">
          {REVERSE_OSMOSIS_DATA.benefitsTitle}
        </h2>
        <ul className="space-y-2">
          {REVERSE_OSMOSIS_DATA.benefits.map((benefit) => (
            <li
              key={benefit.id}
              className="flex items-start justify-between gap-2 text-xs text-slate-700"
            >
              <div className="flex items-start gap-2 min-w-0">
                <CheckCircle2
                  className="w-3.5 h-3.5 text-safety-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="break-words">{benefit.text}</span>
              </div>
              {benefit.needsVerification && (
                <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                  [VERIFY 2026]
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          RO Boiler Feedwater Flow Diagram
        </h2>
        <div className="rounded-lg overflow-hidden border border-slate-border bg-white">
          <div className="h-44">
            <SafeImage
              src={REVERSE_OSMOSIS_DATA.diagram.src}
              alt={REVERSE_OSMOSIS_DATA.diagram.alt}
              className="w-full h-full object-cover"
              placeholderLabel="RO System Flow Diagram"
            />
          </div>
          <p className="px-3 py-2 text-[11px] leading-relaxed text-slate-muted border-t border-slate-border break-words">
            {REVERSE_OSMOSIS_DATA.diagram.caption}
          </p>
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          Conversion Factors and Constants
        </h2>
        <div className="space-y-2">
          {REVERSE_OSMOSIS_DATA.conversionGroups.map((group) => {
            const isOpen = openGroupId === group.id;
            return (
              <div
                key={group.id}
                className="rounded-lg bg-white border border-slate-border overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenGroupId(isOpen ? null : group.id)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left"
                >
                  <span className="text-xs font-bold text-navy-900">
                    {group.category}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-muted shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3 pt-1.5 border-t border-slate-border/70 divide-y divide-slate-border/60">
                    {group.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="py-1.5 flex items-start justify-between gap-2 text-xs"
                      >
                        <span className="font-semibold text-navy-900 break-words min-w-0">
                          {item.label}
                        </span>
                        <div className="text-right min-w-0">
                          <span className="text-slate-700 break-words block">
                            {item.value}
                          </span>
                          {item.needsVerification && (
                            <span className="inline-block mt-0.5 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                              {item.verificationNote ?? '[VERIFY 2026]'}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <button
          type="button"
          onClick={() => onRequestRfq('Sistem Reverse Osmosis')}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Request RFQ — Sistem Reverse Osmosis</span>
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
