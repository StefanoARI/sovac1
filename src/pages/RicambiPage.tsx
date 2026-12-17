import { motion, useReducedMotion } from 'motion/react';
import { Camera, CheckCircle2 } from 'lucide-react';
import { BrandLogoMarquee } from '../components/BrandLogoMarquee';
import { BrandLogoWall } from '../components/BrandLogoWall';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollMotion';
import { PRODUCT_CATEGORIES } from '../data/sovacData';

interface RicambiPageProps {
  onOpenWhatsAppModal: (presetPart?: string) => void;
}

export function RicambiPage({ onOpenWhatsAppModal }: RicambiPageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      <PageMeta
        title="Ricambi Auto e 22 Marchi Primo Impianto | Sovac Ricambi Auto"
        description="Catalogo ricambi auto e furgoni a Brembate (BG): 90% aftermarket primo impianto, batterie Exide e Kyoto, freni Brembo, filtri Mann-Filter, additivi Warm Up e clima Refrigerant Italia."
        path="/ricambi"
      />

      {/* Page Header */}
      <section className="bg-[#061428] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="text-sm font-semibold text-sky-400">
                Catalogo &amp; Marchi Primo Impianto · Dal 1978
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
                Ricambi e Accessori Auto Primo Impianto
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
                Circa il 90% dei nostri ricambi è aftermarket di primo impianto: componenti prodotti
                dagli stessi costruttori delle case auto, verificati sul tuo numero di telaio e
                disponibili al banco o su ordinazione in 1 giorno lavorativo.
              </p>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <button
                type="button"
                onClick={() => onOpenWhatsAppModal('Verifica disponibilità ricambio')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-emerald-500"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                Verifica Codice su WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      <BrandLogoMarquee onSelectBrandForWhatsApp={onOpenWhatsAppModal} />

      {/* 6 Categories */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold text-[#0066B3]">Reparti di Magazzino</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance">
              Copertura completa per auto e commerciali leggeri
            </h2>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCT_CATEGORIES.map((cat, idx) => (
              <motion.article
                key={cat.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }
                }
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span className="font-mono-code font-semibold text-[#0066B3]">0{idx + 1}.</span>
                    <span>
                      {cat.seasonTag ? `${cat.seasonTag} · ${cat.availability}` : cat.availability}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#061428]">{cat.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">{cat.subtitle}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{cat.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="truncate text-xs font-medium text-slate-500">{cat.brands}</span>
                  <button
                    type="button"
                    onClick={() => onOpenWhatsAppModal(cat.title)}
                    className="cursor-pointer text-xs font-semibold text-[#0066B3] whitespace-nowrap shrink-0 hover:underline"
                  >
                    Chiedi prezzo →
                  </button>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#0066B3]" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-lg font-bold text-[#061428]">
                    Scontistiche dedicate al banco e per professionisti
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Clienti abituali, autofficine, flotte aziendali e aziende di noleggio mezzi
                    accedono a condizioni dedicate e listini personalizzati.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BrandLogoWall onSelectBrandForWhatsApp={onOpenWhatsAppModal} />
    </>
  );
}
