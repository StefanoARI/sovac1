import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Instagram, Mail, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import { SOVAC_CONTACT, SOVAC_IMAGES } from '../data/sovacData';
import { openCookiePreferences } from '../utils/consentManager';

export function Footer() {
  const legal = SOVAC_CONTACT.legalNotes;

  return (
    <footer className="border-t border-slate-800 bg-[#061428] pt-14 pb-20 text-slate-300 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white px-2.5 py-1.5">
                <img
                  src={SOVAC_IMAGES.logo}
                  alt="Logo SOVAC + S.R.L."
                  width={103}
                  height={28}
                  loading="lazy"
                  decoding="async"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <span className="font-display text-lg font-bold text-white">
                {legal.companyName}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Ricambi auto e veicoli commerciali leggeri a Brembate (BG). Al servizio di privati,
              officine meccaniche, flotte aziendali e società di noleggio mezzi tra Bergamo, Milano
              e Monza dal 1978.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SOVAC_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Instagram className="h-4 w-4 text-sky-400" aria-hidden="true" />
                {SOVAC_CONTACT.instagramHandle}
              </a>
              <a
                href={SOVAC_CONTACT.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Star className="h-4 w-4 text-amber-400" aria-hidden="true" />
                Recensioni Google
                <ExternalLink className="h-3 w-3 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-2.5 text-sm md:col-span-2">
            <p className="font-display text-sm font-bold text-white">Sezioni</p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link to="/#percorsi" className="text-slate-300 hover:text-white">
                  Privati &amp; Officine
                </Link>
              </li>
              <li>
                <Link to="/#marchi" className="text-slate-300 hover:text-white">
                  Ricambi &amp; 22 Marchi
                </Link>
              </li>
              <li>
                <Link to="/#capannone" className="text-slate-300 hover:text-white">
                  Storia &amp; Capannone
                </Link>
              </li>
              <li>
                <Link to="/#officine-b2b" className="text-slate-300 hover:text-white">
                  Officine, Flotte &amp; Noleggi
                </Link>
              </li>
              <li>
                <Link to="/#recensioni" className="text-slate-300 hover:text-white">
                  Recensioni Google
                </Link>
              </li>
              <li>
                <Link to="/#contatti-mappa" className="text-slate-300 hover:text-white">
                  Mappa, Orari &amp; Contatti
                </Link>
              </li>
              <li>
                <Link to="/#faq" className="text-slate-300 hover:text-white">
                  Domande Frequenti
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5 text-sm md:col-span-3">
            <p className="font-display text-sm font-bold text-white">Contatti &amp; Orari</p>
            <p className="flex items-start gap-2 text-xs text-slate-300">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <span>
                <span className="font-semibold text-white">{SOVAC_CONTACT.operationalAddress}</span>
                <span className="block text-slate-400">{SOVAC_CONTACT.serviceArea}</span>
              </span>
            </p>
            <a
              href={SOVAC_CONTACT.telHref}
              className="flex items-center gap-2 text-xs font-semibold text-white hover:text-sky-300"
            >
              <Phone className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              Chiama: {SOVAC_CONTACT.phoneDisplay}
            </a>
            <a
              href={SOVAC_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-xs text-slate-300 hover:text-white"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
              WhatsApp: {SOVAC_CONTACT.whatsappDisplay}
            </a>
            <a
              href={`mailto:${SOVAC_CONTACT.email}`}
              className="flex items-center gap-2 text-xs text-slate-300 hover:text-white"
            >
              <Mail className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              {SOVAC_CONTACT.email}
            </a>
            <div className="flex items-start gap-2 pt-1 text-xs text-slate-400">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <div>
                <p>Lun–Ven: 08:30–12:00 / 14:00–18:30</p>
                <p>Sabato: 08:30–12:00 · Dom: Chiuso</p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5 text-xs leading-relaxed text-slate-400 md:col-span-3">
            <p className="font-display text-sm font-bold text-white">Dati Societari</p>
            <p className="font-semibold text-slate-200">{legal.companyName}</p>
            <p>Sede legale: {legal.registeredAddress}</p>
            <p>P.IVA e C.F.: {legal.piva}</p>
            <p>REA: {legal.rea}</p>
            <p>Cap. Soc.: {legal.shareCapital}</p>
            <p>PEC: {legal.pec}</p>
            <p>Amm. Unico: {legal.soleDirector}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} {legal.companyName} — P.IVA {legal.piva} — Tutti i diritti
            riservati.
          </p>
          <nav aria-label="Collegamenti legali" className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/privacy-policy" className="hover:text-white hover:underline">
              Privacy Policy
            </Link>
            <Link to="/cookie-policy" className="hover:text-white hover:underline">
              Cookie Policy
            </Link>
            <Link to="/imprint" className="hover:text-white hover:underline">
              Imprint
            </Link>
            <Link to="/disconoscimento" className="hover:text-white hover:underline">
              Disconoscimento
            </Link>
            <button
              type="button"
              onClick={openCookiePreferences}
              className="cursor-pointer font-semibold text-sky-300 hover:text-white hover:underline"
            >
              Gestisci Cookie
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}
