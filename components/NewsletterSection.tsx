import { Mail } from 'lucide-react';

export const NewsletterSection = () => (
    <section className="py-14 md:py-24 bg-elite-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-elite-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[200px] md:w-[400px] h-[200px] md:h-[400px] bg-elite-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10 text-center">
            <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <span className="text-[10px] font-bold tracking-widest text-white uppercase">Elite Intelligence</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl md:text-5xl text-white mb-4 sm:mb-6">Mantente Fluido</h2>
            <p className="text-slate-300 mb-8 sm:mb-10 max-w-xl mx-auto text-sm sm:text-base md:text-lg font-light">
                Recibe insights financieros, actualizaciones de seguridad y noticias sobre el futuro de la protección directamente en tu bandeja de entrada.
            </p>
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.target as HTMLFormElement;
                    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                    alert(`¡Gracias! Te contactaremos a ${email} pronto.`);
                    form.reset();
                }}
                className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
            >
                <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        name="email"
                        type="email"
                        required
                        placeholder="tu@email.com"
                        className="w-full pl-12 pr-4 sm:pr-6 py-3 sm:py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-slate-500 focus:outline-none focus:border-elite-primary focus:bg-white/15 transition-all backdrop-blur-sm text-sm sm:text-base"
                    />
                </div>
                <button type="submit" className="px-6 sm:px-8 py-3 sm:py-4 bg-elite-primary text-elite-dark font-bold rounded-full hover:bg-white hover:scale-105 transition-all shadow-lg hover:shadow-elite-primary/50 text-sm sm:text-base">
                    Suscribirse
                </button>
            </form>
            <p className="mt-4 sm:mt-6 text-[10px] sm:text-xs text-slate-500">Únete a más de 10,000 miembros premium.</p>
        </div>
    </section>
);
