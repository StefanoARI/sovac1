import { LegalPageLayout } from '../components/LegalPageLayout';
import { SOVAC_CONTACT } from '../data/sovacData';

export function DisconoscimentoPage() {
  const legal = SOVAC_CONTACT.legalNotes;

  return (
    <LegalPageLayout
      title="Disconoscimento (Disclaimer) e Note di Responsabilità"
      metaTitle="Disconoscimento & Disclaimer | SOVAC + S.R.L."
      metaDescription={`Note legali di disconoscimento, limitazione di responsabilità, verifica tecnica su telaio e marchi registrati per il sito di ${legal.companyName}.`}
      path="/disconoscimento"
      eyebrow="Avvertenze Legali · Proprietà Intellettuale · Uso del Sito"
      subtitle="Condizioni generali d’uso del sito web informativo, limiti di responsabilità sui contenuti tecnici e tutela dei marchi citati."
    >
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          1. Finalità Informativa dei Contenuti e Verifica Obbligatoria su Telaio
        </h2>
        <p>
          I contenuti pubblicati su questo sito web (descrizioni delle categorie di ricambi,
          elenchi marchi, indicazioni su tempi medi di consegna e disponibilità) hanno scopo
          esclusivamente informativo e non costituiscono offerta contrattuale al pubblico ai sensi
          dell’art. 1336 c.c., né catalogo e-commerce vincolante.
        </p>
        <p>
          La compatibilità effettiva di qualsiasi componente meccanico, elettrico o di carrozzeria
          dipende dalle specifiche costruttive del singolo veicolo (numero di telaio/VIN, codice
          motore, mese/anno di immatricolazione e allestimento). Prima di qualsiasi conferma
          d’ordine o ritiro al banco, <strong>{legal.companyName}</strong> effettua e richiede la
          verifica tecnica sul libretto di circolazione o sul campione originale.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          2. Limitazione di Responsabilità
        </h2>
        <p>
          {legal.companyName} cura con attenzione l’aggiornamento delle informazioni presenti sul
          sito, ma non assume responsabilità per eventuali errori materiali, imprecisioni tecniche
          sopravvenute, temporanee interruzioni di disponibilità del servizio web o ritardi di
          fornitura dipendenti da cause di forza maggiore o da terzi trasportatori/produttori.
        </p>
        <p>
          L’azienda si occupa esclusivamente della fornitura dei ricambi e accessori e non esegue
          operazioni di montaggio: l’installazione dei componenti deve essere sempre eseguita da
          personale qualificato secondo le prescrizioni del costruttore del veicolo.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          3. Marchi Registrati e Proprietà Intellettuale
        </h2>
        <p>
          Tutti i marchi commerciali, loghi e segni distintivi dei produttori di primo impianto e
          aftermarket citati o mostrati sul sito (tra cui, a titolo esemplificativo, Exide, Brembo,
          Bosch, Mann-Filter, Warm Up, Refrigerant Italia, INA, Dayco, Continental, SKF, LuK,
          Sachs, Valeo, Bendix, Kyoto, Osram, Alcor, Febi Bilstein, Wolf Oil, Castrol, WIX
          Filters, Fischer FA1, nonché denominazioni di case automobilistiche quali Fiat Ducato)
          appartengono esclusivamente ai rispettivi proprietari e sono utilizzati unicamente a scopo
          descrittivo per indicare i prodotti commercializzati e le relative destinazioni d’uso, ai
          sensi dell’art. 21 del D.Lgs. 30/2005 (Codice della Proprietà Industriale) e del
          Regolamento (UE) 2017/1001.
        </p>
        <p>
          Il marchio <strong>SOVAC + S.R.L.</strong>, i testi originali e la struttura grafica del
          sito sono di proprietà di {legal.companyName}; ne è vietata la riproduzione non
          autorizzata.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          4. Collegamenti a Siti e Servizi di Terze Parti
        </h2>
        <p>
          Il sito contiene collegamenti verso piattaforme esterne di terzi (WhatsApp, Google Maps,
          Instagram). {legal.companyName} non esercita alcun controllo sui contenuti, sulla
          disponibilità e sulle politiche di trattamento dei dati personali adottate da tali
          piattaforme terze, per le quali si rimanda alle rispettive informative legali.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#061428]">
          5. Legge Applicabile e Foro Competente
        </h2>
        <p>
          L’accesso e l’utilizzo del presente sito sono regolati dalla legge italiana. Per ogni
          controversia relativa ai rapporti commerciali B2B con operatori professionali, officine,
          flotte e società di noleggio è competente il Foro del luogo della sede legale di{' '}
          {legal.companyName} (Bergamo), fatta salva l’applicazione del Foro inderogabile del
          consumatore ai sensi del D.Lgs. 206/2005 (Codice del Consumo) ove applicabile.
        </p>
      </section>
    </LegalPageLayout>
  );
}
