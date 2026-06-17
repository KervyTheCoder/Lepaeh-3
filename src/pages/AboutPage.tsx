import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Target, History, Sparkles, X, UserCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import HaloGradient from '../components/HaloGradient';
import SecondaryNav from '../components/SecondaryNav';

const engagements = [
  {
    emoji: '🌟',
    name: 'Leadership',
    description: "Nous croyons que chaque jeune possède le potentiel de devenir un leader capable d'inspirer, d'innover et de contribuer positivement au développement d'Haïti.",
    detailedDescription: "Notre programme Leadership est conçu pour identifier et propulser la prochaine génération de leaders d'Haïti parmi les étudiants universitaires et jeunes professionnels les plus engagés. Grâce à un accompagnement personnalisé par des mentors de stature internationale, des ateliers de prise de parole, d'éthique et de gestion de projets, nous outillons les leaders de demain pour amener un changement positif et durable au sein de la société haïtienne.",
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop',
    pilier: '01',
    color: 'from-blue-500/20 to-indigo-500/20 border-blue-100'
  },
  {
    emoji: '🚀',
    name: 'Entrepreneuriat',
    description: "Nous encourageons les jeunes à transformer leurs idées en projets concrets grâce à la formation, au mentorat et à un accompagnement favorisant leur autonomie et leur réussite.",
    detailedDescription: "Nous agissons aux côtés des porteurs de projets en leur offrant les ressources techniques et académiques pour lancer des start-ups innovantes et viables. De la formulation de plans d'affaires au mentorat ciblé et à l'aide à la recherche de financements, nous soutenons l'audace entrepreneuriale nécessaire pour dynamiser notre tissu économique et créer des emplois durables.",
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop',
    pilier: '02',
    color: 'from-emerald-500/20 to-teal-500/20 border-emerald-100'
  },
  {
    emoji: '🤝',
    name: 'Engagement communautaire',
    description: "Nous agissons aux côtés des communautés en mettant en œuvre des initiatives éducatives, sociales et citoyennes qui répondent aux besoins réels de la population et créent un impact durable.",
    detailedDescription: "Notre pilier communautaire implique directement les populations locales dans l'élaboration et la réussite des solutions conçues pour elles. Nous réalisons des actions d'impact direct tels que des cliniques éducatives mobiles, la réhabilitation d'infrastructures communes, ou des campagnes de sensibilisation civique, pour que le progrès se construise collectivement.",
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop',
    pilier: '03',
    color: 'from-amber-500/20 to-orange-500/20 border-amber-100'
  }
];

export default function AboutPage() {
  const [selectedEngagement, setSelectedEngagement] = useState<typeof engagements[0] | null>(null);

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-gray-100 font-lato selection:bg-[#E31837] selection:text-white pb-24 overflow-x-hidden transition-colors"
    >
      <SecondaryNav />

      {/* Hero Section */}
      <header className="relative h-[65vh] sm:h-[70vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Dark filter & blend mode */}
        <div className="absolute inset-0 z-0">
          <img 
            className="w-full h-full object-cover scale-105 filter blur-[1px] brightness-[0.35]" 
            src="https://i.postimg.cc/qRndvgDD/remplacez-le-logo-LEAD-HAITI-202606101507-(1).jpg" 
            alt="LEPAEH community and action background" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-950/90 via-blue-950/60 to-[#f8fafc] dark:to-[#030712]" />
        </div>

        {/* Hero Title Container */}
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <span className="text-xs sm:text-sm font-bold tracking-[0.3em] uppercase text-[#E31837] block mb-4">
              HISTOIRE ET VISION
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold font-serif text-[#fafafa] tracking-wide leading-tight drop-shadow-md"
          >
            À propos de <span className="text-[#E31837]">LEPAEH</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="mt-6 text-base sm:text-xl text-gray-200 max-w-2xl font-light leading-relaxed tracking-wide font-lato"
          >
            Notre mission : Changer Haïti par l'éducation. Une perspective historique et stratégique sur notre engagement continu pour l'émancipation et l'innovation sociale.
          </motion.p>
        </div>
      </header>

      {/* Body with Three Distinct Grid Sections */}
      <main className="max-w-7xl mx-auto px-6 sm:px-12 mt-16 sm:mt-24 space-y-24 sm:space-y-36 relative z-10">
        
        {/* Section 1: Notre Vision */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E31837]/10 border border-[#E31837]/20">
              <Target className="h-4 w-4 text-[#E31837]" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#E31837]">Horizon & Avenir</span>
            </div>
            
            <h2 className="luxury-title-left text-3xl sm:text-5xl tracking-wide leading-tight">
              <span className="text-[#00209F] dark:text-blue-400">Notre</span> <span className="text-[#E31837]">Vision</span>
            </h2>
            
            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed font-lato">
              La vision fondamentale de LEPAEH est d'être une référence nationale incontournable dans l'accompagnement, la formation d'excellence et l'engagement citoyen des jeunes haïtiens. Nous aspirons à développer et outiller une génération de leaders et d'entrepreneurs visionnaires, hautement compétents et capables de contribuer activement au développement durable d'Haïti à travers l'action concrète de terrain, l'innovation sociale et la solidarité collective.
            </p>
            
            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed font-lato">
              En cultivant l'esprit critique, le savoir technique et l'intégrité éthique, nous structurons un écosystème d'incubation où la jeunesse n'est plus spectatrice du changement, mais l'actrice principale de la refondation socio-économique et scientifique du pays. À travers nos programmes rigoureux, nous transformons le potentiel brut de chacun en forces d'impact durable prêtes à relever les défis de demain.
            </p>
          </div>

          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#E31837]/20 to-[#E31837]/20 rounded-[2rem] blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-1000" />
            <div className="relative rounded-[2rem] overflow-hidden border border-black/5 dark:border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.06)] bg-white/40 dark:bg-[#FAF9F6]/40 backdrop-blur-md">
              <img 
                className="w-full h-80 lg:h-[420px] object-cover transform group-hover:scale-105 transition-transform duration-[3s]" 
                src="https://i.postimg.cc/qRndvgDD/remplacez-le-logo-LEAD-HAITI-202606101507-(1).jpg" 
                alt="Vision LEPAEH" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent opacity-60" />
            </div>
          </div>
        </section>

        {/* Section 2: Notre Histoire */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-center">
          <div className="lg:col-span-5 order-last lg:order-first relative group">
            <div className="absolute inset-0 bg-gradient-to-bl from-blue-500/10 to-[#E31837]/10 rounded-[2rem] blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-1000" />
            
            {/* Timeline element inside Glassmorphic panel */}
            <div className="relative p-6 sm:p-8 rounded-[2rem] border border-gray-200/50 dark:border-white/10 bg-slate-100/40 dark:bg-slate-950/40 backdrop-blur-lg shadow-xl space-y-6">
              <h3 className="text-xl font-bold font-serif text-[#E31837] border-b border-gray-200/50 dark:border-white/10 pb-4">Jalons Historiques</h3>
              <div className="space-y-4">
                {[
                  { year: '09 Août 2025', title: 'La Fondation de LEPAEH', desc: 'Création de l\'organisation par un collectif soudé de seulement sept jeunes engagés.' },
                  { year: 'Fin 2025', title: 'Lancement & Formations', desc: 'Sensibilisation réussie et premiers séminaires de leadership autofinancés.' },
                  { year: 'Aujourd\'hui', title: 'Réseau National Solidarité', desc: 'Plus de 50 membres actifs engagés dans de multiples communes du pays.' }
                ].map((item, idx) => (
                  <div 
                    key={idx} 
                    className="relative flex gap-4 p-5 rounded-2xl bg-white/10 dark:bg-white/10 backdrop-blur-sm sm:backdrop-blur-xl border-[0.5px] border-white/20 dark:border-white/10 shadow-sm hover:bg-white/20 dark:hover:bg-white/20 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 ease-out group/card overflow-hidden transform-gpu"
                  >
                    {/* Halo Glow Effect */}
                    <HaloGradient color={idx % 2 === 0 ? 'navy' : 'red'} className="inset-0" />
                    
                    <div className="flex flex-col items-center relative z-20">
                      <div className="h-8 w-8 rounded-full bg-[#E31837]/10 dark:bg-[#E31837]/25 border border-[#E31837] flex items-center justify-center text-xs font-bold text-[#E31837] group-hover/card:scale-110 transition-transform">
                        {idx + 1}
                      </div>
                    </div>
                    <div>
                      <span className="text-xl font-extrabold bg-gradient-to-r from-[#00209F] to-[#E31837] bg-clip-text text-transparent tracking-wider block leading-none mb-1">{item.year}</span>
                      <h4 className="text-slate-900 dark:text-white font-bold text-sm tracking-wide">{item.title}</h4>
                      <p className="text-xs text-slate-800/90 dark:text-white/90 font-light mt-1.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E31837]/10 border border-[#E31837]/20">
              <History className="h-4 w-4 text-[#E31837]" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#E31837]">Origines & Parcours</span>
            </div>

            <h2 className="luxury-title-left text-3xl sm:text-5xl tracking-wide leading-tight">
              <span className="text-[#00209F] dark:text-blue-400">Notre</span> <span className="text-[#E31837]">Histoire</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed font-lato">
              LEPAEH (Leaders Engagés Par l\'Action en Haïti) a été créé le 09 août 2025 par un groupe de seulement sept jeunes partageant une même conviction : les jeunes haïtiens ont le potentiel de transformer leur communauté lorsqu\'ils sont accompagnés, formés et encouragés à agir. Depuis sa création, l\'organisation a connu une croissance remarquable et compte aujourd\'hui plus de cinquante membres engagés à travers différentes communes du pays.
            </p>

            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed font-lato">
              Malgré des ressources limitées et sans soutien financier extérieur, LEPAEH a réussi à organiser plusieurs formations et activités de sensibilisation grâce à la détermination et à l\'engagement de ses membres. L\'association a également accompagné et soutenu de nombreux jeunes dans leur développement personnel, professionnel et entrepreneurial.
            </p>

            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed font-lato">
              Aujourd\'hui, LEPAEH est une association de jeunes entrepreneurs haïtiens qui œuvre pour le renforcement des capacités, la promotion du leadership, l\'engagement citoyen et la création d\'opportunités pour la jeunesse haïtienne. Notre parcours démontre qu\'avec de la volonté, de la persévérance et un esprit de solidarité, il est possible d\'avoir un impact positif même avec peu de moyens.
            </p>
          </div>
        </section>

        {/* Section 3: Nos Engagements (Bento Grid of Value cards with glassmorphism) */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E31837]/10 border border-[#E31837]/20">
              <Sparkles className="h-4 w-4 text-[#E31837]" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#E31837]">Valeurs & Éthique</span>
            </div>

            <h2 className="luxury-title text-3xl sm:text-5xl tracking-wide text-[#00209F] dark:text-white">
              <span className="text-[#00209F] dark:text-blue-400">Nos</span> <span className="text-[#E31837]">Valeurs</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-500 dark:text-gray-500 font-light max-w-2xl mx-auto font-lato">
              Des piliers fondamentaux conçus pour guider chacun de nos engagements et bâtir un impact durable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-12">
            {engagements.map((item, idx) => (
              <motion.div 
                key={item.name} 
                onClick={() => setSelectedEngagement(item)}
                className="relative flex flex-col h-full rounded-[1.5rem] sm:rounded-[2rem] overflow-hidden group shadow-[0_8px_30px_rgb(0,0,0,0.06)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.15)] active:scale-95 transition-all duration-500 border border-gray-100 dark:border-white/10 select-none no-outline-hover bg-white/20 dark:bg-white/5 transform-gpu cursor-pointer"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.9, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                {/* Halo Glow Effect */}
                <HaloGradient color={idx % 2 === 0 ? 'navy' : 'red'} className="inset-0" />

                {/* Upper Half: Image with progressive blur-reveal & zoom */}
                <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden bg-slate-800/50">
                  <img 
                    src={item.image} 
                    alt={item.name} 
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
                <div className="flex-1 min-h-[180px] sm:min-h-[250px] bg-white/70 dark:bg-black/40 backdrop-blur-sm sm:backdrop-blur-md group-hover:backdrop-blur-xl border-t border-gray-200/50 dark:border-white/10 p-5 sm:p-8 flex flex-col justify-between transition-all duration-500 transform-gpu text-left relative z-10">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-serif text-[#00209F] dark:text-white mb-2 sm:mb-3 tracking-wide flex items-center gap-2 group-hover:text-[#E31837] transition-colors duration-300">
                      <span className="text-xl sm:text-2xl">{item.emoji}</span>
                      <span>{item.name}</span>
                    </h3>
                    <p className="text-sm sm:text-base font-light font-lato text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Pilier indicator */}
                  <div className="flex items-center justify-between text-xs font-bold text-slate-400 dark:text-slate-400 group-hover:text-[#E31837] tracking-wider uppercase transition-colors duration-300 mt-4">
                    <span>{item.pilier}</span>
                    <span className="transform translate-x-0 group-hover:translate-x-1 transition-transform duration-300">→</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 4: Membres Fondateurs */}
        <section className="space-y-12">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E31837]/10 border border-[#E31837]/20">
              <UserCheck className="h-4 w-4 text-[#E31837]" />
              <span className="text-[10px] uppercase tracking-widest font-bold text-[#E31837]">Leadership & Héritage</span>
            </div>

            <h2 className="luxury-title text-3xl sm:text-5xl tracking-wide text-[#00209F] dark:text-white">
               <span className="text-[#00209F] dark:text-blue-400">Membres</span> <span className="text-[#E31837]">Fondateurs</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-500 dark:text-gray-500 font-light max-w-2xl mx-auto font-lato">
              Des visionnaires engagés unis par une mission commune : bâtir une Haïti prospère par la force de l'éducation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Jean Kevin Riccard ST VAL', role: 'Fondateur Principal & Directeur Exécutif', image: 'https://i.postimg.cc/VsCZYk74/481852.jpg' },
              { name: 'Hermioné Herné', role: 'Membre Fondateur & Secrétaire Exécutif', image: 'https://i.postimg.cc/zvKxpxLp/481856.jpg' },
              { name: 'Irving Jonathan ST VAL', role: 'Membre Fondateur & Conseiller Financier', image: 'https://i.postimg.cc/Hs1Zj1Rm/481857.jpg' },
              { name: 'Mushe Caïna Gaëlle Lamartinière', role: 'Membre Fondateur & Secrétaire Général', image: 'https://i.postimg.cc/jd687kYd/481855.jpg' }
            ].map((member, idx) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-[2rem] overflow-hidden bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10 p-4 hover:border-[#E31837]/30 transition-all duration-500 shadow-sm dark:shadow-none"
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.5rem] mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent opacity-60" />
                </div>
                <div className="text-center px-2 pb-4">
                  <h4 className="text-lg font-bold font-serif mb-1 group-hover:text-[#E31837] transition-colors">{member.name}</h4>
                  <p className="text-xs uppercase tracking-widest text-[#E31837] font-semibold">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </main>

      <AnimatePresence>
        {selectedEngagement && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none bg-blue-950/40 backdrop-blur-md">
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEngagement(null)}
            />

            {/* Popup Card */}
            <motion.div 
              className="relative w-[90%] sm:w-full max-w-2xl max-h-[80vh] bg-[#FAF9F6] dark:bg-[#030712] rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-white/10 flex flex-col overflow-hidden"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.6, bounce: 0.15 }}
            >
              <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${selectedEngagement.color}`} />

              <button 
                onClick={() => setSelectedEngagement(null)}
                className="absolute top-6 right-6 p-2 rounded-full text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors z-10"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="flex-1 overflow-y-auto p-6 sm:p-12 mt-8 custom-scrollbar">
                <div className="flex flex-col items-center text-center">
                  <div className="flex items-center justify-center h-16 w-16 sm:h-20 sm:w-20 rounded-full bg-blue-50 dark:bg-white/5 mb-6">
                    <span className="text-3xl sm:text-4xl">{selectedEngagement.emoji}</span>
                  </div>
                  <h3 className="text-xl sm:text-3xl font-bold font-serif text-blue-900 dark:text-white mb-6">
                    {selectedEngagement.name}
                  </h3>
                  <p className="text-sm sm:text-lg font-light text-gray-600 dark:text-gray-300 leading-relaxed text-left sm:text-center max-w-xl pb-8">
                    {selectedEngagement.detailedDescription}
                  </p>
                  <button 
                    onClick={() => setSelectedEngagement(null)}
                    className="rounded-full bg-blue-900 dark:bg-white/10 px-10 py-3 text-xs font-bold uppercase tracking-widest text-white mt-4"
                  >
                    Fermer
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Styled Footer for About Page */}
      <footer className="mt-28 border-t border-black/5 dark:border-white/10 pt-12 text-center max-w-7xl mx-auto px-6 font-lato">
        <p className="text-xs text-slate-400 dark:text-gray-500">&copy; 2026 LEAD Haïti. Tous droits réservés.</p>
        <div className="mt-4 flex gap-6 justify-center">
          <Link to="/" className="text-xs hover:text-[#E31837] text-slate-400 dark:text-gray-500 transition-colors no-outline-hover">Accueil</Link>
          <Link to="/#values" className="text-xs hover:text-[#E31837] text-slate-400 dark:text-gray-500 transition-colors no-outline-hover">Valeurs</Link>
          <Link to="/#events" className="text-xs hover:text-[#E31837] text-slate-400 dark:text-gray-500 transition-colors no-outline-hover">Programmes & Événements</Link>
        </div>
      </footer>
    </motion.div>
  );
}
