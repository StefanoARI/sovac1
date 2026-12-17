import { useEffect, useMemo, useState } from 'react';
import { Camera, CheckCircle2, Copy, MessageCircle, X } from 'lucide-react';
import { SOVAC_CONTACT } from '../data/sovacData';

const QUICK_PARTS = [
  'Kit Distribuzione',
  'Batteria Exide / Kyoto',
  'Kit Tagliando Completo',
  'Dischi & Pastiglie Brembo',
  'Fari LED Osram / Alcor',
  'Ricambio Fiat Ducato / Flotta',
];

interface WhatsAppLibrettoModalProps {
  isOpen: boolean;
  initialPart?: string;
  onClose: () => void;
}

export function WhatsAppLibrettoModal({
  isOpen,
  initialPart = '',
  onClose,
}: WhatsAppLibrettoModalProps) {
  const [customerType, setCustomerType] = useState<'Privato' | 'Professionista'>('Privato');
  const [plateOrModel, setPlateOrModel] = useState('');
  const [partNeeded, setPartNeeded] = useState(initialPart || 'Kit Distribuzione');
  const [fileName, setFileName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPartNeeded(initialPart || 'Kit Distribuzione');
    }
  }, [isOpen, initialPart]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const formattedMessage = useMemo(() => {
    const typeLine =
      customerType === 'Professionista'
        ? 'Salve Sovac, siamo un’OFFICINA / FLOTTA / NOLEGGIO e vorremmo verificare disponibilità e scontistiche dedicate:'
        : 'Ciao Sovac, sono un cliente privato e vorrei sapere disponibilità e prezzo per:';
    const vehicleLine = plateOrModel.trim()
      ? `\n• Veicolo / Targa: ${plateOrModel.trim()}`
      : '\n• Veicolo / Targa: (allego foto del libretto qui in chat)';
    const partLine = `\n• Ricambio richiesto: ${partNeeded.trim() || 'Da verificare con libretto'}`;
    const photoLine = fileName
      ? `\n• Nota: Ho preparato la foto del libretto (${fileName}), la allego subito in questa chat.`
      : '';
    return `${typeLine}${vehicleLine}${partLine}${photoLine}`;
  }, [customerType, plateOrModel, partNeeded, fileName]);

  if (!isOpen) return null;

  const waUrl = `${SOVAC_CONTACT.whatsappHref}?text=${encodeURIComponent(formattedMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061428]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 bg-[#061428] px-6 py-5 text-white">
          <div>
            <p className="text-xs font-medium text-sky-300">
              Verifica Codice a Telaio · WhatsApp {SOVAC_CONTACT.whatsappDisplay}
            </p>
            <h2 id="wa-modal-title" className="mt-1 font-display text-xl font-bold text-white">
              Verifica il ricambio con la foto del libretto
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              Scatti una foto al libretto di circolazione in chat: controlliamo il telaio e
              prepariamo il pezzo giusto in giornata.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi finestra WhatsApp (ESC)"
            autoFocus
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-5 p-6">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            {(['Privato', 'Professionista'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setCustomerType(mode)}
                className={`flex-1 cursor-pointer rounded-md px-3 py-2 text-xs font-semibold transition-colors ${
                  customerType === mode
                    ? 'bg-white text-[#061428] shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {mode === 'Privato'
                  ? 'Privato (Ritiro in giornata)'
                  : 'Officina / Flotta / Noleggio (Scontistiche dedicate)'}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="wa-plate" className="block text-xs font-semibold text-slate-700">
                Targa o Modello Auto
              </label>
              <input
                id="wa-plate"
                type="text"
                value={plateOrModel}
                onChange={(e) => setPlateOrModel(e.target.value)}
                placeholder="Es. AB123CD / Golf 7 1.6 TDI"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066B3] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="wa-part" className="block text-xs font-semibold text-slate-700">
                Ricambio richiesto
              </label>
              <input
                id="wa-part"
                type="text"
                value={partNeeded}
                onChange={(e) => setPartNeeded(e.target.value)}
                placeholder="Es. Kit distribuzione, Batteria Exide"
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0066B3] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500">Seleziona rapidamente un bisogno:</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {QUICK_PARTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setPartNeeded(item)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    partNeeded === item
                      ? 'border-[#0066B3] bg-[#0066B3]/10 text-[#0066B3]'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 transition-colors hover:border-[#0066B3] hover:bg-sky-50/40">
            <div className="flex items-center gap-3">
              <Camera className="h-5 w-5 text-[#0066B3]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-slate-800">
                  {fileName ? `Foto pronta: ${fileName}` : 'Allega promemoria foto libretto'}
                </p>
                <p className="text-[11px] text-slate-500">
                  Poi invia direttamente la foto nella chat WhatsApp per verifica codice a telaio.
                </p>
              </div>
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setFileName(file.name);
              }}
            />
            {fileName && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />}
          </label>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-slate-500">
                Anteprima messaggio WhatsApp
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#0066B3] hover:underline"
              >
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {copied ? 'Copiato!' : 'Copia testo'}
              </button>
            </div>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
              {formattedMessage}
            </pre>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <p className="text-xs text-slate-500">
              Risposta rapida dal banco di Brembate · Consegna in giornata
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Apri WhatsApp e Invia
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
