import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User, Shield, Car, Home, Heart, Briefcase, Globe, CheckCircle, Sparkles, Phone, Mail, UserCircle } from 'lucide-react';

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

const insuranceTypes = [
    { id: 'auto', icon: Car, label: 'Auto', color: 'from-blue-500 to-blue-600' },
    { id: 'hogar', icon: Home, label: 'Hogar', color: 'from-amber-500 to-amber-600' },
    { id: 'vida', icon: Heart, label: 'Vida', color: 'from-rose-500 to-rose-600' },
    { id: 'salud', icon: Shield, label: 'Salud', color: 'from-cyan-500 to-cyan-600' },
    { id: 'comercial', icon: Briefcase, label: 'Comercial', color: 'from-purple-500 to-purple-600' },
    { id: 'otro', icon: Globe, label: 'Otro', color: 'from-slate-500 to-slate-600' },
];

const steps = ['tipo', 'nombre', 'contacto', 'mensaje', 'enviado'] as const;
type Step = typeof steps[number];

export const QuoteChatModal: React.FC<QuoteChatModalProps> = ({ isOpen, onClose }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [typing, setTyping] = useState(false);
    const [currentStep, setCurrentStep] = useState<Step>('tipo');
    const [leadData, setLeadData] = useState({ name: '', email: '', phone: '', insuranceType: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && messages.length === 0) {
            setTyping(true);
            setTimeout(() => {
                addAiMessage(
                    '¡Hola! Soy el asistente de Elite Insurance. Estoy aquí para ayudarte a encontrar la protección perfecta.',
                );
                setTimeout(() => {
                    addAiMessage(
                        '¿Qué tipo de seguro te interesa?',
                        <InsuranceSelector onSelect={handleTypeSelect} />
                    );
                    setTyping(false);
                }, 800);
            }, 600);
        }
    }, [isOpen]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, typing]);

    const addAiMessage = (text: string, widget?: React.ReactNode) => {
        setMessages(prev => [...prev, { id: Date.now().toString() + Math.random(), sender: 'ai', text, widget }]);
    };

    const addUserMessage = (text: string) => {
        setMessages(prev => [...prev, { id: Date.now().toString() + Math.random(), sender: 'user', text }]);
    };

    const handleTypeSelect = (type: string) => {
        setLeadData(prev => ({ ...prev, insuranceType: type }));
        addUserMessage(`Seguro de ${type}`);
        setCurrentStep('nombre');
        setTyping(true);
        setTimeout(() => {
            addAiMessage(
                `Excelente elección. Para preparar tu cotización personalizada, necesito algunos datos. ¿Cuál es tu nombre completo?`,
                <NameInput onSubmit={handleNameSubmit} />
            );
            setTyping(false);
        }, 800);
    };

    const handleNameSubmit = (name: string) => {
        setLeadData(prev => ({ ...prev, name }));
        addUserMessage(name);
        setCurrentStep('contacto');
        setTyping(true);
        setTimeout(() => {
            addAiMessage(
                `Mucho gusto, ${name.split(' ')[0]}. Ahora necesito tu información de contacto para enviarte la cotización.`,
                <ContactInput onSubmit={handleContactSubmit} />
            );
            setTyping(false);
        }, 800);
    };

    const handleContactSubmit = (email: string, phone: string) => {
        setLeadData(prev => ({ ...prev, email, phone }));
        addUserMessage(`${email} • ${phone}`);
        setCurrentStep('mensaje');
        setTyping(true);
        setTimeout(() => {
            addAiMessage(
                '¿Hay algo específico que debamos saber? Puedes describir tu situación o simplemente enviar tu solicitud.',
                <MessageInput onSubmit={handleMessageSubmit} />
            );
            setTyping(false);
        }, 600);
    };

    const handleMessageSubmit = async (message: string) => {
        const finalData = { ...leadData, message };
        setLeadData(finalData);
        if (message) addUserMessage(message);
        setCurrentStep('enviado');
        setSubmitting(true);

        try {
            const res = await fetch('/api/leads', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(finalData),
            });

            if (res.ok) {
                setTyping(true);
                setTimeout(() => {
                    addAiMessage(
                        `¡Perfecto, ${finalData.name.split(' ')[0]}! Tu solicitud de seguro de ${finalData.insuranceType} ha sido registrada exitosamente. Uno de nuestros agentes te contactará en las próximas horas al ${finalData.phone}. ¡Gracias por confiar en Elite Insurance!`,
                        <SuccessCard />
                    );
                    setTyping(false);
                    setSubmitting(false);
                }, 1000);
            } else {
                throw new Error('Failed');
            }
        } catch {
            setTyping(true);
            setTimeout(() => {
                addAiMessage(
                    `Gracias, ${finalData.name.split(' ')[0]}. Hemos recibido tu información. Te contactaremos pronto al ${finalData.phone}. Si necesitas atención inmediata, llama al (305) 733-4047.`
                );
                setTyping(false);
                setSubmitting(false);
            }, 800);
        }
    };

    const handleReset = () => {
        setMessages([]);
        setCurrentStep('tipo');
        setLeadData({ name: '', email: '', phone: '', insuranceType: '', message: '' });
        setSubmitting(false);
        onClose();
    };

    const stepIndex = steps.indexOf(currentStep);
    const progress = Math.min(((stepIndex) / (steps.length - 1)) * 100, 100);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleReset}
                        className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 40, scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                        className="fixed bottom-4 right-4 left-4 md:left-auto md:w-[440px] md:bottom-6 md:right-6 z-50 max-h-[85vh] flex flex-col rounded-3xl overflow-hidden shadow-2xl border border-white/20"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-elite-dark to-emerald-900 px-6 py-5 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-elite-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <div className="flex items-center justify-between relative z-10">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-elite-primary/30 flex items-center justify-center backdrop-blur-sm border border-white/10">
                                        <Sparkles size={20} className="text-elite-accent" />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-bold text-sm">Elite Insurance</h3>
                                        <div className="flex items-center gap-1.5">
                                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                                            <span className="text-[10px] text-slate-300">Cotización en línea</span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={handleReset} className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-full transition-all" aria-label="Cerrar chat">
                                    <X size={20} />
                                </button>
                            </div>
                            {/* Progress bar */}
                            <div className="mt-4 h-1 bg-white/10 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-elite-accent to-green-300 rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                />
                            </div>
                            <div className="flex justify-between mt-2">
                                {['Tipo', 'Nombre', 'Contacto', 'Detalles', 'Listo'].map((label, i) => (
                                    <span key={label} className={`text-[9px] uppercase tracking-wider font-bold transition-colors ${i <= stepIndex ? 'text-elite-accent' : 'text-white/20'}`}>
                                        {label}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto bg-[#F8FAFB] p-3 sm:p-4 space-y-3 sm:space-y-4 min-h-[250px] sm:min-h-[300px] max-h-[55vh] sm:max-h-[50vh]">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'ai' ? 'bg-elite-primary text-white' : 'bg-slate-200 text-slate-600'}`}>
                                        {msg.sender === 'ai' ? <Bot size={16} /> : <User size={16} />}
                                    </div>
                                    <div className={`max-w-[85%] ${msg.sender === 'user' ? 'text-right' : ''}`}>
                                        <div className={`inline-block px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.sender === 'ai'
                                            ? 'bg-white text-slate-700 shadow-sm border border-slate-100 rounded-tl-md'
                                            : 'bg-elite-primary text-white rounded-tr-md'
                                            }`}>
                                            {msg.text}
                                        </div>
                                        {msg.widget && (
                                            <div className="mt-3">
                                                {msg.widget}
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ))}

                            {typing && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="flex gap-2.5"
                                >
                                    <div className="w-8 h-8 rounded-full bg-elite-primary text-white flex items-center justify-center">
                                        <Bot size={16} />
                                    </div>
                                    <div className="bg-white px-4 py-3 rounded-2xl rounded-tl-md shadow-sm border border-slate-100">
                                        <div className="flex gap-1.5">
                                            <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                                            <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                                            <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Footer */}
                        <div className="bg-white px-4 py-3 border-t border-slate-100 text-center">
                            <p className="text-[10px] text-slate-400">
                                {submitting ? 'Enviando tu información...' : 'Protegido por Elite Insurance • (305) 733-4047'}
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

// ─── WIDGET COMPONENTS ────────────────────────

const InsuranceSelector = ({ onSelect }: { onSelect: (type: string) => void }) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {insuranceTypes.map((type) => (
            <motion.button
                key={type.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect(type.label)}
                className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl border border-slate-100 hover:border-elite-primary/30 hover:shadow-md transition-all group"
            >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center text-white shadow-sm group-hover:shadow-md transition-shadow`}>
                    <type.icon size={20} />
                </div>
                <span className="text-xs font-bold text-slate-600 group-hover:text-elite-dark">{type.label}</span>
            </motion.button>
        ))}
    </div>
);

const NameInput = ({ onSubmit }: { onSubmit: (name: string) => void }) => {
    const [value, setValue] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => { inputRef.current?.focus(); }, []);

    const handleSubmit = () => {
        if (value.trim().length >= 2) onSubmit(value.trim());
    };

    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-3 p-3">
                <div className="w-9 h-9 rounded-lg bg-elite-primary/10 flex items-center justify-center shrink-0">
                    <UserCircle size={18} className="text-elite-primary" />
                </div>
                <input
                    ref={inputRef}
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    placeholder="Tu nombre completo"
                    className="flex-1 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300"
                />
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleSubmit}
                    disabled={value.trim().length < 2}
                    className="w-9 h-9 rounded-lg bg-elite-primary text-white flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
                >
                    <Send size={16} />
                </motion.button>
            </div>
        </div>
    );
};

const ContactInput = ({ onSubmit }: { onSubmit: (email: string, phone: string) => void }) => {
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const emailRef = useRef<HTMLInputElement>(null);

    useEffect(() => { emailRef.current?.focus(); }, []);

    const isValid = email.includes('@') && email.includes('.') && phone.replace(/\D/g, '').length >= 10;

    const handleSubmit = () => {
        if (isValid) onSubmit(email.trim(), phone.trim());
    };

    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="flex items-center gap-3 p-3 border-b border-slate-50">
                <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-blue-500" />
                </div>
                <input
                    ref={emailRef}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@email.com"
                    className="flex-1 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300"
                />
            </div>
            <div className="flex items-center gap-3 p-3">
                <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-green-500" />
                </div>
                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    placeholder="(305) 000-0000"
                    className="flex-1 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300"
                />
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleSubmit}
                    disabled={!isValid}
                    className="w-9 h-9 rounded-lg bg-elite-primary text-white flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
                >
                    <Send size={16} />
                </motion.button>
            </div>
        </div>
    );
};

const MessageInput = ({ onSubmit }: { onSubmit: (msg: string) => void }) => {
    const [value, setValue] = useState('');

    return (
        <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
            <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Describe tu situación brevemente (opcional)..."
                rows={2}
                className="w-full p-3 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300 resize-none"
            />
            <div className="flex gap-2 p-3 pt-0">
                <button
                    onClick={() => onSubmit('')}
                    className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wider border border-slate-200 text-slate-500 rounded-lg hover:bg-slate-50 transition-colors"
                >
                    Omitir
                </button>
                <button
                    onClick={() => onSubmit(value.trim())}
                    className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wider bg-elite-primary text-white rounded-lg hover:bg-emerald-800 transition-colors flex items-center justify-center gap-2"
                >
                    <Send size={14} /> Enviar
                </button>
            </div>
        </div>
    );
};

const SuccessCard = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-elite-primary to-emerald-700 rounded-xl p-5 text-white text-center shadow-lg"
    >
        <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
            <CheckCircle size={28} className="text-white" />
        </div>
        <h4 className="font-bold text-base mb-1">¡Solicitud Recibida!</h4>
        <p className="text-sm text-white/80 leading-relaxed">
            Un agente te contactará en las próximas horas. Para atención inmediata llama al <strong>(305) 733-4047</strong>.
        </p>
    </motion.div>
);
