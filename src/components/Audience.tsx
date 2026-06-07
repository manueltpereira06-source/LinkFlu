import { CheckCircle2, Building, UserCheck, Sparkles, LogIn } from 'lucide-react';
import { motion } from 'motion/react';

interface AudienceProps {
  onSelectRole: (role: 'brand' | 'influencer') => void;
}

export default function Audience({ onSelectRole }: AudienceProps) {
  const brandBenefits = [
    'Acceso a influencers verificados.',
    'Segmentación por nicho y audiencia.',
    'Reportes claros de resultados.',
    'Gestión completa de campaña.'
  ];

  const influencerBenefits = [
    'Nuevas oportunidades comerciales.',
    'Perfil profesional dentro de la plataforma.',
    'Pagos y acuerdos más ordenados.',
    'Campañas acordes a tu comunidad.'
  ];

  return (
    <section id="para-quien" className="py-16 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider font-sans">Ecosistemas Integrados</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 mt-3 leading-tight">
            Diseñado para potenciar a <span className="gradient-text">ambos lados</span>
          </h2>
          <p className="font-sans text-slate-500 mt-3">
            Ya seas una marca que busca expandirse o un creador de contenido queriendo profesionalizar su carrera, LinkInflu tiene herramientas creadas especialmente para vos.
          </p>
        </div>

        {/* Dual columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-5xl mx-auto">
          
          {/* Card 1: Brands/Marcas */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-b from-slate-50 via-white to-slate-50/50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-between hover:shadow-xl hover:shadow-slate-100 transition duration-300 relative overflow-hidden group"
          >
            {/* Ambient Background Glow */}
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-blue-100/40 rounded-full blur-2xl group-hover:bg-blue-200/50 transition-colors duration-300" />

            <div>
              <div className="h-14 w-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 text-blue-600 border border-blue-100/80">
                <Building className="w-7 h-7" />
              </div>
              
              <h3 className="font-display font-extrabold text-2xl text-slate-900 flex items-center gap-2">
                <span>Para Marcas</span>
                <span className="text-xs font-sans text-blue-600 bg-blue-50 font-bold px-2.5 py-0.5 rounded-full">B2B</span>
              </h3>
              
              <p className="text-slate-600 font-sans mt-4 text-sm sm:text-base leading-relaxed">
                “Encontrá creadores alineados con tu público objetivo, evitá búsquedas manuales y medí el impacto real de tus campañas.”
              </p>

              {/* Benefits list */}
              <div className="mt-8 space-y-4">
                {brandBenefits.map((b) => (
                  <div key={b} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 font-medium text-sm sm:text-base">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={() => onSelectRole('brand')}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold text-sm sm:text-base active:scale-98 transition flex items-center justify-center space-x-2 shadow-sm cursor-pointer"
              >
                <span>Comenzar como Marca</span>
                <LogIn className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* Card 2: Influencers */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-gradient-to-b from-slate-50 via-white to-slate-50/50 border border-slate-100 rounded-3xl p-8 flex flex-col justify-between hover:shadow-xl hover:shadow-slate-100 transition duration-300 relative overflow-hidden group"
          >
            {/* Ambient Background Glow */}
            <div className="absolute -top-16 -right-16 w-32 h-32 bg-purple-100/40 rounded-full blur-2xl group-hover:bg-purple-200/50 transition-colors duration-300" />

            <div>
              <div className="h-14 w-14 rounded-2xl bg-purple-50 flex items-center justify-center mb-6 text-purple-600 border border-purple-100/80">
                <UserCheck className="w-7 h-7" />
              </div>

              <h3 className="font-display font-extrabold text-2xl text-slate-900 flex items-center gap-2">
                <span>Para Influencers</span>
                <span className="text-xs font-sans text-purple-600 bg-purple-50 font-bold px-2.5 py-0.5 rounded-full">Creadores</span>
              </h3>

              <p className="text-slate-600 font-sans mt-4 text-sm sm:text-base leading-relaxed">
                “Profesionalizá tu trabajo como creador, recibí oportunidades reales y conectá con marcas que valoran tu audiencia.”
              </p>

              {/* Benefits list */}
              <div className="mt-8 space-y-4">
                {influencerBenefits.map((b) => (
                  <div key={b} className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 text-purple-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 font-medium text-sm sm:text-base">{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <button
                onClick={() => onSelectRole('influencer')}
                className="w-full py-3 btn-primary text-white rounded-full font-bold text-sm sm:text-base active:scale-98 transition flex items-center justify-center space-x-2 shadow-md shadow-indigo-150 cursor-pointer"
              >
                <span>Unirme como Creador</span>
                <Sparkles className="w-4 h-4 text-indigo-100" />
              </button>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
