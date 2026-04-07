import { motion } from 'framer-motion';

export const TrustBanner = () => (
    <section className="py-8 md:py-12 border-b border-slate-200 bg-white">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="container mx-auto px-4 sm:px-6 text-center"
        >
            <p className="text-[9px] sm:text-[10px] font-bold tracking-[0.3em] text-slate-400 uppercase mb-5 sm:mb-8">Nuestros socios de confianza</p>
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 md:gap-12 lg:gap-16">
                {[
                    "GEICO", "Progressive", "Allstate", "State Farm", "Liberty Mutual", "Nationwide"
                ].map((name) => (
                    <span
                        key={name}
                        className="font-sans text-sm sm:text-lg md:text-xl lg:text-2xl font-bold text-slate-300 hover:text-elite-primary transition-colors duration-500 cursor-default tracking-tight select-none"
                    >
                        {name}
                    </span>
                ))}
            </div>
        </motion.div>
    </section>
);
