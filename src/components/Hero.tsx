import { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, User, CheckCircle, TrendingUp, Users } from 'lucide-react';
import { INFLUENCERS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onSelectRole: (role: 'brand' | 'influencer') => void;
  onScrollTo: (selector: string) => void;
}

export default function Hero({ onSelectRole, onScrollTo }: HeroProps) {
  const [selectedNicheIndex, setSelectedNicheIndex] = useState(0);
  const [isMatching, setIsMatching] = useState(false);
  const [shownInfluencer, setShownInfluencer] = useState(INFLUENCERS[0]);

  const niches = [
    { label: 'Moda & Estilo', indexId: '1' },
    { label: 'Tecnología', indexId: '2' },
    { label: 'Gastronomía', indexId: '3' },
    { label: 'Gaming % Esports', indexId: '4' },
    { label: 'Fitness & Salud', indexId: '5' }
  ];

  const handleNicheChange = (index: number) => {
    setSelectedNicheIndex(index);
    setIsMatching(true);
    setTimeout(() => {
      setShownInfluencer(INFLUENCERS[index]);
      setIsMatching(false);
    }, 450);
  };

  return (
    <section
      id="inicio"
      className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50"
    >
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/4 -left-36 w-96 h-96 bg-indigo-200/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-36 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold px-3.5 py-1 rounded-full text-xs uppercase tracking-wider self-start"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
              <span>Startup Latinoamericana</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-slate-900 leading-[1.1]"
            >
              Conectamos <span className="gradient-text">marcas</span> con influencers reales
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-500 leading-relaxed max-w-2xl font-sans"
            >
              LinkInflu es una plataforma digital que une marcas e influencers a través de perfiles verificados, matching inteligente y gestión centralizada de campañas.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              <button
                id="hero-b2b-btn"
                onClick={() => onSelectRole('brand')}
                className="group inline-flex justify-center items-center space-x-2 btn-primary font-bold py-3.5 px-8 rounded-full shadow-xl shadow-indigo-150 cursor-pointer"
              >
                <span>Soy una marca</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                id="hero-creator-btn"
                onClick={() => onSelectRole('influencer')}
                className="inline-flex justify-center items-center btn-outline bg-white font-bold py-3.5 px-8 rounded-full cursor-pointer"
              >
                <span>Soy influencer</span>
              </button>
            </motion.div>

            {/* Extra context sentence requested */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-xs sm:text-sm font-medium text-slate-500 italic flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              Pensado para el crecimiento del influencer marketing en Latinoamérica.
            </motion.p>
          </div>

          {/* Right Column: Dynamic Interactive Match Preview Widget */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full max-w-sm sm:max-w-md bg-white border border-slate-100 rounded-3xl shadow-xl shadow-slate-100/80 p-5 relative overflow-hidden"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-sans">Matching en Tiempo Real</span>
                <span className="inline-flex items-center space-x-1 text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>DEMO VIVA</span>
                </span>
              </div>

              {/* Selector de nichos */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-600 mb-2 font-display">Simulá tu nicho de interés:</label>
                <div id="simulated-niche-select" className="flex flex-wrap gap-2">
                  {niches.map((n, idx) => (
                    <button
                      key={n.label}
                      onClick={() => handleNicheChange(idx)}
                      className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition cursor-pointer ${
                        selectedNicheIndex === idx
                          ? 'btn-primary text-white shadow-sm'
                          : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                      }`}
                    >
                      {n.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Influencer Profile Card Container with matching animation */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 min-h-[220px] relative flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  {isMatching ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50/90 z-20"
                    >
                      <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mb-3"></div>
                      <span className="text-xs font-bold text-indigo-600 animate-pulse">Buscando el Influencer ideal...</span>
                    </motion.div>
                  ) : null}
                </AnimatePresence>

                <div className="space-y-4">
                  {/* Avatar and Name */}
                  <div className="flex items-center space-x-3">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-tr ${shownInfluencer.avatarColor} text-white flex items-center justify-center font-bold text-base shadow`}>
                      {shownInfluencer.name.split(' ').map(n=>n[0]).join('')}
                    </div>
                    <div>
                      <div className="flex items-center space-x-1">
                        <span className="font-display font-bold text-slate-800 text-sm sm:text-base">{shownInfluencer.name}</span>
                        {shownInfluencer.verified && (
                          <CheckCircle className="w-4 h-4 text-blue-500 fill-current" />
                        )}
                      </div>
                      <span className="text-xs font-mono text-slate-500">{shownInfluencer.handle}</span>
                    </div>
                  </div>

                  {/* Badges / Location */}
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="bg-white border border-slate-100 text-slate-600 px-2 py-1 rounded-lg font-medium">
                      📍 {shownInfluencer.location}
                    </span>
                    <span className="bg-indigo-50 border border-indigo-100 text-indigo-700 px-2 py-1 rounded-lg font-semibold">
                      ✨ {shownInfluencer.niche}
                    </span>
                  </div>

                  {/* Real Stats */}
                  <div className="grid grid-cols-2 gap-3 bg-white border border-slate-100 p-3 rounded-xl shadow-sm">
                    <div>
                      <div className="flex items-center space-x-1 text-slate-500 mb-0.5">
                        <Users className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Seguidores</span>
                      </div>
                      <span className="text-sm font-extrabold text-slate-800 font-sans">
                        {(shownInfluencer.followers / 1000).toFixed(0)}K
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center space-x-1 text-slate-500 mb-0.5">
                        <TrendingUp className="w-3.5 h-3.5 animate-bounce" />
                        <span className="text-[10px] font-bold uppercase tracking-wider">Engagement</span>
                      </div>
                      <span className="text-sm font-extrabold text-indigo-600 font-sans">
                        {shownInfluencer.engagement}%
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-200/60 pt-3 mt-4 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Costo Estimado</span>
                    <span className="font-mono font-bold text-slate-900 text-sm">USD ${shownInfluencer.costEstimation} <span className="text-[10px] font-sans font-normal text-slate-500">/ Posteo</span></span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Audiencia Principal</span>
                    <span className="text-slate-700 font-semibold">{shownInfluencer.topCountry}</span>
                  </div>
                </div>
              </div>

              {/* Match CTA button */}
              <button
                onClick={() => onScrollTo('#contacto')}
                className="w-full mt-4 py-2.5 btn-primary text-white font-bold text-xs sm:text-sm rounded-2xl flex items-center justify-center space-x-2 transition duration-200 cursor-pointer shadow-md shadow-indigo-100"
              >
                <span>¡Contactate con este creador!</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
