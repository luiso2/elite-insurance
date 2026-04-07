/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Home, Car, Heart, Activity, CheckCircle, Scan, Zap, Briefcase } from 'lucide-react';

// --- INTERACTIVE COVERAGE SHIELD ---
export const SurfaceCodeDiagram: React.FC = () => {
    const [activeCoverages, setActiveCoverages] = useState<string[]>(['home']);

    const coverages = [
        { id: 'home', icon: <Home size={20} />, label: 'Hogar', color: 'bg-emerald-500' },
        { id: 'auto', icon: <Car size={20} />, label: 'Auto', color: 'bg-blue-500' },
        { id: 'life', icon: <Heart size={20} />, label: 'Vida', color: 'bg-rose-500' },
        { id: 'health', icon: <Activity size={20} />, label: 'Salud', color: 'bg-cyan-500' },
        { id: 'business', icon: <Briefcase size={20} />, label: 'Negocio', color: 'bg-amber-500' },
    ];

    const toggleCoverage = (id: string) => {
        setActiveCoverages(prev =>
            prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
        );
    };

    const score = (activeCoverages.length / coverages.length) * 100;

    return (
        <div className="flex flex-col items-center p-4 sm:p-6 md:p-8 glass-panel rounded-2xl w-full max-w-lg mx-auto relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-elite-primary/10 rounded-full blur-3xl -z-10"></div>

            <h3 className="font-serif text-xl sm:text-2xl mb-2 text-elite-dark">Tu Escudo de Vida</h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-4 sm:mb-8 text-center">
                Selecciona tus activos para construir una protección personalizada.
            </p>

            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex items-center justify-center">
                {/* Central Shield */}
                <motion.div
                    animate={{ scale: 1 + (activeCoverages.length * 0.05) }}
                    className={`z-10 w-24 h-24 rounded-full flex items-center justify-center shadow-lg transition-colors duration-500 ${score === 100 ? 'bg-elite-primary text-white' : 'bg-white text-elite-primary'}`}
                >
                    <Shield size={40} fill={score === 100 ? "currentColor" : "none"} strokeWidth={1.5} />
                </motion.div>

                {/* Orbital Icons */}
                {coverages.map((cov, index) => {
                    const angle = (index / coverages.length) * 2 * Math.PI - (Math.PI / 2);
                    const radius = 100;
                    const x = Math.cos(angle) * radius;
                    const y = Math.sin(angle) * radius;
                    const isActive = activeCoverages.includes(cov.id);

                    return (
                        <motion.button
                            key={cov.id}
                            onClick={() => toggleCoverage(cov.id)}
                            initial={{ x: 0, y: 0, opacity: 0 }}
                            animate={{ x, y, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className={`absolute w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-all duration-300 border-2 ${isActive ? `${cov.color} text-white border-transparent scale-110` : 'bg-white text-gray-400 border-gray-200 hover:border-elite-primary'}`}
                        >
                            {cov.icon}
                        </motion.button>
                    );
                })}

                {/* Connecting Lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none -z-10 overflow-visible">
                    {coverages.map((cov, index) => {
                        const angle = (index / coverages.length) * 2 * Math.PI - (Math.PI / 2);
                        const radius = 100;
                        const x = 128 + Math.cos(angle) * radius; // Center is 128 (w/2)
                        const y = 128 + Math.sin(angle) * radius;
                        const isActive = activeCoverages.includes(cov.id);

                        return (
                            <motion.line
                                key={`line-${cov.id}`}
                                x1="128" y1="128" x2={x} y2={y}
                                stroke={isActive ? "#047857" : "#e5e7eb"}
                                strokeWidth={isActive ? 2 : 1}
                                strokeDasharray="4 4"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: 1 }}
                            />
                        )
                    })}
                </svg>
            </div>

            <div className="mt-8 w-full">
                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
                    <span>Nivel de Protección</span>
                    <span>{Math.round(score)}%</span>
                </div>
                <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-elite-primary to-emerald-300"
                        initial={{ width: 0 }}
                        animate={{ width: `${score}%` }}
                        transition={{ type: "spring", stiffness: 50 }}
                    />
                </div>
            </div>
        </div>
    );
};

// --- REALISTIC AI CLAIM ANALYZER ---
export const TransformerDecoderDiagram: React.FC = () => {
    const [scanState, setScanState] = useState<'scanning' | 'analyzing' | 'complete'>('scanning');

    useEffect(() => {
        const cycle = () => {
            setScanState('scanning');
            setTimeout(() => setScanState('analyzing'), 2000);
            setTimeout(() => setScanState('complete'), 4500);
            setTimeout(() => setScanState('scanning'), 8000);
        };
        cycle();
        const interval = setInterval(cycle, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-8 w-full my-4 sm:my-8">

            {/* Left: The Visual Scanner */}
            <div className="relative w-full md:w-1/2 h-56 sm:h-72 md:h-80 bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-700">
                {/* Mock Image of a Car Damage */}
                <div className="absolute inset-0 bg-cover bg-center opacity-60" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1598555986561-c852033c4112?q=80&w=2070&auto=format&fit=crop)' }}></div>

                {/* Scanning Overlay */}
                {scanState === 'scanning' && (
                    <motion.div
                        className="absolute inset-0 border-b-2 border-elite-primary bg-gradient-to-b from-elite-primary/0 to-elite-primary/20"
                        initial={{ top: '-100%' }}
                        animate={{ top: '100%' }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                    />
                )}

                {/* Bounding Boxes (Appear in Analyzing) */}
                {scanState !== 'scanning' && (
                    <>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute top-1/4 left-1/4 w-32 h-32 border-2 border-red-500 rounded-lg flex items-start justify-end p-1"
                        >
                            <span className="bg-red-500 text-white text-[10px] font-bold px-1">DAÑO CRÍTICO</span>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 }}
                            className="absolute bottom-1/4 right-1/3 w-20 h-20 border-2 border-yellow-500 rounded-lg flex items-start justify-end p-1"
                        >
                            <span className="bg-yellow-500 text-black text-[10px] font-bold px-1">LEVE</span>
                        </motion.div>
                    </>
                )}

                {/* Status Badge */}
                <div className="absolute top-4 left-4">
                    <div className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                        <Activity size={14} className={scanState === 'scanning' ? "text-elite-primary animate-pulse" : "text-green-400"} />
                        <span className="text-xs font-mono text-white uppercase tracking-wider">
                            {scanState === 'scanning' ? 'ESCANEANDO...' : scanState === 'analyzing' ? 'PROCESANDO IA' : 'APROBADO'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Right: The Data Stream */}
            <div className="w-full md:w-1/2 flex flex-col gap-4">
                <h3 className="font-serif text-2xl text-white mb-2">Elite Vision™</h3>
                <div className="space-y-3">
                    <AnimatePresence mode="wait">
                        {scanState === 'scanning' ? (
                            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4">
                                <div className="p-2 bg-slate-800 rounded-lg"><Scan size={20} className="text-elite-primary" /></div>
                                <div>
                                    <p className="text-white text-sm font-bold">Adquisición de Imagen</p>
                                    <p className="text-slate-400 text-xs">Mapeando geometría 3D del impacto...</p>
                                </div>
                            </motion.div>
                        ) : scanState === 'analyzing' ? (
                            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4">
                                <div className="p-2 bg-slate-800 rounded-lg"><Zap size={20} className="text-blue-400" /></div>
                                <div>
                                    <p className="text-white text-sm font-bold">Estimación Predictiva</p>
                                    <p className="text-slate-400 text-xs">Cruzando datos con mercado local...</p>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl flex items-center gap-4">
                                <div className="p-2 bg-green-900/50 rounded-lg"><CheckCircle size={20} className="text-green-400" /></div>
                                <div>
                                    <p className="text-white text-sm font-bold">Pago Autorizado</p>
                                    <p className="text-green-300 text-xs">Transferencia inmediata programada.</p>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Static Specs */}
                    <div className="grid grid-cols-2 gap-3 mt-4">
                        <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                            <p className="text-slate-500 text-[10px] uppercase">Tiempo de Análisis</p>
                            <p className="text-white font-mono text-lg">0.84s</p>
                        </div>
                        <div className="p-3 bg-white/5 rounded-lg border border-white/5">
                            <p className="text-slate-500 text-[10px] uppercase">Precisión</p>
                            <p className="text-white font-mono text-lg">99.2%</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- SAVINGS ESTIMATOR ---
export const PerformanceMetricDiagram: React.FC = () => {
    const [monthlyCost, setMonthlyCost] = useState(50);
    const standardCost = monthlyCost * 1.4; // 40% more expensive elsewhere

    return (
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center p-4 sm:p-6 md:p-8 glass-panel rounded-2xl my-4 sm:my-8 w-full shadow-xl">
            <div className="flex-1 w-full">
                <div className="inline-block px-3 py-1 bg-elite-accent/10 text-elite-accent text-xs font-bold rounded-full mb-4">
                    AHORRO INTELIGENTE
                </div>
                <h3 className="font-serif text-xl sm:text-2xl mb-2 text-elite-dark">Transparencia Total</h3>
                <p className="text-gray-600 text-xs sm:text-sm mb-4 sm:mb-6 leading-relaxed">
                    Ajusta tu prima mensual. Sin comisiones ocultas, sin agentes agresivos. Solo cobertura pura.
                </p>

                <div className="space-y-4">
                    <label className="text-xs font-bold text-gray-400 uppercase">Tu Presupuesto Mensual</label>
                    <input
                        type="range"
                        min="20"
                        max="200"
                        value={monthlyCost}
                        onChange={(e) => setMonthlyCost(parseInt(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-elite-primary"
                    />
                    <div className="flex justify-between font-serif text-xl text-elite-dark">
                        <span>${monthlyCost}</span>
                        <span>${200}</span>
                    </div>
                </div>
            </div>

            <div className="relative w-full sm:w-64 h-56 sm:h-64 md:h-72 bg-white/50 rounded-xl border border-white/40 p-4 sm:p-6 flex justify-around items-end shadow-inner overflow-visible">
                {/* Traditional Bar */}
                <div className="w-16 flex flex-col justify-end items-center h-full z-10 group relative">
                    <motion.div
                        className="w-full bg-gray-300 rounded-t-lg relative"
                        animate={{ height: `${Math.min(100, (standardCost / 250) * 100)}%` }}
                    >
                        {/* Floating Number */}
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 text-center font-bold text-gray-400 text-sm">
                            ${Math.round(standardCost)}
                        </div>
                    </motion.div>
                    <div className="mt-2 text-xs font-bold text-gray-400">Otros</div>
                </div>

                {/* Elite Bar */}
                <div className="w-16 flex flex-col justify-end items-center h-full z-10 relative">
                    <motion.div
                        className="w-full bg-elite-primary rounded-t-lg relative shadow-[0_0_20px_rgba(4,120,87,0.4)]"
                        animate={{ height: `${Math.min(100, (monthlyCost / 250) * 100)}%` }}
                    >
                        {/* Floating Number */}
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 text-center">
                            <div className="font-bold text-elite-dark text-xl bg-white/90 backdrop-blur-md px-2 py-1 rounded shadow-lg border border-elite-primary/20">
                                ${monthlyCost}
                            </div>
                        </div>

                        {/* Shimmer */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-t-lg"></div>
                    </motion.div>
                    <div className="mt-2 text-xs font-bold text-elite-primary">Elite</div>
                </div>
            </div>
        </div>
    )
}