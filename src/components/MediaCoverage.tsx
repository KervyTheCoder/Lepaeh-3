import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import HaloGradient from './HaloGradient';

import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';

export default function MediaCoverage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, 'lepaeh_in_the_media'), orderBy('createdAt', 'desc'), limit(10));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const mediaData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Map fields to match UI expectations
        media: doc.data().mediaName,
        excerpt: doc.data().description,
        image: doc.data().logoUrl || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop',
        link: doc.data().url
      }));
      setArticles(mediaData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching media entries:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft } = scrollContainerRef.current;
      const cards = scrollContainerRef.current.children;
      
      // Index 1 is the first card element (index 0 is the left spacer)
      const cardElement = cards[1] as HTMLElement;
      if (cardElement) {
        const cardWidth = cardElement.getBoundingClientRect().width;
        // Card width + Gap spacing (gap is 20px on sm/mobile/tablet, 32px on lg/desktop)
        const gap = window.innerWidth >= 1024 ? 32 : 20;
        const scrollAmount = cardWidth + gap;
        const targetScroll = direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
        
        scrollContainerRef.current.scrollTo({
          left: targetScroll,
          behavior: 'smooth'
        });
      }
    }
  };

  if (!isLoading && articles.length === 0) {
    return null;
  }

  return (
    <section className="bg-[#FAFAFA] dark:bg-[#030712] py-10 md:py-14 border-t border-gray-100 dark:border-white/5 overflow-hidden transition-colors" id="media">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Heading */}
        <motion.div 
          className="text-center mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="luxury-title text-3xl sm:text-4xl tracking-wide select-none text-[#00209F] dark:text-white">
            <span className="text-[#00209F]">Médias</span> <span className="text-[#E31837]">& Presse</span>
          </h2>
          <p className="mt-2 text-[10px] sm:text-xs font-bold tracking-widest uppercase text-gray-400 dark:text-gray-500">
            LEAD HAÏTI DANS LES MÉDIAS
          </p>
        </motion.div>

        {/* Relative Slider Wrapper with Arrows */}
        <div className="relative group/carousel">
          
          {/* Left Navigation Arrow - Elegant Rond Button */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-2 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 rounded-full bg-white dark:bg-white/5 text-[#00209F] dark:text-white hover:text-[#E31837] dark:hover:text-[#E31837] hover:scale-110 active:scale-95 shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:shadow-none border border-gray-100/80 dark:border-white/10 transition-all duration-300 focus:outline-none cursor-pointer backdrop-blur-md"
            aria-label="Article précédent"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.5]" />
          </button>

          {/* Fully Center-Aligned Horizontally Scrollable Row Container */}
          {/* We break out to screen-width using `w-screen relative left-1/2 -translate-x-1/2` */}
          <div className="w-screen relative left-1/2 -translate-x-1/2 overflow-x-hidden">
            <div 
              ref={scrollContainerRef}
              className="flex flex-row overflow-x-auto snap-x snap-mandatory gap-5 lg:gap-8 pb-8 pt-2 scrollbar-none scroll-smooth"
            >
              {/* Responsive spacers to perfectly snap-center the FIRST article on all devices */}
              <div className="flex-shrink-0 w-[10vw] sm:w-[20vw] md:w-[25vw] lg:w-[calc(50vw-16rem)]" />

              {isLoading ? (
                <div className="flex items-center justify-center w-full py-20">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 border-4 border-[#00209F] border-t-[#E31837] rounded-full animate-spin mb-4" />
                    <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Consultation de la presse...</p>
                  </div>
                </div>
              ) : articles.length === 0 ? (
                <div className="flex items-center justify-center w-full py-20 bg-slate-50 dark:bg-slate-900/40 rounded-3xl mx-6">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest italic">Aucun écho média pour le moment.</p>
                </div>
              ) : (
                articles.map((article, idx) => (
                  <motion.div
                    key={article.id}
                    onClick={() => setSelectedArticle(article)}
                    className="snap-center flex-shrink-0 w-[80vw] sm:w-[60vw] md:w-[50vw] lg:w-[32rem] group relative bg-white dark:bg-white/5 rounded-2xl shadow-sm hover:shadow-md dark:shadow-none border border-gray-100/50 hover:border-gray-200/50 dark:border-white/10 dark:hover:border-white/20 transition-all duration-500 flex flex-col justify-between overflow-hidden no-outline-hover cursor-pointer backdrop-blur-sm sm:backdrop-blur-md group-hover:backdrop-blur-xl transform-gpu card-glow"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.9, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                  >
                  {/* Halo Glow Effect */}
                  <HaloGradient color={idx % 2 === 0 ? 'navy' : 'red'} className="inset-0" />
                  
                  {/* Image Container */}
                  <div className="relative overflow-hidden h-40 sm:h-48 lg:h-56 rounded-t-lg bg-slate-800/50">
                    <img 
                      className="h-full w-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-500 ease-in-out transform-gpu" 
                      src={article.image} 
                      alt={article.title} 
                      loading="lazy"
                    />
                  </div>

                  {/* Content Box */}
                  <div className="p-5 sm:p-6 lg:p-8 flex flex-col flex-grow justify-start">
                    {/* Media Name - Hidden on small mobile but shown beautifully on tablet/desktop */}
                    <p className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#E31837] mb-2">
                      {article.media}
                    </p>

                    {/* Article Title */}
                    <h3 className="font-serif text-sm sm:text-base lg:text-xl font-bold text-[#00209F] dark:text-white group-hover:text-[#E31837] dark:group-hover:text-[#E31837] mb-2 lg:mb-3 leading-snug transition-colors duration-300 line-clamp-2 lg:line-clamp-none">
                      {article.title}
                    </h3>

                    {/* Excerpt */}
                    <p className="text-xs sm:text-sm lg:text-base text-slate-500 dark:text-gray-400 font-light leading-relaxed line-clamp-2 sm:line-clamp-3 mb-4 lg:mb-6">
                      {article.excerpt}
                    </p>

                    {/* Read Link */}
                    <div className="mt-auto pt-2">
                      <span 
                        className="inline-flex items-center text-[10px] sm:text-xs lg:text-sm font-semibold tracking-wider uppercase text-[#00209F] dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] transition-colors duration-300 no-outline-hover"
                      >
                        Continuer à lire <span className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300">&rarr;</span>
                      </span>
                    </div>
                  </div>

                </motion.div>
              )))}

              {/* Responsive spacers to perfectly snap-center the LAST article on all devices */}
              <div className="flex-shrink-0 w-[10vw] sm:w-[20vw] md:w-[25vw] lg:w-[calc(50vw-16rem)]" />
            </div>
          </div>

          {/* Right Navigation Arrow - Elegant Rond Button */}
          <button
            onClick={() => scroll('right')}
            className="absolute right-2 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 p-3 sm:p-4 rounded-full bg-white dark:bg-white/5 text-[#00209F] dark:text-white hover:text-[#E31837] dark:hover:text-[#E31837] hover:scale-110 active:scale-95 shadow-[0_4px_20px_rgba(0,0,0,0.06)] dark:shadow-none border border-gray-100/80 dark:border-white/10 transition-all duration-300 focus:outline-none cursor-pointer backdrop-blur-md"
            aria-label="Article suivant"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.5]" />
          </button>

        </div>

      </div>

      {/* Interactive Lightbox / Modal Overlay */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark blur backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              transition={{ duration: 0.3 }}
            />
            
            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl bg-white dark:bg-[#030712] rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col border border-gray-100 dark:border-white/10 card-glow"
            >
              {/* Close Button X with white circular backdrop */}
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/90 dark:bg-black/50 hover:bg-white dark:hover:bg-black/80 text-gray-700 dark:text-white hover:text-gray-900 border border-gray-100 dark:border-white/10 shadow-md transition-all duration-300 pointer-events-auto backdrop-blur-md"
                aria-label="Fermer"
              >
                <X className="w-5 h-5 stroke-[2]" />
              </button>

              {/* Large Image Header */}
              <div className="relative h-48 sm:h-72 w-full overflow-hidden">
                <img 
                  src={selectedArticle.image} 
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Text / Body Content */}
              <div className="p-6 sm:p-10 flex flex-col">
                {/* Media Tag with Signature Red Color */}
                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#E31837] mb-2 sm:mb-3 block">
                  {selectedArticle.media}
                </span>

                {/* Playfair Display Bleu Officiel Title */}
                <h3 className="font-serif text-lg sm:text-2xl font-bold text-[#00209F] dark:text-white mb-4 sm:mb-6 leading-snug">
                  {selectedArticle.title}
                </h3>

                {/* Full elegant excerpt */}
                <p className="text-xs sm:text-base text-gray-600 dark:text-gray-300 font-light leading-relaxed mb-4 sm:mb-6">
                  {selectedArticle.excerpt}
                </p>

                {/* Complete polished paragraph body context to keep the modal realistic & comprehensive */}
                <p className="text-xs sm:text-base text-gray-500 dark:text-gray-400 font-light leading-relaxed mb-6">
                  Cette publication met en lumière la vision solide portée par Lead Haïti. En orchestrant des formations spécialisées et en unissant les forces vives locales, l'organisation permet de revitaliser le dialogue civique, d'établir des connexions solides et d'instaurer des projets éducatifs, entrepreneuriaux et de citoyenneté durable en Haïti.
                </p>

                {selectedArticle.link && selectedArticle.link !== '#' && (
                  <div className="mt-2 text-left">
                    <a 
                      href={selectedArticle.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-[#00209F] to-[#E31837] text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:scale-105 hover:ring-2 hover:ring-offset-2 hover:ring-[#E31837] focus:outline-none"
                    >
                      Consulter l'article original sur {selectedArticle.media}
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

