import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, BookOpen, Star, Users, X, Award, Search, Filter, Camera, ImageIcon } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export default function ArchivesPage() {
  const [activeTab, setActiveTab] = useState<'formations' | 'activites' | 'evenements'>('formations');
  
  const [formations, setFormations] = useState<any[]>([]);
  const [activites, setActivites] = useState<any[]>([]);
  const [evenements, setEvenements] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const [selectedFormationId, setSelectedFormationId] = useState<any>(null);
  const [selectedActivityId, setSelectedActivityId] = useState<any>(null);
  const [selectedEventId, setSelectedEventId] = useState<any>(null);
  const [selectedSouvenir, setSelectedSouvenir] = useState<string | null>(null);
  
  const detailRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);

    const qF = query(collection(db, 'archive-formation'), orderBy('createdAt', 'desc'));
    const unsubscribeF = onSnapshot(qF, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setFormations(data);
      if (data.length > 0 && !selectedFormationId) setSelectedFormationId(data[0].id);
      setIsLoading(false);
    });

    // Activities and Events fallbacks (localStorage)
    const a = localStorage.getItem('lepaeh_custom_activities');
    const e = localStorage.getItem('lepaeh_custom_events');
    let parsedA = a ? JSON.parse(a).filter((x: any) => x.status === 'past') : [];
    let parsedE = e ? JSON.parse(e).filter((x: any) => x.status === 'past') : [];

    setActivites(parsedA);
    setEvenements(parsedE);

    if (parsedA.length > 0 && !selectedActivityId) setSelectedActivityId(parsedA[0].id);
    if (parsedE.length > 0 && !selectedEventId) setSelectedEventId(parsedE[0].id);

    return () => {
      unsubscribeF();
    };
  }, []);

  const handleSelect = (id: string | number) => {
    if (activeTab === 'formations') setSelectedFormationId(id);
    else if (activeTab === 'activites') setSelectedActivityId(id);
    else setSelectedEventId(id);
    
    if (window.innerWidth < 1024 && detailRef.current) {
      detailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const currentItems = activeTab === 'formations' ? formations : activeTab === 'activites' ? activites : evenements;
  const currentSelectedId = activeTab === 'formations' ? selectedFormationId : activeTab === 'activites' ? selectedActivityId : selectedEventId;
  const currentSelected = currentItems.find(item => item.id === currentSelectedId) || currentItems[0] || {};

  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans">
      <SecondaryNav />

      {/* Main Layout Container */}
      <section className="pt-32 pb-20 px-6 lg:px-12 relative min-h-[90vh]">
        
        {/* Title Header */}
        <div className="max-w-7xl mx-auto mb-12 text-center">
           <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase mb-4 block">HÉRITAGE & MÉMOIRE</span>
           <h1 className="text-4xl lg:text-6xl font-bold font-serif tracking-tight text-[#00209F] dark:text-[#00209F] mb-12">Archives <span className="text-[#E31837]">Historiques</span></h1>
           
           {/* Interactive Tabs System */}
           <div className="flex items-center justify-center gap-6 sm:gap-12 border-b border-black/5 dark:border-white/10 relative max-w-3xl mx-auto">
              {[
                { id: 'formations', label: 'Formations Passées' },
                { id: 'activites', label: 'Activités Réalisées' },
                { id: 'evenements', label: 'Événements Passés' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`pb-4 px-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative group ${activeTab === tab.id ? 'text-[#00209F] dark:text-blue-400' : 'text-slate-400 hover:text-slate-600 dark:hover:text-white'}`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <motion.div 
                      layoutId="tabUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#E31837]"
                    />
                  )}
                </button>
              ))}
           </div>
        </div>

        <div className="max-w-7xl mx-auto mt-16 h-auto lg:h-[calc(100vh-32rem)] relative">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col lg:flex-row gap-8 lg:gap-16 h-full lg:overflow-hidden"
          >
            {/* Left Column: Fixed List (30%) */}
            <div className="w-full lg:w-[30%] shrink-0 h-auto lg:h-full lg:overflow-y-auto no-scrollbar pb-10">
              <div className="space-y-1">
                  {currentItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleSelect(item.id)}
                      className={`w-full group text-left py-5 flex items-center justify-between border-b border-black/5 dark:border-white/5 transition-all duration-300 ${currentSelectedId === item.id ? 'text-[#E31837] pl-4' : 'text-slate-500 hover:text-[#E31837]'}`}
                    >
                  <div className="flex flex-col">
                    <span className="text-[9px] font-black tracking-widest text-slate-300 dark:text-gray-600 mb-1 uppercase">{item.category || item.levelName || 'Général'}</span>
                    <h3 className="text-sm sm:text-base font-bold font-serif tracking-tight leading-tight transition-transform">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-sm font-serif italic text-slate-300 dark:text-white/10 group-hover:text-[#E31837] ml-4 shrink-0">{item.year || item.date || item.duration || 'Archive'}</span>
                </button>
              ))}

              <div className="mt-20 hidden lg:block text-left">
                <p className="text-xs text-slate-400 font-light leading-relaxed max-w-[200px]">
                  {activeTab === 'formations' 
                    ? "L'histoire de LEPAEH à travers ses formations. Un héritage gravé dans le développement des communautés."
                    : activeTab === 'activites' ? "Retour sur nos activités culturelles et éducatives marquantes réalisées avec succès." : "Redécouvrez nos anciens événements et les moments forts qui ont façonné notre parcours."}
                </p>
              </div>
              </div>
            </div>

            {/* Right Column: Independent Scroll Zone (70%) */}
            <div ref={detailRef} className="w-full lg:w-[70%] flex-1 relative min-h-[600px] lg:h-full lg:overflow-y-auto no-scrollbar scroll-mt-32 pb-20">
              <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.05] dark:opacity-[0.15]">
                <div className="absolute top-0 -left-20 w-[600px] h-[600px] bg-[#00209F] blur-[120px] rounded-full" />
                <div className="absolute bottom-0 -right-20 w-[500px] h-[500px] bg-[#E31837] blur-[120px] rounded-full opacity-50" />
              </div>

              <div className="relative z-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSelected.id}
                    initial={{ opacity: 0, scale: 0.98, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98, y: -10 }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className="w-full rounded-[3.5rem] bg-[#f8fafc] dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-3xl card-glow overflow-hidden flex flex-col"
                  >
                    <div className="h-[280px] sm:h-[420px] relative overflow-hidden group/image">
                      <img 
                        src={currentSelected.bannerUrl || currentSelected.image} 
                        alt={currentSelected.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover/image:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] dark:from-[#030712] via-transparent to-transparent opacity-60" />
                      <div className="absolute top-8 left-8">
                        <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] backdrop-blur-md border ${currentSelected.status === 'Promu' || currentSelected.status === 'Actif' ? 'bg-[#E31837]/10 border-[#E31837]/20 text-[#E31837]' : 'bg-black/20 border-white/20 text-white'}`}>
                          {currentSelected.status}
                        </div>
                      </div>
                    </div>

                    <div className="p-8 lg:p-16 space-y-12">
                      <div>
                        <span className="text-[10px] font-black tracking-[0.5em] text-[#00209F] dark:text-blue-400 uppercase mb-4 block">
                          {activeTab === 'formations' ? "ÉXCELLENCE ACADÉMIQUE" : "INITIATIVE DYNAMIQUE"}
                        </span>
                        <h2 className="text-3xl sm:text-5xl font-bold font-serif tracking-tight leading-tight text-[#00209F] dark:text-white mb-6">
                          {currentSelected.title}
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed">
                          {currentSelected.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Diplômés</p>
                            <p className="text-2xl font-mono text-[#00209F] dark:text-white">{currentSelected.graduates || "—"}</p>
                         </div>
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Période</p>
                            <p className="text-2xl font-serif italic text-[#E31837] leading-none mt-1">{currentSelected.year}</p>
                         </div>
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Modules</p>
                            <p className="text-2xl font-mono text-slate-600 dark:text-gray-400">{currentSelected.modules || "—"}</p>
                         </div>
                         <div className="p-6 rounded-3xl bg-white dark:bg-white/3 border border-black/5 dark:border-white/5 group hover:border-[#E31837]/20 transition-all">
                            <p className="text-[8px] font-bold text-slate-400 dark:text-gray-500 uppercase tracking-widest mb-2">Pôle</p>
                            <p className="text-[10px] font-bold text-slate-700 dark:text-white truncate uppercase">{currentSelected.location}</p>
                         </div>
                      </div>

                        <div className="p-8 lg:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#00209F]/5 to-[#E31837]/5 border border-[#E31837]/10 relative group shadow-inner">
                          <Award className="absolute top-8 right-8 w-12 h-12 text-[#E31837]/20 group-hover:scale-110 transition-transform" strokeWidth={1} />
                          <p className="text-xs font-black text-[#E31837] uppercase tracking-[0.4em] mb-6 flex items-center gap-4">
                             <span className="w-8 h-[1px] bg-[#E31837]" />
                             Impact {activeTab === 'formations' ? "Social" : "Attendu"}
                          </p>
                          <p className="text-xl sm:text-2xl font-serif text-slate-800 dark:text-gray-100 font-medium leading-relaxed italic">
                             "{currentSelected.impact || currentSelected.subtitle || 'Impact significatif sur la communauté.'}"
                          </p>
                        </div>

                        {/* Souvenirs / Gallery Section */}
                        {currentSelected.memories && currentSelected.memories.length > 0 && (
                            <div className="space-y-8 pt-8 text-left">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-[#E31837]/10 text-[#E31837]">
                                        <Camera size={18} />
                                    </div>
                                    <h3 className="text-xl font-bold font-serif text-[#00209F] dark:text-white">Souvenirs de Promotion</h3>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {currentSelected.memories.map((url: string, index: number) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ scale: 1.02 }}
                                            onClick={() => setSelectedSouvenir(url)}
                                            className="aspect-square rounded-2xl overflow-hidden cursor-zoom-in border border-black/5 dark:border-white/10 group bg-slate-100 dark:bg-slate-900"
                                        >
                                            <img src={url} alt={`Souvenir ${index}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}
                      </div>
                    </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Souvenir Modal */}
      <AnimatePresence>
        {selectedSouvenir && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setSelectedSouvenir(null)}
                    className="absolute inset-0 bg-black/90 backdrop-blur-xl"
                />
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="relative max-w-5xl w-full max-h-[90vh] overflow-hidden rounded-3xl"
                >
                    <button
                        onClick={() => setSelectedSouvenir(null)}
                        className="absolute top-6 right-6 p-3 rounded-full bg-black/40 text-white backdrop-blur-md hover:bg-[#E31837] transition-all z-10"
                    >
                        <X size={20} />
                    </button>
                    <img src={selectedSouvenir} alt="Souvenir Full" className="w-full h-full object-contain" />
                </motion.div>
            </div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

