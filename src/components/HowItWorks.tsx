import { UserPlus, Sparkles, ClipboardCheck, BarChart3, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function HowItWorks() {
  const steps = [
    {
      id: 1,
      icon: <UserPlus className="w-6 h-6" />,
      title: '1. Registro',
      description: 'Marcas e influencers crean su perfil en la plataforma de forma rápida, segura y gratuita.'
    },
    {
      id: 2,
      icon: <ClipboardCheck className="w-6 h-6" />,
      title: '2. Verificación',
      description: 'LinkInflu analiza métricas, estadísticas, engagement y datos relevantes de la audiencia en minutos.'
    },
    {
      id: 3,
      icon: <Sparkles className="w-6 h-6" />,
      title: '3. Matching',
      description: 'El sistema inteligente conecta marcas con creadores compatibles según objetivos y presupuestos.'
    },
    {
      id: 4,
      icon: <BarChart3 className="w-6 h-6" />,
      title: '4. Campaña y resultados',
      description: 'Se gestiona la campaña, aprobaciones de contenido y se entregan reportes de performance detallados.'
    }
  ];

  return (
    <section
      id="como-funciona"
      className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden"
    >
      {/* Background Graphic Lines */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 hidden lg:block -translate-y-1/2 z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider font-sans">El Proceso</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 leading-tight">
            ¿Cómo funciona <span className="gradient-text">LinkInflu</span>?
          </h2>
          <p className="font-sans text-slate-500 mt-3 text-sm sm:text-base">
            Diseñamos un flujo optimizado de 4 pasos simples para profesionalizar el circuito publicitario en redes sociales.
          </p>
        </div>

        {/* Horizontal on Desktop, Vertical on Mobile Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((s, idx) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white border border-slate-100 rounded-3xl p-6 relative shadow-sm hover:shadow-lg transition duration-200 text-left flex flex-col justify-between group h-full z-10"
            >
              {/* Connective arrow indicator inside card on desktop */}
              {idx < steps.length - 1 && (
                <div className="absolute top-1/2 -right-4 -translate-y-1/2 text-slate-300 hidden lg:block group-hover:translate-x-1 transition-transform z-20">
                  <ArrowRight className="w-5 h-5 stroke-[2]" />
                </div>
              )}

              <div>
                <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition duration-300 border border-indigo-100/50">
                  {s.icon}
                </div>
                
                <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-950 mb-3">
                  {s.title}
                </h3>
                
                <p className="text-slate-500 font-sans text-xs sm:text-sm leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="text-[10px] font-bold font-mono text-slate-300 group-hover:text-indigo-500 transition-colors mt-6">
                PASO {s.id.toString().padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
