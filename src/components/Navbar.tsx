import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Camera, Menu, Phone, X } from 'lucide-react';
import { SOVAC_CONTACT, SOVAC_IMAGES } from '../data/sovacData';

interface NavbarProps {
  onOpenWhatsAppModal: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Ricambi & Marchi', to: '/ricambi' },
  { label: 'Officine & Flotte', to: '/officine-flotte' },
  { label: 'Chi Siamo', to: '/chi-siamo' },
  { label: 'Contatti & FAQ', to: '/contatti' },
];

export function Navbar({ onOpenWhatsAppModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B3]"
          aria-label="Sovac S.r.l. Home"
        >
          <img
            src={SOVAC_IMAGES.logo}
            alt="Logo Sovac S.r.l."
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        <nav
          aria-label="Navigazione principale"
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B3] ${
                  isActive ? 'font-semibold text-[#0066B3]' : 'text-slate-600 hover:text-[#0066B3]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-[#0066B3]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SOVAC_CONTACT.telHref}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-colors hover:border-[#0066B3] hover:text-[#0066B3]"
            aria-label={`Chiama Sovac al numero ${SOVAC_CONTACT.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-[#0066B3]" aria-hidden="true" />
            <span className="font-mono-code tabular-nums">{SOVAC_CONTACT.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenWhatsAppModal}
            className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0066B3] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#005294] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B3]"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            Verifica Pezzo col Libretto
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Navigazione mobile" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0066B3]/10 font-semibold text-[#0066B3]'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-[#0066B3]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            <div className="mt-2 grid grid-cols-1 gap-2 sm:hidden">
              <a
                href={SOVAC_CONTACT.telHref}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900"
              >
                <Phone className="h-4 w-4 text-[#0066B3]" aria-hidden="true" />
                Chiama {SOVAC_CONTACT.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenWhatsAppModal();
                }}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0066B3] px-4 py-3 text-sm font-semibold text-white"
              >
                <Camera className="h-4 w-4" aria-hidden="true" />
                Verifica Pezzo col Libretto
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
