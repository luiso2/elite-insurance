import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

export const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasConsented = localStorage.getItem('elite_cookie_consent');
    if (!hasConsented) {
      const timer = setTimeout(() => setIsVisible(true), 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('elite_cookie_consent', 'true');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('elite_cookie_consent', 'false');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 md:left-auto md:right-6 md:w-[400px] z-50"
        >
          <div className="glass-panel-dark p-6 rounded-2xl shadow-2xl border border-white/10 backdrop-blur-xl relative overflow-hidden">
             <div className="absolute -top-10 -right-10 w-32 h-32 bg-elite-primary/20 rounded-full blur-3xl"></div>

            <div className="flex items-start gap-4 relative z-10">
              <div className="p-3 bg-elite-primary/20 rounded-xl text-elite-accent shrink-0">
                <Cookie size={24} />
              </div>
              <div className="flex-1">
                <h4 className="text-white font-serif text-base sm:text-lg mb-2">Preferencias de Privacidad</h4>
                <p className="text-slate-300 text-xs leading-relaxed mb-4">
                  Utilizamos cookies para personalizar tu experiencia y analizar nuestro tráfico. Tu privacidad es nuestra prioridad.
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={handleAccept}
                    className="flex-1 px-4 py-2 bg-elite-primary text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-elite-accent hover:text-elite-dark transition-colors"
                  >
                    Aceptar
                  </button>
                  <button
                    onClick={handleDecline}
                    className="flex-1 px-4 py-2 bg-transparent border border-slate-600 text-slate-300 text-xs font-bold uppercase tracking-wider rounded-lg hover:border-white hover:text-white transition-colors"
                  >
                    Gestionar
                  </button>
                </div>
              </div>
              <button onClick={handleDecline} className="text-slate-500 hover:text-white transition-colors" aria-label="Cerrar banner de cookies">
                  <X size={18} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
