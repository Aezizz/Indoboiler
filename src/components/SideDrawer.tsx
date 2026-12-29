import { useEffect, useState } from 'react';
import { ChevronDown, FileText, X } from 'lucide-react';
import type { ServiceItem } from '../types/company';

export interface SideDrawerProps {
  isOpen: boolean;
  currentPath: string;
  services: ServiceItem[];
  onClose: () => void;
  onNavigate: (path: string) => void;
  onRequestRfq: (serviceTitle?: string) => void;
}

export function SideDrawer({
  isOpen,
  currentPath,
  services,
  onClose,
  onNavigate,
  onRequestRfq,
}: SideDrawerProps) {
  const [aboutOpen, setAboutOpen] = useState(
    currentPath.startsWith('/tentang/')
  );
  const [servicesOpen, setServicesOpen] = useState(currentPath === '/layanan');

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (path: string) => {
    onClose();
    onNavigate(path);
  };

  const uniqueCategories = Array.from(
    new Set(services.map((service) => service.category))
  );

  const linkClass = (path: string) =>
    `w-full text-left px-3 py-2.5 rounded-md font-medium transition-colors ${
      currentPath === path
        ? 'bg-navy-800 text-white'
        : 'text-slate-100 hover:bg-navy-800'
    }`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-50 flex"
    >
      <div
        className="fixed inset-0 bg-black/60"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 w-[82%] max-w-[320px] h-full bg-[#0F2A4A] text-white flex flex-col shadow-2xl">
        <div className="px-4 h-14 flex items-center justify-between border-b border-navy-800 shrink-0">
          <span className="text-sm font-bold tracking-wide uppercase">
            PT. Indoboiler
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="p-1.5 rounded border border-navy-800 bg-navy-950 text-slate-200 hover:text-white"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 text-sm">
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className={linkClass('/')}
          >
            Home
          </button>

          <div>
            <button
              type="button"
              aria-expanded={aboutOpen}
              onClick={() => setAboutOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md font-medium hover:bg-navy-800 transition-colors"
            >
              <span>Tentang Kami</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-300 transition-transform ${
                  aboutOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {aboutOpen && (
              <div className="pl-4 pr-2 py-1 space-y-1">
                <button
                  type="button"
                  onClick={() => navigateTo('/tentang/sepatah-kata')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Sepatah Kata
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/tentang/visi-misi')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Visi &amp; Misi
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/tentang/eksekutif')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Jajaran Eksekutif
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateTo('/tentang/sertifikasi')}
            className={linkClass('/tentang/sertifikasi')}
          >
            Sertifikasi
          </button>

          <div>
            <button
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-md font-medium hover:bg-navy-800 transition-colors"
            >
              <span>Layanan</span>
              <ChevronDown
                className={`w-4 h-4 text-slate-300 transition-transform ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {servicesOpen && (
              <div className="pl-4 pr-2 py-1 space-y-1">
                <button
                  type="button"
                  onClick={() => navigateTo('/layanan')}
                  className="w-full text-left px-3 py-2 rounded text-xs font-semibold text-safety-500 hover:bg-navy-800"
                >
                  Semua Layanan
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/layanan/manufacture-boiler')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Manufacture Boiler
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/layanan/pemasangan-boiler')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Pemasangan Boiler
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/layanan/service-repair-boiler')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Service Repair Boiler
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/layanan/rental-boiler')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Rental Boiler
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/layanan/layanan-lainnya')}
                  className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                >
                  Layanan Lainnya
                </button>
                {uniqueCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => navigateTo('/layanan')}
                    className="w-full text-left px-3 py-2 rounded text-xs text-slate-200 hover:bg-navy-800 hover:text-white"
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => navigateTo('/keseriusan-kami')}
            className={linkClass('/keseriusan-kami')}
          >
            Keseriusan Kami
          </button>

          <button
            type="button"
            onClick={() => navigateTo('/reverse-osmosis')}
            className={linkClass('/reverse-osmosis')}
          >
            Sistem Reverse Osmosis
          </button>

          <button
            type="button"
            onClick={() => navigateTo('/pelanggan')}
            className={linkClass('/pelanggan')}
          >
            Pelanggan Kami
          </button>

          <button
            type="button"
            onClick={() => navigateTo('/proyek')}
            className={linkClass('/proyek')}
          >
            Proyek
          </button>

          <button
            type="button"
            onClick={() => navigateTo('/lokasi')}
            className={linkClass('/lokasi')}
          >
            Lokasi &amp; Kontak
          </button>
        </nav>

        <div className="p-4 border-t border-navy-800 bg-navy-950 shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestRfq();
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#F97316] hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Request RFQ</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
