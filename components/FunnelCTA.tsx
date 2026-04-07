import { motion } from 'framer-motion';
import { Phone, Shield, Clock, ArrowRight } from 'lucide-react';

export const FunnelCTA = ({ onOpenChat, variant = 'dark' }: { onOpenChat: () => void; variant?: 'dark' | 'light' | 'primary' }) => {
    const styles = {
        dark: {
            bg: 'bg-elite-dark',
            text: 'text-white',
            sub: 'text-slate-300',
            btn: 'bg-elite-primary text-white hover:bg-emerald-700',
            btnAlt: 'border-white/20 text-white hover:bg-white/10',
            badge: 'bg-white/10 text-elite-accent border-white/10',
        },
        light: {
            bg: 'bg-white',
            text: 'text-elite-dark',
            sub: 'text-slate-500',
            btn: 'bg-elite-primary text-white hover:bg-emerald-700',
            btnAlt: 'border-elite-dark text-elite-dark hover:bg-elite-dark hover:text-white',
            badge: 'bg-elite-primary/10 text-elite-primary border-elite-primary/20',
        },
        primary: {
            bg: 'bg-elite-primary',
            text: 'text-white',
            sub: 'text-white/80',
            btn: 'bg-white text-elite-dark hover:bg-slate-100',
            btnAlt: 'border-white/30 text-white hover:bg-white/10',
            badge: 'bg-white/20 text-white border-white/20',
        },
    };

    const s = styles[variant];

    return (
        <section className={`py-10 sm:py-14 md:py-16 ${s.bg} relative overflow-hidden`}>
            <div className="absolute inset-0 pointer-events-none opacity-10">
                <div className="absolute top-[-50%] right-[-20%] w-[600px] h-[600px] rounded-full bg-elite-accent blur-[150px]"></div>
            </div>
            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8"
                >
                    <div className="text-center md:text-left flex-1">
                        <h3 className={`font-serif text-xl sm:text-2xl md:text-3xl ${s.text} mb-2`}>
                            Cotiza gratis en menos de 2 minutos
                        </h3>
                        <p className={`text-xs sm:text-sm ${s.sub}`}>
                            Sin compromiso. Sin spam. Solo tu mejor precio.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-3">
                        <button
                            onClick={onOpenChat}
                            className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-full font-bold text-sm transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 ${s.btn}`}
                        >
                            Cotizar Ahora <ArrowRight size={16} />
                        </button>
                        <a
                            href="https://wa.me/17868172907" target="_blank" rel="noopener noreferrer"
                            className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-full font-bold text-sm border transition-all flex items-center justify-center gap-2 ${s.btnAlt}`}
                        >
                            <Phone size={16} /> (786) 817-2907
                        </a>
                    </div>
                </motion.div>

                {/* Trust badges */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-wrap justify-center md:justify-start gap-4 mt-6"
                >
                    {[
                        { icon: Shield, text: 'Agencia Licenciada FL' },
                        { icon: Clock, text: 'Respuesta en 15 min' },
                    ].map((badge, i) => (
                        <div key={i} className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-bold border ${s.badge}`}>
                            <badge.icon size={12} />
                            {badge.text}
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export const HowItWorksSection = ({ onOpenChat }: { onOpenChat: () => void }) => {
    const steps = [
        {
            step: '01',
            title: 'Cuéntanos qué necesitas',
            desc: 'Usa nuestro chat inteligente o llámanos. En 2 minutos entendemos tu situación y lo que buscas proteger.',
        },
        {
            step: '02',
            title: 'Comparamos por ti',
            desc: 'Cotizamos en GEICO, Progressive, Allstate, State Farm y más. Encontramos la mejor cobertura al mejor precio.',
        },
        {
            step: '03',
            title: 'Activa tu protección',
            desc: 'Recibes tu póliza inmediatamente. Si necesitas un reclamo, nosotros lo gestionamos de principio a fin.',
        },
    ];

    return (
        <section id="process" className="py-12 md:py-24 bg-elite-dark text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
                <div className="w-[500px] h-[500px] rounded-full bg-elite-accent blur-[120px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-[500px] h-[500px] rounded-full bg-elite-primary blur-[120px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-10 md:mb-16"
                >
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-accent uppercase">Así de Fácil</div>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-white mb-4">3 pasos para estar protegido</h2>
                    <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">Sin burocracia, sin esperas, sin letra pequeña.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-10 md:mb-16">
                    {steps.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className="relative p-6 sm:p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all group"
                        >
                            <div className="text-4xl sm:text-5xl font-serif font-bold text-elite-primary/30 mb-4 group-hover:text-elite-primary/50 transition-colors">
                                {item.step}
                            </div>
                            <h3 className="font-bold text-lg sm:text-xl mb-3 text-white">{item.title}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>

                            {i < steps.length - 1 && (
                                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[2px] bg-elite-primary/30"></div>
                            )}
                        </motion.div>
                    ))}
                </div>

                <div className="text-center">
                    <button
                        onClick={onOpenChat}
                        className="px-8 sm:px-10 py-3 sm:py-4 bg-elite-primary text-white font-bold rounded-full hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base inline-flex items-center gap-2"
                    >
                        Empezar Mi Cotización Gratis <ArrowRight size={18} />
                    </button>
                </div>
            </div>
        </section>
    );
};
