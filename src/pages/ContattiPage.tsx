import { FAQSection } from '../components/FAQSection';
import { LocationAndContactSection } from '../components/LocationAndContactSection';
import { PageMeta } from '../components/PageMeta';
import { VerifiedReviewsSection } from '../components/VerifiedReviewsSection';
import { SOVAC_CONTACT } from '../data/sovacData';

interface ContattiPageProps {
  onOpenWhatsAppModal: (presetPart?: string) => void;
}

export function ContattiPage({ onOpenWhatsAppModal }: ContattiPageProps) {
  return (
    <>
      <PageMeta
        title="Contatti, Orari, Mappa e FAQ | Sovac Ricambi Auto Brembate"
        description={`Contatta Sovac S.r.l. a Brembate (BG): chiama ${SOVAC_CONTACT.phoneDisplay}, scrivi su WhatsApp al ${SOVAC_CONTACT.whatsappDisplay} o passa in sede negli orari 08:30–12:00 / 14:00–18:30.`}
        path="/contatti"
      />

      <section className="bg-[#061428] py-14 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-sky-400">
              Sede di Brembate (BG) · Orari &amp; Contatti Diretti
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-5xl">
              Dove Siamo, Orari e Contatti
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Ti aspettiamo al banco dal lunedì al venerdì dalle 08:30 alle 12:00 e dalle 14:00
              alle 18:30, e il sabato mattina dalle 08:30 alle 12:00. Chiamaci al{' '}
              <a
                href={SOVAC_CONTACT.telHref}
                className="font-mono-code font-semibold text-white underline hover:text-sky-300"
              >
                {SOVAC_CONTACT.phoneDisplay}
              </a>{' '}
              o inviaci il libretto su WhatsApp al {SOVAC_CONTACT.whatsappDisplay}.
            </p>
          </div>
        </div>
      </section>

      <LocationAndContactSection />
      <VerifiedReviewsSection />
      <FAQSection onOpenWhatsAppModal={() => onOpenWhatsAppModal('')} />
    </>
  );
}
