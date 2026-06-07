import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Audience from './components/Audience';
import HowItWorks from './components/HowItWorks';
import BusinessModel from './components/BusinessModel';
import CierreCTA from './components/CierreCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [selectedRole, setSelectedRole] = useState<'brand' | 'influencer' | null>(null);

  const handleScrollTo = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      const headerHeight = 72; // Average sticky header offset height
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleSelectRole = (role: 'brand' | 'influencer') => {
    setSelectedRole(role);
    setTimeout(() => {
      handleScrollTo('#contacto');
    }, 50);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased selection:bg-indigo-600/10 selection:text-indigo-600">
      {/* Sticky Premium Nav Header */}
      <Header onScrollTo={handleScrollTo} onSelectRole={handleSelectRole} />

      {/* Main Sections Cascade */}
      <main>
        {/* 1. Hero Section + Interactive Live Match Demo Widget */}
        <Hero onSelectRole={handleSelectRole} onScrollTo={handleScrollTo} />

        {/* 2. El Problema (Dual block layout) */}
        <Problem />

        {/* 3. Nuestra Solución (4 functional detail cards) */}
        <Solution />

        {/* 4. Para Marcas e Influencers (Color segmented side-by-side) */}
        <Audience onSelectRole={handleSelectRole} />

        {/* 5. Cómo Funciona (Onboarding Timeline flow) */}
        <HowItWorks />

        {/* 6. Modelo de Ingresos (Grid + Budget Estimator calculator widget) */}
        <BusinessModel />

        {/* 7. Cierre / Call to Action Banner */}
        <CierreCTA onSelectRole={handleSelectRole} />

        {/* 8. Contact Form with success validations */}
        <Contact selectedRole={selectedRole} />
      </main>

      {/* Footer Copy & Navigation and terms line */}
      <Footer onScrollTo={handleScrollTo} />
    </div>
  );
}
