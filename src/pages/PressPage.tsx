import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Quote, Newspaper, Tv, Radio } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

const DEFAULT_PRESS = [];

import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

const getIcon = (type: string) => {
  switch (type?.toLowerCase()) {
    case 'télévision':
    case 'télé':
    case 'tv':
    case 'video':
      return Tv;
    case 'radio':
    case 'audio':
    case 'balado':
    case 'podcast':
      return Radio;
    default:
      return Newspaper;
  }
};

export default function PressPage() {
  const [pressEvents, setPressEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Real-time listener for media coverage
    const q = query(collection(db, 'lepaeh_in_the_media'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const mediaData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Support UI expectations
        media: doc.data().mediaName,
        type: doc.data().mediaType,
        logo: doc.data().logoUrl,
        link: doc.data().url,
        // Format date from createdAt or fallback
        date: doc.data().createdAt?.toDate ? 
          doc.data().createdAt.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 
          'Date récente'
      }));
      setPressEvents(mediaData);
      setLoading(false);
    }, (error) => {
      console.error("Error fetching media entries:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative">
      <SecondaryNav />
      
      {/* Subtle Geometric Background Pattern */}
      <div className="fixed inset-0 z-0 opacity-[0.03] dark:opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      <div className="fixed inset-0 z-0 opacity-0 dark:opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <main className="max-w-7xl mx-auto px-6 pt-40 pb-32 relative z-10">
        <header className="mb-24 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-4 italic">Echoes and Recognition</span>
            <h1 className="text-5xl sm:text-8xl font-bold font-serif mb-8 tracking-tighter text-[#00209F] dark:text-white">
              Lepaeh in the <span className="text-[#E31837]">Media</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed">
              Consultez notre revue de presse et découvrez comment les médias d'Haïti et d'ailleurs perçoivent nos initiatives.
            </p>
          </motion.div>
        </header>

        {/* Timeline Layout */}
        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Timeline Line */}
          {!loading && pressEvents.length > 0 && (
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-black/5 dark:bg-white/10 -translate-x-1/2 hidden md:block" />
          )}

          <div className="space-y-12">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-12 h-12 border-4 border-[#00209F] border-t-[#E31837] rounded-full animate-spin mb-6" />
                <p className="text-sm font-bold uppercase tracking-widest text-[#00209F] dark:text-white">Collecte de la revue de presse...</p>
              </div>
            ) : pressEvents.length === 0 ? (
              <div className="max-w-md mx-auto text-center py-20 bg-white/5 dark:bg-white/3 backdrop-blur-xl rounded-[2rem] border border-black/5 dark:border-white/5 p-10">
                <Newspaper className="w-12 h-12 text-[#E31837] mx-auto mb-6 opacity-30" />
                <h3 className="text-xl font-bold font-serif mb-2">Presse Discours Silencieux</h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Aucune parution médiatique n'est actuellement répertoriée. Revenez prochainement pour nos dernières actualités.
                </p>
              </div>
            ) : (
              pressEvents.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Timeline Node */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-[#E31837] rounded-full -translate-x-1/2 z-20 shadow-[0_0_15px_rgba(227,24,55,0.6)] hidden md:block" />

                {/* Content Card (Full Width Horizontal Style) */}
                <div className={`w-full md:w-[45%] group`}>
                  <div className="bg-white/70 dark:bg-white/3 backdrop-blur-xl border border-black/10 dark:border-white/5 rounded-[2rem] p-8 md:p-10 transition-all duration-500 hover:border-[#E31837]/30 hover:bg-white dark:hover:bg-white/5 relative overflow-hidden shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-none">
                    {/* Media Type Icon Floating */}
                        <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                          {React.createElement(getIcon(item.type), { className: "w-12 h-12 text-slate-900 dark:text-white" })}
                        </div>

                    <div className="flex flex-col gap-6">
                      <div className="flex items-center justify-between">
                         <span className="text-[10px] font-bold tracking-widest uppercase text-[#E31837] bg-[#E31837]/10 px-3 py-1 rounded-full">
                          {item.type}
                        </span>
                        <time className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">{item.date}</time>
                      </div>

                      <div>
                        <h3 className="text-xl md:text-2xl font-bold font-serif mb-3 tracking-wide text-slate-900 dark:text-white group-hover:text-[#E31837] transition-colors leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-400 font-light leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t border-black/5 dark:border-white/5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden flex items-center justify-center border border-black/5 dark:border-white/10">
                            {item.logo ? <img src={item.logo} alt={item.media} className="w-full h-full object-cover" /> : <Quote className="w-3 h-3 text-slate-400 dark:text-white/40" />}
                          </div>
                          <span className="text-xs font-bold tracking-wider text-gray-300">{item.media}</span>
                        </div>
                        <a 
                          href={item.link}
                          className="group/link flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#E31837] hover:text-white transition-colors"
                        >
                          Consulter <ExternalLink className="w-3 h-3 transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Empty spacer for opposite side in desktop */}
                <div className="hidden md:block w-[45%]" />
              </motion.div>
            )))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
