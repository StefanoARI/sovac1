export const SOVAC_CONTACT = {
  brandName: 'Sovac',
  legalName: 'SOVAC + S.R.L.',
  domain: 'sovacricambioauto.it',
  siteUrl: 'https://www.sovacricambioauto.it',
  email: 'info@sovacricambioauto.it',
  phoneDisplay: '02 9096 1254',
  telHref: 'tel:+390290961254',
  whatsappDisplay: '388 772 9140',
  whatsappHref: 'https://wa.me/393887729140',
  instagramHandle: '@sovac_s.r.l',
  instagramUrl: 'https://www.instagram.com/sovac_s.r.l/',
  googleMapsUrl: 'https://maps.app.goo.gl/AiRrjMa7sAZDq5oG6',
  locationShort: 'Brembate (BG)',
  serviceArea: 'Brembate, Bergamo, Milano e Monza',
  hours: [
    { days: 'Lunedì – Venerdì', time: '08:30 – 12:00 / 14:00 – 18:30' },
    { days: 'Sabato mattina', time: '08:30 – 12:00' },
    { days: 'Domenica', time: 'Chiuso' },
  ],
  legalNotes: {
    companyName: 'SOVAC + S.R.L.',
    legalForm: 'Società a responsabilità limitata',
    registeredAddress: 'Via Crespi 2 B/C, 24042 Capriate San Gervasio (BG), Italia',
    piva: '03523600165',
    codiceFiscale: '03523600165',
    rea: 'BG - 386067 (CCIAA di Bergamo)',
    pec: 'sovacpiu@legalmail.it',
    shareCapital: '€ 10.000,00 (deliberato, sottoscritto e versato)',
    soleDirector: 'Marini Gabriele Ambrogio',
    incorporationDate: '13/10/2008',
    registrationDate: '28/10/2008',
    activityStartDate: '14/11/2008',
    atecoPrimary: '46.72.00 – Commercio all’ingrosso di parti e accessori di autoveicoli',
    atecoSecondary: '47.82.00 (dettaglio autoveicoli) · 47.83.20 (dettaglio motocicli)',
    visuraDocRef: 'Documento CCIAA Bergamo n. T 635803387 del 22/01/2026',
  },
};

export const SOVAC_IMAGES = {
  logo: '/assets/aistudio/Logo_Sovac__f03a5910.png',
  heroWorkshopVideo: '/assets/hero_workshop.mp4',
  heroWorkshopPoster: '/assets/hero_workshop_poster.jpg',
  heroWarehouse: '/src/assets/images/hero_sovac_warehouse_1796985422091.jpg',
  counterHandover: '/src/assets/images/counter_handover_1796984975125.jpg',
  counterBack: '/src/assets/images/counter_consultation_back_1796985422398.jpg',
  pickingBack: '/src/assets/images/warehouse_picking_back_1796985425839.jpg',
  deliveryVan: '/src/assets/images/delivery_van_exterior_1796985424978.jpg',
  brakesTiming: '/src/assets/images/products_brakes_timing_1796985425893.jpg',
  batteryOilLed: '/src/assets/images/products_battery_oil_led_1796985427358.jpg',
  accessoriesDisplay: '/src/assets/images/sovac_accessories_rack_1796987275211.jpg',
  clutchSuspension: '/src/assets/images/sovac_clutch_suspension_1796986110876.jpg',
  ducatoCommercial: '/src/assets/images/sovac_ducato_commercial_1796986113011.jpg',
  parkingEntrance: '/src/assets/images/sovac_parking_brembate_1796987274879.jpg',
  additivesClimate: '/src/assets/images/sovac_additives_climate_1796986111988.jpg',
  wiperBulbsCounter: '/src/assets/images/sovac_wiper_bulbs_counter_1796986114638.jpg',
};

export interface GalleryPhotoItem {
  src: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
}

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    src: SOVAC_IMAGES.parkingEntrance,
    alt: 'Ingresso del nuovo capannone Sovac a Brembate con parcheggio privato fronte porta da circa 10 posti',
    tag: 'Sede Brembate · Parcheggio',
    title: 'Parcheggio privato davanti alla porta',
    caption:
      'Circa 10 posti auto riservati davanti all’ingresso per caricare subito batterie, oli e ricambi.',
  },
  {
    src: SOVAC_IMAGES.counterBack,
    alt: 'Operatore Sovac al banco accoglienza con due poltrone per la consulenza ai clienti',
    tag: 'Accoglienza · Banco',
    title: 'Consulenza al banco e zona attesa',
    caption:
      'Ambiente ordinato con due poltrone per verificare insieme i codici sul libretto senza fretta.',
  },
  {
    src: SOVAC_IMAGES.pickingBack,
    alt: 'Magazziniere Sovac tra gli scaffali su due piani mentre preleva un kit distribuzione',
    tag: 'Magazzino · 2 Piani',
    title: 'Scorte pronte su due livelli',
    caption:
      'Migliaia di filtri, kit distribuzione e lubrificanti già pronti per il ritiro in giornata.',
  },
  {
    src: SOVAC_IMAGES.wiperBulbsCounter,
    alt: 'Tecnico Sovac al banco mentre consegna spazzole tergicristallo e lampade LED omologate',
    tag: 'Ritiro Veloce · Fari e Spazzole',
    title: 'Spazzole, LED e piccoli ricambi',
    caption:
      'Quando piove o si brucia una lampada passi al banco e riparti subito col pezzo esatto.',
  },
  {
    src: SOVAC_IMAGES.ducatoCommercial,
    alt: 'Furgone commerciale bianco accanto agli scaffali di ricambi per Fiat Ducato, flotte e veicoli da lavoro',
    tag: 'Commerciali · Consegne',
    title: 'Furgoni, flotte e consegne in officina',
    caption:
      'Ricambi per Fiat Ducato, flotte aziendali e mezzi a noleggio, più 3 giri di consegna al giorno.',
  },
  {
    src: SOVAC_IMAGES.clutchSuspension,
    alt: 'Kit frizione completo e braccio sospensione primo impianto disposti sul banco tecnico',
    tag: 'Meccanica · Primo Impianto',
    title: 'Frizioni, volani e sospensioni',
    caption:
      'Componenti strutturali e di trasmissione degli stessi produttori delle case automobilistiche.',
  },
  {
    src: SOVAC_IMAGES.additivesClimate,
    alt: 'Additivi professionali Warm Up per DPF e carburante insieme a bombole refrigerante clima',
    tag: 'Clima & Additivi · Gamma Completa',
    title: 'Additivi Warm Up e ricambi clima',
    caption:
      'Linea completa Warm Up per DPF e iniettori e catalogo completo Refrigerant Italia per il clima.',
  },
  {
    src: SOVAC_IMAGES.accessoriesDisplay,
    alt: 'Espositore in sede con coprivolanti, pomelli cambio, profumi auto e teli copriauto protettivi',
    tag: 'Accessori Auto · Abitacolo',
    title: 'Coprivolanti, pomelli e teli auto',
    caption:
      'Espositore dedicato ad accessori per interni, coprivolanti, profumazioni e teli protettivi.',
  },
];

export type BrandCategory =
  | 'Tutti'
  | 'Motore & Distribuzione'
  | 'Freni & Frizioni'
  | 'Batterie & LED'
  | 'Oli, Additivi & Clima';

export interface PartnerBrand {
  name: string;
  category: Exclude<BrandCategory, 'Tutti'>;
  specialty: string;
  highlight?: string;
  accentColor: string;
  logoPath: string;
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    name: 'Exide',
    category: 'Batterie & LED',
    specialty: 'Batterie avviamento e Start&Stop AGM/EFB',
    highlight: 'Punto di forza',
    accentColor: '#0066B3',
    logoPath: '/assets/brands/exide.svg',
  },
  {
    name: 'Brembo',
    category: 'Freni & Frizioni',
    specialty: 'Dischi freno ventilati e pastiglie primo impianto',
    highlight: 'Primo impianto',
    accentColor: '#DC2626',
    logoPath: '/assets/brands/brembo.svg',
  },
  {
    name: 'Bosch',
    category: 'Motore & Distribuzione',
    specialty: 'Elettronica, filtrazione, iniezione e tergicristalli',
    highlight: 'Primo impianto',
    accentColor: '#0284C7',
    logoPath: '/assets/brands/bosch.svg',
  },
  {
    name: 'Mann-Filter',
    category: 'Oli, Additivi & Clima',
    specialty: 'Filtri olio, aria, carburante e abitacolo OE',
    highlight: 'Primo impianto',
    accentColor: '#CA8A04',
    logoPath: '/assets/brands/mann-filter.svg',
  },
  {
    name: 'Warm Up',
    category: 'Oli, Additivi & Clima',
    specialty: 'Additivi professionali carburante, olio e DPF',
    highlight: 'Catalogo completo',
    accentColor: '#EA580C',
    logoPath: '/assets/brands/warm-up.svg',
  },
  {
    name: 'Refrigerant Italia',
    category: 'Oli, Additivi & Clima',
    specialty: 'Gas refrigeranti R134a / R1234yf e ricarica clima',
    highlight: 'Catalogo completo',
    accentColor: '#0891B2',
    logoPath: '/assets/brands/refrigerant-italia.svg',
  },
  {
    name: 'INA',
    category: 'Motore & Distribuzione',
    specialty: 'Kit distribuzione, tendicinghia e punterie',
    accentColor: '#16A34A',
    logoPath: '/assets/brands/ina.svg',
  },
  {
    name: 'Dayco',
    category: 'Motore & Distribuzione',
    specialty: 'Cinghie distribuzione, servizi e kit completi',
    accentColor: '#1D4ED8',
    logoPath: '/assets/brands/dayco.svg',
  },
  {
    name: 'Continental',
    category: 'Motore & Distribuzione',
    specialty: 'Cinghie di trasmissione e kit distribuzione OE',
    accentColor: '#D97706',
    logoPath: '/assets/brands/continental.svg',
  },
  {
    name: 'SKF',
    category: 'Motore & Distribuzione',
    specialty: 'Cuscinetti ruota, mozzi e pompe acqua',
    accentColor: '#0369A1',
    logoPath: '/assets/brands/skf.svg',
  },
  {
    name: 'LuK',
    category: 'Freni & Frizioni',
    specialty: 'Kit frizione, volani bimassa e attuatori',
    accentColor: '#15803D',
    logoPath: '/assets/brands/luk.svg',
  },
  {
    name: 'Sachs',
    category: 'Freni & Frizioni',
    specialty: 'Frizioni e ammortizzatori primo equipaggiamento',
    accentColor: '#0F172A',
    logoPath: '/assets/brands/sachs.svg',
  },
  {
    name: 'Valeo',
    category: 'Freni & Frizioni',
    specialty: 'Frizioni, alternatori, motorini e spazzole',
    accentColor: '#16A34A',
    logoPath: '/assets/brands/valeo.svg',
  },
  {
    name: 'Bendix',
    category: 'Freni & Frizioni',
    specialty: 'Sistemi frenanti completi e componenti idraulici',
    accentColor: '#B91C1C',
    logoPath: '/assets/brands/bendix.svg',
  },
  {
    name: 'Kyoto',
    category: 'Batterie & LED',
    specialty: 'Batterie auto ad alto spunto e prezzo competitivo',
    highlight: 'Qualità / Prezzo',
    accentColor: '#0284C7',
    logoPath: '/assets/brands/kyoto.png',
  },
  {
    name: 'Osram',
    category: 'Batterie & LED',
    specialty: 'Lampade alogene, Xenon e LED omologate',
    accentColor: '#EA580C',
    logoPath: '/assets/brands/osram.svg',
  },
  {
    name: 'Alcor',
    category: 'Batterie & LED',
    specialty: 'Lampade a LED ad alta luminosità per fari auto',
    accentColor: '#2563EB',
    logoPath: '/assets/brands/alcor.png',
  },
  {
    name: 'Febi Bilstein',
    category: 'Motore & Distribuzione',
    specialty: 'Bracci sospensione, supporti e tiranteria sterzo',
    accentColor: '#DC2626',
    logoPath: '/assets/brands/febi-bilstein.svg',
  },
  {
    name: 'Wolf Oil',
    category: 'Oli, Additivi & Clima',
    specialty: 'Lubrificanti sintetici ad alte specifiche OEM',
    accentColor: '#B91C1C',
    logoPath: '/assets/brands/wolf-oil.png',
  },
  {
    name: 'Castrol',
    category: 'Oli, Additivi & Clima',
    specialty: 'Oli motore Edge e Magnatec certificati casa madre',
    accentColor: '#15803D',
    logoPath: '/assets/brands/castrol.svg',
  },
  {
    name: 'WIX Filters',
    category: 'Oli, Additivi & Clima',
    specialty: 'Filtrazione affidabile per tagliandi auto e furgoni',
    accentColor: '#1E3A8A',
    logoPath: '/assets/brands/wix-filters.svg',
  },
  {
    name: 'Fischer',
    category: 'Motore & Distribuzione',
    specialty: 'Guarnizioni, fascette e minuteria scarico OE',
    accentColor: '#334155',
    logoPath: '/assets/brands/fischer.png',
  },
];

export interface CatalogItem {
  id: string;
  title: string;
  subtitle: string;
  brands: string;
  availability: string;
  description: string;
  seasonTag?: string;
}

export const PRODUCT_CATEGORIES: CatalogItem[] = [
  {
    id: 'distribuzione',
    title: 'Kit Distribuzione & Motore',
    subtitle: 'Lavori complessi e meccanica di precisione',
    brands: 'INA · Dayco · Continental · SKF · Febi',
    availability: 'In pronta consegna o in giornata',
    description:
      'La nostra specialità per interventi complessi: kit cinghia o catena, pompe acqua, tendicinghia e guarnizioni verificati su numero di telaio.',
  },
  {
    id: 'batterie-led',
    title: 'Batterie & Illuminazione LED',
    subtitle: 'Spunto affidabile d’estate e d’inverno',
    brands: 'Exide · Kyoto · Osram · Alcor',
    availability: 'Disponibili subito al banco',
    seasonTag: 'Picco Agosto & Inverno',
    description:
      'Batterie Exide di fascia alta e Kyoto dal rapporto qualità-prezzo competitivo, insieme a lampade LED Alcor e Osram per visibilità notturna superiore.',
  },
  {
    id: 'tagliando-oli',
    title: 'Tagliando, Lubrificanti & Additivi',
    subtitle: 'Protezione completa del propulsore',
    brands: 'Mann-Filter · WIX · Castrol · Wolf · Warm Up',
    availability: 'Catalogo completo in sede',
    seasonTag: 'Additivi Inverno',
    description:
      'Kit tagliando su misura con filtri primo impianto, oli certificati Castrol e Wolf e l’intera gamma professionale di additivi Warm Up.',
  },
  {
    id: 'freni-frizioni',
    title: 'Impianto Frenante & Frizioni',
    subtitle: 'Sicurezza attiva e trasmissione',
    brands: 'Brembo · Bendix · LuK · Sachs · Valeo',
    availability: 'Verifica immediata via targa',
    description:
      'Dischi ventilati, pastiglie, kit frizione e volani bimassa degli stessi fornitori delle case automobilistiche, senza ricarichi da concessionaria.',
  },
  {
    id: 'commerciali-clima',
    title: 'Veicoli Commerciali, Flotte & Clima',
    subtitle: 'Ducato, furgoni, flotte aziendali e climatizzazione',
    brands: 'Refrigerant Italia · Valeo · Bosch · SKF',
    availability: '3 consegne al giorno sul territorio',
    description:
      'Copertura estesa per furgoni, flotte aziendali, società di noleggio mezzi e veicoli commerciali leggeri, più il catalogo completo Refrigerant Italia per il clima.',
  },
  {
    id: 'accessori-stagionali',
    title: 'Accessori Auto & Stagionalità',
    subtitle: 'Cura dell’abitacolo e guida sicura',
    brands: 'Bosch · Valeo · Selezione Sovac',
    availability: 'Ritiro veloce con parcheggio fronte ingresso',
    seasonTag: 'Spazzole & Pioggia',
    description:
      'Spazzole tergicristallo per i mesi piovosi, coprivolanti, pomelli cambio, teli copriauto su misura e profumazioni selezionate per l’abitacolo.',
  },
];

export const ONLINE_RISKS: string[] = [
  'Codice errato per varianti di telaio, mese di produzione o allestimento',
  'Giorni di attesa tra spedizioni bloccate, corrieri e consegne posticipate',
  'Resi complessi a carico del cliente, rimborsi lenti e auto ferma in attesa',
  'Nessun ricambista reale che verifichi la compatibilità prima dell’acquisto',
];

export const SOVAC_ADVANTAGES: string[] = [
  'Identificazione esatta dal libretto di circolazione prima ancora di muoverti da casa',
  'Ritiro immediato al banco a Brembate (BG) in giornata o consegna diretta a officine, flotte e noleggi',
  'Parcheggio privato da ~10 posti davanti all’ingresso per caricare subito senza fatica',
  'Scontistiche dedicate al banco per clienti abituali e listini riservati ai professionisti',
];

export interface TimelineStep {
  period: string;
  title: string;
  description: string;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    period: 'Dal 1978',
    title: 'Le radici sul territorio',
    description:
      'Dal 1978 siamo un punto di riferimento per la fornitura di ricambi auto e meccanica nella zona di Brembate e dell’isola bergamasca.',
  },
  {
    period: '2008',
    title: 'La gestione attuale',
    description:
      'Nuova spinta organizzativa, ampliamento dei cataloghi aftermarket di primo impianto e focus su officine, flotte e privati.',
  },
  {
    period: '3 / giorno',
    title: 'Logistica per professionisti',
    description:
      'Servizio furgone dedicato per autofficine, flotte aziendali e società di noleggio mezzi tra Bergamo, Milano e Monza.',
  },
  {
    period: 'Oggi',
    title: 'Nuovo capannone a Brembate',
    description:
      'Magazzino moderno su due piani con scorte immediate e parcheggio privato fronte ingresso per ritiri rapidi.',
  },
];

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    category: 'Manutenzione',
    question: "L'olio motore ha una data di scadenza?",
    answer:
      'Un flacone di olio motore sigillato e conservato al riparo da umidità e sbalzi termici estremi mantiene intatte le proprie caratteristiche per circa 4–5 anni. Una volta aperto il tappo, consigliamo di utilizzarlo entro 12 mesi per preservare gli additivi protettivi.',
  },
  {
    category: 'Confronto Online',
    question: 'Perché venire da voi invece di ordinare online?',
    answer:
      "Online il rischio di sbagliare codice ricambio per una variante motore o anno di produzione è altissimo: se il pezzo non monta, resti a piedi giorni interi tra spedizione e reso. Da Sovac ci mandi la foto del libretto su WhatsApp, controlliamo il telaio e ritiri il ricambio esatto oggi stesso.",
  },
  {
    category: 'Tempi e Consegne',
    question: 'Se un ricambio non è subito in magazzino, in quanto tempo arriva?',
    answer:
      'Al massimo in 1 giorno lavorativo, ma nella maggior parte dei casi già in mezza giornata: chi ordina al mattino ritira o riceve il pezzo nel pomeriggio stesso.',
  },
  {
    category: 'Qualità',
    question: 'Trattate ricambi originali o aftermarket?',
    answer:
      'Il 90% del nostro assortimento è aftermarket di primo impianto (gli stessi produttori come Bosch, Brembo, Mann-Filter, INA, Valeo che riforniscono le case madri, ma a un prezzo molto più conveniente). In casi eccezionali forniamo anche il ricambio originale marchiato casa madre.',
  },
  {
    category: 'Officine, Flotte & Noleggi',
    question: 'Offrite forniture e scontistiche dedicate anche per flotte aziendali e noleggio mezzi?',
    answer:
      'Sì. Oltre alle autofficine meccaniche, forniamo fornitura esterna continuativa a flotte aziendali e società di noleggio mezzi, con scontistiche dedicate, verifica codice su telaio e fino a 3 giri di consegna al giorno tra Brembate, Bergamo, Milano e Monza.',
  },
  {
    category: 'Privati',
    question: 'Anche un cliente privato può accedere a scontistiche dedicate o venire di persona?',
    answer:
      'Assolutamente sì: accogliamo i privati al banco con la stessa cordialità di sempre e offriamo un parcheggio privato proprio davanti all’ingresso (circa 10 posti) per caricare comodamente batterie o ricambi. I clienti abituali accedono inoltre a scontistiche dedicate direttamente al banco.',
  },
];
