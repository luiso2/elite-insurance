import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Home, Heart, Shield, Briefcase, Droplets, Umbrella, Ship, Phone, ArrowRight, CheckCircle, ChevronDown } from 'lucide-react';

const services = [
    {
        id: 'auto',
        icon: Car,
        title: 'Seguro de Auto',
        color: 'from-blue-500 to-blue-600',
        tagline: 'Protege tu vehículo y tu tranquilidad',
        description: 'Cobertura completa para tu vehículo con las mejores tarifas del mercado. Desde responsabilidad básica hasta protección total contra todo riesgo.',
        coverages: [
            'Responsabilidad civil (Liability)',
            'Colisión y comprensivo (Full Coverage)',
            'Motorista sin seguro (Uninsured Motorist)',
            'Asistencia en carretera 24/7',
            'Reemplazo de vehículo nuevo',
            'Cobertura de alquiler de auto',
        ],
        startingAt: '$49',
        popular: true,
    },
    {
        id: 'home',
        icon: Home,
        title: 'Seguro de Hogar',
        color: 'from-amber-500 to-amber-600',
        tagline: 'Tu hogar, tu fortaleza protegida',
        description: 'Protección integral para propietarios e inquilinos. Cubre tu vivienda, pertenencias y responsabilidad civil desde huracanes hasta robos.',
        coverages: [
            'Estructura de la vivienda (Dwelling)',
            'Pertenencias personales (Personal Property)',
            'Responsabilidad civil (Liability)',
            'Pérdida de uso (Loss of Use)',
            'Protección contra huracanes',
            'Seguro para inquilinos (Renters)',
        ],
        startingAt: '$85',
        popular: false,
    },
    {
        id: 'life',
        icon: Heart,
        title: 'Seguro de Vida',
        color: 'from-rose-500 to-rose-600',
        tagline: 'Protege el futuro de tu familia',
        description: 'Garantiza la estabilidad financiera de tus seres queridos. Planes flexibles de vida a término y vida entera con beneficios en vida.',
        coverages: [
            'Vida a término (Term Life) 10-30 años',
            'Vida entera (Whole Life)',
            'Vida universal (Universal Life)',
            'Beneficios en vida por enfermedad terminal',
            'Cobertura para gastos funerarios',
            'Acumulación de valor en efectivo',
        ],
        startingAt: '$25',
        popular: false,
    },
    {
        id: 'health',
        icon: Shield,
        title: 'Seguro de Salud',
        color: 'from-cyan-500 to-cyan-600',
        tagline: 'Tu salud es tu mayor inversión',
        description: 'Planes médicos individuales y familiares con acceso a la mejor red de hospitales y especialistas en Florida.',
        coverages: [
            'Planes individuales y familiares',
            'Cobertura ACA (Obamacare)',
            'Planes dentales y de visión',
            'Suplementos Medicare',
            'Planes de corto plazo',
            'Cobertura de medicamentos recetados',
        ],
        startingAt: '$150',
        popular: false,
    },
    {
        id: 'commercial',
        icon: Briefcase,
        title: 'Seguro Comercial',
        color: 'from-purple-500 to-purple-600',
        tagline: 'Protege tu negocio, protege tu futuro',
        description: 'Soluciones de seguros para pequeñas y medianas empresas. Desde responsabilidad general hasta compensación de trabajadores.',
        coverages: [
            'Responsabilidad general (General Liability)',
            'Propiedad comercial (Commercial Property)',
            'Compensación de trabajadores (Workers Comp)',
            'Auto comercial (Commercial Auto)',
            'Póliza de dueño de negocio (BOP)',
            'Errores y omisiones (E&O)',
        ],
        startingAt: '$120',
        popular: false,
    },
    {
        id: 'flood',
        icon: Droplets,
        title: 'Seguro de Inundación',
        color: 'from-sky-500 to-sky-600',
        tagline: 'Esencial para vivir en Florida',
        description: 'El seguro de hogar NO cubre inundaciones. Protege tu propiedad con cobertura especializada, obligatoria en zonas de alto riesgo.',
        coverages: [
            'Cobertura de estructura',
            'Cobertura de contenido',
            'Programa Nacional (NFIP)',
            'Opciones privadas con mejor cobertura',
            'Evaluación de zona de riesgo gratis',
            'Hasta $250,000 en estructura',
        ],
        startingAt: '$40',
        popular: true,
    },
    {
        id: 'umbrella',
        icon: Umbrella,
        title: 'Seguro Paraguas',
        color: 'from-indigo-500 to-indigo-600',
        tagline: 'Protección extra cuando más la necesitas',
        description: 'Cobertura de responsabilidad adicional que protege tus activos personales más allá de los límites de tus otras pólizas.',
        coverages: [
            'Cobertura de $1M a $5M adicionales',
            'Protección de activos personales',
            'Cubre demandas y juicios civiles',
            'Complementa auto, hogar y barco',
            'Cobertura mundial',
            'Defensa legal incluida',
        ],
        startingAt: '$20',
        popular: false,
    },
    {
        id: 'boat',
        icon: Ship,
        title: 'Seguro de Embarcación',
        color: 'from-teal-500 to-teal-600',
        tagline: 'Navega con confianza total',
        description: 'Cobertura para botes, yates y motos acuáticas. Protege tu embarcación contra daños, robo y responsabilidad en el agua.',
        coverages: [
            'Casco y maquinaria (Hull)',
            'Responsabilidad en el agua',
            'Remolque y asistencia marítima',
            'Equipo personal y accesorios',
            'Cobertura contra huracanes',
            'Protección para trailer',
        ],
        startingAt: '$35',
        popular: false,
    },
];

const ServiceCard = ({ service, onQuote }: { service: typeof services[0]; onQuote: () => void }) => {
    const [expanded, setExpanded] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={`bg-white rounded-2xl border overflow-hidden transition-all duration-300 hover:shadow-xl group ${service.popular ? 'border-elite-primary/30 shadow-lg ring-1 ring-elite-primary/10' : 'border-slate-100 shadow-sm'}`}
        >
            {service.popular && (
                <div className="bg-elite-primary text-white text-center py-1.5 text-[10px] font-bold uppercase tracking-widest">
                    Más popular en Florida
                </div>
            )}

            <div className="p-5 sm:p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                        <div className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-md`}>
                            <service.icon size={22} />
                        </div>
                        <div>
                            <h3 className="font-bold text-base sm:text-lg text-elite-dark">{service.title}</h3>
                            <p className="text-[10px] sm:text-xs text-slate-400">{service.tagline}</p>
                        </div>
                    </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-xs text-slate-400">Desde</span>
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-elite-dark">{service.startingAt}</span>
                    <span className="text-xs text-slate-400">/mes</span>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4">{service.description}</p>

                {/* Coverages - Expandable */}
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="flex items-center gap-2 text-xs font-bold text-elite-primary mb-3 hover:underline"
                >
                    {expanded ? 'Ocultar coberturas' : 'Ver coberturas incluidas'}
                    <ChevronDown size={14} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                    {expanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                        >
                            <div className="space-y-2 mb-4 pb-4 border-b border-slate-100">
                                {service.coverages.map((cov, i) => (
                                    <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                                        <CheckCircle size={14} className="text-elite-accent mt-0.5 shrink-0" />
                                        <span>{cov}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* CTA */}
                <button
                    onClick={onQuote}
                    className={`w-full py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${
                        service.popular
                            ? 'bg-elite-primary text-white hover:bg-emerald-800 shadow-md hover:shadow-lg'
                            : 'bg-slate-100 text-elite-dark hover:bg-elite-primary hover:text-white'
                    }`}
                >
                    Cotizar Ahora <ArrowRight size={16} />
                </button>
            </div>
        </motion.div>
    );
};

export const ServicesSection = ({ onOpenChat }: { onOpenChat: () => void }) => (
    <section id="services" className="py-12 md:py-24 bg-[#F5F5F7] relative">
        <div className="container mx-auto px-4 sm:px-6">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-10 md:mb-16"
            >
                <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Nuestros Seguros</div>
                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-elite-dark mb-4">Protección para cada aspecto de tu vida</h2>
                <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
                    Trabajamos con GEICO, Progressive, Allstate, State Farm y más para encontrarte la mejor cobertura al mejor precio. Sin letra pequeña.
                </p>
            </motion.div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {services.map((service) => (
                    <ServiceCard key={service.id} service={service} onQuote={onOpenChat} />
                ))}
            </div>

            {/* Bottom CTA */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mt-10 md:mt-16 text-center"
            >
                <p className="text-sm text-slate-400 mb-4">¿No encuentras lo que buscas? Tenemos soluciones personalizadas.</p>
                <button
                    onClick={onOpenChat}
                    className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 bg-elite-dark text-white rounded-full hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl text-sm sm:text-base"
                >
                    <Phone size={18} /> Hablar con un Agente
                </button>
            </motion.div>
        </div>
    </section>
);
