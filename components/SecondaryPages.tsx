import type React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Users, Globe, Award, Briefcase } from 'lucide-react';

interface PageProps {
    onBack: () => void;
}

export const AboutPage: React.FC<PageProps> = ({ onBack }) => (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-5xl">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-elite-primary transition-colors mb-8 group">
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                Volver
            </button>
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-serif text-4xl md:text-5xl text-elite-dark mb-12"
            >
                Sobre Nosotros
            </motion.h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-2xl font-bold mb-4 text-elite-dark">Nuestra Historia</h2>
                    <p className="text-slate-600 leading-relaxed mb-6">
                        Fundada con la visión de transformar la industria de seguros, Elite Insurance combina la solidez financiera tradicional con la tecnología de inteligencia artificial más avanzada. Nos dedicamos a proteger lo que más importa con una precisión y rapidez nunca antes vistas.
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                        Nuestro equipo de expertos y algoritmos trabajan 24/7 para asegurar que tu cobertura evolucione contigo, anticipando riesgos antes de que ocurran.
                    </p>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-80 rounded-2xl overflow-hidden shadow-xl group"
                >
                    <img src="/assets/images/210A1777.jpg" alt="Oficina Elite" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-elite-primary/10 mix-blend-multiply"></div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                {[
                    { icon: Award, title: "Excelencia", desc: "Comprometidos con los más altos estándares de calidad." },
                    { icon: Users, title: "Comunidad", desc: "Más que clientes, construimos relaciones duraderas." },
                    { icon: Globe, title: "Global", desc: "Protección sin fronteras para un mundo conectado." }
                ].map((item, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100"
                    >
                        <item.icon className="text-elite-primary mb-4" size={32} />
                        <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                        <p className="text-sm text-slate-500">{item.desc}</p>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative h-64 rounded-2xl overflow-hidden shadow-lg"
                >
                    <img src="/assets/images/210A1783.jpg" alt="El Equipo" className="w-full h-full object-cover" />
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative h-64 rounded-2xl overflow-hidden shadow-lg"
                >
                    <img src="/assets/images/210A1879.jpg" alt="Reunión Estratégica" className="w-full h-full object-cover" />
                </motion.div>
            </div>
        </div>
    </div>
);

export const LegalPage: React.FC<PageProps & { type: 'terms' | 'privacy' }> = ({ onBack, type }) => (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-4xl">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-elite-primary transition-colors mb-8">
                <ArrowLeft size={20} />
                Volver
            </button>
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-200">
                <h1 className="font-serif text-3xl md:text-4xl text-elite-dark mb-8">
                    {type === 'terms' ? 'Términos y Condiciones' : 'Política de Privacidad'}
                </h1>
                <div className="prose prose-slate max-w-none">
                    <p>Última actualización: Abril 2026</p>
                    {type === 'terms' ? (
                        <>
                            <h3>1. Aceptación de los Términos</h3>
                            <p>Al acceder y utilizar los servicios de Elite Insurance, usted acepta estar legalmente vinculado por estos términos.</p>
                            <h3>2. Servicios</h3>
                            <p>Elite Insurance proporciona servicios de intermediación y asesoramiento en seguros utilizando tecnología avanzada.</p>
                            <h3>3. Uso Responsable</h3>
                            <p>Usted se compromete a proporcionar información veraz y mantener la seguridad de sus credenciales de acceso.</p>
                        </>
                    ) : (
                        <>
                            <h3>1. Recopilación de Información</h3>
                            <p>Recopilamos información necesaria para la evaluación de riesgos y la prestación de servicios de seguros personalizados.</p>
                            <h3>2. Uso de Datos</h3>
                            <p>Sus datos se utilizan exclusivamente para mejorar su experiencia y procesar sus solicitudes de cobertura.</p>
                            <h3>3. Seguridad</h3>
                            <p>Implementamos medidas de seguridad de nivel bancario para proteger su información personal.</p>
                        </>
                    )}
                </div>
            </div>
        </div>
    </div>
);

export const CareersPage: React.FC<PageProps> = ({ onBack }) => (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-5xl">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-elite-primary transition-colors mb-8">
                <ArrowLeft size={20} />
                Volver
            </button>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16"
            >
                <h1 className="font-serif text-4xl md:text-5xl text-elite-dark mb-4">Únete a la Élite</h1>
                <p className="text-xl text-slate-500">Estamos construyendo el futuro de la protección financiera.</p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {['Ingeniero de IA Senior', 'Agente de Riesgos Especializados', 'Diseñador de Producto', 'Analista de Datos'].map((job, i) => (
                    <motion.div
                        key={job}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="bg-white p-8 rounded-xl border border-slate-200 hover:border-elite-primary transition-colors group cursor-pointer"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <Briefcase className="text-slate-400 group-hover:text-elite-primary transition-colors" />
                            <span className="text-xs font-bold uppercase bg-slate-100 text-slate-600 px-3 py-1 rounded-full">Tiempo Completo</span>
                        </div>
                        <h3 className="font-bold text-xl mb-2 text-elite-dark">{job}</h3>
                        <p className="text-slate-500 mb-6">Coral Gables, FL (Híbrido)</p>
                        <span className="text-elite-primary font-bold text-sm group-hover:underline">Ver Detalles &rarr;</span>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

export const PressPage: React.FC<PageProps> = ({ onBack }) => (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6">
        <div className="container mx-auto max-w-5xl">
            <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-elite-primary transition-colors mb-8">
                <ArrowLeft size={20} />
                Volver
            </button>
            <motion.h1
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="font-serif text-4xl text-elite-dark mb-12"
            >
                Sala de Prensa
            </motion.h1>
            <div className="space-y-8">
                {[
                    { date: 'Mar 01, 2026', title: 'Elite Insurance lanza nueva IA predictiva', source: 'TechCrunch' },
                    { date: 'Feb 15, 2026', title: 'Revolucionando el mercado de seguros en Florida', source: 'The Miami Herald' },
                    { date: 'Ene 30, 2026', title: 'Yetsy Betancourt nombrada CEO del año', source: 'Forbes' }
                ].map((news, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="flex flex-col md:flex-row gap-6 items-start p-8 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="w-full md:w-48 h-32 bg-slate-200 rounded-xl flex-shrink-0"></div>
                        <div>
                            <div className="text-xs font-bold text-elite-primary uppercase tracking-widest mb-2">{news.source} • {news.date}</div>
                            <h3 className="text-2xl font-serif font-bold text-elite-dark mb-3">{news.title}</h3>
                            <p className="text-slate-500">Lea el artículo completo sobre cómo estamos cambiando el panorama de los seguros...</p>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);
