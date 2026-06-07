import { ArrowUp, Play } from 'lucide-react';

interface FooterProps {
  onScrollTo: (selector: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-8 border-b border-slate-800">
          
          {/* Brand Logo Info */}
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => onScrollTo('#inicio')}>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-blue-600 via-indigo-600 to-violet-600 flex items-center justify-center text-white font-bold text-sm shadow">
              <span>LI</span>
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-white">
              Link<span className="text-indigo-400">Influ</span>
            </span>
          </div>

          {/* Quick anchor links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
            <a href="#inicio" onClick={(e) => { e.preventDefault(); onScrollTo('#inicio'); }} className="hover:text-white transition">Inicio</a>
            <a href="#problema" onClick={(e) => { e.preventDefault(); onScrollTo('#problema'); }} className="hover:text-white transition">El Problema</a>
            <a href="#solucion" onClick={(e) => { e.preventDefault(); onScrollTo('#solucion'); }} className="hover:text-white transition">Funcionalidades</a>
            <a href="#para-quien" onClick={(e) => { e.preventDefault(); onScrollTo('#para-quien'); }} className="hover:text-white transition">Públicos</a>
            <a href="#como-funciona" onClick={(e) => { e.preventDefault(); onScrollTo('#como-funciona'); }} className="hover:text-white transition">Cómo Funciona</a>
            <a href="#modelo" onClick={(e) => { e.preventDefault(); onScrollTo('#modelo'); }} className="hover:text-white transition">Modelo de Ingresos</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={() => onScrollTo('#inicio')}
            className="p-2.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition shadow-inner focus:outline-none"
            title="Volver arriba"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        </div>

        {/* Required Footer copy block */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 gap-4 text-xs">
          <p className="text-slate-500 font-medium">
            LinkInflu — Influencer marketing profesional para Latinoamérica.
          </p>
          <p className="text-slate-600 font-mono">
            &copy; {currentYear} LinkInflu. Todos los derechos reservados. Hecho en Argentina.
          </p>
        </div>

      </div>
    </footer>
  );
}
