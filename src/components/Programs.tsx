import React, { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import HaloGradient from './HaloGradient';

const programs = [
  {
    name: 'Leadership',
    emoji: '🌟',
    description: "Nous croyons que chaque jeune possède le potentiel de devenir un leader capable d'inspirer, d'innover et de contribuer positivement au développement d'Haïti.",
    detailedDescription: "Notre programme Leadership est conçu pour identifier et propulser la prochaine génération de leaders d'Haïti parmi les étudiants universitaires et jeunes professionnels les plus engagés. Grâce à un accompagnement personnalisé par des mentors de stature internationale, des ateliers de prise de parole, d'éthique et de gestion de projets, nous outillons les leaders de demain pour amener un changement positif et durable au sein de la société haïtienne.",
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    color: 'from-blue-500/20 to-indigo-500/20 border-blue-100',
  },
  {
    name: 'Entrepreneuriat',
    emoji: '🚀',
    description: "Nous encourageons les jeunes à transformer leurs idées en projets concrets grâce à la formation, au mentorat et à un accompagnement favorisant leur autonomie et leur réussite.",
    detailedDescription: "Nous agissons aux côtés des porteurs de projets en leur offrant les ressources techniques et académiques pour lancer des start-ups innovantes et viables. De la formulation de plans d'affaires au mentorat ciblé et à l'aide à la recherche de financements, nous soutenons l'audace entrepreneuriale nécessaire pour dynamiser notre tissu économique et créer des emplois durables.",
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-100',
  },
  {
    name: 'Engagement communautaire',
    emoji: '🤝',
    description: "Nous agissons aux côtés des communautés en mettant en œuvre des initiatives éducatives, sociales et citoyennes qui répondent aux besoins réels de la population et créent un impact durable.",
    detailedDescription: "Notre pilier communautaire implique directement les populations locales dans l'élaboration et la réussite des solutions conçues pour elles. Nous réalisons des actions d'impact direct tels que des cliniques éducatives mobiles, la réhabilitation d'infrastructures communes, ou des campagnes de sensibilisation civique, pour que le progrès se construise collectivement.",
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop',
    color: 'from-amber-500/20 to-orange-500/20 border-amber-100',
  },
];

export default function Programs() {
  const [selectedProgram, setSelectedProgram] = useState<typeof programs[0] | null>(null);

  return (
    <div className="py-10 md:py-14 bg-[#FAFAFA] dark:bg-[#030712] transition-colors" id="values">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="luxury-title text-3xl sm:text-4xl tracking-wide">
            <span className="text-[#00209F] dark:text-[#00209F]">Nos</span> <span className="text-[#E31837]">Valeurs</span>
          </h2>
          <p className="mt-4 max-w-2xl text-base sm:text-lg tracking-wide text-gray-500 dark:text-gray-400 font-light mx-auto">
            Des piliers fondamentaux conçus pour guider chacun de nos engagements et bâtir un impact durable.
          </p>
        </motion.div>
 
        <div className="mt-8 sm:mt-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 lg:gap-12">
            {programs.map((program, idx) => (
              <motion.div 
                key={program.name} 
                onClick={() => setSelectedProgram(program)}
                className={`relative flex flex-col h-full rounded-2xl sm:rounded-[2rem] overflow-hidden group cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] active:scale-95 transition-all duration-500 border border-gray-100 dark:border-white/10 select-none no-outline-hover bg-white/20 dark:bg-white/5 transform-gpu card-glow ${idx === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Halo Glow Effect */}
                <HaloGradient color={idx % 2 === 0 ? 'navy' : 'red'} className="inset-0" />

                {/* Upper Half: Image with progressive blur-reveal & zoom */}
                <div className="relative h-28 sm:h-56 lg:h-64 overflow-hidden bg-slate-800/50">
                  <img 
                    src={program.image} 
                    alt={program.name} 
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover select-none transform scale-100 group-hover:scale-110 transition-transform duration-700 ease-out saturate-[0.8] group-hover:saturate-100 transform-gpu"
                  />
                  {/* Linear gradient backdrop-blur mask: subtle/none at top, intensifying smoothly towards bottom */}
                  <div 
                    className="absolute inset-0 backdrop-blur-md opacity-100 group-hover:opacity-0 transition-opacity duration-500 ease-out pointer-events-none"
                    style={{
                      WebkitMaskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 30%, rgba(0, 0, 0, 1) 100%)',
                      maskImage: 'linear-gradient(to bottom, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0.4) 30%, rgba(0, 0, 0, 1) 100%)'
                    }}
                  />
                  {/* Subtle dark overlay by default to give depth */}
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/5 transition-all duration-500" />
                </div>

                {/* Lower Half: Transparent Glassmorphism Block with excellent readability */}
                <div className="flex-1 min-h-[140px] sm:min-h-[250px] bg-white/70 dark:bg-black/40 backdrop-blur-sm sm:backdrop-blur-md group-hover:backdrop-blur-xl border-t border-gray-200/50 dark:border-white/10 p-3 sm:p-8 flex flex-col justify-between transition-all duration-500 transform-gpu text-left relative z-10">
                  <div>
                    <h3 className="text-[13px] sm:text-xl font-bold font-serif text-[#00209F] dark:text-white mb-1 sm:mb-3 tracking-wide flex items-center gap-1.5 group-hover:text-[#E31837] transition-colors duration-300">
                      <span className="text-base sm:text-2xl">{program.emoji}</span>
                      <span className="truncate">{program.name}</span>
                    </h3>
                    <p className="text-[10px] sm:text-base font-light font-lato text-slate-600 dark:text-slate-300 leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-none">
                      {program.description}
                    </p>
                  </div>
                  
                  {/* Action link */}
                  <div className="mt-2 sm:mt-0 flex items-center gap-1.5 text-[9px] sm:text-xs font-bold text-slate-400 dark:text-slate-400 group-hover:text-[#E31837] tracking-wider uppercase transition-colors duration-300">
                    <span>En savoir plus</span>
                    <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedProgram && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
            {/* Backdrop with elegant glassmorphism */}
            <motion.div 
              className="absolute inset-0 bg-blue-950/40 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProgram(null)}
            />

            {/* Popup Card */}
            <motion.div 
              className="relative w-[90%] sm:w-full max-w-2xl max-h-[80vh] bg-[#FAF9F6] dark:bg-[#030712] rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_24px_80px_rgba(0,0,0,0.06)] dark:shadow-none border border-gray-100 dark:border-white/10 flex flex-col overflow-hidden card-glow"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.6, bounce: 0.15 }}
            >
              {/* Top decor bar */}
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${selectedProgram.color}`} />

              {/* Close Icon Button */}
              <button 
                onClick={() => setSelectedProgram(null)}
                className="absolute top-6 right-6 p-2 rounded-full text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100/80 dark:hover:bg-white/10 transition-colors focus:outline-none z-10"
              >
                <X className="h-6 w-6 stroke-[1.5]" />
              </button>

              {/* Scrollable Content wrapper */}
              <div className="flex-1 overflow-y-auto p-6 sm:p-12 mt-8 custom-scrollbar">
                <div className="flex flex-col items-center text-center">
                  {/* Enriched Icon Container */}
                  <div className="flex items-center justify-center h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-blue-50 dark:bg-white/5 text-blue-900 dark:text-white mb-6 border border-blue-100 dark:border-white/10">
                    <span className="text-3xl sm:text-4xl">{selectedProgram.emoji}</span>
                  </div>

                  <span className="text-[10px] sm:text-xs font-bold tracking-widest uppercase text-blue-900/60 dark:text-blue-300 mb-2 block">
                    VALEUR CORE
                  </span>

                  <h3 className="text-xl sm:text-3xl font-bold text-blue-900 dark:text-white mb-6 tracking-wide">
                    {selectedProgram.name}
                  </h3>

                  <p className="text-xs sm:text-base font-light text-gray-600 dark:text-gray-300 leading-relaxed text-left sm:text-center max-w-xl pb-8 border-b border-gray-100 dark:border-white/10">
                    {selectedProgram.detailedDescription}
                  </p>

                  {/* Footer Buttons */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button 
                      onClick={() => setSelectedProgram(null)}
                      className="rounded-full bg-blue-900 dark:bg-white/10 px-10 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-blue-950 dark:hover:bg-white/20 transition-colors shadow-sm cursor-pointer"
                    >
                      Fermer
                    </button>
                    <a 
                      href="#contact"
                      onClick={() => setSelectedProgram(null)}
                      className="inline-flex items-center justify-center rounded-full border border-gray-200 dark:border-white/10 bg-white dark:bg-[#030712] px-10 py-3.5 text-xs font-bold uppercase tracking-widest text-blue-900 dark:text-white hover:border-blue-900 dark:hover:border-white/30 transition-all shadow-sm"
                    >
                      S'impliquer
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
