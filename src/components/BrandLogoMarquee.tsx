import { useReducedMotion } from 'motion/react';
import { PARTNER_BRANDS } from '../data/sovacData';

interface BrandLogoMarqueeProps {
  onSelectBrandForWhatsApp?: (brandName: string) => void;
}

export function BrandLogoMarquee({ onSelectBrandForWhatsApp }: BrandLogoMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackBrands = prefersReducedMotion
    ? PARTNER_BRANDS
    : [...PARTNER_BRANDS, ...PARTNER_BRANDS];

  return (
    <section
      aria-label="Principali marchi primo impianto trattati"
      className="overflow-hidden border-y border-slate-200 bg-white py-10 sm:py-12"
    >
      <div className="mx-auto mb-6 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">
          Principali marchi di primo impianto e aftermarket trattati · Passa il mouse sui loghi
        </p>
      </div>

      <div className="marquee-wrapper relative overflow-hidden touch-pan-y">
        {/* Soft horizontal edge fades */}
        {!prefersReducedMotion && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-24"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-24"
            />
          </>
        )}

        <div
          className={`animate-marquee items-center gap-5 px-4 sm:gap-7 ${
            prefersReducedMotion ? 'flex-wrap justify-center' : ''
          }`}
        >
          {trackBrands.map((brand, idx) => {
            const isDuplicate = idx >= PARTNER_BRANDS.length;
            const inner = (
              <div className="flex h-16 w-40 shrink-0 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/80 px-4 py-2.5 transition-all duration-300 group-hover:border-[#0066B3]/50 group-hover:bg-white group-hover:shadow-md group-focus-visible:border-[#0066B3]/50 group-focus-visible:bg-white group-focus-visible:shadow-md">
                <img
                  src={brand.logoPath}
                  alt={`Logo ${brand.name}`}
                  loading="lazy"
                  className="max-h-9 max-w-[120px] w-auto object-contain grayscale opacity-70 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:scale-105"
                />
              </div>
            );

            if (onSelectBrandForWhatsApp) {
              return (
                <button
                  key={`${brand.name}-${idx}`}
                  type="button"
                  tabIndex={isDuplicate ? -1 : 0}
                  aria-hidden={isDuplicate || undefined}
                  aria-label={`Verifica disponibilità ricambi marca ${brand.name}`}
                  onClick={() => onSelectBrandForWhatsApp(`Ricambio marca ${brand.name}`)}
                  className="group cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B3]"
                >
                  {inner}
                </button>
              );
            }

            return (
              <div key={`${brand.name}-${idx}`} className="group" aria-hidden={isDuplicate || undefined}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
