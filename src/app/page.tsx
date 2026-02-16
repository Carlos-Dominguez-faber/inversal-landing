'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const services = [
    {
      title: "Automatización Inteligente",
      desc: "Flujos de trabajo que ahorran horas cada semana",
      icon: "⚡"
    },
    {
      title: "IA Aplicada",
      desc: "Soluciones personalizadas con OpenAI, Claude y más",
      icon: "🧠"
    },
    {
      title: "Desarrollo SaaS",
      desc: "Productos digitales escalables de alto impacto",
      icon: "🚀"
    },
    {
      title: "Real Estate Tech",
      desc: "Gestión, operaciones y crecimiento inmobiliario",
      icon: "🏠"
    }
  ];

  const companies = [
    "Upper Edge Property Management",
    "My First Keys",
    "LandlordPal",
    "Virtual Staging Pro",
    "Wong Capital Corporation"
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-900/20 via-[#0a0a0a] to-[#0a0a0a]" />
        <motion.div 
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23f97316\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xl font-bold tracking-tight"
          >
            <span className="text-orange-500">▲</span> Carlos<span className="text-orange-500">Dominguez</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex gap-8 text-sm text-gray-400"
          >
            <a href="#about" className="hover:text-orange-500 transition-colors">Sobre Mí</a>
            <a href="#services" className="hover:text-orange-500 transition-colors">Servicios</a>
            <a href="#contact" className="hover:text-orange-500 transition-colors">Contacto</a>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-6">
        <motion.div
          style={{ y: y1 }}
          className="max-w-4xl mx-auto text-center"
        >
          <AnimatePresence>
            {isLoaded && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
              >
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-orange-500 font-medium mb-4 tracking-widest uppercase text-sm"
                >
                  Founder & Operator Técnico
                </motion.p>
                
                <motion.h1 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
                >
                  Construyo Negocios
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
                    Que Escalan
                  </span>
                </motion.h1>
                
                <motion.p 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto"
                >
                  Combino IA, automatización y desarrollo para crear soluciones que generan impacto real. 
                  Desde Cancún para el mundo.
                </motion.p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <motion.a
                    href="#contact"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-orange-500 text-black font-semibold rounded-full hover:bg-orange-400 transition-colors cursor-pointer"
                  >
                    Hablemos
                  </motion.a>
                  <motion.a
                    href="#services"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 border border-white/20 text-white font-semibold rounded-full hover:border-orange-500 hover:text-orange-500 transition-colors"
                  >
                    Ver Servicios
                  </motion.a>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          style={{ y: y2 }}
          className="absolute top-1/4 left-10 md:left-20 hidden md:block"
        >
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/20 flex items-center justify-center text-3xl"
          >
            🧠
          </motion.div>
        </motion.div>
        
        <motion.div
          style={{ y: y1 }}
          className="absolute bottom-1/4 right-10 md:right-20 hidden md:block"
        >
          <motion.div
            animate={{ y: [-10, 10, -10] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500/20 to-orange-600/10 border border-orange-500/20 flex items-center justify-center text-3xl"
          >
            ⚡
          </motion.div>
        </motion.div>
      </section>

      {/* Companies Section */}
      <section className="relative z-10 py-20 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-500 text-sm mb-8"
          >
            PROYECTOS & EMPRESAS
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-8 md:gap-16"
          >
            {companies.map((company, i) => (
              <motion.span
                key={company}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-gray-400 hover:text-orange-500 transition-colors text-sm md:text-base cursor-default"
              >
                {company}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative z-10 py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Lo Que <span className="text-orange-500">Hago</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto">
              Soluciones técnicas para emprendedores que quieren escalar sin perder el control
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-all group"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-orange-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="relative z-10 py-32 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center p-12 rounded-3xl bg-gradient-to-b from-orange-500/10 to-transparent border border-orange-500/20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Listo Para <span className="text-orange-500">Escalar</span>?
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Cuéntame tu proyecto o idea. Veamos cómo puedo ayudarte a construir algo grande.
          </p>
          <motion.a
            href="mailto:dodc881207@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-5 bg-orange-500 text-black font-bold text-lg rounded-full hover:bg-orange-400 transition-colors"
          >
            Envíame un Email
          </motion.a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-white/5">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Carlos Domínguez. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-gray-500 text-sm">
            <a href="#" className="hover:text-orange-500 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-orange-500 transition-colors">Twitter</a>
            <a href="#" className="hover:text-orange-500 transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
