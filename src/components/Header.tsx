import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onScrollTo: (selector: string) => void;
  onSelectRole: (role: 'brand' | 'influencer') => void;
}

export default function Header({ onScrollTo, onSelectRole }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'El Problema', href: '#problema' },
    { name: 'Funcionalidades', href: '#solucion' },
    { name: 'Públicos', href: '#para-quien' },
    { name: 'Cómo Funciona', href: '#como-funciona' },
    { name: 'Modelo de Ingresos', href: '#modelo' },
    { name: 'Contacto', href: '#contacto' },
  ];

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    onScrollTo(href);
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-100 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => onScrollTo('#inicio')} 
            className="flex items-center space-x-2.5 cursor-pointer group"
          >
            <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-base shadow-sm group-hover:scale-105 transition-transform">
              <div className="w-4 h-4 bg-white rounded-full flex items-center justify-center">
                <span className="text-[10px] text-indigo-600 font-extrabold leading-none">L</span>
              </div>
            </div>
            <span className="font-display font-extrabold text-2xl tracking-tight text-slate-900">
              Link<span className="gradient-text">Influ</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="px-3.5 py-2 rounded-full text-xs font-semibold text-slate-600 hover:text-indigo-600 hover:bg-slate-50 transition-all duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              id="header-brand-btn"
              onClick={() => onSelectRole('brand')}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-indigo-600 rounded-full border border-slate-200 hover:bg-slate-50 transition-all duration-200 cursor-pointer"
            >
              Soy marca
            </button>
            <button
              id="header-influencer-btn"
              onClick={() => onSelectRole('influencer')}
              className="inline-flex items-center space-x-1.5 px-5 py-2 text-xs font-bold btn-primary rounded-full shadow-lg shadow-indigo-150 duration-200 cursor-pointer"
            >
              <span>Soy influencer</span>
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-500 hover:text-slate-800 rounded-lg focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-b border-slate-100 shadow-inner px-4 pt-2 pb-6 space-y-1"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="block px-4 py-3 rounded-lg text-base font-semibold text-slate-700 hover:text-indigo-600 hover:bg-indigo-50 transition-all"
              >
                {item.name}
              </a>
            ))}
            <div className="pt-4 flex flex-col space-y-3 px-4">
              <button
                id="header-mobile-brand-btn"
                onClick={() => {
                  setIsOpen(false);
                  onSelectRole('brand');
                }}
                className="w-full text-center py-2.5 font-bold text-slate-700 border border-slate-200 rounded-xl hover:bg-slate-50"
              >
                Soy marca
              </button>
              <button
                id="header-mobile-influencer-btn"
                onClick={() => {
                  setIsOpen(false);
                  onSelectRole('influencer');
                }}
                className="w-full text-center py-2.5 font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md"
              >
                Soy influencer
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
