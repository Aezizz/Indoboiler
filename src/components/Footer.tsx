export interface FooterProps {
  onNavigate?: (path: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Services', path: '/layanan' },
  { label: 'Projects', path: '/proyek' },
  { label: 'Leadership', path: '/tentang/eksekutif' },
  { label: 'Locations', path: '/lokasi' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="footer" className="bg-[var(--navy-900)] text-slate-300 border-t border-[var(--navy-700)]">
      <div className="max-w-[390px] mx-auto px-4 py-6 space-y-4">
        <div>
          <p className="text-sm font-bold text-white">PT. Indoboiler</p>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Industrial Boiler &amp; Pressure Vessel Engineering
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
          {FOOTER_LINKS.map((link) => (
            <button
              key={link.path}
              type="button"
              onClick={() => onNavigate?.(link.path)}
              className="text-slate-300 hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="pt-3 border-t border-white/10 space-y-1 text-[11px] text-[#94A3B8]">
          <p>Email: sales@indoboiler.co.id (Verify 2026)</p>
          <p>
            [VERIFY 2026] Konfirmasi nomor WhatsApp resmi, alamat HQ, dan sertifikat aktif sebelum rilis produksi.
          </p>
        </div>
      </div>
    </footer>
  );
}
