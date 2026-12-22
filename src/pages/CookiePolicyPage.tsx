import { LegalPageLayout } from '../components/LegalPageLayout';
import { SOVAC_CONTACT } from '../data/sovacData';
import { CONSENT_POLICY_VERSION, openCookiePreferences } from '../utils/consentManager';

export function CookiePolicyPage() {
  const legal = SOVAC_CONTACT.legalNotes;

  return (
    <LegalPageLayout
      title="Cookie Policy — Informativa Estesa sull’Uso dei Cookie"
      metaTitle="Cookie Policy GDPR | SOVAC + S.R.L."
      metaDescription={`Cookie Policy conforme alle Linee Guida del Garante Privacy (10 giugno 2021) per il sito di ${legal.companyName}, con gestione granulare e registro dei consensi.`}
      path="/cookie-policy"
      eyebrow="Provvedimento Garante Privacy 10/06/2021 · Direttiva 2002/58/CE · GDPR"
      subtitle="Spiegazione dettagliata dei cookie e degli strumenti di archiviazione locale utilizzati su questo sito, delle relative finalità e delle modalità per gestire o revocare il consenso."
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          1. Cosa sono i Cookie e gli Strumenti di Archiviazione Locale
        </h2>
        <p>
          I cookie sono piccoli file di testo che i siti web visitati inviano al terminale
          dell’utente (computer, tablet, smartphone), dove vengono memorizzati per essere poi
          ritrasmessi agli stessi siti alla visita successiva. Oltre ai cookie, possono essere
          utilizzati strumenti tecnici equivalenti (come il <code className="font-mono-code">localStorage</code>{' '}
          del browser) necessari a ricordare le preferenze espresse dall’utente, inclusa la scelta di
          consenso ai sensi della normativa vigente.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          2. Categorie di Cookie e Tecnologie Utilizzate
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full border-collapse text-left text-xs sm:text-sm">
            <thead className="bg-slate-100 text-[#061428]">
              <tr>
                <th className="p-3 font-semibold">Nome / Strumento</th>
                <th className="p-3 font-semibold">Categoria</th>
                <th className="p-3 font-semibold">Fornitore</th>
                <th className="p-3 font-semibold">Finalità</th>
                <th className="p-3 font-semibold">Durata</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="p-3 font-mono-code text-xs">sovac_gdpr_consent_v1</td>
                <td className="p-3 font-semibold text-emerald-700">Tecnico / Necessario</td>
                <td className="p-3">{legal.companyName} (Prima parte)</td>
                <td className="p-3">
                  Memorizza localmente lo stato del consenso GDPR, l’ID ricevuta e la versione della
                  policy ({CONSENT_POLICY_VERSION}) per evitare di riproporre il banner a ogni
                  visita.
                </td>
                <td className="p-3">Persistente fino a revoca/cancellazione</td>
              </tr>
              <tr>
                <td className="p-3 font-mono-code text-xs">cookie_consents (DB MySQL)</td>
                <td className="p-3 font-semibold text-emerald-700">Registro Prova Consenso</td>
                <td className="p-3">{legal.companyName} (Server)</td>
                <td className="p-3">
                  Registra in modo sicuro sul database aziendale la prova dell’accettazione, del
                  rifiuto o della modifica delle preferenze (art. 7 GDPR) con IP pseudonimizzato
                  tramite hash SHA-256.
                </td>
                <td className="p-3">24 mesi</td>
              </tr>
              <tr>
                <td className="p-3 font-mono-code text-xs">Google Maps / Places API</td>
                <td className="p-3 font-semibold text-[#0066B3]">
                  Servizi Esterni (Terze Parti)
                </td>
                <td className="p-3">Google Ireland Ltd / Google LLC</td>
                <td className="p-3">
                  Attivato <strong>solo previo consenso esplicito</strong> nella categoria “Mappe e
                  Servizi Esterni”. Consente di visualizzare la mappa interattiva di Google Maps e
                  caricare le recensioni Google Places. In assenza di consenso viene mostrata la
                  mappa territoriale illustrata senza caricamento di script terzi.
                </td>
                <td className="p-3">Secondo policy Google (fino a 6–24 mesi)</td>
              </tr>
              <tr>
                <td className="p-3 font-mono-code text-xs">Statistiche Tecniche</td>
                <td className="p-3 font-semibold text-[#0066B3]">Analisi Aggregata (Opzionale)</td>
                <td className="p-3">{legal.companyName}</td>
                <td className="p-3">
                  Attivabile su base volontaria per misurazione tecnica delle prestazioni. Nessun
                  cookie di profilazione pubblicitaria o retargeting è installato su questo sito.
                </td>
                <td className="p-3">Sessione / max 12 mesi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          3. Base Giuridica e Blocco Preventivo
        </h2>
        <p>
          In conformità alle <em>Linee guida cookie e altri strumenti di tracciamento</em> del
          Garante per la protezione dei dati personali (10 giugno 2021), i cookie e gli strumenti
          tecnici necessari non richiedono il preventivo consenso dell’utente. Tutti gli eventuali
          servizi di terze parti o non essenziali (quali Google Maps / Places) restano bloccati per
          impostazione predefinita fino a quando l’utente non esprime un consenso esplicito, libero e
          granulare tramite il banner o il pannello di gestione.
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={openCookiePreferences}
            className="cursor-pointer rounded-xl bg-[#0066B3] px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#005294]"
          >
            Modifica o revoca le preferenze cookie ora
          </button>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          4. Disabilitazione tramite Browser
        </h2>
        <p>
          L’utente può inoltre gestire o eliminare i cookie direttamente dalle impostazioni del
          proprio browser (Chrome, Firefox, Safari, Edge). La disabilitazione totale dei cookie
          tecnici o del localStorage può comportare la ripresentazione del banner di consenso alla
          visita successiva.
        </p>
      </section>
    </LegalPageLayout>
  );
}
