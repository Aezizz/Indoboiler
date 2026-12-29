import { ArrowRight, ShieldCheck, Wrench } from 'lucide-react';
import { HOME_CONTENT } from '../data/homeContent';
import { SafeImage } from './SafeImage';

export interface HeroProps {
  onRfqClick?: () => void;
  onServicesClick?: () => void;
}

export function Hero({ onRfqClick, onServicesClick }: HeroProps) {
  return (
    <section
      id="hero"
      className="bg-navy-900 text-white px-4 pt-6 pb-7 border-b border-navy-800"
    >
      <div className="inline-flex items-center gap-1.5 rounded-full bg-navy-950 border border-navy-800 px-3 py-1 text-[11px] font-medium text-slate-200 mb-3">
        <ShieldCheck className="w-3.5 h-3.5 text-safety-500" aria-hidden="true" />
        <span>{HOME_CONTENT.motto}</span>
      </div>

      <h1 className="text-2xl font-bold leading-snug tracking-tight text-white mb-2">
        {HOME_CONTENT.brandName} — {HOME_CONTENT.tagline}
      </h1>

      <p className="text-sm leading-relaxed text-slate-200 mb-4">
        {HOME_CONTENT.summary}
      </p>

      <div className="rounded-lg overflow-hidden border border-navy-800 mb-5 h-36">
        <SafeImage
          src="/images/facility/head-office-workshop.jpg"
          alt="PT. Indoboiler facility"
          className="w-full h-full object-cover"
          placeholderLabel="Boiler & Pressure Vessel Facility"
        />
      </div>

      <div className="flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onRfqClick}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-safety-500 hover:bg-safety-600 px-4 py-3 text-sm font-semibold text-white transition-colors"
        >
          <span>Request Technical Quote (RFQ)</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onServicesClick}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-navy-950 hover:bg-navy-800 border border-navy-800 px-4 py-2.5 text-sm font-medium text-slate-100 transition-colors"
        >
          <Wrench className="w-4 h-4 text-safety-500" aria-hidden="true" />
          <span>Explore Scope of Business</span>
        </button>
      </div>
    </section>
  );
}
