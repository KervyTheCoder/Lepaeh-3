import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="bg-white dark:bg-[#030712] py-10 md:py-14 transition-colors" id="about">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as any }}
          >
            <h2 className="luxury-title-left text-3xl sm:text-4xl tracking-wide text-[#00209F] dark:text-white">
              <span className="text-[#00209F] dark:text-[#00209F]">À propos</span> <span className="text-[#E31837]">de LEPAEH</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg font-light text-slate-500 dark:text-gray-400 leading-relaxed tracking-wide">
              Nous sommes une organisation à but non lucratif dédiée à promouvoir un leadership durable et à apporter un changement concret aux communautés dynamiques d'Haïti. Nous nous concentrons sur l'éducation, l'engagement civique et l'entrepreneuriat social.
            </p>
            <p className="mt-3 text-base sm:text-lg font-light text-slate-500 dark:text-gray-400 leading-relaxed tracking-wide">
              Notre mission est d'équiper la prochaine génération avec les outils dont elle a besoin pour construire son propre avenir. Nous croyons que la véritable transformation se fait à partir de la base, alimentée par le potentiel brillant de la jeunesse haïtienne.
            </p>
            <div className="mt-6">
              <Link to="/about" className="text-sm font-medium uppercase tracking-widest text-[#00209F] dark:text-blue-300 hover:text-[#E31837] flex items-center transition-colors no-outline-hover">
                EN SAVOIR PLUS SUR NOTRE VISION &rarr;
              </Link>
            </div>
          </motion.div>
          <motion.div 
            className="mt-16 lg:mt-0 relative rounded-[2rem] overflow-hidden shadow-[0_20px_60px_rgb(0,0,0,0.08)] card-glow"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] as any }}
          >
            <div className="aspect-w-3 aspect-h-2 relative">
              <img
                className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-[2s]"
                src="https://i.postimg.cc/qRndvgDD/remplacez-le-logo-LEAD-HAITI-202606101507-(1).jpg"
                alt="Community gathering"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-blue-900 mix-blend-multiply opacity-20 hover:opacity-0 transition-opacity duration-700"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
