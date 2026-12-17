import { useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { FloatingContactButton } from './components/FloatingContactButton';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollProgressBar } from './components/ScrollMotion';
import { SmoothScrollManager } from './components/SmoothScrollManager';
import { WhatsAppLibrettoModal } from './components/WhatsAppLibrettoConverter';
import { ChiSiamoPage } from './pages/ChiSiamoPage';
import { ContattiPage } from './pages/ContattiPage';
import { HomePage } from './pages/HomePage';
import { OfficineFlottePage } from './pages/OfficineFlottePage';
import { RicambiPage } from './pages/RicambiPage';

function AppShell() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();
  const [waModalOpen, setWaModalOpen] = useState(false);
  const [waPresetPart, setWaPresetPart] = useState('');
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const openWhatsAppForPart = (partLabel = '') => {
    setWaPresetPart(partLabel);
    setWaModalOpen(true);
  };

  return (
    <div id="top" className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0066B3] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Vai al contenuto principale
      </a>

      <SmoothScrollManager />
      <ScrollProgressBar />

      {quotaExceeded && (
        <div className="sticky top-0 z-50 border-b border-amber-200 bg-amber-50 px-4 py-2.5 text-center text-xs text-amber-900 shadow-sm md:text-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-950 underline hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar onOpenWhatsAppModal={() => openWhatsAppForPart('')} />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage onOpenWhatsAppModal={openWhatsAppForPart} />} />
              <Route
                path="/ricambi"
                element={<RicambiPage onOpenWhatsAppModal={openWhatsAppForPart} />}
              />
              <Route
                path="/officine-flotte"
                element={<OfficineFlottePage onOpenWhatsAppModal={openWhatsAppForPart} />}
              />
              <Route path="/chi-siamo" element={<ChiSiamoPage />} />
              <Route
                path="/contatti"
                element={<ContattiPage onOpenWhatsAppModal={openWhatsAppForPart} />}
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />

      <FloatingContactButton onOpenWhatsAppModal={() => openWhatsAppForPart('')} />

      <WhatsAppLibrettoModal
        isOpen={waModalOpen}
        initialPart={waPresetPart}
        onClose={() => setWaModalOpen(false)}
      />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
