import { useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { HOME_CONTENT } from '../data/homeContent';
import { SafeImage } from './SafeImage';
import type { ImageSlide } from './ImageSlider';

export interface HeroProps {
  onRfqClick?: () => void;
  onServicesClick?: () => void;
}

const HERO_SLIDES: ImageSlide[] = [
  {
    src: '/images/dummy/hero-boiler-facility.svg',
    alt: 'PT. Indoboiler industrial horizontal fire-tube boiler facility',
    caption: 'Boiler & Pressure Vessel Facility',
    badge: 'DUMMY',
    placeholderLabel: 'Boiler & Pressure Vessel Facility',
  },
  {
    src: '/images/dummy/hero-steam-piping.svg',
    alt: 'PT. Indoboiler water treatment and steam piping system',
    caption: 'Water Treatment & Steam Piping',
    badge: 'DUMMY',
    placeholderLabel: 'Water Treatment & Steam Piping',
  },
];

export function Hero({ onRfqClick, onServicesClick }: HeroProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = HERO_SLIDES.length;

  const goTo = (index: number) => {
    const next = (index + count) % count;
    setActiveIndex(next);
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({
      left: next * el.clientWidth,
      behavior: 'smooth',
    });
  };

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== activeIndex && idx >= 0 && idx < count) {
      setActiveIndex(idx);
    }
  };

  const currentSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  return (
    <section id="hero" className="bg-[var(--bg)] pt-3 pb-2">
      <div className="max-w-[390px] mx-auto px-3">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Galeri fasilitas PT. Indoboiler"
          className="relative rounded-2xl overflow-hidden bg-[var(--navy-900)] border border-[var(--border)] shadow-sm min-h-[540px] flex flex-col justify-between"
        >
          {/* Full-bleed swipeable background slider */}
          <div
            ref={trackRef}
            onScroll={handleScroll}
            className="absolute inset-0 flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={`${slide.src ?? 'slide'}-${idx}`}
                className="w-full h-full shrink-0 snap-center bg-[var(--navy-900)]"
              >
                <SafeImage
                  src={slide.src}
                  alt={slide.alt}
                  className="w-full h-[64%] object-cover object-center"
                  placeholderLabel={slide.placeholderLabel ?? slide.alt}
                />
              </div>
            ))}
          </div>

          {/* Scrim: light over upper visual so subject stays crisp, solid navy behind lower text */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--navy-900)]/55 via-transparent via-[38%] to-[var(--navy-900)] to-[66%]"
            aria-hidden="true"
          />

          {/* Top bar inside card */}
          <div className="relative z-10 flex items-center justify-between gap-2 px-4 pt-4">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--navy-900)]/70 border border-white/20 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">
              <ShieldCheck
                className="w-3.5 h-3.5 text-[var(--orange)] shrink-0"
                aria-hidden="true"
              />
              <span>{HOME_CONTENT.motto}</span>
            </div>
            {currentSlide.badge && (
              <span className="shrink-0 rounded-full bg-[var(--navy-900)]/80 border border-white/20 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#FCD34D]">
                {currentSlide.badge} {activeIndex + 1}/{count}
              </span>
            )}
          </div>

          {/* Bottom foreground copy, pill CTAs & slider controls */}
          <div className="relative z-10 px-4 pb-4 pt-48 space-y-3.5">
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#FDBA74]">
                {HOME_CONTENT.brandName} · {currentSlide.caption}
              </p>
              <h1 className="text-[26px] font-extrabold uppercase leading-[1.12] tracking-tight text-white">
                {HOME_CONTENT.tagline}
              </h1>
              <p className="text-[13px] leading-relaxed text-[#E2E8F0]">
                {HOME_CONTENT.summary}
              </p>
            </div>

            <div className="flex flex-col items-start gap-2.5">
              <button
                type="button"
                onClick={onRfqClick}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--orange)] hover:bg-[var(--orange-600)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-colors"
              >
                <span>Request Technical Quote (RFQ)</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onServicesClick}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--navy-900)]/60 hover:bg-[var(--navy-900)]/85 border border-white/35 px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <Wrench
                  className="w-3.5 h-3.5 text-[var(--orange)] shrink-0"
                  aria-hidden="true"
                />
                <span>Explore Scope of Business</span>
              </button>
            </div>

            {/* Rastekindo-style slider bar (left) + circular arrows (right) */}
            {count > 1 && (
              <div className="pt-1 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  {HERO_SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => goTo(idx)}
                      aria-label={`Lihat slide ${idx + 1} dari ${count}`}
                      aria-current={idx === activeIndex ? 'true' : undefined}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-10 bg-white'
                          : 'w-2 bg-white/45 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex - 1)}
                    aria-label="Slide sebelumnya"
                    className="w-9 h-9 rounded-full bg-[var(--navy-900)]/55 hover:bg-[var(--navy-900)]/85 border border-white/40 text-white inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => goTo(activeIndex + 1)}
                    aria-label="Slide berikutnya"
                    className="w-9 h-9 rounded-full bg-[var(--navy-900)]/55 hover:bg-[var(--navy-900)]/85 border border-white/40 text-white inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
