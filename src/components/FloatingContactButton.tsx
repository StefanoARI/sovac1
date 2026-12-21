import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Camera, MessageCircle, Phone, X } from 'lucide-react';
import { SOVAC_CONTACT } from '../data/sovacData';
import { PRECISION_EASE } from './ScrollMotion';

interface FloatingContactButtonProps {
  onOpenWhatsAppModal: () => void;
}

export function FloatingContactButton({ onOpenWhatsAppModal }: FloatingContactButtonProps) {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  const menuItemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.22,
        delay: prefersReducedMotion ? 0 : (2 - index) * 0.045,
        ease: PRECISION_EASE,
      },
    }),
    exit: (index: number) => ({
      opacity: 0,
      y: prefersReducedMotion ? 0 : 8,
      transition: {
        duration: prefersReducedMotion ? 0 : 0.14,
        delay: prefersReducedMotion ? 0 : index * 0.03,
      },
    }),
  };

  return (
    <div className="fixed right-3 bottom-3 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {expanded && (
          <motion.div
            role="region"
            aria-label="Azioni rapide di contatto"
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: PRECISION_EASE }}
            className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xl"
          >
            <motion.button
              type="button"
              custom={0}
              variants={menuItemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => {
                setExpanded(false);
                onOpenWhatsAppModal();
              }}
              className="flex cursor-pointer items-center gap-3 rounded-xl bg-emerald-600 px-4 py-2.5 text-left text-white whitespace-nowrap transition-colors hover:bg-emerald-500 active:scale-[0.98]"
            >
              <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold leading-tight">Invia Foto Libretto</p>
                <p className="text-[11px] text-emerald-100">
                  WhatsApp {SOVAC_CONTACT.whatsappDisplay}
                </p>
              </div>
            </motion.button>

            <motion.a
              href={SOVAC_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              custom={1}
              variants={menuItemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setExpanded(false)}
              className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-emerald-900 whitespace-nowrap transition-colors hover:bg-emerald-100 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold leading-tight">Apri Chat WhatsApp</p>
                <p className="text-[11px] text-emerald-700">Risposta rapida dal banco</p>
              </div>
            </motion.a>

            <motion.a
              href={SOVAC_CONTACT.telHref}
              custom={2}
              variants={menuItemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={() => setExpanded(false)}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 whitespace-nowrap transition-colors hover:bg-slate-100 active:scale-[0.98]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#0066B3]" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold leading-tight">Chiama il Negozio</p>
                <p className="font-mono-code text-[11px] text-slate-600 tabular-nums">
                  {SOVAC_CONTACT.phoneDisplay}
                </p>
              </div>
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={expanded ? 'Chiudi menu contatti rapidi' : 'Chiama o scrivi su WhatsApp'}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0066B3] px-4 py-3 text-xs font-semibold text-white shadow-xl whitespace-nowrap transition-all duration-200 hover:bg-[#005294] hover:shadow-2xl active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B3]"
      >
        <motion.span
          animate={{ rotate: expanded ? 90 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: PRECISION_EASE }}
          className="inline-flex items-center justify-center"
        >
          {expanded ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
          )}
        </motion.span>
        <span>{expanded ? 'Chiudi' : 'WhatsApp o Chiama'}</span>
      </button>
    </div>
  );
}
