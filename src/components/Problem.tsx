import { AlertCircle, AlertTriangle, ShieldCheck, MailQuestion, Clock, BarChart3, MessagesSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function Problem() {
  return (
    <section
      id="problema"
      className="py-16 md:py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider font-sans">El Desafío Actual</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 leading-tight">
            El influencer marketing crece, pero aún funciona de <span className="gradient-text">forma desordenada</span>
          </h2>
          <p className="font-sans text-slate-500 mt-4 text-base sm:text-lg">
            Las interacciones comerciales entre creadores de contenido y marcas suelen realizarse de manera manual, informal y sin datos confiables que respalden las decisiones.
          </p>
        </div>

        {/* Dual Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          
          {/* Card 1: Influencers */}
          <motion.div
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="group block bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 hover:bg-slate-100/50 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative"
          >
            <div className="absolute top-6 right-6 text-slate-300 group-hover:text-amber-500/30 transition-colors">
              <MessagesSquare className="w-12 h-12 stroke-[1.5]" />
            </div>

            <div className="bg-amber-50 border border-amber-100/80 text-amber-700 font-bold px-3 py-1 rounded-full text-xs inline-block mb-4">
              Para Creadores e Influencers
            </div>
            
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mb-3">La informalidad frena tu talento</h3>
            
            <ul className="space-y-4 pt-2">
              <li className="flex items-start">
                <span className="flex-shrink-0 bg-amber-100 text-amber-800 rounded-lg p-1 mr-3 mt-0.5">
                  <MailQuestion className="w-4 h-4" />
                </span>
                <span className="text-sm sm:text-base text-slate-600 leading-normal">
                  Recibís propuestas perdidas en incontables mensajes informales o DMs de redes.
                </span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 bg-amber-100 text-amber-800 rounded-lg p-1 mr-3 mt-0.5">
                  <AlertCircle className="w-4 h-4" />
                </span>
                <span className="text-sm sm:text-base text-slate-600 leading-normal">
                  No siempre sabés cuánto cobrar por tu alcance y el valor real de tu comunidad.
                </span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 bg-amber-100 text-amber-800 rounded-lg p-1 mr-3 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <span className="text-sm sm:text-base text-slate-600 leading-normal">
                  No tenés una estructura formal o una herramienta ágil para cotizar y negociar con marcas.
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Card 2: Marcas */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="group block bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 hover:bg-slate-100/50 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 relative"
          >
            <div className="absolute top-6 right-6 text-slate-300 group-hover:text-red-500/30 transition-colors">
              <BarChart3 className="w-12 h-12 stroke-[1.5]" />
            </div>

            <div className="bg-red-50 border border-red-100/80 text-red-700 font-bold px-3 py-1 rounded-full text-xs inline-block mb-4">
              Para Marcas y Emprendimientos
            </div>

            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 mb-3">Búsquedas ciegas y falta de control</h3>

            <ul className="space-y-4 pt-2">
              <li className="flex items-start">
                <span className="flex-shrink-0 bg-red-100 text-red-800 rounded-lg p-1 mr-3 mt-0.5">
                  <Clock className="w-4 h-4" />
                </span>
                <span className="text-sm sm:text-base text-slate-600 leading-normal">
                  La búsqueda manual de influencers de forma artesanal insume decenas de horas valiosas.
                </span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 bg-red-100 text-red-800 rounded-lg p-1 mr-3 mt-0.5">
                  <AlertCircle className="w-4 h-4" />
                </span>
                <span className="text-sm sm:text-base text-slate-600 leading-normal">
                  Resulta casi imposible auditar si las cuentas tienen seguidores reales o inflados artificialmente.
                </span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 bg-red-100 text-red-800 rounded-lg p-1 mr-3 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <span className="text-sm sm:text-base text-slate-600 leading-normal">
                  No se puede medir el retorno de inversión (ROI) con reportes consolidados unificados.
                </span>
              </li>
            </ul>
          </motion.div>

        </div>

        {/* Conclusion block requested by user */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mt-12 bg-gradient-to-r from-blue-500/8 to-indigo-500/8 border border-indigo-100/60 rounded-2xl p-6 text-center shadow-sm"
        >
          <div className="inline-flex items-center space-x-2 text-indigo-800 font-extrabold text-base sm:text-lg">
            <ShieldCheck className="w-5 h-5 text-indigo-500" />
            <span>LinkInflu ordena este proceso y lo convierte en una experiencia profesional para ambas partes.</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
