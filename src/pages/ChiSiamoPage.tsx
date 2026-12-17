import { GalleryAndStory } from '../components/GalleryAndStory';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollMotion';
import { WhySovacComparison } from '../components/WhySovacComparison';
import { TIMELINE_STEPS } from '../data/sovacData';

export function ChiSiamoPage() {
  return (
    <>
      <PageMeta
        title="Chi Siamo dal 1978 e Nuovo Capannone a Brembate | Sovac Ricambi Auto"
        description="La storia di Sovac S.r.l. dal 1978 a oggi: nuova sede operativa a Brembate con magazzino su due piani, parcheggio privato da circa 10 posti e consulenza al banco."
        path="/chi-siamo"
      />

      <section className="bg-[#061428] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sky-400">
              Storia &amp; Sede Operativa · Dal 1978
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Dal 1978 al tuo fianco tra Brembate, Bergamo, Milano e Monza
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Sovac S.r.l. opera esclusivamente nella vendita di ricambi e accessori auto e veicoli
              commerciali leggeri: niente officina di montaggio, tutta la nostra competenza è
              dedicata al banco, alla verifica su telaio e alla velocità di consegna.
            </p>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-b border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold text-[#0066B3]">Le nostre tappe</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance">
              Tradizione dal 1978 e logistica moderna
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TIMELINE_STEPS.map((step, index) => (
              <ScrollReveal key={step.period} delay={index * 0.07}>
                <article className="flex h-full flex-col justify-between space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                  <div className="space-y-2.5">
                    <span className="inline-block font-display text-2xl font-extrabold text-[#0066B3] tabular-nums">
                      {step.period}
                    </span>
                    <h3 className="font-display text-lg font-bold text-[#061428]">{step.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                  <div className="border-t border-slate-200 pt-3 text-xs font-medium text-slate-500 tabular-nums">
                    Tappa {index + 1} di {TIMELINE_STEPS.length}
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <GalleryAndStory />
      <WhySovacComparison />
    </>
  );
}
