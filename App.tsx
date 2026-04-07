import { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { PerformanceMetricDiagram } from './components/Diagrams';
import { FAQSection } from './components/FAQ';
import { CookieBanner } from './components/CookieBanner';
import { TrustBanner } from './components/TrustBanner';
import { FeatureGrid } from './components/FeatureGrid';
import { TestimonialsSection } from './components/TestimonialsSection';
import { NewsletterSection } from './components/NewsletterSection';
import { AgentCard } from './components/AgentCard';
import { PhysicalPresenceSection } from './components/PhysicalPresenceSection';
import { ImpactStats } from './components/LandingSections';
import { ServicesSection } from './components/ServicesSection';
import { FunnelCTA, HowItWorksSection } from './components/FunnelCTA';
import { AboutPage, LegalPage, CareersPage, PressPage } from './components/SecondaryPages';
import { QuoteChatModal } from './components/QuoteChat';
import { ArrowDown, Menu, X, Phone, Users } from 'lucide-react';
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
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-white/70 backdrop-blur-xl shadow-[0_1px_40px_rgba(0,0,0,0.06)] py-3' : 'bg-transparent py-5'}`}
            >
                <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        <img src="/assets/images/logo.png" alt="Elite Insurance" className="h-8 sm:h-10 md:h-12 w-auto transition-transform duration-500 group-hover:scale-105" />
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-slate-600">
                        {[
                            { id: 'services', label: 'Servicios' },
                            { id: 'process', label: 'Proceso' },
                            { id: 'savings', label: 'Ahorro' },
                            { id: 'agents', label: 'Agentes' },
                        ].map((item) => (
                            <a key={item.id} href={`#${item.id}`} onClick={scrollToSection(item.id)} className="relative hover:text-elite-primary transition-colors cursor-pointer uppercase group">
                                {item.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-elite-primary transition-all duration-300 group-hover:w-full rounded-full"></span>
                            </a>
                        ))}
                        <motion.button
                            whileHover={{ scale: 1.03, y: -1 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={onOpenChat}
                            className="px-6 py-2.5 bg-elite-dark text-white rounded-full hover:bg-slate-800 shadow-lg hover:shadow-xl cursor-pointer flex items-center gap-2 transition-shadow"
                        >
                            <Phone size={16} /> Cotizar Ahora
                        </motion.button>
                    </div>

                    <button className="md:hidden text-slate-900 p-2" onClick={() => setMenuOpen(true)} aria-label="Abrir menú">
                        <Menu />
                    </button>
                </div>
            </motion.nav>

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
            <header className="relative h-screen flex items-end md:items-center justify-center overflow-hidden noise-overlay">
                <div className="absolute inset-0 z-0">
                    <motion.img
                        src="/assets/images/210A1819.jpg"
                        alt="Hero Background Mobile"
                        className="block md:hidden w-full h-full object-cover object-center"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <motion.img
                        src="/assets/images/210A1752.jpg"
                        alt="Hero Background Desktop"
                        className="hidden md:block w-full h-full object-cover object-center"
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#F5F5F7] via-[#F5F5F7]/60 to-white/30 md:bg-gradient-to-b md:from-white/60 md:via-white/40 md:to-[#F5F5F7]"></div>
                </div>

                <div className="relative z-10 container mx-auto px-6 text-center pb-16 md:pb-0 md:pt-20">
                    {/* Dual Logos */}
                    <motion.div
                        initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="flex items-center justify-center gap-4 sm:gap-6 mb-8 md:mb-10"
                    >
                        <img src="/assets/images/logo.png" alt="Elite Insurance" className="h-10 sm:h-12 md:h-14 w-auto" />
                        <div className="w-px h-8 sm:h-10 bg-slate-300/50"></div>
                        <img src="/assets/images/icg-logo.jpg" alt="Insurance Connection Group" className="h-8 sm:h-10 md:h-12 w-auto mix-blend-multiply" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium leading-tight mb-6 text-elite-dark">
                            Tranquilidad <br />
                            <span className="italic font-normal text-2xl sm:text-3xl md:text-5xl block mt-3 text-gradient-elite pb-2">
                                en estado líquido.
                            </span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="max-w-2xl mx-auto text-base md:text-xl text-slate-600 font-light leading-relaxed mb-10 glass-panel p-5 md:p-6 rounded-2xl border-none"
                    >
                        Elite Insurance redefine la seguridad con una experiencia fluida, transparente y diseñada para adaptarse a tu vida, no al revés.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.9 }}
                        className="flex justify-center"
                    >
                        <a href="#services" onClick={scrollToSection('services')} className="group flex flex-col items-center gap-2 text-sm font-medium text-slate-400 hover:text-elite-dark transition-colors cursor-pointer">
                            <span className="tracking-widest text-[10px] uppercase">Descubre más</span>
                            <motion.span
                                animate={{ y: [0, 6, 0] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                                className="p-3 border border-slate-300/50 rounded-full group-hover:border-elite-primary transition-colors bg-white/50 backdrop-blur-sm shadow-lg group-hover:shadow-elite-primary/20"
                            >
                                <ArrowDown size={18} />
                            </motion.span>
                        </a>
                    </motion.div>
                </div>
            </header>

            <main>
                {/* 1. TRUST — Social proof inmediato */}
                <TrustBanner />

                {/* 2. SERVICIOS — El usuario ve exactamente qué ofrecemos */}
                <ServicesSection onOpenChat={(type) => document.dispatchEvent(new CustomEvent('open-chat', { detail: { insuranceType: type } }))} />

                {/* 3. CTA #1 — Primera oportunidad de conversión */}
                <FunnelCTA onOpenChat={() => document.dispatchEvent(new CustomEvent('open-chat', { detail: {} }))} variant="primary" />

                {/* 4. CÓMO FUNCIONA — Reduce fricción mostrando lo fácil que es */}
                <HowItWorksSection onOpenChat={() => document.dispatchEvent(new CustomEvent('open-chat', { detail: {} }))} />

                {/* 5. CREDIBILIDAD — Stats de impacto */}
                <ImpactStats />

                {/* 6. DIFERENCIADORES — Por qué somos mejores */}
                <FeatureGrid />

                {/* 7. AHORRO — Incentivo financiero */}
                <section id="savings" className="py-12 md:py-24 bg-[#F5F5F7]">
                    <div className="container mx-auto px-4 sm:px-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16 items-center">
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
                                className="pl-0 lg:pl-6"
                            >
                                <div className="inline-block mb-3 text-xs font-bold tracking-widest text-slate-400 uppercase">TU BOLSILLO IMPORTA</div>
                                <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl mb-4 sm:mb-6 text-elite-dark">Precios Justos, Cobertura Real</h2>
                                <p className="text-sm sm:text-base md:text-lg text-slate-600 mb-4 sm:mb-6 leading-relaxed">
                                    Al trabajar con múltiples aseguradoras, comparamos precios por ti. Esos ahorros van directamente a reducir tu prima mensual — hasta un 40% menos.
                                </p>
                                <div className="p-4 sm:p-6 bg-white border border-slate-100 rounded-xl shadow-lg border-l-4 border-l-elite-primary">
                                    <p className="font-serif italic text-base sm:text-xl text-slate-800 mb-3">
                                        "Elite Insurance me ahorró $1,200 al año en mi seguro de auto. El proceso fue rápido y sin presión."
                                    </p>
                                    <span className="text-xs sm:text-sm font-bold text-slate-500 tracking-wider uppercase">— Sofia Mendez, Cliente desde 2024</span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* 8. CTA #2 — Segunda oportunidad */}
                <FunnelCTA onOpenChat={() => document.dispatchEvent(new CustomEvent('open-chat', { detail: {} }))} variant="dark" />

                {/* 9. CONFIANZA — Oficina real, equipo real */}
                <PhysicalPresenceSection />

                {/* 10. EQUIPO — Conexión personal */}
                <section id="agents" className="py-12 md:py-24 bg-white">
                    <div className="container mx-auto px-4 sm:px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="text-center mb-10 md:mb-16"
                        >
                            <div className="inline-block mb-3 text-xs font-bold tracking-widest text-elite-primary uppercase">NUESTRO EQUIPO</div>
                            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl mb-4 text-elite-dark">Expertos Reales</h2>
                            <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">No somos un call center. Somos agentes licenciados en Florida que entienden tu comunidad.</p>
                        </motion.div>
                        <div className="flex flex-col md:flex-row gap-8 justify-center items-center flex-wrap">
                            <AgentCard name="Yetsy Betancourt" role="Fundadora & CEO" img="/assets/images/210A1740.jpg" delay="0s" />
                        </div>
                    </div>
                </section>

                {/* 11. SOCIAL PROOF — Testimonios */}
                <TestimonialsSection />

                {/* 12. OBJECIONES — FAQ resuelve dudas */}
                <FAQSection />

                {/* 13. CTA FINAL — Última oportunidad + Newsletter */}
                <NewsletterSection />
            </main>
        </>
    );
};

const Footer = () => {
    return (
        <footer className="bg-elite-dark text-slate-400 py-10 md:py-16 border-t border-slate-800">
            <div className="container mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between gap-8 md:gap-12">
                <div className="md:w-1/3">
                    <div className="text-white font-serif font-bold text-2xl mb-4 flex items-center gap-3">
                        <img src="/assets/images/logo.png" alt="Elite Insurance" className="h-8 sm:h-10 w-auto brightness-0 invert" />
                    </div>
                    <p className="text-sm leading-relaxed mb-6">
                        Redefiniendo la protección con elegancia, tecnología y un toque humano. Tu futuro, asegurado con estilo.
                    </p>
                    <div className="flex gap-4">
                        <a href="tel:7868172907" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-elite-primary hover:text-elite-dark transition-colors cursor-pointer" aria-label="Llamar"><Phone size={14} /></a>
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-elite-primary hover:text-elite-dark transition-colors cursor-pointer"><Users size={14} /></div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-6 sm:gap-8 md:w-1/3 text-sm">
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
    const [chatInsuranceType, setChatInsuranceType] = useState<string | undefined>();
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    // Listen for custom open-chat events from funnel CTAs
    useEffect(() => {
        const handler = (e: Event) => {
            const detail = (e as CustomEvent).detail;
            if (detail?.insuranceType) {
                setChatInsuranceType(detail.insuranceType);
            } else {
                setChatInsuranceType(undefined);
            }
            setShowChat(true);
        };
        document.addEventListener('open-chat', handler);
        return () => document.removeEventListener('open-chat', handler);
    }, []);

    const openChat = (type?: string) => {
        setChatInsuranceType(type);
        setShowChat(true);
    };

    return (
        <div className="min-h-screen bg-[#F5F5F7] text-slate-800 selection:bg-elite-primary selection:text-white font-sans">
            <Navigation onOpenChat={() => openChat()} />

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
            <QuoteChatModal isOpen={showChat} onClose={() => { setShowChat(false); setChatInsuranceType(undefined); }} preselectedType={chatInsuranceType} />

            {/* Floating CTA Button */}
            {!showChat && (
                <motion.button
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 2, type: "spring", stiffness: 200 }}
                    onClick={() => setShowChat(true)}
                    className="fixed bottom-6 right-6 z-40 w-14 h-14 sm:w-16 sm:h-16 bg-elite-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-emerald-700 transition-colors animate-glow group"
                    aria-label="Cotizar ahora"
                >
                    <Phone size={22} className="group-hover:scale-110 transition-transform" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse border-2 border-white"></span>
                </motion.button>
            )}
        </div>
    );
};

export default App;
