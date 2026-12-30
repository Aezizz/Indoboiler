import { useState } from 'react';
import { ChevronDown, Droplets, FileText, ShieldCheck, Wrench } from 'lucide-react';
import type {
  AuthorizedAgent,
  FeaturedProduct,
  ScopeGroup,
  WtpItem,
} from '../types/indoboiler';
import { SafeImage } from './SafeImage';

export interface ServicesAccordionProps {
  scopes: ScopeGroup[];
  wtpItems: WtpItem[];
  agents: AuthorizedAgent[];
  featuredProduct: FeaturedProduct;
  onRequestRfq: (serviceTitle: string) => void;
  onOpenManufacture?: () => void;
}

export function ServicesAccordion({
  scopes,
  wtpItems,
  agents,
  featuredProduct,
  onRequestRfq,
  onOpenManufacture,
}: ServicesAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(scopes[0]?.id ?? null);

  return (
    <div id="services" className="py-5 space-y-6">
      <section aria-labelledby="scope-heading">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-safety-500" aria-hidden="true" />
            <h2 id="scope-heading" className="text-lg font-bold text-navy-900">
              Scope of Business
            </h2>
          </div>
          {onOpenManufacture && (
            <button
              type="button"
              onClick={onOpenManufacture}
              className="text-xs font-semibold text-safety-600 hover:underline"
            >
              Manufacture Boiler →
            </button>
          )}
        </div>

        <div className="space-y-2.5">
          {scopes.map((scope) => {
            const isOpen = openId === scope.id;
            return (
              <div
                key={scope.id}
                className="rounded-lg bg-white border border-slate-border overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : scope.id)}
                  className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left"
                >
                  <p className="text-sm font-bold text-navy-900">{scope.title}</p>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-muted shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="px-3.5 pb-3.5 pt-2 border-t border-slate-border/70 space-y-3">
                    {scope.imageSlot && (
                      <div className="h-28 rounded overflow-hidden border border-slate-border bg-[var(--navy-900)]">
                        <SafeImage
                          src={scope.imageSlot}
                          alt={scope.title}
                          className="w-full h-full object-cover"
                          placeholderLabel={scope.title}
                        />
                      </div>
                    )}
                    <ul className="space-y-1.5">
                      {scope.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-xs leading-relaxed text-slate-700"
                        >
                          • {item}
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={() => onRequestRfq(scope.title)}
                      className="inline-flex items-center gap-1.5 rounded bg-navy-900 hover:bg-navy-800 px-3 py-1.5 text-xs font-semibold text-white transition-colors"
                    >
                      <FileText
                        className="w-3.5 h-3.5 text-safety-500"
                        aria-hidden="true"
                      />
                      <span>Request RFQ</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section
        aria-labelledby="wtp-heading"
        className="pt-5 border-t border-slate-border"
      >
        <div className="flex items-center gap-2 mb-3">
          <Droplets className="w-4 h-4 text-safety-500" aria-hidden="true" />
          <h2 id="wtp-heading" className="text-lg font-bold text-navy-900">
            Water Treatment System
          </h2>
        </div>

        <div className="h-28 rounded-lg overflow-hidden border border-slate-border mb-3">
          <SafeImage
            src="/images/field/wtp-plant.jpg"
            alt="Water Treatment Plant"
            className="w-full h-full object-cover"
            placeholderLabel="Water Treatment Plant"
          />
        </div>

        <div className="grid grid-cols-1 gap-2">
          {wtpItems.map((item) => (
            <div
              key={item.id}
              className="rounded-lg bg-white border border-slate-border p-3"
            >
              <p className="text-xs font-bold text-navy-900">{item.title}</p>
              <p className="text-xs text-slate-700 mt-0.5">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="agents-heading"
        className="pt-5 border-t border-slate-border space-y-3"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-safety-500" aria-hidden="true" />
          <h2 id="agents-heading" className="text-lg font-bold text-navy-900">
            Authorized Agents &amp; Featured Product
          </h2>
        </div>

        <div className="rounded-lg bg-navy-900 text-white p-4 space-y-3">
          <div className="h-32 rounded overflow-hidden border border-navy-800">
            <SafeImage
              src={featuredProduct.imageSlot}
              alt={featuredProduct.name}
              className="w-full h-full object-cover"
              placeholderLabel={featuredProduct.name}
            />
          </div>
          <div>
            <span className="inline-block rounded bg-safety-500 px-2 py-0.5 text-[10px] font-semibold text-white mb-1">
              {featuredProduct.capacity} • {featuredProduct.fuel}
            </span>
            <h3 className="text-sm font-bold text-white">
              {featuredProduct.name}
            </h3>
          </div>
          <ul className="space-y-1 text-xs text-slate-200">
            {featuredProduct.highlights.map((hl, idx) => (
              <li key={idx}>• {hl}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => onRequestRfq(featuredProduct.name)}
            className="w-full inline-flex items-center justify-center gap-1.5 rounded bg-safety-500 hover:bg-safety-600 px-3 py-2 text-xs font-semibold text-white transition-colors"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Request Quote: {featuredProduct.name}</span>
          </button>
        </div>

        <div className="space-y-2">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="rounded-lg bg-white border border-slate-border p-3"
            >
              <p className="text-xs font-bold text-navy-900">
                {agent.principal} ({agent.country})
              </p>
              <p className="text-xs text-slate-muted mt-0.5">{agent.focus}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
