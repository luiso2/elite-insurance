import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Clock, Users } from 'lucide-react';

export const ImpactStats = () => {
    const stats = [
        { label: "Reclamos Aprobados", value: "98%", icon: ShieldCheck, delay: 0 },
        { label: "Tiempo de Respuesta", value: "15min", icon: Clock, delay: 0.2 },
        { label: "Familias Protegidas", value: "10k+", icon: Users, delay: 0.4 }
    ];

    return (
        <section className="py-12 md:py-20 bg-elite-primary text-elite-dark relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-[-50%] left-[-10%] w-[400px] md:w-[800px] h-[400px] md:h-[800px] rounded-full bg-white blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 text-center">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: stat.delay, type: "spring" }}
                            className="flex flex-col items-center"
                        >
                            <div className="p-3 sm:p-4 bg-white/20 rounded-full mb-3 sm:mb-4 backdrop-blur-sm">
                                <stat.icon size={28} className="text-white sm:[&]:w-8 sm:[&]:h-8" />
                            </div>
                            <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-2 text-white">{stat.value}</h3>
                            <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-elite-dark/70">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export const LifestyleGallery = () => {
    const items = [
        {
            title: "Vida Plena",
            category: "Seguro de Vida",
            img: "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2070&auto=format&fit=crop",
            colSpan: "md:col-span-2"
        },
        {
            title: "Negocios Sin Pausa",
            category: "Comercial",
            img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
            colSpan: "md:col-span-1"
        },
        {
            title: "El Viaje Sigue",
            category: "Auto & Travel",
            img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop",
            colSpan: "md:col-span-1"
        },
        {
            title: "Hogar Dulce Hogar",
            category: "Propiedad",
            img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
            colSpan: "md:col-span-2"
        },
    ];

    return (
        <section className="py-12 md:py-24 bg-white">
            <div className="container mx-auto px-4 sm:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-8 md:mb-16"
                >
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Estilo de Vida</div>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-elite-dark">Protección para cada momento</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 auto-rows-[200px] sm:auto-rows-[250px] md:auto-rows-[300px]">
                    {items.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative rounded-2xl overflow-hidden group cursor-pointer ${item.colSpan}`}
                        >
                            <img
                                src={item.img}
                                alt={item.title}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

                            <div className="absolute bottom-0 left-0 p-4 sm:p-6 md:p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <p className="text-elite-primary text-[10px] sm:text-xs font-bold uppercase tracking-widest mb-1 sm:mb-2">{item.category}</p>
                                <div className="flex justify-between items-end">
                                    <h3 className="text-white font-serif text-lg sm:text-xl md:text-2xl">{item.title}</h3>
                                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <ArrowRight size={16} className="text-white" />
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
