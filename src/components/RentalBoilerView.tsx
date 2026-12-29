import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Flame } from 'lucide-react';
import { RENTAL_BOILER_DATA } from '../data/rentalBoiler';
import { SafeImage } from './SafeImage';

export interface RentalBoilerViewProps {
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle: string) => void;
}

export function RentalBoilerView({
  onNavigate,
  onRequestRfq,
}: RentalBoilerViewProps) {
  const [selectedCapacity, setSelectedCapacity] = useState<number>(
    RENTAL_BOILER_DATA.capacitiesTph[0]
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
          <Flame className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            {RENTAL_BOILER_DATA.subtitle}
          </span>
        </div>
        <h1 className="text-xl font-bold text-navy-900">
          {RENTAL_BOILER_DATA.title}
        </h1>
        <p className="text-xs leading-relaxed text-slate-700">
          {RENTAL_BOILER_DATA.summary}
        </p>

        <div className="rounded-lg overflow-hidden border border-slate-border h-36">
          <SafeImage
            src={RENTAL_BOILER_DATA.mediaSlots[0].src}
            alt={RENTAL_BOILER_DATA.mediaSlots[0].alt}
            className="w-full h-full object-cover"
            placeholderLabel={RENTAL_BOILER_DATA.mediaSlots[0].caption}
          />
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-navy-900">
            Available Capacities (1–12 TPH)
          </h2>
          <span className="text-[10px] font-semibold text-slate-muted">
            [VERIFY 2026]
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {RENTAL_BOILER_DATA.capacitiesTph.map((tph) => {
            const active = selectedCapacity === tph;
            return (
              <button
                key={tph}
                type="button"
                onClick={() => setSelectedCapacity(tph)}
                className={`rounded-full px-3 py-1 text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-navy-900 text-white border-navy-900'
                    : 'bg-white text-navy-900 border-slate-border hover:border-navy-800'
                }`}
              >
                {tph} TPH
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-safety-600 bg-white border border-slate-border rounded p-2.5">
          {RENTAL_BOILER_DATA.capacityVerificationNote}
        </p>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">Fuel Options</h2>
        <div className="space-y-2">
          {RENTAL_BOILER_DATA.fuels.map((fuel) => (
            <div
              key={fuel.id}
              className="rounded-lg bg-white border border-slate-border p-3 flex items-start justify-between gap-2"
            >
              <div>
                <p className="text-xs font-bold text-navy-900">{fuel.name}</p>
                {fuel.verificationNote && (
                  <p className="text-[11px] text-safety-600 mt-0.5">
                    {fuel.verificationNote}
                  </p>
                )}
              </div>
              {fuel.needsVerification && (
                <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                  [VERIFY 2026]
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">Rental Scope</h2>
        <ul className="space-y-1.5">
          {RENTAL_BOILER_DATA.scope.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 text-xs text-slate-700"
            >
              <CheckCircle2
                className="w-3.5 h-3.5 text-safety-500 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          Use Cases &amp; Benefits
        </h2>
        <div className="space-y-2">
          {RENTAL_BOILER_DATA.useCases.map((uc) => (
            <div
              key={uc.id}
              className="rounded-lg bg-white border border-slate-border p-3.5 space-y-1"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-navy-900">{uc.title}</p>
                {uc.needsVerification && (
                  <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
                    [VERIFY 2026]
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {uc.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-3">
        <h2 className="text-base font-bold text-navy-900">
          Field &amp; Equipment Gallery
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {RENTAL_BOILER_DATA.mediaSlots.slice(1).map((media) => (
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
          onClick={() => onRequestRfq(`Rental Boiler (${selectedCapacity} TPH)`)}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Request RFQ — Rental Boiler ({selectedCapacity} TPH)</span>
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
