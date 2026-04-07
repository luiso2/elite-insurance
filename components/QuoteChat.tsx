import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User, Shield, Car, Home, Heart, Briefcase, Globe, CheckCircle, Phone, Mail, UserCircle } from 'lucide-react';

interface Message {
    id: string;
    sender: 'ai' | 'user';
    text: string;
    widget?: React.ReactNode;
}

interface QuoteChatModalProps {
    isOpen: boolean;
    onClose: () => void;
    preselectedType?: string;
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

export const QuoteChatModal: React.FC<QuoteChatModalProps> = ({ isOpen, onClose, preselectedType }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [typing, setTyping] = useState(false);
    const [currentStep, setCurrentStep] = useState<Step>('tipo');
    const [leadData, setLeadData] = useState({ name: '', email: '', phone: '', insuranceType: '', message: '' });
    const [submitting, setSubmitting] = useState(false);
    const [initialized, setInitialized] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen && !initialized) {
            setInitialized(true);

            if (preselectedType) {
                // Skip type selection — go directly to name
                setLeadData(prev => ({ ...prev, insuranceType: preselectedType }));
                setCurrentStep('nombre');
                setTyping(true);
                setTimeout(() => {
                    addAiMessage(
                        `¡Hola! Veo que te interesa un seguro de ${preselectedType}. Para preparar tu cotización, ¿cuál es tu nombre completo?`,
                        <NameInput onSubmit={handleNameSubmit} />
                    );
                    setTyping(false);
                }, 600);
            } else {
                // Normal flow — ask for type
                setTyping(true);
                setTimeout(() => {
                    addAiMessage(
                        '¡Hola! Estoy aquí para ayudarte a encontrar la protección perfecta.',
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
                    `Gracias, ${finalData.name.split(' ')[0]}. Hemos recibido tu información. Te contactaremos pronto al ${finalData.phone}. Si necesitas atención inmediata, llama al (786) 817-2907.`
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
        setInitialized(false);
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
                        <div className="bg-white px-5 py-4 relative border-b border-slate-100">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <img src="/assets/images/icg-logo.jpg" alt="Insurance Connection Group" className="h-10 sm:h-11 w-auto mix-blend-multiply" />
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                        <span className="text-[10px] text-slate-400 font-medium">En línea</span>
                                    </div>
                                </div>
                                <button onClick={handleReset} className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-all" aria-label="Cerrar chat">
                                    <X size={20} />
                                </button>
                            </div>
                            {/* Progress bar */}
                            <div className="mt-3 h-1 bg-slate-100 rounded-full overflow-hidden">
                                <motion.div
                                    className="h-full bg-gradient-to-r from-elite-primary to-elite-accent rounded-full"
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progress}%` }}
                                    transition={{ duration: 0.5, ease: "easeOut" }}
                                />
                            </div>
                            <div className="flex justify-between mt-1.5">
                                {['Tipo', 'Nombre', 'Contacto', 'Detalles', 'Listo'].map((label, i) => (
                                    <span key={label} className={`text-[9px] uppercase tracking-wider font-bold transition-colors ${i <= stepIndex ? 'text-elite-primary' : 'text-slate-200'}`}>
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
                        <div className="bg-white px-4 py-2.5 border-t border-slate-100 flex items-center justify-between">
                            <p className="text-[10px] text-slate-300">
                                {submitting ? 'Enviando...' : '(786) 817-2907'}
                            </p>
                            <a href="https://merktop.com/" target="_blank" rel="noopener noreferrer" className="text-[10px] font-bold tracking-wider text-slate-300 hover:text-elite-primary transition-colors flex items-center gap-1">
                                Powered by <span className="text-elite-primary">Merktop</span>
                            </a>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

// ─── PREMIUM WIDGET COMPONENTS ────────────────

const InsuranceSelector = ({ onSelect }: { onSelect: (type: string) => void }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 sm:grid-cols-3 gap-2"
    >
        {insuranceTypes.map((type, i) => (
            <motion.button
                key={type.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelect(type.label)}
                className="flex flex-col items-center gap-2.5 p-3.5 bg-white rounded-2xl border border-slate-100 hover:border-elite-primary/40 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-elite-primary/0 to-elite-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${type.color} flex items-center justify-center text-white shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-110 relative z-10`}>
                    <type.icon size={20} />
                </div>
                <span className="text-[11px] font-semibold text-slate-500 group-hover:text-elite-dark transition-colors relative z-10">{type.label}</span>
            </motion.button>
        ))}
    </motion.div>
);

const NameInput = ({ onSubmit }: { onSubmit: (name: string) => void }) => {
    const [value, setValue] = useState('');
    const [focused, setFocused] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => { inputRef.current?.focus(); }, []);

    const handleSubmit = () => {
        if (value.trim().length >= 2) onSubmit(value.trim());
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden transition-all duration-300 ${focused ? 'border-elite-primary/40 shadow-md shadow-elite-primary/5' : 'border-slate-100'}`}
        >
            <div className="flex items-center gap-3 p-3.5">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${focused ? 'bg-elite-primary text-white' : 'bg-elite-primary/10 text-elite-primary'}`}>
                    <UserCircle size={20} />
                </div>
                <input
                    ref={inputRef}
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="Tu nombre completo"
                    className="flex-1 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300 font-medium"
                />
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleSubmit}
                    disabled={value.trim().length < 2}
                    className="w-10 h-10 rounded-xl bg-elite-primary text-white flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                >
                    <Send size={16} />
                </motion.button>
            </div>
        </motion.div>
    );
};

const ContactInput = ({ onSubmit }: { onSubmit: (email: string, phone: string) => void }) => {
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [focusedField, setFocusedField] = useState<string | null>(null);
    const emailRef = useRef<HTMLInputElement>(null);

    useEffect(() => { emailRef.current?.focus(); }, []);

    const isValid = email.includes('@') && email.includes('.') && phone.replace(/\D/g, '').length >= 10;

    const handleSubmit = () => {
        if (isValid) onSubmit(email.trim(), phone.trim());
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border-2 border-slate-100 shadow-sm overflow-hidden"
        >
            <div className={`flex items-center gap-3 p-3.5 border-b transition-colors duration-300 ${focusedField === 'email' ? 'border-elite-primary/20 bg-blue-50/30' : 'border-slate-50'}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${focusedField === 'email' ? 'bg-blue-500 text-white shadow-sm' : 'bg-blue-50 text-blue-400'}`}>
                    <Mail size={18} />
                </div>
                <input
                    ref={emailRef}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="tu@email.com"
                    className="flex-1 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300 font-medium"
                />
                {email.includes('@') && <CheckCircle size={16} className="text-green-400 shrink-0" />}
            </div>
            <div className={`flex items-center gap-3 p-3.5 transition-colors duration-300 ${focusedField === 'phone' ? 'bg-green-50/30' : ''}`}>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${focusedField === 'phone' ? 'bg-green-500 text-white shadow-sm' : 'bg-green-50 text-green-400'}`}>
                    <Phone size={18} />
                </div>
                <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="(305) 000-0000"
                    className="flex-1 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300 font-medium"
                />
                <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={handleSubmit}
                    disabled={!isValid}
                    className="w-10 h-10 rounded-xl bg-elite-primary text-white flex items-center justify-center disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-sm hover:shadow-md"
                >
                    <Send size={16} />
                </motion.button>
            </div>
        </motion.div>
    );
};

const MessageInput = ({ onSubmit }: { onSubmit: (msg: string) => void }) => {
    const [value, setValue] = useState('');

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border-2 border-slate-100 shadow-sm overflow-hidden"
        >
            <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Describe tu situación brevemente (opcional)..."
                rows={2}
                className="w-full p-4 text-sm bg-transparent outline-none text-slate-700 placeholder:text-slate-300 resize-none font-medium"
            />
            <div className="flex gap-2.5 p-3.5 pt-0">
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSubmit('')}
                    className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wider border-2 border-slate-200 text-slate-400 rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-all"
                >
                    Omitir
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onSubmit(value.trim())}
                    className="flex-1 py-2.5 text-xs font-bold uppercase tracking-wider bg-elite-primary text-white rounded-xl hover:bg-emerald-800 transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2"
                >
                    <Send size={13} /> Enviar
                </motion.button>
            </div>
        </motion.div>
    );
};

const SuccessCard = () => (
    <motion.div
        initial={{ opacity: 0, scale: 0.85, filter: 'blur(8px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="bg-gradient-to-br from-elite-primary via-emerald-600 to-emerald-700 rounded-2xl p-6 text-white text-center shadow-xl relative overflow-hidden"
    >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_60%)]"></div>
        <div className="relative z-10">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/20"
            >
                <CheckCircle size={32} className="text-white" />
            </motion.div>
            <h4 className="font-bold text-lg mb-2">¡Solicitud Recibida!</h4>
            <p className="text-sm text-white/80 leading-relaxed">
                Un agente te contactará en las próximas horas. Para atención inmediata llama al <strong>(786) 817-2907</strong>.
            </p>
        </div>
    </motion.div>
);
