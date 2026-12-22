import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Camera, Menu, Phone, X } from 'lucide-react';
import { SOVAC_CONTACT, SOVAC_IMAGES } from '../data/sovacData';
import { PRECISION_EASE } from './ScrollMotion';

interface NavbarProps {
  onOpenWhatsAppModal: () => void;
}

const NAV_LINKS = [
  { label: 'Percorsi', to: '/#percorsi', sectionId: 'percorsi' },
  { label: 'Marchi', to: '/#marchi', sectionId: 'marchi' },
  { label: 'Galleria', to: '/#capannone', sectionId: 'capannone' },
  { label: 'Officine & Flotte', to: '/#officine-b2b', sectionId: 'officine-b2b' },
  { label: 'Contatti', to: '/#contatti-mappa', sectionId: 'contatti-mappa' },
];

export function Navbar({ onOpenWhatsAppModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.sectionId);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-slate-200/95 bg-white/98 shadow-[0_8px_28px_-12px_rgba(6,20,40,0.16)]'
          : 'border-slate-200/75 bg-white/94'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false);
            setActiveSection(null);
          }}
          className="flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B3]"
          aria-label="Sovac S.r.l. Torna in cima"
        >
          <img
            src={SOVAC_IMAGES.logo}
            alt="Logo Sovac S.r.l."
            width={147}
            height={40}
            decoding="async"
            className={`w-auto object-contain transition-all duration-300 ${
              scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-10'
            }`}
          />
        </Link>

        <nav
          aria-label="Navigazione principale"
          className="hidden flex-1 items-center justify-center gap-6 text-sm font-medium text-slate-600 lg:flex xl:gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.sectionId;
            return (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setActiveSection(link.sectionId)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0066B3] ${
                  isActive ? 'font-semibold text-[#0066B3]' : 'text-slate-700 hover:text-[#0066B3]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'nav-active-indicator'}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: PRECISION_EASE }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#0066B3]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={SOVAC_CONTACT.telHref}
            className="group hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#0066B3] hover:bg-white hover:text-[#0066B3] active:scale-[0.98]"
            aria-label={`Chiama Sovac al numero ${SOVAC_CONTACT.phoneDisplay}`}
          >
            <Phone
              className="h-3.5 w-3.5 text-[#0066B3] transition-transform duration-200 group-hover:-rotate-12"
              aria-hidden="true"
            />
            <span className="font-mono-code tabular-nums">{SOVAC_CONTACT.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={onOpenWhatsAppModal}
            className="group hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0066B3] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-xs transition-all duration-200 hover:bg-[#005599] hover:shadow-md active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B3]"
          >
            <Camera
              className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
              aria-hidden="true"
            />
            Verifica Libretto
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Chiudi menu di navigazione' : 'Apri menu di navigazione'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: PRECISION_EASE }}
            className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden"
          >
            <nav aria-label="Navigazione mobile" className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.sectionId;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => {
                      setActiveSection(link.sectionId);
                      setMobileOpen(false);
                    }}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#0066B3]/10 font-semibold text-[#0066B3]'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-[#0066B3]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="mt-2 grid grid-cols-1 gap-2 sm:hidden">
                <a
                  href={SOVAC_CONTACT.telHref}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-900 active:scale-[0.98]"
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
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[#0066B3] px-4 py-3 text-sm font-semibold text-white active:scale-[0.98]"
                >
                  <Camera className="h-4 w-4" aria-hidden="true" />
                  Verifica Pezzo col Libretto
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
