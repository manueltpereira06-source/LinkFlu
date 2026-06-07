import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface CierreCTAProps {
  onSelectRole: (role: 'brand' | 'influencer') => void;
}

export default function CierreCTA({ onSelectRole }: CierreCTAProps) {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-6"
        >
          <div className="inline-flex items-center space-x-1.5 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-semibold text-indigo-200 uppercase tracking-wider border border-white/5 mx-auto">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
            <span>Sumate hoy al ecosistema LinkInflu</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl leading-tight">
            Llevá tus campañas de <span className="gradient-text">influencer marketing</span> al siguiente nivel
          </h2>

          <p className="font-sans text-slate-300 text-base sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
            LinkInflu conecta marcas e influencers con datos reales, procesos simples y resultados medibles.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
            <button
              id="cta-brand-action"
              onClick={() => onSelectRole('brand')}
              className="w-full sm:w-auto px-8 py-3.5 bg-white text-slate-900 font-bold rounded-full hover:bg-slate-100 transition duration-200 cursor-pointer flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>Registrar mi marca</span>
              <ArrowRight className="w-4 h-4 text-slate-900" />
            </button>
            <button
              id="cta-influencer-action"
              onClick={() => onSelectRole('influencer')}
              className="w-full sm:w-auto px-8 py-3.5 btn-primary text-white font-bold rounded-full transition duration-200 cursor-pointer flex items-center justify-center space-x-2 shadow-lg shadow-indigo-150"
            >
              <span>Unirme como influencer</span>
              <Sparkles className="w-4 h-4 text-indigo-300" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
