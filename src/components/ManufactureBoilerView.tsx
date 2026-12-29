import { ArrowLeft, ArrowRight, CheckCircle2, Factory, FileText } from 'lucide-react';
import { MANUFACTURE_BOILER_DATA } from '../data/manufactureBoiler';
import { SafeImage } from './SafeImage';

export interface ManufactureBoilerViewProps {
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle: string) => void;
}

export function ManufactureBoilerView({
  onNavigate,
  onRequestRfq,
}: ManufactureBoilerViewProps) {
  const heroMedia = MANUFACTURE_BOILER_DATA.mediaSlots[0];
  const galleryMedia = MANUFACTURE_BOILER_DATA.mediaSlots.slice(1);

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
          <Factory className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            {MANUFACTURE_BOILER_DATA.subtitle}
          </span>
        </div>
        <h1 className="text-xl font-bold text-navy-900">
          {MANUFACTURE_BOILER_DATA.title}
        </h1>
        <p className="text-xs leading-relaxed text-slate-700">
          {MANUFACTURE_BOILER_DATA.summary}
        </p>

        {heroMedia && (
          <div className="rounded-lg overflow-hidden border border-slate-border h-40">
            <SafeImage
              src={heroMedia.src}
              alt={heroMedia.alt}
              className="w-full h-full object-cover"
              placeholderLabel={heroMedia.caption}
            />
          </div>
        )}
      </section>

      <section className="pt-4 border-t border-slate-border space-y-3">
        <h2 className="text-base font-bold text-navy-900">
          4 Core Engineering Pillars
        </h2>
        <div className="space-y-2.5">
          {MANUFACTURE_BOILER_DATA.pillars.map((pillar) => (
            <div
              key={pillar.id}
              className="rounded-lg bg-white border border-slate-border p-3.5 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-navy-900">
                  {pillar.title}
                </h3>
                {pillar.needsVerification && (
                  <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                    [VERIFY 2026]
                  </span>
                )}
              </div>
              <p className="text-xs leading-relaxed text-slate-700">
                {pillar.summary}
              </p>
              {pillar.unverifiedClaims && pillar.unverifiedClaims.length > 0 && (
                <div className="rounded bg-slate-surface-alt border border-slate-border p-2 mt-1">
                  <p className="text-[10px] font-semibold text-safety-600 mb-1">
                    {pillar.verificationNote}
                  </p>
                  <ul className="text-[11px] text-slate-600 space-y-0.5">
                    {pillar.unverifiedClaims.map((claim, idx) => (
                      <li key={idx}>• {claim}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-3">
        <h2 className="text-base font-bold text-navy-900">
          Related Capabilities &amp; Offerings
        </h2>
        <ul className="space-y-1.5">
          {MANUFACTURE_BOILER_DATA.capabilities.map((cap, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs text-slate-700"
            >
              <CheckCircle2
                className="w-3.5 h-3.5 text-safety-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{cap}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-3">
        <h2 className="text-base font-bold text-navy-900">
          Field &amp; Inspection Documentation
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {galleryMedia.map((media) => (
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
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-navy-900">
            Client Mentions (Reference)
          </h2>
          <span className="text-[10px] font-semibold text-slate-muted">
            [VERIFY 2026]
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {MANUFACTURE_BOILER_DATA.clientMentions.map((client) => (
            <span
              key={client.name}
              className="rounded-full bg-white border border-slate-border px-2.5 py-1 text-[11px] font-medium text-navy-900"
            >
              {client.name}
            </span>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <button
          type="button"
          onClick={() => onRequestRfq('Manufacture Boiler')}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Request RFQ — Manufacture Boiler</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/proyek')}
            className="inline-flex items-center justify-center gap-1 rounded-md bg-white border border-slate-border px-3 py-2 text-xs font-semibold text-navy-900 hover:border-navy-800"
          >
            <span>Lihat Proyek</span>
            <ArrowRight className="w-3.5 h-3.5 text-safety-500" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/lokasi')}
            className="inline-flex items-center justify-center gap-1 rounded-md bg-white border border-slate-border px-3 py-2 text-xs font-semibold text-navy-900 hover:border-navy-800"
          >
            <span>Lokasi &amp; Kontak</span>
            <ArrowRight className="w-3.5 h-3.5 text-safety-500" />
          </button>
        </div>
      </section>
    </div>
  );
}
