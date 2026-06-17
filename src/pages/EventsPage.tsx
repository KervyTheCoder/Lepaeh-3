import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, MapPin, Ticket, Clock, Share2, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

const DEFAULT_EVENTS = [
  {
    id: 1,
    title: "Forum de l'Innovation Haïtienne 2026",
    date: "15-17 Juillet 2026",
    day: "15",
    month: "JUIL",
    location: "Hôtel Karibe, Port-au-Prince",
    time: "09:00 - 18:00",
    description: "Le plus grand rassemblement annuel consacré aux solutions technologiques et sociales pour le développement national. Ateliers, conférences et networking.",
    category: "Conférence",
    status: "upcoming"
  },
  {
    id: 2,
    title: "Gala de Bienfaisance : L'Éducation en Lumière",
    date: "25 Août 2026",
    day: "25",
    month: "AOÛT",
    location: "Musée d'Art Haïtien",
    time: "19:00 - 23:00",
    description: "Une soirée d'exception pour soutenir les programmes de bourses d'excellence de la LEPAEH. Dîner, vente aux enchères et performances artistiques.",
    category: "Social",
    status: "upcoming"
  },
  {
    id: 3,
    title: "Atelier Civil : Jeunesse et Citoyenneté",
    date: "12 Mai 2026",
    day: "12",
    month: "MAI",
    location: "Université d'État d'Haïti",
    time: "10:00 - 14:00",
    description: "Session de formation sur l'engagement civique et les mécanismes de gouvernance locale.",
    category: "Atelier",
    status: "past"
  },
  {
    id: 4,
    title: "Webinaire : L'IA au service de l'école haïtienne",
    date: "10 Avril 2026",
    day: "10",
    month: "AVR",
    location: "Virtuel (Zoom)",
    time: "15:00 - 16:30",
    description: "Présentation des résultats de notre étude sur l'adoption des outils numériques dans les salles de classe.",
    category: "Education",
    status: "past"
  }
];

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'events'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => {
        const item = doc.data();
        let formattedDate = item.date;
        if (item.date && typeof item.date === 'object') {
          if (typeof item.date.toDate === 'function') {
            formattedDate = item.date.toDate().toLocaleDateString('fr-FR');
          } else if (typeof item.date.seconds === 'number') {
            formattedDate = new Date(item.date.seconds * 1000).toLocaleDateString('fr-FR');
          }
        }
        return {
          id: doc.id,
          ...item,
          date: formattedDate || ''
        };
      });
      setEvents(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center text-slate-800 dark:text-gray-200">Chargement...</div>;
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative overflow-x-hidden">
      <SecondaryNav />
      
      {/* Background Texture (Grain/Grid) */}
      <div className="fixed inset-0 z-0 opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#002147 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
      <div className="fixed inset-0 z-0 opacity-0 dark:opacity-[0.04] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      <main className="max-w-7xl mx-auto px-6 pt-40 pb-32 relative z-10">
        <header className="mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-4 italic">Agenda Stratégique</span>
            <h1 className="text-5xl sm:text-8xl font-bold font-serif mb-8 tracking-tighter text-[#00209F] dark:text-white">
              Événements <span className="text-[#E31837]">Majeurs</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed">
              Marquez vos calendriers. Des moments forts pour apprendre, se connecter et bâtir ensemble le futur de notre nation.
            </p>
          </motion.div>
        </header>

        {/* Asymmetric Timeline */}
        <div className="relative">
          {/* Central Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[1px] bg-black/5 dark:bg-white/5 -translate-x-1/2 hidden md:block" />

          <div className="space-y-32">
            {events.map((event, idx) => {
              const isPast = event.status === 'past';
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className={`relative flex flex-col md:flex-row items-start gap-12 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} ${isPast ? 'opacity-40 grayscale-[0.5]' : ''}`}
                >
                  {/* Timeline Point */}
                  <div className="absolute left-8 md:left-1/2 w-3 h-3 bg-[#E31837]/30 dark:bg-white/20 rounded-full -translate-x-1/2 mt-10 z-20 hidden md:block" />

                  {/* Date Sticky Note Style */}
                  <div className={`shrink-0 w-24 h-24 md:w-32 md:h-32 flex flex-col items-center justify-center p-4 rounded-2xl shadow-2xl rotate-3 group-hover:rotate-0 transition-transform ${isPast ? 'bg-slate-200 text-slate-500 dark:bg-white/10 dark:text-gray-500' : 'bg-white dark:bg-white/90 text-[#030712]'}`}>
                    <span className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-1">{event.month}</span>
                    <span className="text-3xl md:text-5xl font-black font-serif">{event.day}</span>
                  </div>

                  {/* Content Container */}
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-4">
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${isPast ? 'border-gray-500 text-gray-500' : 'border-[#E31837] text-[#E31837]'}`}>
                        {event.category}
                      </span>
                      {event.status === 'upcoming' && (
                        <span className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#00209F] animate-pulse">
                          <Clock className="w-3 h-3" />
                          À venir
                        </span>
                      )}
                    </div>

                    <h2 className={`font-serif font-black tracking-tight leading-tight transition-colors ${isPast ? 'text-2xl text-slate-400 dark:text-gray-400' : 'text-3xl md:text-5xl lg:text-6xl text-[#00209F] dark:text-white group-hover:text-[#E31837]'}`}>
                      {event.title}
                    </h2>

                    <p className="text-slate-500 dark:text-gray-400 font-light text-base md:text-lg leading-relaxed max-w-2xl">
                      {event.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-4">
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-gray-500">
                        <MapPin className="w-4 h-4 text-[#E31837]" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-2 text-xs font-medium text-slate-400 dark:text-gray-500">
                        <Clock className="w-4 h-4 text-[#E31837]" />
                        {event.time}
                      </div>
                    </div>

                    {!isPast && (
                      <div className="pt-8 flex items-center gap-6">
                        {event.registrationUrl?.startsWith('http') ? (
                          <a
                            href={event.registrationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-8 py-4 bg-gradient-to-r from-[#00209F] to-[#E31837] text-xs font-bold uppercase tracking-widest text-white rounded-full hover:scale-105 transition-all shadow-xl shadow-red-600/20 group/btn inline-block"
                          >
                            S'inscrire à l'événement
                          </a>
                        ) : (
                          <Link
                            to={event.registrationUrl || "/#contact"}
                            className="px-8 py-4 bg-gradient-to-r from-[#00209F] to-[#E31837] text-xs font-bold uppercase tracking-widest text-white rounded-full hover:scale-105 transition-all shadow-xl shadow-red-600/20 group/btn inline-block"
                          >
                            S'inscrire à l'événement
                          </Link>
                        )}
                        <button className="p-4 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors">
                          <Share2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Global CTA - Enhanced Polymorphism Style */}
        <section className="mt-60 relative group p-[2px] rounded-[3.5rem] overflow-hidden">
          {/* Animated Gradient Border */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] via-[#E31837] to-[#00209F] opacity-30 blur-xl group-hover:opacity-60 transition-opacity duration-1000 animate-pulse" />
          
          <div className="relative bg-white/70 dark:bg-[#030712]/60 backdrop-blur-[40px] border border-white/20 dark:border-white/10 rounded-[3.4rem] p-12 md:p-24 text-center overflow-hidden">
            {/* Inner Sparkle Decos */}
            <Sparkles className="absolute top-12 left-12 w-8 h-8 text-[#E31837]/20" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-[#E31837] blur-[120px] rounded-full opacity-10" />
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#00209F] blur-[120px] rounded-full opacity-10" />

            <div className="relative z-10 max-w-3xl mx-auto">
              <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase mb-6 block">NOUVEAU PARTENARIAT</span>
              <h2 className="text-4xl md:text-7xl font-bold font-serif mb-8 tracking-tight text-[#00209F] dark:text-white leading-[1.1]">
                Votre vision mérite une <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00209F] to-[#E31837]">Scène Mondiale</span>
              </h2>
              <p className="max-w-xl mx-auto text-slate-500 dark:text-gray-400 font-light text-lg leading-relaxed mb-16">
                La LEAD HAÏTI collabore avec des leaders d'opinion et organisations visionnaires. Co-créons des moments d'impact mémorables.
              </p>
              
              <Link 
                to="/programme/evenements/proposer"
                className="inline-flex items-center gap-6 px-12 py-6 bg-gradient-to-r from-[#00209F] to-[#E31837] text-xs font-black uppercase tracking-[0.3em] text-white rounded-full hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-[#E31837]/30 group/btn"
              >
                Soumettre une proposition
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center -mr-4 group-hover/btn:bg-white/40 transition-colors">
                  <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
