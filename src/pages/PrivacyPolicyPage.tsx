import { Link } from 'react-router-dom';
import { LegalPageLayout } from '../components/LegalPageLayout';
import { SOVAC_CONTACT } from '../data/sovacData';

export function PrivacyPolicyPage() {
  const legal = SOVAC_CONTACT.legalNotes;

  return (
    <LegalPageLayout
      title="Privacy Policy — Informativa sul Trattamento dei Dati Personali"
      metaTitle="Privacy Policy GDPR | SOVAC + S.R.L."
      metaDescription={`Informativa privacy ai sensi degli artt. 13 e 14 del Regolamento (UE) 2016/679 (GDPR) e del D.Lgs. 196/2003 per il sito di ${legal.companyName}, P.IVA ${legal.piva}.`}
      path="/privacy-policy"
      eyebrow="Art. 13–14 Regolamento (UE) 2016/679 (GDPR) · D.Lgs. 196/2003"
      subtitle="Informativa completa e trasparente sul trattamento dei dati personali raccolti tramite il sito web, i moduli di contatto, le richieste B2B e il canale WhatsApp di SOVAC + S.R.L."
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          1. Titolare del Trattamento
        </h2>
        <p>
          Il Titolare del trattamento dei dati personali è <strong>{legal.companyName}</strong>{' '}
          ({legal.legalForm}), con sede legale in <strong>{legal.registeredAddress}</strong>,
          Codice Fiscale, Partita IVA e numero di iscrizione al Registro delle Imprese di Bergamo{' '}
          <strong>{legal.piva}</strong>, REA <strong>{legal.rea}</strong>, Capitale Sociale{' '}
          <strong>{legal.shareCapital}</strong>, in persona dell’Amministratore Unico e legale
          rappresentante pro tempore <strong>{legal.soleDirector}</strong>.
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>E-mail ordinaria:</strong>{' '}
            <a href={`mailto:${SOVAC_CONTACT.email}`} className="text-[#0066B3] underline">
              {SOVAC_CONTACT.email}
            </a>
          </li>
          <li>
            <strong>Domicilio digitale / PEC:</strong>{' '}
            <a href={`mailto:${legal.pec}`} className="text-[#0066B3] underline">
              {legal.pec}
            </a>
          </li>
          <li>
            <strong>Telefono:</strong> {SOVAC_CONTACT.phoneDisplay} ·{' '}
            <strong>WhatsApp Business:</strong> {SOVAC_CONTACT.whatsappDisplay}
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          2. Tipologie di Dati Personali Trattati
        </h2>
        <p>Attraverso il sito vengono raccolti e trattati esclusivamente i seguenti dati:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <strong>Dati di navigazione e sicurezza tecnica:</strong> indirizzi IP, log di accesso
            server, tipo di browser, sistema operativo, URL richiesti, trattati in forma aggregata
            o tecnica per garantire il funzionamento, la sicurezza e la diagnosi tecnica del sito.
          </li>
          <li>
            <strong>Dati forniti volontariamente nei moduli di contatto e B2B:</strong> nome e
            cognome o ragione sociale, numero di telefono o indirizzo e-mail, comune/provincia,
            Partita IVA (per officine, flotte aziendali e società di noleggio mezzi), targa o
            modello del veicolo, note tecniche sulla fornitura richiesta.
          </li>
          <li>
            <strong>Dati inviati tramite verifica codice su WhatsApp:</strong> numero di telefono,
            targa o dati tecnici presenti sulla foto del libretto di circolazione (es. numero di
            telaio/VIN e codice motore) qualora l’utente avvii volontariamente la conversazione su
            WhatsApp Business.
          </li>
          <li>
            <strong>Dati relativi alla prova del consenso cookie (GDPR):</strong> identificativo
            univoco di consenso (UUID), azione eseguita (accettazione, rifiuto, personalizzazione o
            revoca), categorie abilitate, versione dell’informativa, pagina di provenienza, user
            agent e hash crittografico SHA-256 con salt dell’indirizzo IP (senza archiviare in
            chiaro l’IP sul registro dei consensi).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          3. Finalità e Basi Giuridiche del Trattamento
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-[#061428]">
              <tr>
                <th className="p-3 font-semibold">Finalità</th>
                <th className="p-3 font-semibold">Base Giuridica (GDPR)</th>
                <th className="p-3 font-semibold">Conservazione</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3">
                  Rispondere a richieste di disponibilità ricambi, preventivi e verifica compatibilità
                  su libretto (privati)
                </td>
                <td className="p-3">
                  Art. 6 par. 1 lett. b) – Esecuzione di misure precontrattuali su richiesta
                  dell’interessato; Consenso ove previsto
                </td>
                <td className="p-3">12 mesi dall’ultimo contatto (salvo acquisto/fatturazione)</td>
              </tr>
              <tr>
                <td className="p-3">
                  Attivazione convenzioni e listini dedicati per officine meccaniche, flotte
                  aziendali e società di noleggio mezzi
                </td>
                <td className="p-3">
                  Art. 6 par. 1 lett. b) – Esecuzione di misure precontrattuali e contrattuali B2B
                </td>
                <td className="p-3">
                  Durata del rapporto commerciale e 10 anni per obblighi contabili/fiscali (art.
                  2220 c.c.)
                </td>
              </tr>
              <tr>
                <td className="p-3">
                  Gestione e registrazione della prova del consenso ai cookie e preferenze privacy
                </td>
                <td className="p-3">
                  Art. 6 par. 1 lett. c) – Obbligo legale e Art. 7 par. 1 GDPR (dimostrazione del
                  consenso)
                </td>
                <td className="p-3">
                  Fino a 24 mesi dalla revoca o dall’ultimo aggiornamento delle preferenze
                </td>
              </tr>
              <tr>
                <td className="p-3">
                  Sicurezza informatica, prevenzione abusi e caricamento mappe/servizi terze parti
                  previo consenso
                </td>
                <td className="p-3">
                  Art. 6 par. 1 lett. f) (sicurezza) / Art. 6 par. 1 lett. a) (consenso per mappe
                  e servizi terze parti)
                </td>
                <td className="p-3">Log tecnici fino a 90 giorni; consenso fino a revoca</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          4. Natura del Conferimento dei Dati
        </h2>
        <p>
          Il conferimento dei dati contrassegnati come obbligatori nei moduli di contatto e B2B è
          necessario per verificare la compatibilità tecnica del ricambio o valutare l’attivazione
          della fornitura: il mancato conferimento o la mancata spunta del consenso impedisce
          l’inoltro della richiesta dal modulo web. Il conferimento del consenso per cookie non
          tecnici (es. mappe Google Maps) è invece totalmente facoltativo e la navigazione sul sito
          resta pienamente disponibile anche in caso di rifiuto.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          5. Modalità del Trattamento, Destinatari e Trasferimenti Extra-UE
        </h2>
        <p>
          Il trattamento avviene con strumenti informatici e telematici dotati di misure tecniche e
          organizzative adeguate ai sensi dell’art. 32 GDPR (cifratura TLS/HTTPS, minimizzazione
          degli accessi, query parametrizzate su database MySQL dedicato alla registrazione dei
          consensi, hashing degli indirizzi IP).
        </p>
        <p>I dati possono essere trattati da:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Personale interno autorizzato di {legal.companyName};</li>
          <li>
            Fornitori di servizi tecnici (hosting web, infrastruttura database MySQL, provider di
            posta elettronica e PEC) nominati, ove applicabile, Responsabili del trattamento ai sensi
            dell’art. 28 GDPR;
          </li>
          <li>
            Soggetti terzi autonomi Titolari solo su iniziativa o consenso dell’utente: WhatsApp
            Ireland Limited / Meta Platforms (quando l’utente apre la chat WhatsApp) e Google
            Ireland Limited / Google LLC (esclusivamente se l’utente abilita i servizi esterni per
            Google Maps / Google Places). Eventuali trasferimenti verso Paesi extra-UE avvengono in
            conformità agli artt. 44 ss. GDPR (Decisioni di adeguatezza EU–US Data Privacy Framework
            o Clausole Contrattuali Standard).
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          6. Diritti dell’Interessato e Reclamo all’Autorità di Controllo
        </h2>
        <p>
          In ogni momento l’interessato può esercitare i diritti previsti dagli artt. 15–22 del
          GDPR: diritto di accesso, rettifica, cancellazione (“oblio”), limitazione del trattamento,
          portabilità dei dati, opposizione al trattamento nonché revoca del consenso prestato senza
          pregiudicare la liceità del trattamento basata sul consenso prima della revoca.
        </p>
        <p>
          Le richieste vanno indirizzate a{' '}
          <a href={`mailto:${SOVAC_CONTACT.email}`} className="text-[#0066B3] underline">
            {SOVAC_CONTACT.email}
          </a>{' '}
          oppure via PEC a{' '}
          <a href={`mailto:${legal.pec}`} className="text-[#0066B3] underline">
            {legal.pec}
          </a>
          . Qualora ritenga che il trattamento violi il GDPR, l’interessato ha inoltre il diritto di
          proporre reclamo al{' '}
          <strong>Garante per la protezione dei dati personali</strong> (Piazza Venezia 11, 00187
          Roma –{' '}
          <a
            href="https://www.garanteprivacy.it"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0066B3] underline"
          >
            www.garanteprivacy.it
          </a>
          ) o di adire le opportune sedi giudiziarie (artt. 77 e 79 GDPR).
        </p>
        <p className="pt-2 text-xs text-slate-500">
          Vedi anche: <Link to="/cookie-policy" className="text-[#0066B3] underline">Cookie Policy</Link> ·{' '}
          <Link to="/imprint" className="text-[#0066B3] underline">Imprint</Link> ·{' '}
          <Link to="/disconoscimento" className="text-[#0066B3] underline">Disconoscimento</Link>
        </p>
      </section>
    </LegalPageLayout>
  );
}
