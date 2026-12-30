import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface ImageSlide {
  src?: string;
  alt: string;
  caption?: string;
  badge?: string;
  placeholderLabel?: string;
}

export interface ImageSliderProps {
  slides: ImageSlide[];
  aspectClassName?: string;
  scrim?: boolean;
  className?: string;
  imageClassName?: string;
  ariaLabel?: string;
}

export function ImageSlider({
  slides,
  aspectClassName = 'aspect-[16/9]',
  scrim = true,
  className = '',
  imageClassName = 'object-cover',
  ariaLabel = 'Galeri gambar',
}: ImageSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const count = slides.length;

  useEffect(() => {
    if (activeIndex >= count && count > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, count]);

  if (count === 0) return null;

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

  const currentSlide = slides[activeIndex] ?? slides[0];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className={`relative rounded-lg overflow-hidden bg-[var(--navy-900)] border border-[var(--border)] ${className}`}
    >
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className={`flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar ${aspectClassName}`}
      >
        {slides.map((slide, idx) => (
          <div
            key={`${slide.src ?? 'slide'}-${idx}`}
            className="w-full h-full shrink-0 snap-center relative bg-[var(--navy-900)]"
          >
            <SafeImage
              src={slide.src}
              alt={slide.alt}
              className={`w-full h-full ${imageClassName}`}
              placeholderLabel={slide.placeholderLabel ?? slide.alt}
            />
          </div>
        ))}
      </div>

      {scrim && (
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--navy-700)]/90 via-[var(--navy-700)]/15 to-transparent"
          aria-hidden="true"
        />
      )}

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            aria-label="Slide sebelumnya"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[var(--navy-900)]/80 hover:bg-[var(--navy-900)] border border-white/25 text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            aria-label="Slide berikutnya"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[var(--navy-900)]/80 hover:bg-[var(--navy-900)] border border-white/25 text-white inline-flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </>
      )}

      {(currentSlide.caption || currentSlide.badge || count > 1) && (
        <div className="absolute inset-x-0 bottom-0 px-3 py-2 flex items-end justify-between gap-2 pointer-events-none">
          <div className="min-w-0">
            {currentSlide.caption && (
              <span className="block text-[11px] font-semibold tracking-wide text-white truncate">
                {currentSlide.caption}
              </span>
            )}
            {count > 1 && (
              <div className="flex items-center gap-1 mt-1 pointer-events-auto">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => goTo(idx)}
                    aria-label={`Lihat slide ${idx + 1} dari ${count}`}
                    aria-current={idx === activeIndex ? 'true' : undefined}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-4 bg-[var(--orange)]'
                        : 'w-1.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {count > 1 && (
              <span className="rounded bg-[var(--navy-900)]/90 border border-white/20 px-1.5 py-0.5 text-[9px] font-semibold tabular-nums text-white">
                {activeIndex + 1}/{count}
              </span>
            )}
            {currentSlide.badge && (
              <span className="rounded bg-[var(--navy-900)]/90 border border-white/20 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#FCD34D]">
                {currentSlide.badge}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
