import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Award, Users, ArrowRight, CheckCircle2, Star, X, Calendar } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import Markdown from 'react-markdown';

const DEFAULT_TRAININGS = [
  {
    id: 'default-1',
    title: "Leadership Civique & Gouvernance",
    subtitle: "Maîtrisez les fondamentaux de l'engagement citoyen et de la gestion publique.",
    description: "Une formation intensive destinée aux jeunes leaders souhaitant influencer positivement les politiques publiques en Haïti. Ce programme couvre l'éthique, la gestion de projet social et le plaidoyer.",
    bannerUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop",
    levelName: "Avancé",
    difficulty: "Avancé",
    duration: "12 Semaines",
    modules: "8 Modules",
    benefits: ["Certification Nationale", "Réseautage avec des décideurs", "Mentorat personnalisé"],
    status: 'active',
    registrationLink: "/programme/postuler"
  }
];

const archivedTrainings = [
  {
    id: 'arch-1',
    title: "Gouvernance Territoriale 2024",
    year: "2024",
    status: "Promu",
    impact: "94% de réussite académique. 15 projets communautaires lancés dans 3 départements.",
    graduates: 45,
    className: "md:col-span-2 md:row-span-2"
  },
  {
    id: 'arch-2',
    title: "Éducation & Civisme",
    year: "2023",
    status: "Archivé",
    impact: "60 bourses d'excellence octroyées. Plus de 200 citoyens formés aux bases du plaidoyer.",
    graduates: 210,
    className: "md:col-span-2 md:row-span-1"
  },
  {
    id: 'arch-3',
    title: "Leadership pour la Jeunesse",
    year: "2022",
    status: "Archivé",
    impact: "Formation de 12 mentors locaux. Réseautage avec 5 institutions internationales.",
    graduates: 32,
    className: "md:col-span-1 md:row-span-1"
  },
  {
    id: 'arch-4',
    title: "Pôles Technologiques",
    year: "2023",
    status: "Promu",
    impact: "5 startups technologiques créées. Premier hackathon civique Haïtien.",
    graduates: 28,
    className: "md:col-span-1 md:row-span-1"
  }
];

export default function TrainingPage() {
  const location = useLocation();
  const [trainings, setTrainings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedArchive, setSelectedArchive] = useState<any | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<{ icon: any, title: string, desc: string } | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Fetch real-time trainings
    const q = query(collection(db, 'trainings'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const trainingData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      const activeTrainings = trainingData.filter((t: any) => t.status === 'active');
      setTrainings(activeTrainings.length ? activeTrainings : DEFAULT_TRAININGS);
      
      // Handle deep link
      const highlightId = location.state?.highlightId;
      if (highlightId && (activeTrainings.some((t: any) => t.id === highlightId) || DEFAULT_TRAININGS.some(t => t.id === highlightId))) {
        setActiveId(highlightId);
        window.history.replaceState({}, document.title);
      } else if (!activeId && activeTrainings.length > 0) {
        setActiveId(activeTrainings[0].id);
      } else if (!activeId) {
        setActiveId(DEFAULT_TRAININGS[0].id);
      }
      
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [activeId]);

  const activeTraining = trainings.find(t => t.id === activeId) || trainings[0] || DEFAULT_TRAININGS[0];

  // Map difficulty string to level percentage
  const getLevel = (lvl: string) => {
    if (lvl === 'Débutant') return 33;
    if (lvl === 'Intermédiaire') return 66;
    if (lvl === 'Avancé') return 85;
    if (lvl === 'Expert') return 100;
    return 50;
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans">
      <SecondaryNav />
      
      {/* Split Screen Application Header */}
      <section className="relative min-h-screen lg:h-[85vh] flex flex-col lg:flex-row overflow-hidden border-b border-black/5 dark:border-white/5">
        
        {/* Left Side: Immersive Image */}
        <div className="w-full lg:w-1/2 h-[40vh] lg:h-full relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTraining.id}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <img 
                src={activeTraining.bannerUrl} 
                alt={activeTraining.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#f8fafc]/40 lg:from-transparent to-[#f8fafc] lg:to-transparent dark:from-[#030712]/40 dark:to-[#030712]" />
              <div className="absolute inset-0 bg-black/10 dark:bg-[#030712]/20 backdrop-brightness-95 dark:backdrop-brightness-75" />
            </motion.div>
          </AnimatePresence>
          
          {/* Floating Badge */}
          <div className="absolute top-40 left-10 z-10 hidden lg:block">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              key={`badge-${activeTraining.id}`}
              className="px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center gap-3"
            >
              <Award className="w-5 h-5 text-[#E31837]" />
              <span className="text-xs font-bold uppercase tracking-widest">Certification LEPAEH</span>
            </motion.div>
          </div>
        </div>

        {/* Right Side: Details Content */}
        <div className="w-full lg:w-1/2 h-auto lg:h-full bg-[#f8fafc] dark:bg-[#030712] flex flex-col justify-center px-6 sm:px-12 lg:px-20 py-12 lg:py-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTraining.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="space-y-8"
            >
              <div>
                <span className="text-[#E31837] font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Formation d'Excellence</span>
                <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6 leading-[1.1] tracking-tight">
                  {activeTraining.title.split(' ').map((word, i) => (
                    <span key={i} className={i % 2 !== 0 ? 'text-[#E31837]' : 'text-[#002147] dark:text-[#00209F]'}>{word} </span>
                  ))}
                </h1>
                <p className="text-xl text-slate-600 dark:text-gray-300 font-light leading-relaxed mb-8 border-l-2 border-[#E31837]/30 pl-6 italic">
                  "{activeTraining.subtitle}"
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 py-8 border-y border-black/5 dark:border-white/5">
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500 block mb-2">Durée du curseur</label>
                  <p className="text-lg font-mono font-medium text-slate-900 dark:text-white">{activeTraining.duration}</p>
                </div>
                <div>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500 block mb-2">Modules inclus</label>
                  <p className="text-lg font-mono font-medium text-slate-900 dark:text-white">{activeTraining.modules} blocs d'apprentissage</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end mb-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-500">Niveau de difficulté</label>
                  <span className="text-xs font-bold text-[#E31837] uppercase">{activeTraining.levelName}</span>
                </div>
                <div className="w-full h-1.5 bg-black/5 dark:bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${getLevel(activeTraining.difficulty || activeTraining.levelName || 'Intermédiaire')}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-blue-600 to-[#E31837]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {activeTraining.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E31837]" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-gray-400">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="pt-8">
                {activeTraining.registrationLink?.startsWith('http') ? (
                  <a 
                    href={activeTraining.registrationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl shadow-red-600/20 group"
                  >
                    S'inscrire à ce programme
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </a>
                ) : (
                  <Link 
                    to={activeTraining.registrationLink || "/#contact"}
                    className="inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-full text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-xl shadow-red-600/20 group"
                  >
                    S'inscrire à ce programme
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="bg-black/[0.02] dark:bg-white/[0.02] border-b border-black/5 dark:border-white/5 py-8 lg:py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center lg:justify-center gap-4 lg:gap-16 overflow-x-auto pb-4 lg:pb-0 no-scrollbar">
            {trainings.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`relative group flex items-center gap-3 lg:gap-4 py-3 px-4 lg:py-4 lg:px-6 rounded-2xl transition-all duration-500 whitespace-nowrap ${activeId === item.id ? 'bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10' : 'opacity-40 hover:opacity-100'}`}
              >
                {activeId === item.id && (
                  <motion.div 
                    layoutId="training-border"
                    className="absolute inset-0 border border-[#E31837] rounded-2xl z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className={`p-2.5 lg:p-3 rounded-xl transition-colors ${activeId === item.id ? 'bg-[#E31837] text-white' : 'bg-black/5 dark:bg-white/5 text-slate-400 dark:text-gray-500'}`}>
                  <BookOpen className="w-4 h-4 lg:w-5 lg:h-5" />
                </div>
                <div className="text-left">
                  <h4 className="text-[8px] lg:text-[10px] font-bold uppercase tracking-widest mb-0.5 lg:mb-1 text-slate-400 dark:text-gray-500">Programme 0{item.id}</h4>
                  <p className="text-[10px] lg:text-xs font-medium text-slate-600 dark:text-gray-300 w-24 lg:w-32 truncate">{item.title}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-10">
              <div className="text-center">
                <h2 className="text-4xl font-bold font-serif mb-4 tracking-tight text-[#00209F] dark:text-white">
                  <span className="text-[#00209F] dark:text-[#00209F]">Parcours</span> <span className="text-[#E31837]">Pédagogique</span>
                </h2>
                <div className="text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed max-w-3xl mx-auto prose dark:prose-invert">
                  <Markdown>{activeTraining.description}</Markdown>
                </div>
              </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-8">
            {[
              { icon: Users, title: "Communauté", desc: "Échanges constants avec d'autres apprenants passionnés. Rejoignez un réseau dynamique d'acteurs de changement engagés pour l'avenir d'Haïti." },
              { icon: Star, title: "Excellence", desc: "Curriculum validé par des experts du secteur éducatif. Chaque module est conçu pour répondre aux standards internationaux de leadership." },
              { icon: BookOpen, title: "Ressources", desc: "Accès illimité à notre bibliothèque numérique privée, comprenant des études de cas exclusives et des guides pratiques uniques." }
            ].map((feature, i) => (
              <motion.div 
                key={i} 
                onClick={() => setSelectedDetail(feature)}
                whileHover={{ y: -5 }}
                className={`p-4 sm:p-8 rounded-xl sm:rounded-3xl bg-white/70 dark:bg-white/3 border border-black/10 dark:border-white/5 hover:border-[#E31837]/30 transition-all shadow-sm dark:shadow-none card-glow cursor-pointer flex flex-col items-center text-center lg:items-start lg:text-left ${i === 2 ? 'col-span-2 sm:col-span-1' : ''}`}
              >
                <feature.icon className="w-6 h-6 sm:w-10 sm:h-10 text-[#E31837] mb-3 sm:mb-6" strokeWidth={1.5} />
                <h3 className="text-[10px] sm:text-lg font-bold mb-1.5 sm:mb-3 uppercase tracking-widest text-[#00209F] dark:text-white leading-tight">{feature.title}</h3>
                <p className="text-[10px] sm:text-sm text-slate-500 dark:text-gray-500 font-light leading-relaxed hidden sm:block lg:line-clamp-none">{feature.desc}</p>
                <div className="mt-auto text-[8px] sm:text-xs font-bold text-[#E31837] uppercase tracking-tighter lg:hidden">Détails</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedDetail && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDetail(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
            />
            <motion.div
              layoutId={`detail-${selectedDetail.title}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-[2.5rem] bg-white dark:bg-[#030712] p-8 sm:p-12 shadow-2xl border border-black/5 dark:border-white/10 card-glow"
            >
              {/* Internal Halo for Signature Style */}
              <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#002147] blur-[80px] rounded-full" />
                <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#E31837] blur-[80px] rounded-full" />
              </div>

              <div className="relative z-10">
                <button 
                  onClick={() => setSelectedDetail(null)}
                  className="absolute -top-4 -right-4 p-3 rounded-full bg-black/5 dark:bg-white/5 text-slate-400 hover:text-[#E31837] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                
                <selectedDetail.icon className="w-12 h-12 text-[#E31837] mb-8" strokeWidth={1.5} />
                <span className="text-[10px] font-black tracking-[0.4em] uppercase text-[#002147] dark:text-blue-400 block mb-4">Focus Pédagogique</span>
                <h3 className="text-3xl font-bold font-serif mb-6 text-[#00209F] dark:text-white">{selectedDetail.title}</h3>
                <p className="text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed">
                  {selectedDetail.desc}
                </p>
                
                <div className="mt-12 pt-8 border-t border-black/5 dark:border-white/10">
                  <button 
                    onClick={() => setSelectedDetail(null)}
                    className="w-full py-4 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-lg shadow-red-900/20"
                  >
                    Fermer le guide
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Archives & Héritage Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white dark:bg-[#030712] text-slate-900 dark:text-white relative overflow-hidden transition-colors duration-500">
        {/* Background Halos */}
        <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] dark:opacity-20 transition-opacity">
          <div className="absolute top-0 -left-1/4 w-[800px] h-[800px] bg-[#002147] blur-[150px] rounded-full" />
          <div className="absolute bottom-0 -right-1/4 w-[600px] h-[600px] bg-[#E31837] blur-[120px] rounded-full opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-10 text-center">
            <span className="text-xs font-black tracking-[0.5em] text-[#E31837] uppercase mb-4 block">HÉRITAGE INSTITUTIONNEL</span>
            <h2 className="text-4xl lg:text-6xl font-bold font-serif tracking-tight mb-4">
            <span className="text-[#00209F] dark:text-[#00209F]">Archives &</span> <span className="text-[#E31837]">Héritage</span>
            </h2>
            <Link 
              to="/programme/archives" 
              className="inline-flex items-center gap-3 px-8 py-3 rounded-full border border-black/10 dark:border-white/10 hover:border-[#E31837] transition-all group font-bold text-[10px] uppercase tracking-widest text-slate-500 hover:text-[#E31837]"
            >
              Voir toutes les archives
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-auto gap-3 sm:gap-4 lg:gap-8">
            {archivedTrainings.map((archive) => (
              <motion.div
                key={archive.id}
                onClick={() => setSelectedArchive(selectedArchive?.id === archive.id ? null : archive)}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`${archive.className} group relative cursor-pointer overflow-hidden rounded-[1.5rem] lg:rounded-[2.5rem] bg-[#f8fafc] dark:bg-white/5 backdrop-blur-xl border border-black/5 dark:border-white/10 transition-all duration-700 hover:shadow-2xl card-glow flex flex-col p-5 sm:p-8 lg:p-12`}
              >
                <div className="flex justify-between items-start mb-4 sm:mb-6">
                  <div className={`px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full text-[8px] sm:text-[10px] font-black uppercase tracking-widest border transition-colors ${archive.status === 'Promu' ? 'border-[#E31837] text-[#E31837]' : 'border-black/20 dark:border-white/20 text-slate-400 dark:text-white/40'}`}>
                    {archive.status}
                  </div>
                  <span className="text-lg sm:text-2xl font-serif italic text-slate-200 dark:text-white/20 group-hover:text-[#E31837] transition-colors">{archive.year}</span>
                </div>

                <div className="flex-1">
                  <h3 className="text-sm sm:text-xl lg:text-2xl font-bold font-serif mb-2 sm:mb-4 leading-tight group-hover:text-[#00209F] dark:group-hover:text-blue-400 transition-colors">
                    {archive.title}
                  </h3>
                </div>

                <div className="mt-4 sm:mt-8 pt-4 sm:pt-8 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
                  <div className="flex gap-4 sm:gap-8">
                    <div>
                      <p className="text-[8px] sm:text-[10px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-0.5 sm:mb-1">Diplômés</p>
                      <p className="text-sm sm:text-xl font-mono text-slate-700 dark:text-white/80">{archive.graduates}</p>
                    </div>
                  </div>
                  <ArrowRight className={`w-4 h-4 sm:w-6 sm:h-6 text-slate-400 transition-transform group-hover:translate-x-2 ${selectedArchive?.id === archive.id ? 'rotate-90' : ''}`} strokeWidth={1.5} />
                </div>

                {/* Impact Expansion */}
                <AnimatePresence>
                  {selectedArchive?.id === archive.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-8 pt-8 border-t border-black/10 dark:border-white/10 space-y-4">
                        <p className="text-xs font-bold text-[#E31837] uppercase tracking-widest">Impact de la Promotion</p>
                        <p className="text-sm lg:text-base text-slate-500 dark:text-gray-400 font-light leading-relaxed italic">
                          "{archive.impact}"
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
