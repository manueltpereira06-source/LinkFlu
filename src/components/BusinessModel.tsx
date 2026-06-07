import { useState } from 'react';
import { DollarSign, ShieldAlert, Layers, HeartHandshake, TrendingUp, HelpCircle, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';

export default function BusinessModel() {
  const [budget, setBudget] = useState(1500);

  // Dynamic calculations based on 15% standard commission
  const commission = budget * 0.15;
  const influencerBudget = budget - commission;
  const estimatedClicks = Math.round(budget * 0.35); // simulated click model
  const estimatedReach = Math.round(budget * 18); // simulated standard LATAM CPV algorithm

  return (
    <section
      id="modelo"
      className="py-16 md:py-24 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider font-sans">Sustentabilidad</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-2 leading-tight">
            Modelo de ingresos <span className="gradient-text">transparente</span>
          </h2>
          <p className="font-sans text-slate-500 mt-3 text-sm sm:text-base">
            Diseñamos un modelo de negocio híbrido que garantiza el retorno para las marcas, ingresos justos para los creadores y escalabilidad técnica.
          </p>
        </div>

        {/* 3 Columns explaining the revenue mix requested */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
          
          {/* Stream 1 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4 }}
            className="bg-slate-50 border border-slate-100/80 rounded-3xl p-6 hover:border-indigo-100 hover:shadow-lg transition duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 font-bold text-lg border border-indigo-100">
                15%
              </div>
              <h3 className="font-display font-extrabold text-lg text-slate-900 mb-3">Comisión por Campaña</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                Cobramos un 15% sobre el valor total de cada campaña gestionada dentro de la plataforma. La marca paga de forma segura, guardamos los fondos en custodia y los liberamos al influencer una vez verificado el entregable.
              </p>
            </div>
          </motion.div>

          {/* Stream 2 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="bg-slate-50 border border-slate-100/80 rounded-3xl p-6 hover:border-indigo-100 hover:shadow-lg transition duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-6 border border-orange-100">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-slate-900 mb-3">Suscripción Premium</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                Ofrecemos un plan mensual recurrente para marcas y agencias con necesidades avanzadas. Incluye acceso a analytics en vivo con históricos detallados, segmentación geográfica profunda de audiencias y búsqueda ilimitada.
              </p>
            </div>
          </motion.div>

          {/* Stream 3 */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="bg-slate-50 border border-slate-100/80 rounded-3xl p-6 hover:border-indigo-100 hover:shadow-lg transition duration-200 flex flex-col justify-between"
          >
            <div>
              <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 border border-emerald-100">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-lg text-slate-900 mb-3">Servicios de Consultoría</h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                Brindamos asesoramiento estratégico directo y personalizado para empresas de gran envergadura o corporaciones que requieran diseñar su estrategia de influencer marketing desde cero, optimizando sus presupuestos por canales.
              </p>
            </div>
          </motion.div>

        </div>

        {/* Closing phrase block requested by user */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16 text-slate-800 font-bold bg-slate-50 border border-slate-100 rounded-2xl py-4 px-6 text-sm sm:text-base font-sans"
        >
          💡 "Este modelo permite generar ingresos por campañas desde el inicio y construir ingresos recurrentes a través de suscripciones."
        </motion.div>

        {/* Interactive Budget Calculator widget built for design craft highlights */}
        <div className="max-w-3xl mx-auto bg-slate-950 text-slate-100 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-44 h-44 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-800 pb-4 mb-6 gap-2">
            <div>
              <h4 className="font-display font-extrabold text-lg text-white">Calculadora Interactiva de Presupuesto</h4>
              <p className="text-xs text-slate-400">Proyectá el alcance estimado y las comisiones de tu campaña en Argentina.</p>
            </div>
            <span className="text-xs font-semibold bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full border border-indigo-500/10">15% comisión fija</span>
          </div>

          <div className="space-y-6">
            {/* Range Slider */}
            <div>
              <div className="flex justify-between items-center mb-2 font-mono text-xs">
                <span className="text-slate-400">Monto total de campaña (USD):</span>
                <span className="text-lg font-bold text-indigo-400">${budget.toLocaleString()}</span>
              </div>
              <input
                id="budget-calculator-slider"
                type="range"
                min="200"
                max="10000"
                step="100"
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>$200 USD</span>
                <span>$5,000 USD</span>
                <span>$10,000 USD</span>
              </div>
            </div>

            {/* Split Breakdown with boxes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Pago Neto al Creador (85%)</span>
                <span className="block text-xl font-bold font-mono text-emerald-400 mt-1">${influencerBudget.toLocaleString()}</span>
              </div>
              
              <div className="bg-indigo-950/20 border border-indigo-900/30 rounded-xl p-4">
                <span className="text-[10px] uppercase font-bold text-indigo-300 tracking-wider">Fee LinkInflu (15%)</span>
                <span className="block text-xl font-bold font-mono text-indigo-400 mt-1">${commission.toLocaleString()}</span>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Alcance estimado en AR</span>
                <span className="block text-xl font-bold font-mono text-indigo-100 mt-1">~{estimatedReach.toLocaleString()} <span className="text-[10px] text-slate-400 font-sans font-normal">vistas</span></span>
              </div>
            </div>

            {/* Footer calculations notes */}
            <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-900/40 p-3 rounded-lg border border-slate-800/50">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
              <span>Cálculo adaptado a CPM de micro y macro influencers residiendo en Argentina (Mercado Único).</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
