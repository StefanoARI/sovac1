import { LegalPageLayout } from '../components/LegalPageLayout';
import { SOVAC_CONTACT } from '../data/sovacData';

export function ImprintPage() {
  const legal = SOVAC_CONTACT.legalNotes;

  return (
    <LegalPageLayout
      title="Imprint & Informazioni Societarie Legali"
      metaTitle="Imprint & Dati Societari | SOVAC + S.R.L."
      metaDescription={`Dati societari completi di ${legal.companyName}: sede legale ${legal.registeredAddress}, P.IVA ${legal.piva}, REA ${legal.rea}, Capitale Sociale ${legal.shareCapital}, PEC ${legal.pec}.`}
      path="/imprint"
      eyebrow="D.Lgs. 70/2003 Art. 7 · Art. 2250 c.c. · Visura Camerale CCIAA Bergamo"
      subtitle="Identificazione legale completa del titolare del sito web ai sensi dell’art. 2250 del Codice Civile e del Decreto Legislativo 9 aprile 2003, n. 70 sul commercio elettronico e servizi della società dell’informazione."
    >
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          Dati Identificativi dell’Impresa
        </h2>
        <div className="overflow-hidden rounded-xl border border-slate-200">
          <dl className="divide-y divide-slate-200 text-sm">
            {[
              ['Denominazione sociale', legal.companyName],
              ['Forma giuridica', legal.legalForm],
              ['Sede legale', legal.registeredAddress],
              ['Sede operativa e magazzino', SOVAC_CONTACT.operationalAddress],
              ['Zona operativa e servizio', SOVAC_CONTACT.serviceArea],
              ['Codice Fiscale e Partita IVA', legal.piva],
              ['Iscrizione Registro Imprese', `Registro Imprese di Bergamo – n. ${legal.piva}`],
              ['Numero REA', legal.rea],
              ['Capitale sociale', legal.shareCapital],
              ['Amministratore Unico / Legale Rappresentante', legal.soleDirector],
              ['Data atto di costituzione', legal.incorporationDate],
              ['Data iscrizione Registro Imprese', legal.registrationDate],
              ['Data inizio attività', legal.activityStartDate],
              ['Attività prevalente (ATECO 2025)', legal.atecoPrimary],
              ['Attività secondarie (ATECO)', legal.atecoSecondary],
              ['Domicilio digitale / PEC', legal.pec],
              ['E-mail contatti', SOVAC_CONTACT.email],
              ['Telefono fisso', SOVAC_CONTACT.phoneDisplay],
              ['WhatsApp Business', SOVAC_CONTACT.whatsappDisplay],
              ['Fonte dati anagrafici', legal.visuraDocRef],
            ].map(([label, value]) => (
              <div
                key={label}
                className="grid gap-1 bg-white px-4 py-3 sm:grid-cols-12 sm:gap-4"
              >
                <dt className="font-semibold text-[#061428] sm:col-span-5">{label}</dt>
                <dd className="text-slate-700 sm:col-span-7">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          Natura del Servizio e Orari al Pubblico
        </h2>
        <p>
          <strong>{legal.companyName}</strong> svolge esclusivamente attività di commercio
          all’ingrosso e al dettaglio di parti di ricambio, lubrificanti, batterie e accessori per
          autoveicoli, motocicli e veicoli commerciali leggeri. Non effettua attività di officina
          meccanica o installazione/montaggio ricambi.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          {SOVAC_CONTACT.hours.map((h) => (
            <li key={h.days}>
              <strong>{h.days}:</strong> {h.time}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          Risoluzione delle Controversie
        </h2>
        <p>
          Per qualsiasi segnalazione, richiesta commerciale o chiarimento legale è sempre disponibile
          il contatto diretto con la società via e-mail a{' '}
          <a href={`mailto:${SOVAC_CONTACT.email}`} className="text-[#0066B3] underline">
            {SOVAC_CONTACT.email}
          </a>{' '}
          o tramite PEC a{' '}
          <a href={`mailto:${legal.pec}`} className="text-[#0066B3] underline">
            {legal.pec}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
