import { Flame, Menu, FileText } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface HeaderProps {
  onMenuClick?: () => void;
  onRfqClick?: () => void;
}

export function Header({ onMenuClick, onRfqClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-navy-950 text-white border-b border-navy-800">
      <div className="max-w-[390px] mx-auto px-4 h-14 flex items-center justify-between gap-2">
        <a href="#top" className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded bg-navy-900 border border-navy-800 flex items-center justify-center shrink-0 overflow-hidden">
            <SafeImage
              src="/images/logo/indoboiler-logo.png"
              alt="PT. Indoboiler"
              className="w-full h-full object-contain"
              placeholderLabel="IB"
            />
          </div>
          <div className="leading-tight truncate">
            <span className="block text-sm font-bold tracking-tight text-white">
              PT. INDOBOILER
            </span>
            <span className="block text-[10px] text-slate-300 uppercase tracking-wider">
              Industrial Boiler Engineering
            </span>
          </div>
        </a>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#rfq"
            onClick={onRfqClick}
            className="inline-flex items-center gap-1.5 rounded bg-safety-500 hover:bg-safety-600 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>RFQ</span>
          </a>
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className="p-1.5 rounded border border-navy-800 bg-navy-900 text-slate-200 hover:text-white"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className="h-0.5 bg-safety-500/80" aria-hidden="true" />
      <span className="sr-only">
        <Flame />
      </span>
    </header>
  );
}
