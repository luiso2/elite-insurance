import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { SurfaceCodeDiagram, TransformerDecoderDiagram, PerformanceMetricDiagram } from './components/Diagrams';
import { FAQSection } from './components/FAQ';
import { CookieBanner } from './components/CookieBanner';
import { TrustBanner } from './components/TrustBanner';
import { FeatureGrid } from './components/FeatureGrid';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { AgentCard } from './components/AgentCard';
import { PhysicalPresenceSection } from './components/PhysicalPresenceSection';
import { ImpactStats, LifestyleGallery } from './components/LandingSections';
import { AboutPage, LegalPage, CareersPage, PressPage } from './components/SecondaryPages';
import { QuoteChatModal } from './components/QuoteChat';
import { ArrowDown, Menu, X, ShieldCheck, Phone, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = ({ onOpenChat }: { onOpenChat: () => void }) => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        setMenuOpen(false);
        if (location.pathname !== '/') {
            navigate('/');
            setTimeout(() => {
                const element = document.getElementById(id);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else {
            const element = document.getElementById(id);
            if (element) {
                const headerOffset = 100;
                const elementPosition = element.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
            }
        }
    };

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
                <div className="container mx-auto px-6 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <img src="/assets/images/logo.png" alt="Elite Insurance" className="h-10 md:h-12 w-auto" />
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-slate-600">
                        <a href="#services" onClick={scrollToSection('services')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase">Servicios</a>
                        <a href="#process" onClick={scrollToSection('process')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase">Proceso</a>
                        <a href="#savings" onClick={scrollToSection('savings')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase">Ahorro</a>
                        <a href="#agents" onClick={scrollToSection('agents')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase">Agentes</a>
                        <button onClick={onOpenChat} className="px-6 py-2.5 bg-elite-dark text-white rounded-full hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 cursor-pointer flex items-center gap-2">
                            <Phone size={16} /> Cotizar Ahora
                        </button>
                    </div>

                    <button className="md:hidden text-slate-900 p-2" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
                        <Menu />
                    </button>
                </div>
            </nav>

            <AnimatePresence>
                {menuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                            className="fixed inset-0 z-50 bg-black/20 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            className="fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-[#F5F5F7] shadow-2xl p-8 flex flex-col gap-8 overflow-y-auto"
                        >
                            <div className="flex justify-between items-center mb-4">
                                <span className="font-serif font-bold text-xl text-elite-dark">Menú</span>
                                <button onClick={() => setMenuOpen(false)} className="p-2 text-slate-500 hover:text-elite-dark transition-colors" aria-label="Cerrar menú">
                                    <X size={24} />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-6 text-lg font-serif">
                                <a href="#services" onClick={scrollToSection('services')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase border-b border-slate-200 pb-2">Servicios</a>
                                <a href="#process" onClick={scrollToSection('process')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase border-b border-slate-200 pb-2">Proceso</a>
                                <a href="#savings" onClick={scrollToSection('savings')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase border-b border-slate-200 pb-2">Ahorro</a>
                                <a href="#agents" onClick={scrollToSection('agents')} className="hover:text-elite-primary transition-colors cursor-pointer uppercase border-b border-slate-200 pb-2">Agentes</a>
                            </nav>

                            <div className="mt-auto">
                                <button onClick={() => { setMenuOpen(false); onOpenChat(); }} className="w-full px-8 py-3 bg-elite-dark text-white rounded-full shadow-xl mb-4">Cotizar Ahora</button>
                                <p className="text-xs text-center text-slate-400">&copy; 2026 Elite Insurance</p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

const LandingPage = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (id: string) => (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 100;
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
    };

    return (
        <>
            {/* Hero Section */}
            <header className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/assets/images/210A1819.jpg"
                        alt="Hero Background Mobile"
                        className="block md:hidden w-full h-full object-cover object-center opacity-90"
                    />
                    <img
                        src="/assets/images/210A1752.jpg"
                        alt="Hero Background Desktop"
                        className="hidden md:block w-full h-full object-cover object-center opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/50 to-[#F5F5F7] mix-blend-overlay"></div>
                </div>

                <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-white/20 via-transparent to-[#F5F5F7]" />

                <div className="relative z-10 container mx-auto px-6 text-center pt-20">
                    <motion.div
                        className="md:block hidden"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-8 text-elite-dark drop-shadow-sm">
                            Tranquilidad <br />
                            <span className="italic font-normal text-slate-500 text-2xl sm:text-3xl md:text-5xl block mt-4 bg-clip-text text-transparent bg-gradient-to-r from-elite-primary to-amber-700 pb-2">
                                en estado líquido.
                            </span>
                        </h1>
                    </motion.div>

                    <motion.div
                        className="md:hidden block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: scrolled ? 1 : 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-tight mb-8 text-elite-dark drop-shadow-sm">
                            Tranquilidad <br />
                            <span className="italic font-normal text-2xl sm:text-3xl block mt-4 bg-clip-text text-transparent bg-gradient-to-r from-elite-primary to-amber-700 pb-2">
                                en estado líquido.
                            </span>
                        </h1>
                    </motion.div>

                    <motion.div
                        className="md:block hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 font-light leading-relaxed mb-12 glass-panel p-6 rounded-xl border-none">
                            Elite Insurance redefine la seguridad con una experiencia fluida, transparente y diseñada para adaptarse a tu vida, no al revés.
                        </p>
                    </motion.div>

                    <motion.div
                        className="md:hidden block"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: scrolled ? 1 : 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        <p className="max-w-2xl mx-auto text-lg text-slate-600 font-light leading-relaxed mb-12 glass-panel p-6 rounded-xl border-none">
                            Elite Insurance redefine la seguridad con una experiencia fluida, transparente y diseñada para adaptarse a tu vida, no al revés.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex justify-center"
                    >
                        <a href="#services" onClick={scrollToSection('services')} className="group flex flex-col items-center gap-2 text-sm font-medium text-slate-400 hover:text-elite-dark transition-colors cursor-pointer">
                            <span>DESCUBRE MÁS</span>
                            <span className="p-3 border border-slate-300 rounded-full group-hover:border-elite-dark transition-colors bg-white/50 backdrop-blur-sm shadow-md group-hover:bg-white">
                                <ArrowDown size={18} />
                            </span>
                        </a>
                    </motion.div>
                </div>
            </header>

            <main>
                <TrustBanner />
                <LifestyleGallery />

                {/* Services */}
                <section id="services" className="py-16 md:py-24 relative">
                    <div className="absolute top-20 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                    <div className="absolute top-20 right-0 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>

                    <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative z-10">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="md:col-span-5"
                        >
                            <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">Nuestra Filosofía</div>
                            <h2 className="font-serif text-3xl md:text-4xl mb-6 leading-tight text-elite-dark">Adaptabilidad Total</h2>
                            <div className="w-20 h-1.5 bg-elite-primary mb-8 rounded-full"></div>
                            <p className="text-lg text-slate-600 leading-relaxed mb-6">
                                La vida no es estática, tu seguro tampoco debería serlo. En <strong>Elite Insurance</strong>, creamos pólizas que fluyen contigo.
                            </p>
                            <ul className="space-y-4 text-slate-600">
                                {["Cobertura Todo Riesgo", "Asistencia 24/7 Global", "Cancelación Flexible"].map((item, i) => (
                                    <motion.li
                                        key={item}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.1 * (i + 1) }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-3"
                                    >
                                        <motion.div
                                            whileInView={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
                                            transition={{ duration: 1, delay: 0.2 + (i * 0.1) }}
                                            viewport={{ once: true }}
                                        >
                                            <ShieldCheck className="text-elite-accent" />
                                        </motion.div>
                                        {item}
                                    </motion.li>
                                ))}
                            </ul>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="md:col-span-7"
                        >
                            <SurfaceCodeDiagram />
                        </motion.div>
                    </div>
                </section>

                <FeatureGrid />
                <ImpactStats />

                {/* Process / AI Section */}
                <section id="process" className="py-16 md:py-24 bg-elite-dark text-white overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                        <div className="w-[500px] h-[500px] rounded-full bg-elite-accent blur-[120px] absolute top-[-100px] left-[-100px]"></div>
                        <div className="w-[500px] h-[500px] rounded-full bg-elite-primary blur-[120px] absolute bottom-[-100px] right-[-100px]"></div>
                    </div>

                    <div className="container mx-auto px-6 relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-center max-w-2xl mx-auto mb-16"
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-elite-primary text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-white/10">
                                VISION ARTIFICIAL
                            </div>
                            <h2 className="font-serif text-3xl md:text-5xl mb-6 text-white">Análisis de Reclamos en Tiempo Real</h2>
                            <p className="text-lg text-slate-300">
                                Nuestra red neuronal evalúa daños al instante, eliminando días de espera y burocracia.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                        >
                            <TransformerDecoderDiagram />
                        </motion.div>
                    </div>
                </section>

                {/* Savings */}
                <section id="savings" className="py-16 md:py-24 bg-[#F5F5F7]">
                    <div className="container mx-auto px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                            >
                                <PerformanceMetricDiagram />
                            </motion.div>
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="pl-0 lg:pl-10"
                            >
                                <div className="inline-block mb-3 text-xs font-bold tracking-widest text-slate-400 uppercase">TU BOLSILLO IMPORTA</div>
                                <h2 className="font-serif text-3xl md:text-4xl mb-6 text-elite-dark">Precios Justos, Cobertura Real</h2>
                                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                                    Al digitalizar nuestros procesos, eliminamos costos operativos innecesarios. Esos ahorros van directamente a reducir tu prima mensual.
                                </p>
                                <div className="p-6 bg-white border border-slate-100 rounded-xl shadow-lg border-l-4 border-l-elite-primary">
                                    <p className="font-serif italic text-xl text-slate-800 mb-4">
                                        "Elite Insurance transformó mi visión de los seguros. Pasé de sentirme obligado a sentirme verdaderamente protegido y valorado."
                                    </p>
                                    <span className="text-sm font-bold text-slate-500 tracking-wider uppercase">— Sofia Mendez, Cliente Premium</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                <PhysicalPresenceSection />

                {/* Agents */}
                <section id="agents" className="py-16 md:py-24 bg-white">
                    <div className="container mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-center mb-16"
                        >
                            <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">NUESTRO EQUIPO</div>
                            <h2 className="font-serif text-3xl md:text-5xl mb-4 text-elite-dark">Expertos Reales</h2>
                            <p className="text-slate-500 max-w-2xl mx-auto">Conoce al equipo de élite detrás de tu tranquilidad.</p>
                        </motion.div>
                        <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
                            <AgentCard
                                name="Yetsy Betancourt"
                                role="Fundadora & CEO"
                                img="/assets/images/210A1740.jpg"
                                delay="0s"
                            />
                        </div>
                    </div>
                </section>

                <TestimonialsSection />
                <NewsletterSection />
                <FAQSection />
            </main>
        </>
    );
};

const Footer = () => {
    return (
        <footer className="bg-elite-dark text-slate-400 py-16 border-t border-slate-800">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between gap-12">
                <div className="md:w-1/3">
                    <div className="text-white font-serif font-bold text-2xl mb-4 flex items-center gap-3">
                        <img src="/assets/images/logo.png" alt="Elite Insurance" className="h-10 w-auto brightness-0 invert" />
                    </div>
                    <p className="text-sm leading-relaxed mb-6">
                        Redefiniendo la protección con elegancia, tecnología y un toque humano. Tu futuro, asegurado con estilo.
                    </p>
                    <div className="flex gap-4">
                        <a href="tel:3057334047" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-elite-primary hover:text-elite-dark transition-colors cursor-pointer" aria-label="Llamar"><Phone size={14} /></a>
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-elite-primary hover:text-elite-dark transition-colors cursor-pointer"><Users size={14} /></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-8 md:w-1/3 text-sm">
                    <div>
                        <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Compañía</h4>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="hover:text-elite-primary transition-colors">Nosotros</Link></li>
                            <li><Link to="/careers" className="hover:text-elite-primary transition-colors">Carreras</Link></li>
                            <li><Link to="/press" className="hover:text-elite-primary transition-colors">Prensa</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Legal</h4>
                        <ul className="space-y-2">
                            <li><Link to="/privacy" className="hover:text-elite-primary transition-colors">Privacidad</Link></li>
                            <li><Link to="/terms" className="hover:text-elite-primary transition-colors">Términos</Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-6 mt-12 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-center text-xs text-slate-600">
                <div>&copy; 2026 Elite Insurance. Todos los derechos reservados.</div>
                <a href="https://merktop.com/" target="_blank" rel="noopener noreferrer" className="font-bold tracking-widest uppercase flex items-center gap-1.5 opacity-70 hover:opacity-100 transition-opacity">
                    <span>Powered by</span>
                    <span className="text-elite-primary">Merktop</span>
                </a>
            </div>
        </footer>
    );
};

const App = () => {
    const [showChat, setShowChat] = useState(false);
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="min-h-screen bg-[#F5F5F7] text-slate-800 selection:bg-elite-primary selection:text-white font-sans">
            <Navigation onOpenChat={() => setShowChat(true)} />

            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/about" element={<AboutPage onBack={() => window.history.back()} />} />
                <Route path="/terms" element={<LegalPage type="terms" onBack={() => window.history.back()} />} />
                <Route path="/privacy" element={<LegalPage type="privacy" onBack={() => window.history.back()} />} />
                <Route path="/careers" element={<CareersPage onBack={() => window.history.back()} />} />
                <Route path="/press" element={<PressPage onBack={() => window.history.back()} />} />
            </Routes>

            <Footer />
            <CookieBanner />
            <QuoteChatModal isOpen={showChat} onClose={() => setShowChat(false)} />
        </div>
    );
};

export default App;
