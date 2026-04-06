import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User, ChevronRight, Shield, Car, Home, Heart, Briefcase, Globe, Anchor } from 'lucide-react';

interface Message {
    id: string;
    sender: 'ai' | 'user';
    text: string;
    widget?: React.ReactNode;
}

interface QuoteChatModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface LeadData {
    type?: string;
    details?: any;
    contact?: {
        name?: string;
        phone?: string;
        email?: string;
        address?: string;
    };
    notes?: string;
}

export const QuoteChatModal: React.FC<QuoteChatModalProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [typing, setTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [leadData, setLeadData] = useState<LeadData>({ details: {} });
    const [_step, _setStep] = useState<string>('init');

    // Initial Greeting
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setTyping(true);
            setTimeout(() => {
                addMessage('ai', 'Hola, soy Elite AI. Estoy aquí para diseñar tu protección ideal. Para empezar, ¿qué tipo de cobertura estás buscando hoy?',
                    <InsuranceTypeSelector onSelect={handleTypeSelect} />
                );
                setTyping(false);
            }, 1000);
        }
    }, [isOpen]);

    // Auto-scroll
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing]);

    const addMessage = (sender: 'ai' | 'user', text: string, widget?: React.ReactNode) => {
        setMessages(prev => [...prev, { id: Date.now().toString(), sender, text, widget }]);
    };

    const handleTypeSelect = (type: string) => {
        setLeadData(prev => ({ ...prev, type }));
        addMessage('user', type);
        setTyping(true);
        setTimeout(() => triggerNextStep(type, 'details_1'), 1000);
    };

    const triggerNextStep = (type: string, nextStep: string) => {
        let responseText = '';
        let nextWidget = null;

        switch (type) {
            case 'Auto':
                if (nextStep === 'details_1') {
                    responseText = 'Excelente elección. Para optimizar tu cotización, necesito saber el modelo y año de tu vehículo.';
                    nextWidget = <InputWidget placeholder="Ej: Toyota Corolla 2024" btnText="Confirmar Vehículo" onConfirm={(val) => handleDataInput('vehicle', val, type, 'details_2')} />;
                } else if (nextStep === 'details_2') {
                    responseText = 'Entendido. ¿Cuál es la edad del conductor principal?';
                    nextWidget = <InputWidget placeholder="Ej: 35" btnText="Confirmar Edad" onConfirm={(val) => handleDataInput('age', val, type, 'contact_name')} />;
                }
                break;
            case 'Hogar':
                if (nextStep === 'details_1') {
                    responseText = 'Tu hogar es tu santuario. ¿En qué código postal se encuentra la propiedad?';
                    nextWidget = <InputWidget placeholder="Ej: 33139" btnText="Verificar Zona" onConfirm={(val) => handleDataInput('zip', val, type, 'details_2')} />;
                } else if (nextStep === 'details_2') {
                    responseText = 'Perfecto. ¿Cuál es el valor estimado de la propiedad?';
                    nextWidget = <RangeSlider min={100000} max={2000000} step={50000} format={(v: number) => `$${v.toLocaleString()}`} onConfirm={(val: number) => handleDataInput('value', val, type, 'contact_name')} />;
                }
                break;
            case 'Vida':
                if (nextStep === 'details_1') {
                    responseText = 'Cuidar de los tuyos es prioridad. ¿Cuál es el monto de cobertura que buscas?';
                    nextWidget = <RangeSlider min={50000} max={1000000} step={10000} format={(v: number) => `$${v.toLocaleString()}`} onConfirm={(val: number) => handleDataInput('coverage', val, type, 'details_2')} />;
                } else if (nextStep === 'details_2') {
                    responseText = 'Bien. ¿Fumas o utilizas productos de nicotina?';
                    nextWidget = <YesNoWidget onSelect={(val) => handleDataInput('smoker', val, type, 'contact_name')} />;
                }
                break;
            case 'Salud':
                if (nextStep === 'details_1') {
                    responseText = 'Tu salud es lo primero. ¿Cuál es tu edad?';
                    nextWidget = <InputWidget placeholder="Ej: 30" btnText="Confirmar Edad" onConfirm={(val) => handleDataInput('age', val, type, 'details_2')} />;
                } else if (nextStep === 'details_2') {
                    responseText = '¿Tienes alguna condición médica preexistente importante?';
                    nextWidget = <YesNoWidget onSelect={(val) => handleDataInput('preexisting', val, type, 'contact_name')} />;
                }
                break;
            case 'Commercial':
            case 'Worker Comp':
                if (nextStep === 'details_1') {
                    responseText = 'Para proteger tu negocio, indícame el nombre de la empresa e industria.';
                    nextWidget = <InputWidget placeholder="Ej: Tech Solutions - Software" btnText="Continuar" onConfirm={(val) => handleDataInput('business_info', val, type, 'details_2')} />;
                } else if (nextStep === 'details_2') {
                    responseText = '¿Cuántos empleados a tiempo completo tienes actualmente?';
                    nextWidget = <InputWidget placeholder="Ej: 10" btnText="Confirmar Empleados" onConfirm={(val) => handleDataInput('employees', val, type, 'contact_name')} />;
                }
                break;
            case 'Boat':
                if (nextStep === 'details_1') {
                    responseText = 'Naveguemos seguros. ¿Cuál es el tipo de embarcación y su eslora (pies)?';
                    nextWidget = <InputWidget placeholder="Ej: Yate, 45 pies" btnText="Continuar" onConfirm={(val) => handleDataInput('boat_info', val, type, 'details_2')} />;
                } else if (nextStep === 'details_2') {
                    responseText = '¿En qué año fue construida la embarcación?';
                    nextWidget = <InputWidget placeholder="Ej: 2020" btnText="Confirmar Año" onConfirm={(val) => handleDataInput('year', val, type, 'contact_name')} />;
                }
                break;
            case 'Travel':
                if (nextStep === 'details_1') {
                    responseText = 'Explora el mundo sin preocupaciones. ¿A dónde viajas y por cuántos días?';
                    nextWidget = <InputWidget placeholder="Ej: Europa, 15 días" btnText="Continuar" onConfirm={(val) => handleDataInput('trip_info', val, type, 'details_2')} />;
                } else if (nextStep === 'details_2') {
                    responseText = '¿Cuántos viajeros necesitan cobertura?';
                    nextWidget = <InputWidget placeholder="Ej: 2" btnText="Confirmar Viajeros" onConfirm={(val) => handleDataInput('travelers', val, type, 'contact_name')} />;
                }
                break;
            default:
                responseText = 'Cuéntame un poco más sobre lo que necesitas.';
                break;
        }

        // Contact Info Flow
        if (nextStep === 'contact_name') {
            responseText = 'Excelente. Para continuar con tu perfil, ¿cuál es tu nombre completo?';
            nextWidget = <InputWidget placeholder="Ej: Juan Pérez" btnText="Siguiente" onConfirm={(val) => handleDataInput('contact.name', val, type, 'contact_phone')} />;
        }
        else if (nextStep === 'contact_phone') {
            responseText = 'Un gusto. ¿A qué número de teléfono podemos contactarte?';
            nextWidget = <InputWidget placeholder="Ej: (305) 555-0123" btnText="Siguiente" onConfirm={(val) => handleDataInput('contact.phone', val, type, 'contact_email')} />;
        }
        else if (nextStep === 'contact_email') {
            responseText = 'Por último, ¿cuál es tu correo electrónico para enviarte los detalles?';
            nextWidget = <InputWidget placeholder="Ej: juan@ejemplo.com" btnText="Finalizar" onConfirm={(val) => handleDataInput('contact.email', val, type, 'finish')} />;
        }

        if (nextStep === 'finish') {
            generateQuote(type);
            return;
        }

        addMessage('ai', responseText, nextWidget);
        setTyping(false);
    };

    const handleDataInput = (key: string, value: any, type: string, nextStep: string) => {
        addMessage('user', value.toString());

        setLeadData(prev => {
            const newData = { ...prev };
            if (key.startsWith('contact.')) {
                const contactKey = key.split('.')[1];
                newData.contact = { ...newData.contact, [contactKey]: value };
            } else {
                newData.details = { ...newData.details, [key]: value };
            }
            return newData;
        });

        setTyping(true);
        setTimeout(() => triggerNextStep(type, nextStep), 1000);
    };

    const generateQuote = (type: string) => {
        // Simulate logging/saving lead logic
        console.log("LEAD GENERATED:", leadData);
        // In a real app, send `leadData` to backend here.

        setTyping(true);
        setTimeout(() => {
            addMessage('ai', 'Perfecto. Analizando millones de puntos de datos en tiempo real...',
                <div className="p-6 bg-[#6ee7b7]/10 border border-[#6ee7b7]/30 rounded-2xl flex items-center gap-4 text-[#6ee7b7] backdrop-blur-md shadow-[0_0_15px_rgba(110,231,183,0.1)]">
                    <Shield size={24} className="animate-pulse" />
                    <span className="font-light tracking-wide">Análisis de riesgo completado. Generando oferta...</span>
                </div>
            );
            setTyping(false);

            setTimeout(() => {
                setTyping(true);
                setTimeout(() => {
                    addMessage('ai', `He generado opciones exclusivas para tu solicitud de ${type}. Aquí está la más recomendada:`, <QuoteResultCard type={type} />);
                    setTyping(false);
                }, 1500);
            }, 2000);

        }, 1000);
    };


    const handleSend = () => {
        if (!input.trim()) return;
        addMessage('user', input);
        setInput('');
        setTyping(true);
        setTimeout(() => {
            addMessage('ai', 'Entendido. Estoy procesando esa información.', null);
            setTyping(false);
        }, 1000);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-xl"
            >
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="w-full h-full flex flex-col bg-transparent relative overflow-hidden"
                >
                    {/* Background decorations */}
                    <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-elite-primary/20 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
                    {/* Lighter Green Background Blob */}
                    <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#6ee7b7]/20 rounded-full blur-[120px] pointer-events-none"></div>

                    {/* Header */}
                    <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/10 bg-black/60 backdrop-blur-xl z-10">
                        <div className="flex items-center gap-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-elite-primary to-amber-600 flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)]">
                                <Bot size={24} className="text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-serif font-bold text-2xl tracking-wide">Elite AI</h3>
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 bg-[#6ee7b7] rounded-full animate-pulse shadow-[0_0_15px_rgba(110,231,183,1)]"></span>
                                    <span className="text-xs text-[#6ee7b7] uppercase tracking-[0.2em] font-bold drop-shadow-[0_0_5px_rgba(110,231,183,0.8)]">En línea</span>
                                </div>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-3 text-white/50 hover:text-white transition-all rounded-full hover:bg-white/10 hover:rotate-90 duration-300">
                            <X size={28} />
                        </button>
                    </div>

                    {/* Chat Area */}
                    <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 md:p-12 space-y-8 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent z-10">
                        <div className="max-w-4xl mx-auto space-y-8 pb-10">
                            {messages.map(msg => (
                                <motion.div
                                    initial={{ opacity: 0, y: 20, rotateX: 10 }}
                                    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                                    viewport={{ once: true }}
                                    key={msg.id}
                                    className={`flex gap-6 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center shadow-lg ${msg.sender === 'ai' ? 'bg-white/10 text-elite-primary border border-white/20' : 'bg-gradient-to-br from-elite-primary to-amber-500 text-elite-dark'}`}>
                                        {msg.sender === 'ai' ? <Bot size={20} /> : <User size={20} />}
                                    </div>
                                    <div className={`flex flex-col gap-4 max-w-[85%] ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                        <div className={`p-6 rounded-2xl text-base leading-relaxed backdrop-blur-md shadow-2xl ${msg.sender === 'ai'
                                            ? 'bg-black/60 text-slate-100 border border-white/10 rounded-tl-none shadow-[4px_4px_24px_0_rgba(0,0,0,0.25)]'
                                            : 'bg-white/10 text-white font-medium rounded-tr-none border border-white/20 shadow-[4px_4px_24px_0_rgba(212,175,55,0.1)]'
                                            }`}>
                                            {msg.text}
                                        </div>
                                        {
                                            msg.widget && (
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
                                                    animate={{
                                                        opacity: 1,
                                                        scale: 1,
                                                        rotateX: 0,
                                                        y: [0, -8, 0]
                                                    }}
                                                    transition={{
                                                        duration: 0.5, // Entry duration
                                                        y: {
                                                            repeat: Infinity,
                                                            duration: 3,
                                                            ease: "easeInOut"
                                                        }
                                                    }}
                                                    className="w-full mt-4 perspective-1000"
                                                >
                                                    {msg.widget}
                                                </motion.div>
                                            )
                                        }
                                    </div>
                                </motion.div>
                            ))}
                            {typing && (
                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-6">
                                    <div className="w-10 h-10 rounded-full bg-white/10 text-elite-primary border border-white/20 flex-shrink-0 flex items-center justify-center">
                                        <Bot size={20} />
                                    </div>
                                    <div className="bg-black/50 p-6 rounded-2xl rounded-tl-none border border-white/10 flex gap-2 items-center backdrop-blur-md">
                                        <span className="w-2.5 h-2.5 bg-elite-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
                                        <span className="w-2.5 h-2.5 bg-elite-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                                        <span className="w-2.5 h-2.5 bg-elite-primary/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    </div>

                    {/* Input */}
                    <div className="p-6 md:p-8 border-t border-white/10 bg-black/60 backdrop-blur-xl z-20">
                        <div className="max-w-4xl mx-auto flex gap-4 relative">
                            <div className="relative flex-1 group">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Escribe tu mensaje..."
                                    className="w-full pl-8 pr-16 py-5 rounded-2xl bg-black/50 border border-white/10 text-white placeholder:text-slate-400 focus:outline-none focus:border-elite-primary/50 focus:bg-black/60 transition-all shadow-inner text-lg"
                                />
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-elite-primary/20 to-transparent opacity-0 group-focus-within:opacity-100 pointer-events-none transition-opacity duration-500 -z-10 blur-xl"></div>
                            </div>
                            <button
                                onClick={handleSend}
                                className="px-8 py-4 bg-gradient-to-r from-elite-primary to-amber-500 text-elite-dark font-bold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center gap-2"
                            >
                                <span className="hidden md:inline">Enviar</span>
                                <Send size={20} />
                            </button>
                        </div>
                    </div>
                </motion.div>
            </motion.div >
        </AnimatePresence >
    );
};

// --- WIDGETS ---

const InsuranceTypeSelector = ({ onSelect }: { onSelect: (t: string) => void }) => {
    const options = [
        { icon: <Car size={24} />, label: "Auto", desc: "Cobertura total" },
        { icon: <Home size={24} />, label: "Hogar", desc: "Protección integral" },
        { icon: <Briefcase size={24} />, label: "Commercial", desc: "Negocios seguros" },
        { icon: <Shield size={24} />, label: "Worker Comp", desc: "Protección laboral" },
        { icon: <Heart size={24} />, label: "Salud", desc: "Bienestar premium" },
        { icon: <Shield size={24} />, label: "Vida", desc: "Seguridad familiar" }, // Using Shield for Life as requested/implied
        { icon: <Anchor size={24} />, label: "Boat", desc: "Navegación segura" },
        { icon: <Globe size={24} />, label: "Travel", desc: "Viaja tranquilo" },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full perspective-500 max-h-[60vh] overflow-y-auto pr-2">
            {options.map((opt, i) => (
                <button
                    key={opt.label}
                    onClick={() => onSelect(opt.label)}
                    className="group relative p-6 rounded-2xl bg-black/50 border border-white/10 hover:border-elite-primary/50 text-left flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-elite-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    {/* Animate if Life (Escudo de vida) */}
                    <div className={`bg-white/10 w-12 h-12 rounded-full flex items-center justify-center text-elite-primary group-hover:scale-110 transition-transform duration-300 group-hover:bg-elite-primary group-hover:text-elite-dark shadow-inner ${opt.label === 'Vida' ? 'animate-pulse' : ''}`}>
                        {opt.icon}
                    </div>
                    <div>
                        <div className="font-serif font-bold text-xl text-white mb-1">{opt.label}</div>
                        <div className="text-xs text-slate-400 uppercase tracking-wider group-hover:text-elite-primary/80 transition-colors">{opt.desc}</div>
                    </div>
                </button>
            ))}
        </div>
    );
};

const InputWidget = ({ placeholder, btnText, onConfirm }: { placeholder: string, btnText: string, onConfirm: (val: string) => void }) => {
    const [val, setVal] = useState('');
    return (
        <div className="space-y-4 w-full perspective-500 text-left">
            <input
                type="text"
                placeholder={placeholder}
                value={val}
                onChange={(e) => setVal(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && val && onConfirm(val)}
                className="w-full p-6 bg-black/50 border border-white/20 rounded-2xl text-white outline-none focus:border-elite-primary/70 transition-all backdrop-blur-xl shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] hover:bg-black/60"
            />
            <button
                onClick={() => val && onConfirm(val)}
                className="w-full py-4 bg-gradient-to-r from-elite-primary to-amber-400 text-elite-dark font-bold rounded-2xl hover:scale-[1.02] transition-transform shadow-lg shadow-elite-primary/20"
            >
                {btnText}
            </button>
        </div>
    );
};

const YesNoWidget = ({ onSelect }: { onSelect: (val: string) => void }) => (
    <div className="flex gap-4 w-full">
        <button onClick={() => onSelect("Sí")} className="flex-1 py-4 bg-white/10 border border-white/20 hover:bg-elite-primary hover:text-elite-dark text-white font-bold rounded-2xl transition-all">Sí</button>
        <button onClick={() => onSelect("No")} className="flex-1 py-4 bg-white/10 border border-white/20 hover:bg-elite-primary hover:text-elite-dark text-white font-bold rounded-2xl transition-all">No</button>
    </div>
);

const RangeSlider = ({ min, max, step, format, onConfirm }: any) => {
    const [val, setVal] = useState((min + max) / 2);
    return (
        <div className="p-8 bg-black/50 border border-white/10 rounded-3xl w-full backdrop-blur-xl shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-elite-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-elite-primary/20 transition-colors duration-500"></div>

            <div className="text-center mb-8 relative z-10">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mb-2">Monto Estimado</div>
                <div className="text-4xl md:text-5xl font-serif text-white drop-shadow-lg">{format(val)}</div>
            </div>

            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={val}
                onChange={(e) => setVal(Number(e.target.value))}
                className="w-full h-3 bg-white/10 rounded-full appearance-none cursor-pointer mb-8 accent-elite-primary hover:accent-amber-400 transition-all"
            />

            <button onClick={() => onConfirm(val)} className="w-full py-4 bg-gradient-to-r from-elite-primary to-amber-500 text-elite-dark font-bold text-lg rounded-2xl hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(212,175,55,0.3)] flex items-center justify-center gap-2 relative z-10">
                <span>Confirmar Monto</span>
                <ChevronRight size={20} />
            </button>
        </div>
    );
};

const QuoteResultCard = ({ type }: { type?: string }) => (
    <div className="relative group perspective-1000">
        <div className="absolute inset-0 bg-gradient-to-r from-elite-primary to-amber-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
        <div className="relative bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl transform transition-transform duration-500 group-hover:rotate-x-2">
            <div className="p-8 border-b border-white/10 bg-white/5">
                <div className="flex justify-between items-start mb-4">
                    <span className="px-3 py-1 bg-elite-primary/20 text-elite-primary text-[10px] font-bold uppercase tracking-widest rounded-full border border-elite-primary/20 shadow-[0_0_10px_rgba(212,175,55,0.2)]">Recomendado</span>
                    <Shield size={24} className="text-elite-primary opacity-50" />
                </div>
                <h4 className="font-serif text-3xl text-white mb-2">Elite {type === 'Salud' || type === 'Vida' ? 'Platinum' : 'Gold'} Protection</h4>
                <p className="text-slate-400 text-sm font-light leading-relaxed">Cobertura premium integral con deducible cero y asistencia global prioritaria.</p>
            </div>
            <div className="p-8 bg-black/40 space-y-8">
                <div className="flex justify-between items-end">
                    <div>
                        <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Prima Mensual</p>
                        <div className="flex items-baseline gap-1">
                            <span className="text-5xl font-serif text-white">${type === 'Auto' ? '145' : type === 'Commercial' ? '450' : '210'}</span>
                            <span className="text-xl text-slate-500 font-light">.00</span>
                        </div>
                    </div>
                </div>
                <button className="w-full py-5 bg-gradient-to-r from-elite-primary to-amber-500 text-elite-dark font-bold text-lg rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)] relative overflow-hidden group/btn">
                    <span className="relative z-10">Activar Póliza Ahora</span>
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                </button>
            </div>
        </div>
    </div>
);
