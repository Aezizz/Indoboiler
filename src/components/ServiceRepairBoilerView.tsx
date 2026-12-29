import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  FileText,
  Wrench,
} from 'lucide-react';
import { SERVICE_REPAIR_BOILER_DATA } from '../data/serviceRepairBoiler';
import { SafeImage } from './SafeImage';

export interface ServiceRepairBoilerViewProps {
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle: string) => void;
}

export function ServiceRepairBoilerView({
  onNavigate,
  onRequestRfq,
}: ServiceRepairBoilerViewProps) {
  const [openCauseId, setOpenCauseId] = useState<string | null>(
    SERVICE_REPAIR_BOILER_DATA.failureCauses[0]?.id ?? null
  );
  const [openMaintId, setOpenMaintId] = useState<string | null>(
    SERVICE_REPAIR_BOILER_DATA.maintenanceChecklist[0]?.id ?? null
  );

  return (
    <div className="py-4 space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/layanan')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800 hover:text-safety-600 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Kembali ke Layanan</span>
      </button>

      <section className="space-y-3">
        <div className="flex items-center gap-2 text-safety-600">
          <Wrench className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            {SERVICE_REPAIR_BOILER_DATA.subtitle}
          </span>
        </div>
        <h1 className="text-xl font-bold text-navy-900">
          {SERVICE_REPAIR_BOILER_DATA.title}
        </h1>
        <p className="text-xs leading-relaxed text-slate-700">
          {SERVICE_REPAIR_BOILER_DATA.overview}
        </p>

        <div className="rounded-lg overflow-hidden border border-slate-border h-36">
          <SafeImage
            src={SERVICE_REPAIR_BOILER_DATA.imageSlot}
            alt={SERVICE_REPAIR_BOILER_DATA.title}
            className="w-full h-full object-cover"
            placeholderLabel={SERVICE_REPAIR_BOILER_DATA.title}
          />
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-safety-500" aria-hidden="true" />
          <h2 className="text-base font-bold text-navy-900">
            Common Failure Causes
          </h2>
        </div>
        <div className="space-y-2">
          {SERVICE_REPAIR_BOILER_DATA.failureCauses.map((cause) => {
            const isOpen = openCauseId === cause.id;
            return (
              <div
                key={cause.id}
                className="rounded-lg bg-white border border-slate-border overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenCauseId(isOpen ? null : cause.id)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left"
                >
                  <span className="text-xs font-bold text-navy-900">
                    {cause.title}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-muted shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-3.5 pb-3 pt-1 border-t border-slate-border/70 text-xs text-slate-700 leading-relaxed">
                    {cause.description}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          Routine Maintenance Checklist
        </h2>
        <div className="space-y-2">
          {SERVICE_REPAIR_BOILER_DATA.maintenanceChecklist.map((step) => {
            const isOpen = openMaintId === step.id;
            return (
              <div
                key={step.id}
                className="rounded-lg bg-white border border-slate-border overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenMaintId(isOpen ? null : step.id)}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 text-left"
                >
                  <span className="text-xs font-bold text-navy-900">
                    {step.title}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-muted shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <ul className="px-3.5 pb-3 pt-1 border-t border-slate-border/70 space-y-1">
                    {step.details.map((detail, idx) => (
                      <li key={idx} className="text-xs text-slate-700">
                        • {detail}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          Catalog A — Economizer System
        </h2>
        <div className="space-y-1.5">
          {SERVICE_REPAIR_BOILER_DATA.economizerCatalog.map((item) => (
            <div
              key={item.id}
              className="rounded-lg bg-white border border-slate-border p-3 flex items-start justify-between gap-2"
            >
              <div>
                <p className="text-xs font-bold text-navy-900">{item.name}</p>
                {item.note && (
                  <p className="text-[11px] text-slate-muted">{item.note}</p>
                )}
                {item.verificationNote && (
                  <p className="text-[11px] text-safety-600 mt-0.5">
                    {item.verificationNote}
                  </p>
                )}
              </div>
              {item.needsVerification && (
                <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                  [VERIFY 2026]
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          Catalog B — Spare Parts &amp; Separator
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {SERVICE_REPAIR_BOILER_DATA.sparePartsCatalog.map((item) => (
            <div
              key={item.id}
              className="rounded-lg bg-white border border-slate-border p-2.5 text-xs font-semibold text-navy-900"
            >
              {item.name}
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <button
          type="button"
          onClick={() => onRequestRfq('Service Repair Boiler')}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Request RFQ — Service Repair Boiler</span>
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
