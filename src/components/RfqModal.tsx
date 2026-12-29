import { useEffect, useState } from 'react';
import { Mail, MessageSquare, X } from 'lucide-react';
import type { ServiceItem } from '../types/company';

export interface RfqModalProps {
  isOpen: boolean;
  initialService?: string;
  services: ServiceItem[];
  onClose: () => void;
}

const SECTORS = ['Oil & Gas', 'FMCG', 'Marine', 'Power Plant', 'Other Industrial'];

export function RfqModal({
  isOpen,
  initialService,
  services,
  onClose,
}: RfqModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [selectedService, setSelectedService] = useState(
    initialService ?? services[0]?.title ?? 'Industrial Boiler Fabrication'
  );
  const [sector, setSector] = useState(SECTORS[0]);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialService) {
      setSelectedService(initialService);
    }
  }, [initialService]);

  if (!isOpen) return null;

  const summaryBody = [
    `Company: ${companyName || '(Not specified)'}`,
    `Service: ${selectedService}`,
    `Sector: ${sector}`,
    `Boiler / WTP Notes: ${notes || '(Not specified)'}`,
  ].join('\n');

  const mailtoHref = `mailto:sales@indoboiler.co.id?subject=${encodeURIComponent(
    `[RFQ] ${selectedService} - ${companyName || 'Industrial Inquiry'}`
  )}&body=${encodeURIComponent(summaryBody)}`;

  const whatsappHref = `https://wa.me/6281100000000?text=${encodeURIComponent(
    `Halo PT. Indoboiler, saya ingin mengajukan RFQ:\n${summaryBody}`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="rfq-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-navy-950/75 p-0 sm:p-4"
    >
      <div className="w-full max-w-[390px] rounded-t-2xl sm:rounded-xl bg-white border border-slate-border p-4 shadow-xl max-h-[90dvh] overflow-y-auto">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-border">
          <div>
            <h2 id="rfq-modal-title" className="text-base font-bold text-navy-900">
              Request Technical Quote (RFQ)
            </h2>
            <p className="text-xs text-slate-muted">
              Direct inquiry via Email or WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close RFQ modal"
            className="p-1.5 rounded-md border border-slate-border text-slate-muted hover:text-navy-900"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-3 pt-3"
        >
          <div>
            <label
              htmlFor="rfq-company"
              className="block text-xs font-semibold text-navy-900 mb-1"
            >
              Company Name
            </label>
            <input
              id="rfq-company"
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. PT. Nusantara Energi"
              className="w-full rounded-md border border-slate-border px-3 py-2 text-sm text-navy-900 focus:outline-none focus:border-navy-800"
            />
          </div>

          <div>
            <label
              htmlFor="rfq-service"
              className="block text-xs font-semibold text-navy-900 mb-1"
            >
              Service Required
            </label>
            <select
              id="rfq-service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full rounded-md border border-slate-border bg-white px-3 py-2 text-sm text-navy-900 focus:outline-none focus:border-navy-800"
            >
              {services.map((srv) => (
                <option key={srv.id} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="rfq-sector"
              className="block text-xs font-semibold text-navy-900 mb-1"
            >
              Industry Sector
            </label>
            <select
              id="rfq-sector"
              value={sector}
              onChange={(e) => setSector(e.target.value)}
              className="w-full rounded-md border border-slate-border bg-white px-3 py-2 text-sm text-navy-900 focus:outline-none focus:border-navy-800"
            >
              {SECTORS.map((sec) => (
                <option key={sec} value={sec}>
                  {sec}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="rfq-notes"
              className="block text-xs font-semibold text-navy-900 mb-1"
            >
              Boiler / WTP Technical Notes
            </label>
            <textarea
              id="rfq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Capacity (TPH), working pressure (bar), fuel type, or inspection scope..."
              className="w-full rounded-md border border-slate-border px-3 py-2 text-sm text-navy-900 focus:outline-none focus:border-navy-800"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-safety-500 hover:bg-safety-600 px-3 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <MessageSquare className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp RFQ</span>
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center gap-1.5 rounded-md bg-navy-900 hover:bg-navy-800 px-3 py-2.5 text-xs font-semibold text-white transition-colors"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email RFQ</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
