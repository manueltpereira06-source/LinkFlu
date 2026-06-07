import { useState } from 'react';
import { Target, ShieldAlert, FileEdit, LineChart, Sparkles, HelpCircle, Check, Award, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Solution() {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const features = [
    {
      id: 'matching',
      icon: <Target className="w-6 h-6 text-indigo-600" />,
      title: 'Matching inteligente',
      description: 'Algoritmo que conecta a cada marca con los influencers más afines según nicho, audiencia, engagement real y presupuesto.',
      microDemo: (
        <div className="bg-slate-900 text-slate-100 p-4 rounded-xl text-left font-mono text-[11px] leading-tight mt-4 space-y-2 border border-slate-700/50">
          <div className="text-indigo-400 font-bold">// LinkInflu Algo v2.1</div>
          <div className="flex justify-between">
            <span>Query: "Nicho: Gastro"</span>
            <span className="text-green-400">SUCCESS</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
            <div className="bg-indigo-500 h-full w-[96%]" />
          </div>
          <div className="flex justify-between text-[10px] text-slate-400">
            <span>Afinidad de Audiencia</span>
            <span className="text-indigo-300 font-bold">96% Match</span>
          </div>
        </div>
      )
    },
    {
      id: 'verificados',
      icon: <Award className="w-6 h-6 text-purple-600" />,
      title: 'Perfiles verificados',
      description: 'Cada influencer cuenta con métricas auditadas como alcance, engagement y demografía de seguidores, reduciendo el fraude.',
      microDemo: (
        <div className="bg-white border border-slate-200 p-4 rounded-xl text-left mt-4 text-xs space-y-2">
          <div className="font-bold text-slate-800 flex items-center justify-between">
            <span>Calidad de Audiencia</span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-1.5 py-0.5 rounded">Auditado</span>
          </div>
          <div className="space-y-1.5">
            <div>
              <div className="flex justify-between font-mono text-[10px] text-slate-500 mb-0.5">
                <span>Seguidores Reales</span>
                <span className="font-bold text-slate-700">93.8%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full w-[94%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between font-mono text-[10px] text-slate-500 mb-0.5">
                <span>Cuentas Inactivas</span>
                <span className="font-bold text-slate-700">6.2%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5">
                <div className="bg-rose-400 h-full w-[6%]" />
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'gestion',
      icon: <FileEdit className="w-6 h-6 text-blue-600" />,
      title: 'Gestión de campañas',
      description: 'La plataforma centraliza briefs, contratos, aprobación de contenido, entregas y pagos en un solo lugar.',
      microDemo: (
        <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl text-left mt-4 text-xs space-y-1.5">
          <div className="font-medium text-[10px] text-slate-400 uppercase font-sans tracking-wider">Estado de Campaña</div>
          <div className="flex items-center justify-between bg-white border border-slate-100 p-1.5 rounded-lg">
            <span className="font-semibold text-slate-700">1. Briefing</span>
            <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
              <Check className="w-3.5 h-3.5" /> Listado
            </span>
          </div>
          <div className="flex items-center justify-between bg-white border border-slate-100 p-1.5 rounded-lg">
            <span className="font-semibold text-slate-700">2. Aprobación</span>
            <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
              <Check className="w-3.5 h-3.5" /> Realizado
            </span>
          </div>
          <div className="flex items-center justify-between bg-indigo-50 border border-indigo-100 p-1.5 rounded-lg">
            <span className="font-bold text-indigo-800">3. Pagos de campaña</span>
            <span className="text-[10px] font-bold text-indigo-700 animate-pulse">Procesando...</span>
          </div>
        </div>
      )
    },
    {
      id: 'performance',
      icon: <LineChart className="w-6 h-6 text-teal-600" />,
      title: 'Reportes de performance',
      description: 'Las marcas pueden medir resultados en tiempo real: impresiones, clics, conversiones y rendimiento general de la campaña.',
      microDemo: (
        <div className="bg-gradient-to-tr from-slate-900 to-slate-800 text-slate-200 p-4 rounded-xl text-left mt-4 space-y-2 border border-slate-700/40">
          <div className="flex justify-between items-center pb-1 border-b border-slate-700/40">
            <span className="text-[10px] font-bold uppercase text-slate-400">Resultados En Vivo</span>
            <span className="text-[9px] text-teal-400 bg-teal-500/10 px-1.5 py-0.5 rounded font-mono">ROI 3.8x</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-center pt-1">
            <div className="bg-slate-800/60 p-1.5 rounded border border-slate-700/20">
              <span className="text-[9px] text-slate-400 block">Impresiones</span>
              <span className="text-xs font-bold text-white font-mono">145.2K</span>
            </div>
            <div className="bg-slate-800/60 p-1.5 rounded border border-slate-700/20">
              <span className="text-[9px] text-slate-400 block">Conversión</span>
              <span className="text-xs font-bold text-emerald-400 font-mono">+12.4%</span>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <section
      id="solucion"
      className="py-16 md:py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider font-sans">Nuestra Solución</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 leading-tight">
            Gestión inteligente de campañas <span className="gradient-text">de inicio a fin</span>
          </h2>
          <p className="font-sans text-slate-500 mt-4 text-base sm:text-lg">
            LinkInflu funciona como un intermediario tecnológico inteligente entre marcas e influencers, automatizando y profesionalizando todo el proceso de una campaña para garantizar transacciones justas y eficientes.
          </p>
        </div>

        {/* Feature Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {features.map((feat) => (
            <motion.div
              key={feat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4 }}
              onClick={() => setActiveTab(activeTab === feat.id ? null : feat.id)}
              className={`p-6 rounded-3xl border text-left bg-white transition-all cursor-pointer flex flex-col justify-between ${
                activeTab === feat.id
                  ? 'border-indigo-500 shadow-xl shadow-indigo-50/50 ring-1 ring-indigo-500/10'
                  : 'border-slate-100 hover:border-slate-200 hover:shadow-lg hover:shadow-slate-100'
              }`}
            >
              <div>
                <div className="h-12 w-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 border border-slate-100">
                  {feat.icon}
                </div>
                <h3 className="font-display font-extrabold text-lg text-slate-950 mb-2">
                  {feat.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                  {feat.description}
                </p>
              </div>

              {/* Dynamic Interactive Demo Inside Card */}
              <div className="pt-2">
                {feat.microDemo}
              </div>

              <div className="text-[10px] text-slate-400 font-mono mt-4 text-center">
                📊 Métrica simulada interactiva
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
