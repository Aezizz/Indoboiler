import { FileText, MapPin, Phone } from 'lucide-react';
import type { DirectContact, OfficeLocation } from '../types/indoboiler';
import { SafeImage } from './SafeImage';

export interface LocationsAccordionProps {
  offices: OfficeLocation[];
  directContacts: DirectContact[];
  onRequestRfq: () => void;
}

export function LocationsAccordion({
  offices,
  directContacts,
  onRequestRfq,
}: LocationsAccordionProps) {
  return (
    <div id="locations" className="py-5 space-y-6">
      <section aria-labelledby="offices-heading" className="space-y-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-safety-500" aria-hidden="true" />
          <h2 id="offices-heading" className="text-lg font-bold text-navy-900">
            Head Office &amp; Workshop
          </h2>
        </div>

        <div className="space-y-3">
          {offices.map((office) => (
            <div
              key={office.id}
              className="rounded-lg bg-white border border-slate-border overflow-hidden"
            >
              {office.imageSlot && (
                <div className="h-28 border-b border-slate-border">
                  <SafeImage
                    src={office.imageSlot}
                    alt={office.label}
                    className="w-full h-full object-cover"
                    placeholderLabel={office.label}
                  />
                </div>
              )}
              <div className="p-3.5 space-y-1.5">
                <span className="inline-block rounded bg-navy-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                  {office.label}
                </span>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {office.address}
                </p>
                {office.phone && (
                  <p className="text-xs font-semibold text-navy-900">
                    Tel: {office.phone}
                    {office.fax ? ` • Fax: ${office.fax}` : ''}
                  </p>
                )}
                {office.email && (
                  <p className="text-xs text-slate-muted">
                    Email: {office.email}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="direct-call-heading"
        className="pt-5 border-t border-slate-border space-y-3"
      >
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-safety-500" aria-hidden="true" />
          <h2
            id="direct-call-heading"
            className="text-lg font-bold text-navy-900"
          >
            Direct Call Directory
          </h2>
        </div>

        <div className="space-y-2">
          {directContacts.map((contact) => (
            <div
              key={contact.id}
              className="rounded-lg bg-white border border-slate-border p-3 flex items-start justify-between gap-2"
            >
              <div className="min-w-0">
                <p className="text-sm font-bold text-navy-900">
                  {contact.name}
                </p>
                <p className="text-xs font-medium text-navy-800">
                  {contact.phone}
                </p>
                {contact.verificationNote && (
                  <p className="text-[11px] text-safety-600 mt-0.5">
                    {contact.verificationNote}
                  </p>
                )}
              </div>
              {contact.needsVerification && (
                <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[10px] font-semibold text-slate-muted">
                  [VERIFY 2026]
                </span>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onRequestRfq}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <FileText className="w-4 h-4" aria-hidden="true" />
          <span>Open Technical RFQ Form</span>
        </button>
      </section>
    </div>
  );
}
