import { useState } from 'react';
import { motion } from 'motion/react';
import { BrandCategory, PARTNER_BRANDS, PartnerBrand } from '../data/sovacData';
import { ScrollReveal } from './ScrollMotion';

const CATEGORIES: BrandCategory[] = [
  'Tutti',
  'Motore & Distribuzione',
  'Freni & Frizioni',
  'Batterie & LED',
  'Oli, Additivi & Clima',
];

function BrandEmblem({ brand }: { brand: PartnerBrand }) {
  const initials = brand.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex items-center gap-3">
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect
          x="1"
          y="1"
          width="38"
          height="38"
          rx="8"
          fill="#F8FAFC"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <rect x="1" y="1" width="38" height="6" rx="3" fill={brand.accentColor} />
        <text
          x="20"
          y="27"
          textAnchor="middle"
          fill="#061428"
          fontSize="13"
          fontWeight="800"
          fontFamily="Outfit, sans-serif"
        >
          {initials}
        </text>
      </svg>
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display text-base font-bold text-[#061428] truncate">
            {brand.name}
          </h3>
        </div>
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

  const visibleBrands =
    activeCategory === 'Tutti'
      ? PARTNER_BRANDS
      : PARTNER_BRANDS.filter((b) => b.category === activeCategory);

  return (
    <section id="marchi" className="border-t border-slate-200 bg-white py-20 sm:py-24">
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

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#061428] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Partner Cards Grid with smooth scroll & hover transitions */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleBrands.map((brand, idx) => (
            <motion.button
              key={brand.name}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{
                duration: 0.4,
                delay: (idx % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3 }}
              onClick={() => onSelectBrandForWhatsApp(`Ricambio marca ${brand.name}`)}
              className="group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-[#0066B3] hover:shadow-md"
            >
              <BrandEmblem brand={brand} />
              <p className="mt-3 text-xs leading-relaxed text-slate-600">{brand.specialty}</p>
              <span className="mt-3 text-xs font-semibold text-[#0066B3] opacity-85 group-hover:opacity-100">
                Chiedi disponibilità →
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
