export const SOVAC_CONTACT = {
  brandName: 'Sovac',
  legalName: 'Sovac S.r.l.',
  domain: 'sovacricambioauto.it',
  email: 'info@sovacricambioauto.it',
  whatsappDisplay: '388 772 9140',
  whatsappHref: 'https://wa.me/393887729140',
  telHref: 'tel:+393887729140',
  instagramHandle: '@sovacricambiauto',
  instagramUrl: 'https://www.instagram.com/',
  locationShort: 'Brembate (BG)',
  serviceArea: 'Brembate, Bergamo, Milano e Monza',
  hours: [
    { days: 'Lunedì – Venerdì', time: '08:30 – 12:30 / 14:30 – 18:30' },
    { days: 'Sabato mattina', time: '08:30 – 12:00' },
    { days: 'Domenica', time: 'Chiuso' },
  ],
  legalNotes: {
    piva: 'P.IVA / C.F. da visura camerale Sovac S.r.l.',
    rea: 'REA Bergamo (BG)',
    pec: 'pec@sovacricambioauto.it',
  },
};

export const SOVAC_IMAGES = {
  logo: '/assets/aistudio/Logo_Sovac__f03a5910.png',
  heroSportsVideo: '/assets/hero_sportscar.mp4',
  heroSportsPoster: '/src/assets/images/sportscar_hero_track_1796986450996.jpg',
  heroWarehouse: '/src/assets/images/hero_sovac_warehouse_1796985422091.jpg',
  counterBack: '/src/assets/images/counter_consultation_back_1796985422398.jpg',
  pickingBack: '/src/assets/images/warehouse_picking_back_1796985425839.jpg',
  deliveryVan: '/src/assets/images/delivery_van_exterior_1796985424978.jpg',
  brakesTiming: '/src/assets/images/products_brakes_timing_1796985425893.jpg',
  batteryOilLed: '/src/assets/images/products_battery_oil_led_1796985427358.jpg',
  accessoriesDisplay: '/src/assets/images/sovac_accessories_display_1796986110679.jpg',
  clutchSuspension: '/src/assets/images/sovac_clutch_suspension_1796986110876.jpg',
  ducatoCommercial: '/src/assets/images/sovac_ducato_commercial_1796986113011.jpg',
  parkingEntrance: '/src/assets/images/sovac_parking_entrance_1796986111730.jpg',
  additivesClimate: '/src/assets/images/sovac_additives_climate_1796986111988.jpg',
  wiperBulbsCounter: '/src/assets/images/sovac_wiper_bulbs_counter_1796986114638.jpg',
};

export interface GalleryPhotoItem {
  src: string;
  alt: string;
  tag: string;
  title: string;
  caption: string;
  spanWide?: boolean;
}

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    src: SOVAC_IMAGES.parkingEntrance,
    alt: 'Ingresso del nuovo capannone Sovac a Brembate con parcheggio privato da circa 10 posti',
    tag: 'Sede Brembate · Parcheggio privato',
    title: 'Parcheggi davanti alla porta e carichi subito',
    caption:
      'Circa 10 posti auto riservati proprio di fronte all’ingresso per ritirare batterie, taniche d’olio o ricambi senza perdere tempo.',
    spanWide: true,
  },
  {
    src: SOVAC_IMAGES.counterBack,
    alt: 'Operatore Sovac di spalle al banco accoglienza con due poltrone per i clienti',
    tag: 'Accoglienza · Area riservata',
    title: 'Consulenza al banco e zona attesa con poltrone',
    caption:
      'Un ambiente ordinato e accogliente dove verifichiamo insieme i codici sul libretto in pochi istanti.',
  },
  {
    src: SOVAC_IMAGES.pickingBack,
    alt: 'Magazziniere Sovac di spalle mentre preleva un kit distribuzione dagli scaffali su due piani',
    tag: 'Magazzino su 2 piani',
    title: 'Scorte pronte a terra su due livelli',
    caption:
      'Migliaia di filtri, kit distribuzione e lubrificanti già pronti per il ritiro immediato in giornata.',
  },
  {
    src: SOVAC_IMAGES.wiperBulbsCounter,
    alt: 'Tecnico Sovac di spalle mentre consegna spazzole tergicristallo e lampade LED al banco',
    tag: 'Ritiro veloce · Spazzole e fari',
    title: 'Spazzole, lampade LED e piccoli ricambi al volo',
    caption:
      'Quando piove o si brucia una lampada passi al banco e riparti con il ricambio esatto.',
  },
  {
    src: SOVAC_IMAGES.ducatoCommercial,
    alt: 'Furgone commerciale bianco senza loghi accanto agli scaffali di ricambi per veicoli da lavoro',
    tag: 'Veicoli commerciali · Ducato & Furgoni',
    title: 'Ricambi per furgoni e consegne alle officine',
    caption:
      'Copertura dedicata per Fiat Ducato e commerciali leggeri, più il nostro furgone per 3 consegne al giorno.',
    spanWide: true,
  },
  {
    src: SOVAC_IMAGES.clutchSuspension,
    alt: 'Kit frizione completo e braccio sospensione primo impianto su fondo scuro',
    tag: 'Meccanica · LuK, Sachs, Valeo, Febi',
    title: 'Frizioni, volani e organi di sospensione',
    caption:
      'Componenti strutturali e di trasmissione degli stessi produttori delle case automobilistiche.',
  },
  {
    src: SOVAC_IMAGES.additivesClimate,
    alt: 'Additivi professionali carburante e DPF, bombole refrigerante clima e filtri abitacolo',
    tag: 'Clima & Additivi · Warm Up & Refrigerant Italia',
    title: 'Catalogo completo additivi e climatizzazione',
    caption:
      'Gamma completa Warm Up per pulizia DPF/iniettori e linea completa Refrigerant Italia per il clima.',
  },
  {
    src: SOVAC_IMAGES.accessoriesDisplay,
    alt: 'Espositore accessori auto con coprivolanti, pomelli cambio, profumi e teli copriauto',
    tag: 'Accessori auto · Abitacolo e cura',
    title: 'Coprivolanti, pomelli, profumi e teli copriauto',
    caption:
      'Canale dedicato agli accessori per proteggere e personalizzare gli interni e la carrozzeria.',
  },
];

export type AudiencePath = 'tutti' | 'privati' | 'officine';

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
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    name: 'Exide',
    category: 'Batterie & LED',
    specialty: 'Batterie avviamento e Start&Stop AGM/EFB',
    highlight: 'Punto di forza',
    accentColor: '#0066B3',
  },
  {
    name: 'Brembo',
    category: 'Freni & Frizioni',
    specialty: 'Dischi freno ventilati e pastiglie primo impianto',
    highlight: 'Primo impianto',
    accentColor: '#DC2626',
  },
  {
    name: 'Bosch',
    category: 'Motore & Distribuzione',
    specialty: 'Elettronica, filtrazione, iniezione e tergicristalli',
    highlight: 'Primo impianto',
    accentColor: '#0284C7',
  },
  {
    name: 'Mann-Filter',
    category: 'Oli, Additivi & Clima',
    specialty: 'Filtri olio, aria, carburante e abitacolo OE',
    highlight: 'Primo impianto',
    accentColor: '#CA8A04',
  },
  {
    name: 'Warm Up',
    category: 'Oli, Additivi & Clima',
    specialty: 'Additivi professionali carburante, olio e DPF',
    highlight: 'Catalogo completo',
    accentColor: '#EA580C',
  },
  {
    name: 'Refrigerant Italia',
    category: 'Oli, Additivi & Clima',
    specialty: 'Gas refrigeranti R134a / R1234yf e ricarica clima',
    highlight: 'Catalogo completo',
    accentColor: '#0891B2',
  },
  {
    name: 'INA',
    category: 'Motore & Distribuzione',
    specialty: 'Kit distribuzione, tendicinghia e punterie',
    accentColor: '#16A34A',
  },
  {
    name: 'Dayco',
    category: 'Motore & Distribuzione',
    specialty: 'Cinghie distribuzione, servizi e kit completi',
    accentColor: '#1D4ED8',
  },
  {
    name: 'Continental',
    category: 'Motore & Distribuzione',
    specialty: 'Cinghie di trasmissione e kit distribuzione OE',
    accentColor: '#D97706',
  },
  {
    name: 'SKF',
    category: 'Motore & Distribuzione',
    specialty: 'Cuscinetti ruota, mozzi e pompe acqua',
    accentColor: '#0369A1',
  },
  {
    name: 'LuK',
    category: 'Freni & Frizioni',
    specialty: 'Kit frizione, volani bimassa e attuatori',
    accentColor: '#15803D',
  },
  {
    name: 'Sachs',
    category: 'Freni & Frizioni',
    specialty: 'Frizioni e ammortizzatori primo equipaggiamento',
    accentColor: '#0F172A',
  },
  {
    name: 'Valeo',
    category: 'Freni & Frizioni',
    specialty: 'Frizioni, alternatori, motorini e spazzole',
    accentColor: '#16A34A',
  },
  {
    name: 'Bendix',
    category: 'Freni & Frizioni',
    specialty: 'Sistemi frenanti completi e componenti idraulici',
    accentColor: '#B91C1C',
  },
  {
    name: 'Kyoto',
    category: 'Batterie & LED',
    specialty: 'Batterie auto ad alto spunto e prezzo competitivo',
    highlight: 'Qualità / Prezzo',
    accentColor: '#0284C7',
  },
  {
    name: 'Osram',
    category: 'Batterie & LED',
    specialty: 'Lampade alogene, Xenon e LED omologate',
    accentColor: '#EA580C',
  },
  {
    name: 'Alcor',
    category: 'Batterie & LED',
    specialty: 'Lampade a LED ad alta luminosità per fari auto',
    accentColor: '#2563EB',
  },
  {
    name: 'Febi Bilstein',
    category: 'Motore & Distribuzione',
    specialty: 'Bracci sospensione, supporti e tiranteria sterzo',
    accentColor: '#DC2626',
  },
  {
    name: 'Wolf Oil',
    category: 'Oli, Additivi & Clima',
    specialty: 'Lubrificanti sintetici ad alte specifiche OEM',
    accentColor: '#B91C1C',
  },
  {
    name: 'Castrol',
    category: 'Oli, Additivi & Clima',
    specialty: 'Oli motore Edge e Magnatec certificati casa madre',
    accentColor: '#15803D',
  },
  {
    name: 'WIX Filters',
    category: 'Oli, Additivi & Clima',
    specialty: 'Filtrazione affidabile per tagliandi auto e furgoni',
    accentColor: '#1E3A8A',
  },
  {
    name: 'Fischer',
    category: 'Motore & Distribuzione',
    specialty: 'Guarnizioni, fascette e minuteria scarico OE',
    accentColor: '#334155',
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
      'Batterie Exide di fascia alta e Kyoto dal rapporto qualità-prezzo imbattibile, insieme a lampade LED Alcor e Osram per visibilità notturna superiore.',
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
    title: 'Veicoli Commerciali & Clima',
    subtitle: 'Ducato, furgoni leggeri e climatizzazione',
    brands: 'Refrigerant Italia · Valeo · Bosch · SKF',
    availability: '3 consegne al giorno alle officine',
    description:
      'Copertura estesa per furgoni e veicoli da lavoro (Fiat Ducato e commerciali leggeri) più il catalogo completo Refrigerant Italia per il clima.',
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
    question: 'Perché venire da voi invece di ordinare online su Autodoc o Amazon?',
    answer:
      "Sul web il rischio di sbagliare codice ricambio per una variante motore o anno di produzione è altissimo: se il pezzo non monta, resti a piedi 4 o 5 giorni tra spedizione e reso. Da Sovac ci mandi la foto del libretto su WhatsApp, controlliamo il telaio e ritiri il ricambio esatto oggi stesso.",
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
    category: 'Officine B2B',
    question: 'Come funzionano gli sconti e le consegne per le officine meccaniche?',
    answer:
      'Le officine convenzionate accedono a listini dedicati con scontistiche fino al 50% e possono contare sul nostro furgone dedicato per consegne rapide in giornata (circa 3 giri al giorno) tra Brembate, Bergamo, Milano e Monza.',
  },
  {
    category: 'Privati',
    question: 'Anche un cliente privato può avere uno sconto o venire di persona?',
    answer:
      'Assolutamente sì: accogliamo i privati al banco con la stessa cordialità di sempre e offriamo un parcheggio privato proprio davanti all’ingresso (circa 10 posti) per caricare comodamente batterie o ricambi. I clienti abituali accedono inoltre a scontistiche dedicate dal 30% al 40%.',
  },
];
