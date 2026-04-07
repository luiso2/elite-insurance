import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface AgentCardProps {
    name: string;
    role: string;
    img: string;
    delay: string;
}

export const AgentCard = ({ name, role, img, delay }: AgentCardProps) => {
    const delayNum = parseFloat(delay.replace('s', '')) || 0;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: delayNum }}
            className="flex flex-col group items-center p-4 sm:p-6 glass-panel rounded-2xl hover:bg-white/40 transition-all duration-300 w-full max-w-[280px] sm:max-w-sm hover:-translate-y-2 hover:scale-105 hover:shadow-2xl cursor-pointer"
        >
            <div className="w-full aspect-[3/4] rounded-xl bg-gray-200 mb-4 sm:mb-6 overflow-hidden border border-elite-primary/20 shadow-md group-hover:shadow-lg transition-all">
                <img src={img} alt={name} loading="lazy" className="w-full h-full object-cover object-top opacity-95 group-hover:opacity-100 transition-opacity duration-500 transform group-hover:scale-105" />
            </div>
            <h3 className="font-serif text-xl sm:text-2xl text-elite-dark text-center mb-1">{name}</h3>
            <p className="text-[10px] sm:text-xs text-elite-accent font-bold uppercase tracking-widest text-center mb-3 sm:mb-4">{role}</p>
            <div className="flex gap-1 mb-2">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} className="fill-elite-primary text-elite-primary" />)}
            </div>
        </motion.div>
    );
};
