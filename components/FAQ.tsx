/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle } from 'lucide-react';

const faqData = [
  {
    question: "¿Qué tipos de seguros ofrecen?",
    answer: "Ofrecemos una protección integral que se adapta a ti: desde seguros de vida y salud, hasta cobertura para tu auto, hogar y negocio. Todo gestionado desde una misma plataforma inteligente."
  },
  {
    question: "¿Cómo reporto un siniestro o emergencia?",
    answer: "Es muy simple. Solo presiona el botón de asistencia en nuestra app o escribe a nuestro chat de IA las 24 horas. Nuestro sistema prioriza tu seguridad y coordina la ayuda inmediata."
  },
  {
    question: "¿Cuánto tardan en pagar un reclamo?",
    answer: "Gracias a nuestra tecnología de IA, la mayoría de los reclamos simples se aprueban en minutos. Para casos más complejos, nuestro equipo humano resuelve en menos de 24-48 horas garantizadas."
  },
  {
    question: "¿Puedo cancelar mi póliza cuando quiera?",
    answer: "Sí, sin letras pequeñas ni penalizaciones ocultas. Creemos que te quedarás por el servicio, no por obligación. Tienes el control total de tu suscripción."
  },
  {
    question: "¿Mis datos están seguros?",
    answer: "Tu privacidad es nuestra prioridad número uno. Utilizamos encriptación avanzada para proteger toda tu información personal y financiera. Tus datos son solo tuyos."
  }
];

const FAQItem = ({ question, answer, isOpen, onClick }: { question: string, answer: string, isOpen: boolean, onClick: () => void }) => {
  return (
    <div className="border-b border-gray-200 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-4 sm:py-6 flex items-center justify-between text-left group focus:outline-none gap-4"
      >
        <span className={`font-serif text-base sm:text-lg transition-colors duration-300 ${isOpen ? 'text-elite-primary font-medium' : 'text-elite-dark group-hover:text-elite-primary'}`}>
          {question}
        </span>
        <div className={`p-2 rounded-full transition-all duration-300 ${isOpen ? 'bg-elite-primary text-white rotate-180' : 'bg-gray-100 text-gray-500 group-hover:bg-elite-primary/20'}`}>
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="pb-4 sm:pb-6 text-sm sm:text-base text-slate-600 leading-relaxed font-light">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-12 md:py-24 bg-[#F5F5F7] relative">
      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">
            <HelpCircle size={14} />
            <span>Dudas Frecuentes</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-elite-dark">Claridad ante todo</h2>
        </div>

        <div className="glass-panel p-4 sm:p-6 md:p-12 rounded-2xl shadow-sm bg-white/60">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};