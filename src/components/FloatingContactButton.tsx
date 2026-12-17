import { useEffect, useState } from 'react';
import { Camera, MessageCircle, Phone, X } from 'lucide-react';
import { SOVAC_CONTACT } from '../data/sovacData';

interface FloatingContactButtonProps {
  onOpenWhatsAppModal: () => void;
}

export function FloatingContactButton({ onOpenWhatsAppModal }: FloatingContactButtonProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [expanded]);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-2.5 sm:right-6 sm:bottom-6">
      {expanded && (
        <div
          role="region"
          aria-label="Azioni rapide di contatto"
          className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xl"
        >
          <button
            type="button"
            onClick={() => {
              setExpanded(false);
              onOpenWhatsAppModal();
            }}
            className="flex cursor-pointer items-center gap-3 rounded-xl bg-emerald-600 px-4 py-2.5 text-left text-white whitespace-nowrap transition-colors hover:bg-emerald-500"
          >
            <Camera className="h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold leading-tight">Invia Foto Libretto</p>
              <p className="text-[11px] text-emerald-100">WhatsApp {SOVAC_CONTACT.whatsappDisplay}</p>
            </div>
          </button>

          <a
            href={SOVAC_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setExpanded(false)}
            className="flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-emerald-900 whitespace-nowrap transition-colors hover:bg-emerald-100"
          >
            <MessageCircle className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold leading-tight">Apri Chat WhatsApp</p>
              <p className="text-[11px] text-emerald-700">Risposta rapida dal banco</p>
            </div>
          </a>

          <a
            href={SOVAC_CONTACT.telHref}
            onClick={() => setExpanded(false)}
            className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-900 whitespace-nowrap transition-colors hover:bg-slate-100"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#0066B3]" aria-hidden="true" />
            <div>
              <p className="text-xs font-bold leading-tight">Chiama il Negozio</p>
              <p className="font-mono-code text-[11px] text-slate-600 tabular-nums">
                {SOVAC_CONTACT.phoneDisplay}
              </p>
            </div>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        aria-expanded={expanded}
        aria-label={expanded ? 'Chiudi menu contatti rapidi' : 'Chiama o scrivi su WhatsApp'}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0066B3] px-4 py-3 text-xs font-semibold text-white shadow-xl whitespace-nowrap transition-colors hover:bg-[#005294] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0066B3]"
      >
        {expanded ? (
          <>
            <X className="h-4 w-4" aria-hidden="true" />
            Chiudi
          </>
        ) : (
          <>
            <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>WhatsApp o Chiama</span>
          </>
        )}
      </button>
    </div>
  );
}
