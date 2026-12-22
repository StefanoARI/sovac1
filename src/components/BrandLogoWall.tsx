import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BrandCategory, PARTNER_BRANDS, PartnerBrand } from '../data/sovacData';
import { PRECISION_EASE, ScrollReveal } from './ScrollMotion';

const CATEGORIES: BrandCategory[] = [
  'Tutti',
  'Motore & Distribuzione',
  'Freni & Frizioni',
  'Batterie & LED',
  'Oli, Additivi & Clima',
];

function BrandEmblem({ brand }: { brand: PartnerBrand }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex h-16 items-center justify-center rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-2 transition-colors duration-250 group-hover:bg-white group-focus-visible:bg-white">
        <img
          src={brand.logoPath}
          alt={`Logo ${brand.name}`}
          loading="lazy"
          className="max-h-10 max-w-[140px] w-auto object-contain grayscale opacity-75 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 group-focus-visible:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:scale-105"
        />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-base font-bold text-[#061428] truncate">
          {brand.name}
        </h3>
        <p className="text-xs text-slate-500">
          {brand.category}
          {brand.highlight ? ` · ${brand.highlight}` : ''}
        </p>
      </div>
    </div>
  );
}

interface BrandLogoWallProps {
  onSelectBrandForWhatsApp: (brandName: string) => void;
}

export function BrandLogoWall({ onSelectBrandForWhatsApp }: BrandLogoWallProps) {
  const [activeCategory, setActiveCategory] = useState<BrandCategory>('Tutti');
  const prefersReducedMotion = useReducedMotion();

  const visibleBrands =
    activeCategory === 'Tutti'
      ? PARTNER_BRANDS
      : PARTNER_BRANDS.filter((b) => b.category === activeCategory);

  return (
    <section id="marchi" className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0066B3]">
              90% Aftermarket Primo Impianto · 22 Marchi Selezionati
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
              I ricambi dei concessionari, con la convenienza del tuo ricambista
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Lavoriamo ogni giorno con i produttori ufficiali di primo equipaggiamento e offriamo
              il catalogo completo per additivi Warm Up, clima Refrigerant Italia e batterie Exide e
              Kyoto.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtra marchi per categoria"
            className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : 'brand-filter-pill'}
                      transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: PRECISION_EASE }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-lg bg-[#061428] shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <motion.div
          layout={!prefersReducedMotion}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleBrands.map((brand) => (
              <motion.button
                key={brand.name}
                layout={!prefersReducedMotion}
                type="button"
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.28,
                  ease: PRECISION_EASE,
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                onClick={() => onSelectBrandForWhatsApp(`Ricambio marca ${brand.name}`)}
                className="group flex h-full min-w-0 w-full cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors duration-200 hover:border-[#0066B3] hover:shadow-md active:scale-[0.99]"
              >
                <BrandEmblem brand={brand} />
                <p className="mt-3 text-xs leading-relaxed text-slate-600">{brand.specialty}</p>
                <span className="mt-3 text-xs font-semibold text-[#0066B3] opacity-85 transition-opacity group-hover:opacity-100">
                  Chiedi disponibilità →
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
