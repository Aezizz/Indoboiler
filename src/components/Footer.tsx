export function Footer() {
  return (
    <footer id="footer" className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-[390px] mx-auto px-4 py-6 space-y-4">
        <div>
          <p className="text-sm font-bold text-white">PT. Indoboiler</p>
          <p className="text-xs text-slate-400 mt-0.5">
            Industrial Boiler &amp; Pressure Vessel Engineering
          </p>
        </div>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs">
          <a href="#services" className="hover:text-white">
            Services
          </a>
          <a href="#projects" className="hover:text-white">
            Projects
          </a>
          <a href="#team" className="hover:text-white">
            Leadership
          </a>
          <a href="#locations" className="hover:text-white">
            Locations
          </a>
        </div>

        <div className="pt-3 border-t border-navy-800 space-y-1 text-[11px] text-slate-400">
          <p>Email: sales@indoboiler.co.id (Verify 2026)</p>
          <p>
            [VERIFY 2026] Konfirmasi nomor WhatsApp resmi, alamat HQ, dan sertifikat aktif sebelum rilis produksi.
          </p>
        </div>
      </div>
    </footer>
  );
}
