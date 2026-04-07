import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, CheckCircle, Map as MapIcon, Image as ImageIcon } from 'lucide-react';

export const PhysicalPresenceSection = () => {
    const [viewMode, setViewMode] = useState<'image' | 'map'>('map');

    return (
        <section className="py-12 md:py-24 bg-white relative overflow-hidden border-y border-slate-100">
            <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-8 md:gap-12">

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2 relative flex flex-col"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white h-[280px] sm:h-[350px] md:h-[400px] bg-slate-100 z-10">
                        <AnimatePresence mode="wait">
                            {viewMode === 'image' ? (
                                <motion.div
                                    key="image"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0"
                                >
                                    <img
                                        src="/assets/images/210A1731.jpg"
                                        alt="Elite Insurance Offices"
                                        loading="lazy"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
                                    <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 text-white pointer-events-none">
                                        <p className="text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-1 text-elite-primary">Sede Central</p>
                                        <p className="font-serif text-lg sm:text-2xl">Coral Gables, Florida</p>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="map"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0"
                                >
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3593.5!2d-80.2655!3d25.7635!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d9b7a4d1e1b6c1%3A0x1234567890abcdef!2s5545%20SW%208th%20St%2C%20Coral%20Gables%2C%20FL%2033134!5e0!3m2!1sen!2sus!4v1709230000000!5m2!1sen!2sus"
                                        width="100%"
                                        height="100%"
                                        style={{ border: 0, filter: 'grayscale(100%) invert(5%) contrast(1.1)' }}
                                        allowFullScreen
                                        loading="lazy"
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="Elite Insurance — Coral Gables"
                                    ></iframe>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex bg-white/90 backdrop-blur-md rounded-full p-1 shadow-lg border border-slate-200">
                            <button
                                onClick={() => setViewMode('map')}
                                className={`flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 ${viewMode === 'map' ? 'bg-elite-dark text-white shadow-md' : 'text-slate-500 hover:text-elite-primary'}`}
                            >
                                <MapIcon size={12} /> Mapa
                            </button>
                            <button
                                onClick={() => setViewMode('image')}
                                className={`flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 ${viewMode === 'image' ? 'bg-elite-dark text-white shadow-md' : 'text-slate-500 hover:text-elite-primary'}`}
                            >
                                <ImageIcon size={12} /> Foto
                            </button>
                        </div>
                    </div>

                    <div className="relative md:absolute mt-4 md:mt-0 md:-bottom-6 md:-right-6 bg-white p-4 sm:p-6 rounded-xl shadow-xl border border-slate-100 z-30 w-full md:w-auto">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-elite-primary/10 rounded-full text-elite-primary"><MapPin size={16} /></div>
                            <div>
                                <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase">Ubicación</p>
                                <p className="text-xs sm:text-sm font-serif text-elite-dark">5545 SW 8th St, Suite 204</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-elite-primary/10 rounded-full text-elite-primary"><Clock size={16} /></div>
                            <div>
                                <p className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase">Horario</p>
                                <p className="text-xs sm:text-sm font-serif text-elite-dark">Lun - Vie: 9am - 5pm</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="w-full md:w-1/2"
                >
                    <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Experiencia Híbrida</div>
                    <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-4 sm:mb-6 text-elite-dark">Digital cuando quieres,<br />Humano cuando lo necesitas.</h2>
                    <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-4 sm:mb-6 leading-relaxed">
                        No somos solo una app. Tenemos raíces físicas en tu comunidad. Visita nuestras oficinas para una consulta privada con nuestros expertos.
                    </p>
                    <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                        <li className="flex items-center gap-3 text-sm sm:text-base text-slate-700">
                            <CheckCircle size={18} className="text-elite-primary shrink-0" />
                            <span>Atención presencial sin cita previa</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm sm:text-base text-slate-700">
                            <CheckCircle size={18} className="text-elite-primary shrink-0" />
                            <span>Notaría y trámites legales in-situ</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm sm:text-base text-slate-700">
                            <CheckCircle size={18} className="text-elite-primary shrink-0" />
                            <span>Café premium y zona de coworking</span>
                        </li>
                    </ul>
                    <button className="px-6 sm:px-8 py-3 border border-elite-dark text-elite-dark rounded-full hover:bg-elite-dark hover:text-white transition-all font-medium w-full sm:w-auto text-sm sm:text-base">
                        Agendar Visita
                    </button>
                </motion.div>
            </div>
        </section>
    );
};
