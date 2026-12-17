import { Building2, CarFront, Check, Truck, Wrench } from 'lucide-react';
import { B2BWorkshopSection } from '../components/B2BWorkshopSection';
import { PageMeta } from '../components/PageMeta';
import { ScrollReveal } from '../components/ScrollMotion';

interface OfficineFlottePageProps {
  onOpenWhatsAppModal: (presetPart?: string) => void;
}

const B2B_PILLARS = [
  {
    icon: Wrench,
    title: 'Autofficine Meccaniche',
    description:
      'Approvvigionamento rapido con 3 giri di consegna al giorno, verifica su numero di telaio e scontistiche dedicate sui ricambi primo impianto.',
    points: [
      'Ordini la mattina e ricevi nel pomeriggio sul ponte',
      'Copertura completa su distribuzione, freni, frizioni e clima',
    ],
  },
  {
    icon: Building2,
    title: 'Flotte Aziendali',
    description:
      'Fornitura esterna continuativa per aziende con parco auto e furgoni commerciali che vogliono contenere i costi e ridurre i fermi veicolo.',
    points: [
      'Scontistiche dedicate per manutenzione programmata e tagliandi',
      'Ricambi sempre disponibili per Fiat Ducato e veicoli commerciali',
    ],
  },
  {
    icon: CarFront,
    title: 'Società di Noleggio Mezzi',
    description:
      'Partner esterno reattivo per chi gestisce flotte a noleggio a breve e lungo termine e necessita di ripristini veloci tra un noleggio e l’altro.',
    points: [
      'Reperimento dei codici non a stock entro 1 giorno lavorativo',
      'Fornitura rapida di batterie, spazzole, lampade LED, freni e filtri',
    ],
  },
];

export function OfficineFlottePage({ onOpenWhatsAppModal }: OfficineFlottePageProps) {
  return (
    <>
      <PageMeta
        title="Officine, Flotte Aziendali e Noleggio Mezzi | Sovac Ricambi Auto"
        description="Fornitura esterna ricambi auto e furgoni per autofficine, flotte aziendali e società di noleggio mezzi tra Brembate, Bergamo, Milano e Monza. Scontistiche dedicate e 3 consegne al giorno."
        path="/officine-flotte"
      />

      <section className="bg-[#061428] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sky-400">
              Servizi B2B &amp; Fornitura Esterna · Bergamo, Milano e Monza
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Ricambi per Officine, Flotte Aziendali e Noleggio Mezzi
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Oltre alle autofficine meccaniche, supportiamo flotte aziendali e società di noleggio
              mezzi che cercano una fornitura esterna puntuale, con listini e scontistiche
              dedicate e fino a 3 consegne al giorno col nostro furgone.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onOpenWhatsAppModal('Attivazione fornitura B2B / Flotta / Noleggio')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <Truck className="h-4 w-4" aria-hidden="true" />
                Richiedi fornitura su WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mb-10 max-w-2xl">
            <p className="text-sm font-semibold text-[#0066B3]">A chi ci rivolgiamo</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#061428] text-balance">
              Un unico interlocutore al banco per ogni parco veicoli
            </h2>
          </ScrollReveal>

          <div className="grid gap-6 md:grid-cols-3">
            {B2B_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0066B3]/10 text-[#0066B3]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-xl font-bold text-[#061428]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs text-slate-700">
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066B3]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <B2BWorkshopSection />
    </>
  );
}
