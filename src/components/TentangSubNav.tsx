import { ArrowLeft } from 'lucide-react';

export interface TentangSubNavProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const TENTANG_TABS = [
  { path: '/tentang/sepatah-kata', label: 'Sepatah Kata' },
  { path: '/tentang/visi-misi', label: 'Visi & Misi' },
  { path: '/tentang/eksekutif', label: 'Eksekutif' },
  { path: '/tentang/sertifikasi', label: 'Sertifikasi' },
];

export function TentangSubNav({ currentPath, onNavigate }: TentangSubNavProps) {
  return (
    <div className="pt-4 pb-2 space-y-3">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800 hover:text-safety-600 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Kembali ke Overview</span>
      </button>

      <nav
        aria-label="Sub-navigasi Tentang Kami"
        className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
      >
        {TENTANG_TABS.map((tab) => {
          const isActive = currentPath === tab.path;
          return (
            <button
              key={tab.path}
              type="button"
              onClick={() => onNavigate(tab.path)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold border transition-colors ${
                isActive
                  ? 'bg-navy-900 text-white border-navy-900'
                  : 'bg-white text-slate-700 border-slate-border hover:border-navy-800'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
