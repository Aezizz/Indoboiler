import { useState } from 'react';
import { ArrowRight, FileText, X } from 'lucide-react';
import {
  CLIENTS_COLLAGE_SLOT,
  CLIENTS_DATA,
  type ClientLogo,
  type ClientSector,
} from '../data/clients';
import { SafeImage } from './SafeImage';

export interface ClientsSectionProps {
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle: string) => void;
}

const SECTOR_FILTERS: { id: 'all' | ClientSector; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'oil-gas', label: 'Oil & Gas' },
  { id: 'fmcg', label: 'FMCG' },
  { id: 'chemical', label: 'Chemical' },
  { id: 'automotive', label: 'Automotive' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'other', label: 'Other' },
];

export function ClientsSection({
  onNavigate,
  onRequestRfq,
}: ClientsSectionProps) {
  const [selectedSector, setSelectedSector] = useState<'all' | ClientSector>('all');
  const [showCollage, setShowCollage] = useState(false);
  const [activeClient, setActiveClient] = useState<ClientLogo | null>(null);

  const filteredClients =
    selectedSector === 'all'
      ? CLIENTS_DATA
      : CLIENTS_DATA.filter((client) => client.sector === selectedSector);

  return (
    <section
      aria-labelledby="clients-heading"
      className="py-4 border-t border-slate-border space-y-3"
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          id="clients-heading"
          className="text-base font-bold text-navy-900 break-words"
        >
          Dipercaya oleh berbagai industri
        </h2>
        <span className="shrink-0 rounded bg-slate-surface-alt border border-slate-border px-1.5 py-0.5 text-[9px] font-semibold text-slate-muted">
          [VERIFY 2026]
        </span>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {SECTOR_FILTERS.map((filter) => {
          const active = selectedSector === filter.id && !showCollage;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                setShowCollage(false);
                setSelectedSector(filter.id);
              }}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
                active
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-slate-700 border-slate-border hover:border-navy-800'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setShowCollage((prev) => !prev)}
          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold border transition-colors ${
            showCollage
              ? 'bg-safety-500 text-white border-safety-500'
              : 'bg-white text-safety-600 border-slate-border hover:border-safety-500'
          }`}
        >
          Lihat semua
        </button>
      </div>

      {showCollage ? (
        <div className="rounded-lg overflow-hidden border border-slate-border bg-white">
          <div className="aspect-[16/10]">
            <SafeImage
              src={CLIENTS_COLLAGE_SLOT}
              alt="Referensi klien industri PT. Indoboiler"
              className="w-full h-full object-cover"
              placeholderLabel="Industrial Clients Collage"
            />
          </div>
          <p className="px-3 py-2 text-[11px] text-slate-muted border-t border-slate-border break-words">
            [VERIFY 2026] — confirm current client/partner relationship
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
          {filteredClients.map((client) => (
            <button
              key={client.id}
              type="button"
              onClick={() => setActiveClient(client)}
              className="aspect-[3/2] rounded border border-slate-border bg-white overflow-hidden hover:border-navy-800 transition-colors p-1"
            >
              <SafeImage
                src={client.imageSlot}
                alt={client.name}
                className="w-full h-full object-contain"
                placeholderLabel={client.name}
              />
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={() => onRequestRfq('Industrial Boiler & WTP Inquiry')}
          className="inline-flex items-center justify-center gap-1.5 rounded-md bg-safety-500 hover:bg-safety-600 px-3 py-2 text-xs font-semibold text-white transition-colors"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Request RFQ</span>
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

      {activeClient && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeClient.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4"
        >
          <div className="w-full max-w-[340px] rounded-xl bg-white border border-slate-border p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-bold text-navy-900 break-words">
                {activeClient.name}
              </p>
              <button
                type="button"
                onClick={() => setActiveClient(null)}
                aria-label="Close client preview"
                className="p-1 rounded border border-slate-border text-slate-muted hover:text-navy-900"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="aspect-[3/2] rounded border border-slate-border bg-white overflow-hidden p-2">
              <SafeImage
                src={activeClient.imageSlot}
                alt={activeClient.name}
                className="w-full h-full object-contain"
                placeholderLabel={activeClient.name}
              />
            </div>
            {activeClient.verificationNote && (
              <p className="text-[11px] text-safety-600 break-words">
                {activeClient.verificationNote}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
