import { ArrowLeft, ArrowRight, CheckCircle2, FileText, Wrench } from 'lucide-react';
import { OTHER_SERVICES_DATA } from '../data/otherServices';
import { SafeImage } from './SafeImage';

export interface OtherServicesViewProps {
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle: string) => void;
}

export function OtherServicesView({
  onNavigate,
  onRequestRfq,
}: OtherServicesViewProps) {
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

      <section className="space-y-2.5">
        <div className="flex items-center gap-2 text-safety-600">
          <Wrench className="w-4 h-4" aria-hidden="true" />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            {OTHER_SERVICES_DATA.groupTitle}
          </span>
        </div>
        <h1 className="text-xl font-bold text-navy-900">
          {OTHER_SERVICES_DATA.title}
        </h1>
        <p className="text-xs leading-relaxed text-slate-700">
          {OTHER_SERVICES_DATA.summary}
        </p>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-2.5">
        <h2 className="text-base font-bold text-navy-900">
          Refractory Lining &amp; Support Scope
        </h2>
        <div className="grid grid-cols-1 gap-2">
          {OTHER_SERVICES_DATA.items.map((item) => (
            <div
              key={item.id}
              className="rounded-lg bg-white border border-slate-border p-3.5 space-y-1"
            >
              <div className="flex items-start gap-2">
                <CheckCircle2
                  className="w-4 h-4 text-safety-500 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-sm font-bold text-navy-900">{item.name}</p>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed pl-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="pt-4 border-t border-slate-border space-y-3">
        <h2 className="text-base font-bold text-navy-900">
          Field Documentation
        </h2>
        <div className="grid grid-cols-1 gap-3">
          {OTHER_SERVICES_DATA.mediaSlots.map((media) => (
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
          onClick={() => onRequestRfq('Layanan Lainnya - Refractory Lining')}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Request RFQ — Refractory Lining &amp; Support</span>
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
