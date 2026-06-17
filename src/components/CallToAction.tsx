import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function CallToAction() {
  return (
    <div className="bg-white dark:bg-[#030712] py-10 md:py-12 transition-colors" id="engage">
      <div className="mx-auto max-w-5xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] transition-all duration-700 card-glow">
          {/* Background image */}
          <img 
            className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-[3s]" 
            src="https://i.postimg.cc/MGpFts75/remplacez-le-logo-LEAD-HAITI-202606101507-(1).jpg" 
            alt="Community collaboration" 
            loading="lazy"
          />
          <div className="absolute inset-0 bg-blue-900/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/40 to-gray-900/80"></div>
          
          {/* Main content container */}
          <div className="relative p-8 sm:p-14 lg:p-16 flex flex-col items-center text-center max-w-3xl mx-auto">
            
            <motion.div 
              className="flex flex-col items-center"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-xs sm:text-sm font-medium tracking-widest uppercase text-blue-200 mb-2 block">
                ENGAGEZ-VOUS
              </span>
              <h2 className="luxury-title text-white text-3xl sm:text-5xl tracking-wide mb-3 drop-shadow-sm">
                Rejoignez-nous
              </h2>
              <p className="text-base sm:text-lg font-light tracking-wide leading-relaxed text-gray-200 mb-8 max-w-xl drop-shadow-sm">
                Prêt à faire la différence ? Que vous souhaitiez devenir bénévole, faire un don ou vous associer à nous, votre contribution crée un effet d'entraînement de changement positif à travers Haïti.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link
                  to="/team/postuler"
                  className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#00209F] hover:bg-gray-100 transition-all duration-300 shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
                >
                  Rejoignez-nous
                </Link>
                <Link 
                  to="/about" 
                  className="inline-flex items-center justify-center text-sm font-medium uppercase tracking-widest text-white hover:text-gray-300 transition-colors py-2"
                >
                  En savoir plus <span aria-hidden="true" className="ml-2 font-light">&rarr;</span>
                </Link>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </div>
  );
}

