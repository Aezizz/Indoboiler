import { Flame, Menu, FileText } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface HeaderProps {
  onMenuClick?: () => void;
  onRfqClick?: () => void;
}

export function Header({ onMenuClick, onRfqClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-[var(--navy-900)] text-white border-b border-[var(--navy-700)]">
      <div className="max-w-[390px] mx-auto px-3.5 h-14 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-[var(--navy)] text-white hover:bg-[var(--navy-700)] transition-colors shrink-0"
        >
          <Menu className="w-4 h-4" aria-hidden="true" />
        </button>

        <a
          href="#top"
          className="flex items-center justify-center gap-2 min-w-0 flex-1 px-1"
        >
          <div className="w-7 h-7 rounded-md bg-[var(--navy)] border border-white/15 flex items-center justify-center shrink-0 overflow-hidden">
            <SafeImage
              src="/images/dummy/logo-indoboiler-dummy.svg"
              alt="PT. Indoboiler"
              className="w-full h-full object-contain"
              placeholderLabel="IB"
            />
          </div>
          <div className="min-w-0 leading-tight text-left">
            <span className="block text-[13px] font-bold tracking-tight text-white truncate">
              PT. INDOBOILER
            </span>
            <span className="block text-[9px] font-medium text-[#CBD5E1] uppercase tracking-[0.06em] truncate">
              Boiler Engineering
            </span>
          </div>
        </a>

        <button
          type="button"
          onClick={onRfqClick}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--orange)] hover:bg-[var(--orange-600)] px-3 py-1.5 text-xs font-semibold text-white transition-colors shrink-0"
        >
          <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>RFQ</span>
        </button>
      </div>
      <div className="h-0.5 bg-[var(--orange)]" aria-hidden="true" />
      <span className="sr-only">
        <Flame />
      </span>
    </header>
  );
}
