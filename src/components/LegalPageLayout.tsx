import { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowLeft, Cookie, FileText, Scale, ShieldCheck } from 'lucide-react';
import { SOVAC_CONTACT } from '../data/sovacData';
import { openCookiePreferences } from '../utils/consentManager';
import { PageMeta } from './PageMeta';

interface LegalPageLayoutProps {
  title: string;
  metaTitle: string;
  metaDescription: string;
  path: string;
  eyebrow: string;
  subtitle: string;
  lastUpdated?: string;
  children: ReactNode;
}

const LEGAL_NAV = [
  { label: 'Privacy Policy', to: '/privacy-policy', icon: ShieldCheck },
  { label: 'Cookie Policy', to: '/cookie-policy', icon: Cookie },
  { label: 'Imprint & Dati Societari', to: '/imprint', icon: FileText },
  { label: 'Disconoscimento', to: '/disconoscimento', icon: Scale },
];

export function LegalPageLayout({
  title,
  metaTitle,
  metaDescription,
  path,
  eyebrow,
  subtitle,
  lastUpdated = '22 dicembre 2026',
  children,
}: LegalPageLayoutProps) {
  return (
    <>
      <PageMeta title={metaTitle} description={metaDescription} path={path} />

      <section className="bg-[#061428] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-sky-300 transition-colors hover:text-white"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Torna alla Home</span>
          </Link>

          <p className="mt-5 text-xs font-semibold tracking-[0.12em] text-sky-300 uppercase">
            {eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white text-balance sm:text-4xl">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {subtitle}
          </p>
          <p className="mt-4 text-xs text-slate-400">
            Ultimo aggiornamento: {lastUpdated} · Titolare: {SOVAC_CONTACT.legalNotes.companyName}{' '}
            (P.IVA {SOVAC_CONTACT.legalNotes.piva})
          </p>
        </div>
      </section>

      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Sticky Legal Navigation Sidebar */}
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="sticky top-20 space-y-4">
                <nav
                  aria-label="Documenti legali"
                  className="rounded-2xl border border-slate-200 bg-white p-3 shadow-xs"
                >
                  <p className="px-3 py-2 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    Documenti Legali
                  </p>
                  <ul className="space-y-1">
                    {LEGAL_NAV.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            className={({ isActive }) =>
                              `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-colors ${
                                isActive
                                  ? 'bg-[#061428] text-white'
                                  : 'text-slate-700 hover:bg-slate-100 hover:text-[#0066B3]'
                              }`
                            }
                          >
                            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <span>{item.label}</span>
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
                  <p className="font-display text-sm font-bold text-[#061428]">
                    Gestione Consenso Cookie
                  </p>
                  <p className="mt-1 leading-relaxed">
                    Puoi modificare o revocare in ogni momento le tue scelte sui cookie e sui
                    servizi esterni (Art. 7 par. 3 GDPR).
                  </p>
                  <button
                    type="button"
                    onClick={openCookiePreferences}
                    className="mt-3 w-full cursor-pointer rounded-xl bg-[#0066B3] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#005294]"
                  >
                    Gestisci preferenze cookie
                  </button>
                </div>
              </div>
            </aside>

            {/* Legal Article Content */}
            <article className="space-y-8 rounded-2xl border border-slate-200 bg-white p-6 text-sm leading-relaxed text-slate-700 shadow-xs sm:p-10 lg:col-span-8 xl:col-span-9">
              {children}
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
