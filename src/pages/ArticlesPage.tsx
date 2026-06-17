import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Clock, Calendar, Sparkles } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';

const DEFAULT_ARTICLES = [
  {
    id: 1,
    title: "L'éducation, levier fondamental de la reconstruction d'Haïti",
    excerpt: "Pourquoi investir dans le capital humain est la seule voie durable vers une souveraineté nationale réelle et une économie prospère.",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
    category: "Éditorial",
    date: "12 Juin 2026",
    readTime: "8 min",
    size: "large",
    isNew: true,
    tags: ["Éducation", "Souveraineté"]
  },
  {
    id: 2,
    title: "Pôles Technologiques : Un projet pilote à Cap-Haïtien",
    excerpt: "Retour sur l'implantation de notre premier centre d'innovation numérique.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800&auto=format&fit=crop",
    category: "Projets",
    date: "05 Juin 2026",
    readTime: "5 min",
    size: "medium",
    isNew: true,
    tags: ["Innovation", "Technologie"]
  },
  {
    id: 3,
    title: "Leadership et Civisme",
    excerpt: "Comment former les citoyens de demain dès aujourd'hui.",
    image: "https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=800&auto=format&fit=crop",
    category: "Pédagogie",
    date: "01 Juin 2026",
    readTime: "4 min",
    size: "small",
    isNew: false,
    tags: ["Leadership", "Civisme"]
  },
  {
    id: 4,
    title: "Impact du Mentorat",
    excerpt: "Témoignage de Jean-Clarel sur son parcours avec LEPAEH.",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
    category: "Impact",
    date: "28 Mai 2026",
    readTime: "6 min",
    size: "small",
    isNew: false,
    tags: ["Impact", "Mentor"]
  },
  {
    id: 5,
    title: "Innovation Sociale : Les nouveaux modèles",
    excerpt: "Analyse des tendances qui transforment l'éducation en Haïti.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800&auto=format&fit=crop",
    category: "Recherche",
    date: "22 Mai 2026",
    readTime: "10 min",
    size: "medium",
    isNew: false,
    tags: ["Innovation", "Éducation"]
  }
];

const allTags = ["Tous", "Éducation", "Leadership", "Innovation", "Technologie", "Civisme", "Impact"];

import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

export default function ArticlesPage() {
  const location = useLocation();
  const [selectedTag, setSelectedTag] = useState("Tous");
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [readingArticle, setReadingArticle] = useState<any | null>(null);
  
  useEffect(() => {
    window.scrollTo(0, 0);

    const q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().createdAt?.toDate ? 
          doc.data().createdAt.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 
          'Récemment'
      }));
      setArticles(data);
      
      // Handle deep link from notification
      const highlightId = location.state?.highlightId;
      if (highlightId) {
        const found = data.find(a => a.id === highlightId);
        if (found) {
          setReadingArticle(found);
          // Clear state to avoid reopening on refresh
          window.history.replaceState({}, document.title);
        }
      }

      setLoading(false);
    }, (error) => {
      console.error("Error fetching articles:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredArticles = selectedTag === "Tous" 
    ? articles 
    : articles.filter(article => article.tags.some(tag => tag.toLowerCase() === selectedTag.toLowerCase()) || article.category.toLowerCase() === selectedTag.toLowerCase());

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans">
      <SecondaryNav />
      
      <main className="max-w-7xl mx-auto px-6 pt-40 pb-32">
        <header className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-4">Magazine Numérique</span>
            <h1 className="text-5xl sm:text-8xl font-bold font-serif mb-8 tracking-tighter text-[#00209F] dark:text-white">
              <span className="text-[#00209F] dark:text-blue-400">Nos</span> <span className="text-[#E31837]">Articles</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-12">
              Analyses, éditoriaux et récits d'impact. Explorez les réflexions qui forgent le futur de l'éducation en Haïti.
            </p>

            {/* Global Theme Filters */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-300 border ${
                    selectedTag === tag 
                      ? "bg-[#00209F] border-[#00209F] text-white shadow-xl shadow-[#00209F]/20 scale-105" 
                      : "bg-white/50 dark:bg-white/5 border-black/5 dark:border-white/10 text-slate-400 hover:text-[#E31837] hover:border-[#E31837]/30"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>
        </header>

        {/* Bento Grid Layout */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-40">
            <HaloGradient color="navy" className="w-32 h-32 animate-pulse opacity-20" />
            <p className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 mt-8">Synchronisation du magazine...</p>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-40">
            <p className="text-slate-400 font-light italic">Aucun article publié pour le moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto md:min-h-[1000px]">
            {filteredArticles.map((article, idx) => {
              let colSpan = "md:col-span-1";
              let rowSpan = "md:row-span-1";
              
              if (article.size === "large") {
                colSpan = "md:col-span-2";
                rowSpan = "md:row-span-2";
              } else if (article.size === "medium") {
                colSpan = "md:col-span-2";
                rowSpan = "md:row-span-1";
              }

              return (
                <motion.article
                  key={article.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className={`group relative rounded-[2.5rem] overflow-hidden border border-black/5 dark:border-white/5 bg-white/70 dark:bg-white/3 backdrop-blur-xl flex flex-col ${colSpan} ${rowSpan} shadow-sm dark:shadow-none hover:shadow-2xl dark:hover:shadow-none transition-all duration-500 card-glow`}
                >
                  {/* Background Image with Overlay */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-30 group-hover:opacity-50"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#f8fafc] dark:from-[#030712] via-[#f8fafc]/40 dark:via-[#030712]/40 to-transparent opacity-90 dark:opacity-100" />
                  </div>

                  {/* Reveal Halo on Hover */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] z-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                    <HaloGradient color={idx % 2 === 0 ? "navy" : "red"} className="w-full h-full" />
                  </div>

                  <div className="relative z-10 flex flex-col h-full p-8 md:p-12 justify-end">
                    <div className="flex flex-wrap items-center gap-2 mb-6 cursor-default">
                      {article.isNew && (
                        <span className="px-3 py-1 rounded-full bg-[#E31837] text-[9px] font-black uppercase tracking-[0.2em] text-white shadow-lg shadow-red-500/20">
                          Nouveau
                        </span>
                      )}
                      {(article.tags || []).map((tag: string) => (
                        <button 
                          key={tag} 
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedTag(tag);
                          }}
                          className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-[0.2em] transition-all shadow-lg ${
                            selectedTag === tag 
                              ? "bg-[#E31837] text-white shadow-red-500/20" 
                              : "bg-[#00209F] text-white shadow-navy-500/20 hover:bg-[#E31837]"
                          }`}
                        >
                          {tag}
                        </button>
                      ))}
                      <div className="ml-auto flex items-center gap-2 text-[9px] text-gray-400 font-bold uppercase tracking-widest bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
                        <Clock className="w-3 h-3 text-[#E31837]" />
                        {article.readTime}
                      </div>
                    </div>

                    <h2 className={`font-serif italic font-bold tracking-tight mb-6 group-hover:text-[#E31837] dark:group-hover:text-[#ff4f6a] transition-all duration-300 block leading-[1.1] ${article.size === 'large' ? 'text-3xl md:text-5xl lg:text-7xl text-[#00209F] dark:text-white' : 'text-xl md:text-3xl text-[#00209F] dark:text-gray-200'}`}>
                      {article.title}
                    </h2>

                    {(article.size === 'large' || article.size === 'medium') && (
                      <p className="text-gray-500 dark:text-gray-400 font-light text-sm md:text-base leading-relaxed mb-8 max-w-xl line-clamp-2 md:line-clamp-none">
                        {article.excerpt}
                      </p>
                    )}

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-black/5 dark:border-white/5">
                      <div className="flex items-center gap-2 text-[9px] text-gray-500 font-bold uppercase tracking-[0.2em]">
                        <Calendar className="w-3 h-3 text-[#E31837]" />
                        {article.date}
                      </div>
                      <button 
                        onClick={() => setReadingArticle(article)}
                        className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[#00209F] to-[#E31837] text-white text-[10px] font-black uppercase tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-500/10"
                      >
                        <span>Lire l'article</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>

      {/* Reading Modal */}
      <AnimatePresence>
        {readingArticle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 overflow-hidden"
          >
            <div 
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl"
              onClick={() => setReadingArticle(null)}
            />
            
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              className="relative w-full max-w-5xl max-h-full bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl flex flex-col"
            >
              <button
                onClick={() => setReadingArticle(null)}
                className="absolute top-8 right-8 z-50 p-4 rounded-full bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 transition-all text-slate-800 dark:text-white"
              >
                <ArrowUpRight className="w-6 h-6 rotate-180" />
              </button>

              <div className="overflow-y-auto w-full h-full custom-scrollbar">
                {/* Hero Header */}
                <div className="relative h-64 md:h-[400px] w-full">
                  <img 
                    src={readingArticle.image} 
                    alt={readingArticle.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-slate-900 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-8 left-8 md:left-16 right-8 md:right-16">
                    <div className="flex gap-2 mb-4">
                      {readingArticle.tags?.map((t: string) => (
                        <span key={t} className="px-3 py-1 bg-[#00209F] text-white text-[9px] font-black uppercase tracking-widest rounded-full">{t}</span>
                      ))}
                    </div>
                    <h2 className="text-3xl md:text-5xl font-black text-[#00209F] dark:text-white font-serif italic tracking-tighter leading-tight max-w-3xl">
                      {readingArticle.title}
                    </h2>
                  </div>
                </div>

                {/* Content */}
                <div className="px-8 md:px-20 py-12 md:py-20">
                  <div className="flex items-center gap-6 mb-12 border-b border-gray-100 dark:border-slate-800 pb-8">
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      <Calendar size={14} className="text-[#E31837]" />
                      <span>{readingArticle.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      <Clock size={14} className="text-[#E31837]" />
                      <span>{readingArticle.readTime} de lecture</span>
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      <BookOpen size={14} className="text-[#E31837]" />
                      <span>{readingArticle.category}</span>
                    </div>
                  </div>

                  <div 
                    className="prose prose-slate dark:prose-invert max-w-none 
                    text-base md:text-lg leading-relaxed text-slate-700 dark:text-gray-300
                    prose-h2:text-2xl prose-h2:font-black prose-h2:tracking-tight prose-h2:text-[#00209F] dark:prose-h2:text-blue-400
                    prose-strong:text-slate-900 dark:prose-strong:text-white prose-strong:font-black
                    prose-a:text-[#E31837] prose-a:font-black
                    prose-img:rounded-3xl prose-img:shadow-2xl"
                    dangerouslySetInnerHTML={{ __html: readingArticle.content || readingArticle.excerpt }}
                  />
                  
                  <div className="mt-20 pt-12 border-t border-gray-100 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00209F] to-[#E31837] p-0.5">
                        <div className="w-full h-full rounded-full bg-white dark:bg-slate-900 flex items-center justify-center font-black text-[10px] text-[#00209F] dark:text-white uppercase tracking-tighter">
                          {readingArticle.author ? readingArticle.author.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2) : 'LP'}
                        </div>
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#E31837]">{readingArticle.author || "Rédaction LEPAEH"}</p>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">Think Tank • Haïti</p>
                      </div>
                    </div>
                    
                    <button 
                      onClick={() => setReadingArticle(null)}
                      className="px-8 py-3 rounded-full bg-slate-100 dark:bg-white/5 text-slate-800 dark:text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#E31837] hover:text-white transition-all shadow-md"
                    >
                      Retour aux articles
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
