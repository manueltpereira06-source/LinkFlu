import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, MessageSquare, Mail, User, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactProps {
  selectedRole: 'brand' | 'influencer' | null;
}

export default function Contact({ selectedRole }: ContactProps) {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    tipoUsuario: 'marca', // default
    mensaje: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Sync role selector when user clicks CTA buttons elsewhere in the page
  useEffect(() => {
    if (selectedRole) {
      setFormData((prev) => ({
        ...prev,
        tipoUsuario: selectedRole === 'brand' ? 'marca' : 'influencer'
      }));
    }
  }, [selectedRole]);

  const validateForm = () => {
    const tempErrors: { [key: string]: string } = {};
    if (!formData.nombre.trim()) tempErrors.nombre = 'Tu nombre es requerido';
    if (!formData.email.trim()) {
      tempErrors.email = 'Tu correo electrónico es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Por favor ingresá un email válido';
    }
    if (!formData.mensaje.trim()) tempErrors.mensaje = 'Escribí un mensaje o consulta';
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({
      nombre: '',
      email: '',
      tipoUsuario: 'marca',
      mensaje: ''
    });
    setIsSubmitted(false);
    setErrors({});
  };

  return (
    <section id="contacto" className="py-16 md:py-24 bg-slate-50 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-100/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto items-center">
          
          {/* Left Text Block */}
          <div className="lg:col-span-5 text-left space-y-6">
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full uppercase tracking-wider font-sans">Contacto</span>
            
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 leading-tight">
              ¿Listo para empezar a <span className="gradient-text">profesionalizar tu marca</span>?
            </h2>
            
            <p className="text-slate-600 text-sm sm:text-base font-sans leading-relaxed">
              Completá el formulario para registrar tu interés. Ya sea que quieras lanzar tu primera campaña publicitaria en Argentina o registrar tu perfil de influencer verificado, nos pondremos en contacto con vos en menos de 24 horas hábiles.
            </p>

            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center space-x-3 text-slate-700">
                <span className="p-2 bg-white rounded-xl border border-slate-100 text-indigo-600 shadow-sm">
                  <Mail className="w-5 h-5" />
                </span>
                <div className="text-xs sm:text-sm font-sans">
                  <span className="block font-semibold text-slate-400 text-[10px] uppercase tracking-wider">PREGUNTAS GENERALES</span>
                  <span className="font-medium text-slate-800">hola@linkinflu.co</span>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-slate-700">
                <span className="p-2 bg-white rounded-xl border border-slate-100 text-indigo-600 shadow-sm">
                  <ShieldCheck className="w-5 h-5" />
                </span>
                <div className="text-xs sm:text-sm font-sans">
                  <span className="block font-semibold text-slate-400 text-[10px] uppercase tracking-wider">SOPORTE Y SEGURIDAD</span>
                  <span className="font-medium text-slate-800">verificacion@linkinflu.co</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card with Success Feedback */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 shadow-xl shadow-slate-100/50">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-5 text-left"
                  >
                    <h3 className="font-display font-extrabold text-xl text-slate-900 pb-2 border-b border-slate-100">
                      Formulario de Inscripción
                    </h3>

                    {/* Nombre */}
                    <div>
                      <label htmlFor="nombre" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
                        Nombre completo
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                          <User className="w-4 h-4" />
                        </span>
                        <input
                          id="nombre"
                          type="text"
                          value={formData.nombre}
                          onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                          placeholder="Ej: Marcelo Ramos"
                          className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm font-sans transition-all focus:outline-none focus:ring-2 focus:ring-indigo-600/15 ${
                            errors.nombre ? 'border-red-400 bg-red-50/10' : 'border-slate-200 focus:border-indigo-600'
                          }`}
                        />
                      </div>
                      {errors.nombre && <p className="text-red-500 text-xs mt-1 font-medium">{errors.nombre}</p>}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
                        Email corporativo o personal
                      </label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400 pointer-events-none">
                          <Mail className="w-4 h-4" />
                        </span>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="Ej: marcelo@empresa.com"
                          className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm font-sans transition-all focus:outline-none focus:ring-2 focus:ring-indigo-600/15 ${
                            errors.email ? 'border-red-400 bg-red-50/10' : 'border-slate-200 focus:border-indigo-600'
                          }`}
                        />
                      </div>
                      {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email}</p>}
                    </div>

                    {/* Radio Selector: Tipo de usuario requested: Marca / Influencer */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wide">
                        Tipo de usuario / perfil
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <label
                          id="role-brand-radio"
                          className={`flex items-center justify-center p-3 rounded-full border border-slate-200 cursor-pointer transition-all ${
                            formData.tipoUsuario === 'marca'
                              ? 'border-indigo-600 bg-indigo-50/20 font-bold text-indigo-700'
                              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                          }`}
                        >
                          <input
                            type="radio"
                            name="tipoUsuario"
                            value="marca"
                            checked={formData.tipoUsuario === 'marca'}
                            onChange={() => setFormData({ ...formData, tipoUsuario: 'marca' })}
                            className="sr-only"
                          />
                          <span className="text-xs sm:text-sm">Soy Marca</span>
                        </label>

                        <label
                          id="role-influencer-radio"
                          className={`flex items-center justify-center p-3 rounded-full border border-slate-200 cursor-pointer transition-all ${
                            formData.tipoUsuario === 'influencer'
                              ? 'border-indigo-600 bg-indigo-50/20 font-bold text-indigo-700'
                              : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                          }`}
                        >
                          <input
                            type="radio"
                            name="tipoUsuario"
                            value="influencer"
                            checked={formData.tipoUsuario === 'influencer'}
                            onChange={() => setFormData({ ...formData, tipoUsuario: 'influencer' })}
                            className="sr-only"
                          />
                          <span className="text-xs sm:text-sm">Soy Influencer</span>
                        </label>
                      </div>
                    </div>

                    {/* Mensaje */}
                    <div>
                      <label htmlFor="mensaje" className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wide">
                        ¿Cómo te podemos ayudar? / Comentarios
                      </label>
                      <div className="relative">
                        <span className="absolute top-3 left-3 text-slate-400 pointer-events-none">
                          <MessageSquare className="w-4 h-4" />
                        </span>
                        <textarea
                          id="mensaje"
                          rows={4}
                          value={formData.mensaje}
                          onChange={(e) => setFormData({ ...formData, mensaje: e.target.value })}
                          placeholder="Hola LinkInflu, me gustaría recibir más información sobre..."
                          className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm font-sans transition-all focus:outline-none focus:ring-2 focus:ring-indigo-600/15 ${
                            errors.mensaje ? 'border-red-400 bg-red-50/10' : 'border-slate-200 focus:border-indigo-600'
                          }`}
                        />
                      </div>
                      {errors.mensaje && <p className="text-red-500 text-xs mt-1 font-medium">{errors.mensaje}</p>}
                    </div>

                    {/* Submit Button */}
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      className="w-full py-3.5 btn-primary font-bold rounded-full transition duration-200 flex items-center justify-center space-x-2 shadow-lg shadow-indigo-150 cursor-pointer"
                    >
                      <span>Enviar Solicitud</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="inline-flex items-center justify-center p-3 bg-emerald-100 text-emerald-800 rounded-full mb-2">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    
                    <h3 className="font-display font-black text-2xl text-slate-900">
                      ¡Recibido con éxito, {formData.nombre}!
                    </h3>
                    
                    <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                      Recibimos tus datos correctamente como <strong className="text-indigo-600 capitalize">{formData.tipoUsuario}</strong>. Te enviamos una confirmación automática a <strong className="text-slate-800">{formData.email}</strong> y un ejecutivo de cuentas en Argentina se contactará con vos a la brevedad.
                    </p>

                    <div className="pt-6">
                      <button
                        onClick={handleReset}
                        className="px-6 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs sm:text-sm rounded-full transition cursor-pointer"
                      >
                        Enviar otra consulta
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
