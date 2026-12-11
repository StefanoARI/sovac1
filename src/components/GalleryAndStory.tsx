import { motion } from 'motion/react';
import { GALLERY_PHOTOS, SOVAC_IMAGES } from '../data/sovacData';
import { ScrollReveal } from './ScrollMotion';

export function GalleryAndStory() {
  return (
    <>
      {/* Sovac vs Online Comparison & Seasonal Focus */}
      <section className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12">
            {/* Why Sovac vs Online */}
            <ScrollReveal
              direction="left"
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 sm:p-9 lg:col-span-7"
            >
              <div>
                <p className="text-sm font-semibold text-[#0066B3]">
                  Perché scegliere Sovac invece del web
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance">
                  Sul web rischi di restare fermo 4 giorni. Da noi ritiri il pezzo giusto oggi stesso.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-600">
                  Comprare online sembra comodo finché non arriva il codice sbagliato per una variante
                  del tuo motore e l’auto resta sul ponte giorni interi. Da Sovac ci mandi la foto del
                  libretto su WhatsApp, verifichiamo il numero di telaio e ti diamo subito il ricambio
                  corretto. Se un articolo manca a scaffale, arriva in giornata (dalla mattina al
                  pomeriggio) o al massimo entro 1 giorno lavorativo.
                </p>
              </div>

              <div className="mt-8 grid gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3">
                <div>
                  <p className="font-display text-lg font-bold text-[#061428]">Verifica telaio</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Nessun errore tra allestimenti e codici OEM grazie al controllo sul libretto.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#061428]">Mattina → Pomeriggio</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Anche i pezzi non subito a terra arrivano spesso già in mezza giornata.
                  </p>
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-[#061428]">Sconti 30% – 40%</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Per i privati che tornano costruiamo un rapporto diretto con scontistiche dedicate.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Product Close-up Showcase */}
            <ScrollReveal direction="right" delay={0.08} className="grid gap-4 lg:col-span-5">
              <motion.div
                whileHover={{ y: -3 }}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#061428]"
              >
                <img
                  src={SOVAC_IMAGES.brakesTiming}
                  alt="Dischi freno ventilati, pastiglie, kit distribuzione e filtro olio primo impianto da Sovac"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover sm:h-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-sky-300">
                    Distribuzione · Freni · Filtrazione
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold">
                    Ricambi meccanici primo impianto sempre pronti al banco
                  </p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -3 }}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#061428]"
              >
                <img
                  src={SOVAC_IMAGES.batteryOilLed}
                  alt="Batterie auto Exide e Kyoto, lubrificanti sintetici Castrol e Wolf e lampade fari LED"
                  referrerPolicy="no-referrer"
                  className="h-56 w-full object-cover sm:h-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061428]/90 via-[#061428]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs font-medium text-sky-300">
                    Stagionalità · Agosto, Pioggia &amp; Inverno
                  </p>
                  <p className="mt-0.5 font-display text-lg font-semibold">
                    Batterie in agosto, spazzole per la pioggia, additivi e LED in inverno
                  </p>
                </div>
              </motion.div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Rich Photo Gallery of the New Brembate Warehouse, Counter, Van & Products */}
      <section id="capannone" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0066B3]">
                Anni ’60 – 2008 – Nuovo Capannone a Brembate
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
                Uno sguardo dentro il nuovo magazzino su due piani e i nostri ricambi
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Le radici nascono negli anni ’60, il nome Sovac circola dagli anni ’70 e dal 2008
              guidiamo il banco con disponibilità e cordialità. Da un mese ti accogliamo nella nuova
              sede di Brembate con parcheggio privato proprio davanti alla porta.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <motion.article
                key={photo.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className={`group overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 transition-colors hover:border-[#0066B3] hover:shadow-lg ${
                  photo.spanWide ? 'lg:col-span-6' : 'lg:col-span-4'
                }`}
              >
                <div
                  className={`w-full overflow-hidden bg-slate-900 ${
                    photo.spanWide ? 'aspect-[16/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#0066B3]">{photo.tag}</p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#061428] sm:text-xl">
                    {photo.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{photo.caption}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
