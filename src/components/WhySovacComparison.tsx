import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, ShieldCheck, XCircle } from 'lucide-react';
import { ONLINE_RISKS, SOVAC_ADVANTAGES } from '../data/sovacData';
import { PRECISION_EASE, ScrollReveal } from './ScrollMotion';

export function WhySovacComparison() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="overflow-x-clip bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mb-10 max-w-3xl">
          <p className="text-sm font-semibold text-[#0066B3]">
            Confronto concreto · Perché venire in negozio
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance sm:text-4xl">
            Perché scegliere l’autoricambi a Brembate invece di comprare al buio online
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Un codice simile non garantisce la compatibilità: basta un cambio di telaio per fermare
            l’auto e perdere giorni in resi. Venire da Sovac tra Bergamo, Milano e Monza significa
            trovare il pezzo verificato sul libretto, ritirarlo subito con parcheggio comodo e
            parlare con un ricambista reale.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {/* Online Risks Card */}
          <ScrollReveal direction="left" distance={22} duration={0.58}>
            <article className="h-full space-y-5 rounded-2xl border border-slate-200 bg-white/85 p-7 sm:p-8">
              <div className="border-b border-slate-200 pb-4">
                <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                  Acquisto generico a distanza
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-slate-700 sm:text-2xl">
                  Comprare al buio online
                </h3>
              </div>
              <ul className="space-y-4">
                {ONLINE_RISKS.map((risk, idx) => (
                  <motion.li
                    key={risk}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: -8 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.4,
                      delay: prefersReducedMotion ? 0 : idx * 0.16 + 0.08,
                      ease: PRECISION_EASE,
                    }}
                    className="flex items-start gap-3 text-[15px] text-slate-600"
                  >
                    <XCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-rose-500"
                      aria-hidden="true"
                    />
                    <span>{risk}</span>
                  </motion.li>
                ))}
              </ul>
            </article>
          </ScrollReveal>

          {/* Sovac Navy Advantages Card — emerges after with subtle lift */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18, x: 18 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: -2, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.65,
              delay: prefersReducedMotion ? 0 : 0.18,
              ease: PRECISION_EASE,
            }}
            className="h-full space-y-5 rounded-2xl border border-[#0066B3]/40 bg-[#061428] p-7 text-white shadow-xl sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
                  I vantaggi di venire in sede
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  Sovac S.r.l. al banco
                </h3>
              </div>
              <ShieldCheck className="h-8 w-8 shrink-0 text-[#38BDF8]" aria-hidden="true" />
            </div>
            <ul className="space-y-4">
              {SOVAC_ADVANTAGES.map((adv, idx) => (
                <motion.li
                  key={adv}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 8 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.4,
                    delay: prefersReducedMotion ? 0 : idx * 0.16 + 0.18,
                    ease: PRECISION_EASE,
                  }}
                  className="flex items-start gap-3 text-[15px] font-medium text-slate-100"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{adv}</span>
                </motion.li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
