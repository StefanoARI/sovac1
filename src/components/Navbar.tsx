import { useState } from 'react';
import { Camera, Menu, X } from 'lucide-react';
import { SOVAC_IMAGES } from '../data/sovacData';

interface NavbarProps {
  onOpenWhatsAppModal: () => void;
}

const NAV_LINKS = [
  { label: 'Percorsi', href: '#percorsi' },
  { label: 'Marchi', href: '#marchi' },
  { label: 'Galleria', href: '#capannone' },
  { label: 'Officine B2B', href: '#officine-b2b' },
  { label: 'Mappa & Contatti', href: '#contatti-mappa' },
];

export function Navbar({ onOpenWhatsAppModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3 sm:px-6 lg:px-8">
        {/* Zone 1: Logo only (no "Sovac Ricambi" text as requested) */}
        <a
          href="#top"
          className="flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B3]"
          aria-label="Sovac S.r.l. Home"
        >
          <img
            src={SOVAC_IMAGES.logo}
            alt="Logo Sovac S.r.l."
            referrerPolicy="no-referrer"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navigazione principale"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 lg:gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0066B3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B3]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 clearer primary CTA + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenWhatsAppModal}
            className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0066B3] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#005294] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B3]"
          >
            <Camera className="h-4 w-4" />
            Verifica Pezzo col Libretto
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Chiudi menu' : 'Apri menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 md:hidden hover:bg-slate-100"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0066B3]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenWhatsAppModal();
              }}
              className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0066B3] px-4 py-3 text-sm font-semibold text-white"
            >
              <Camera className="h-4 w-4" />
              Verifica Pezzo col Libretto su WhatsApp
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
