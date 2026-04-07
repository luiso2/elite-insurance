import { motion } from 'framer-motion';
import { Zap, Globe, Lock } from 'lucide-react';

export const FeatureGrid = () => (
    <section className="py-12 md:py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] md:w-[800px] h-[400px] md:h-[800px] bg-elite-cream rounded-full blur-3xl -z-10 opacity-60"></div>

        <div className="container mx-auto px-4 sm:px-6">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-8 md:mb-16"
            >
                <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">¿Por qué nosotros?</div>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-elite-dark">La Nueva Estándar</h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
                {[
                    { icon: Zap, title: "Velocidad Cuántica", desc: "Procesamiento de reclamos en tiempo real impulsado por algoritmos de última generación." },
                    { icon: Globe, title: "Cobertura Global", desc: "Tu protección viaja contigo. Activación automática y asistencia localizada basada en GPS seguro." },
                    { icon: Lock, title: "Privacidad Blindada", desc: "Tus datos son tuyos. Arquitectura de seguridad diseñada para el anonimato y la protección total." }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.2 }}
                        className="flex flex-col items-center text-center group cursor-default"
                    >
                        <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-elite-dark mb-4 sm:mb-6 group-hover:bg-elite-primary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:-translate-y-1">
                            <item.icon size={28} strokeWidth={1.5} />
                        </div>
                        <h3 className="font-serif text-lg sm:text-xl mb-2 sm:mb-3 text-elite-dark">{item.title}</h3>
                        <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);
