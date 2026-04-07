import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Share2 } from 'lucide-react';

export const TestimonialsSection = () => {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const handleShare = (quote: string, author: string) => {
        const text = `"${quote}" - ${author} | Elite Insurance`;
        const url = window.location.href;

        if (navigator.share) {
            navigator.share({ title: 'Elite Insurance Reviews', text, url }).catch(() => {});
        } else {
            window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
        }
    };

    const testimonials = [
        { quote: "Nunca imaginé que un seguro pudiera ser tan intuitivo. El proceso de reclamo fue instantáneo, sin preguntas incómodas.", author: "Miguel Ángel R.", role: "Arquitecto" },
        { quote: "Elite Insurance entiende el estilo de vida moderno. Pago por lo que uso, cuando lo uso. Es libertad pura.", author: "Valentina S.", role: "Nómada Digital" },
        { quote: "La atención al cliente es excepcional. No son bots genéricos, es gente experta respaldada por tecnología increíble.", author: "Roberto C.", role: "Empresario" },
        { quote: "Me siento mucho más segura viajando sabiendo que mi cobertura se ajusta automáticamente a mi ubicación.", author: "Isabella D.", role: "Periodista" },
        { quote: "La claridad en los términos es lo que me ganó. Nada de letra pequeña indescifrable, todo transparente.", author: "Fernando T.", role: "Ingeniero Civil" },
        { quote: "Recomendado al 100%. La plataforma es rápida, elegante y sobre todo, cumple lo que promete.", author: "Lucía P.", role: "Desarrolladora" }
    ];

    return (
        <section className="py-12 md:py-24 bg-[#F5F5F7]">
            <div className="container mx-auto px-4 sm:px-6">
                <div className="text-center mb-8 md:mb-16">
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Testimonios</div>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl text-elite-dark">Voces de la Comunidad</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
                    {isLoading ? (
                        Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="p-6 sm:p-8 md:p-10 bg-white rounded-2xl shadow-sm h-full flex flex-col justify-between">
                                <div className="animate-pulse space-y-4 sm:space-y-6">
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4, 5].map(s => <div key={s} className="w-3 h-3 bg-slate-200 rounded-full"></div>)}
                                    </div>
                                    <div className="space-y-3">
                                        <div className="h-4 bg-slate-200 rounded w-full"></div>
                                        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                                        <div className="h-4 bg-slate-200 rounded w-4/6"></div>
                                    </div>
                                </div>
                                <div className="border-t border-slate-100 pt-4 sm:pt-6 mt-6 sm:mt-8 animate-pulse">
                                    <div className="h-5 bg-slate-200 rounded w-1/2 mb-2"></div>
                                    <div className="h-3 bg-slate-200 rounded w-1/3"></div>
                                </div>
                            </div>
                        ))
                    ) : (
                        testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30, filter: 'blur(4px)' }}
                                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                viewport={{ once: true, margin: "-40px" }}
                                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                                className="p-5 sm:p-7 md:p-10 bg-white rounded-2xl shadow-sm hover-lift relative group">
                                <Quote className="absolute top-5 sm:top-8 right-5 sm:right-8 text-elite-primary/20" size={32} />
                                <button
                                    onClick={() => handleShare(t.quote, t.author)}
                                    className="absolute top-5 sm:top-8 right-16 sm:right-24 text-slate-300 hover:text-elite-primary transition-colors p-2 opacity-0 group-hover:opacity-100 duration-300"
                                    aria-label="Compartir testimonio"
                                    title="Compartir"
                                >
                                    <Share2 size={18} />
                                </button>
                                <div className="flex gap-1 mb-4 sm:mb-6">
                                    {[1, 2, 3, 4, 5].map(star => <Star key={star} size={12} className="fill-elite-primary text-elite-primary sm:[&]:w-3.5 sm:[&]:h-3.5" />)}
                                </div>
                                <p className="text-slate-600 mb-6 sm:mb-8 leading-relaxed italic font-serif text-base sm:text-lg">"{t.quote}"</p>
                                <div className="border-t border-slate-100 pt-4 sm:pt-6">
                                    <p className="font-bold text-elite-dark text-sm sm:text-base">{t.author}</p>
                                    <p className="text-[10px] text-elite-accent font-bold uppercase tracking-widest mt-1">{t.role}</p>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            </div>
        </section>
    );
};
