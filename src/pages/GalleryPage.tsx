import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { X, Calendar, MapPin, Users, Presentation, Focus } from 'lucide-react';
import { Link } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav';

import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

const CATEGORIES = ['Toutes', 'Événements', 'Terrain', 'Conférences'];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState('Toutes');
  const [galleryList, setGalleryList] = useState<any[]>([]);
  const [selectedImage, setSelectedImage] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const items = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          icon: data.category === 'Terrain' ? MapPin :
                data.category === 'Conférences' ? Users : Presentation
        };
      });
      setGalleryList(items);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching gallery:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const { scrollYProgress } = useScroll();

  const filteredData = galleryList.filter(item => 
    activeFilter === 'Toutes' ? true : item.category === activeFilter
  );

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#010409] pt-32 pb-24 transition-colors duration-500 overflow-hidden">
      <SecondaryNav />
      {/* Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-[#00209F]/5 dark:bg-[#00209F]/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] bg-[#E31837]/5 dark:bg-[#E31837]/10 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full mb-16">
        <header className="mb-16">
          <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase mb-4 block">PORTFOLIO VISUEL</span>
          <h1 className="text-4xl sm:text-7xl font-bold font-serif tracking-tight text-[#00209F] leading-[1.1]">
            Gallerie <span className="text-[#E31837]">Cinématiques</span>
          </h1>
          <p className="mt-6 text-lg text-slate-500 dark:text-gray-400 max-w-2xl font-light leading-relaxed">
            Une exploration visuelle de l'impact LEPAEH sur le terrain. Nos actions historiques capturées, illustrant l'engagement et l'excellence.
          </p>
        </header>

        {/* Minimalist Filters */}
        <div className="flex flex-wrap items-center gap-4 border-b border-[#00209F]/10 dark:border-white/10 pb-6 mb-12">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`relative px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-widest transition-colors duration-300 ${
                activeFilter === category 
                  ? 'text-[#E31837]' 
                  : 'text-slate-500 hover:text-[#00209F] dark:text-gray-400 dark:hover:text-white'
              }`}
            >
              {category}
              {activeFilter === category && (
                <motion.div 
                  layoutId="activeGalleryFilter"
                  className="absolute bottom-[-25px] left-0 right-0 h-[2px] bg-[#E31837]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Cinematic Masonry Layout */}
      <div className="max-w-[1400px] mx-auto px-6 w-full">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-40">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-4 border-[#00209F]/20 border-t-[#E31837] rounded-full"
            />
            <p className="mt-6 text-[10px] font-black tracking-widest text-[#00209F] uppercase">Initialisation des archives cinématographiques...</p>
          </div>
        ) : filteredData.length === 0 ? (
          <div className="text-center py-40">
            <p className="text-slate-400 font-serif italic text-lg">La galerie est actuellement vide.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[250px] sm:auto-rows-[300px] gap-6 sm:gap-8 grid-flow-dense"
          >
            <AnimatePresence mode="popLayout">
              {filteredData.map((item) => (
                <GalleryItem 
                  key={item.id} 
                  item={item} 
                  onClick={() => setSelectedImage(item)} 
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Immersive Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 lg:p-16 backdrop-blur-3xl bg-black/80"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 sm:top-10 sm:right-10 text-white/50 hover:text-white transition-colors p-2 z-50 bg-black/20 rounded-full"
            >
              <X className="w-8 h-8" strokeWidth={1.5} />
            </button>

            <motion.div
              layoutId={`gallery-item-${selectedImage.id}`}
              className="w-full max-w-[1400px] h-full max-h-[90vh] bg-[#010409]/90 border border-[#00209F]/30 rounded-2xl sm:rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row shadow-[0_0_100px_rgba(0,32,159,0.3)] relative"
            >
              {/* Image Section */}
              <div className="w-full lg:w-[65%] h-[40vh] sm:h-[50vh] lg:h-full relative overflow-hidden bg-black flex items-center justify-center">
                 <img 
                   src={selectedImage.image} 
                   alt={selectedImage.title}
                   className="w-full h-full object-cover sm:object-contain lg:object-cover border-r border-[#00209F]/20"
                 />
                 {/* Vignette Overlay for cinematic feel */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
              </div>

              {/* Editorial Legend Section */}
              <div className="w-full lg:w-[35%] p-8 sm:p-12 lg:p-16 flex flex-col justify-center bg-gradient-to-b from-[#010409] to-[#040A1A]">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E31837]/10 text-[#E31837] text-[10px] font-black tracking-widest uppercase mb-8 w-fit border border-[#E31837]/20">
                  <selectedImage.icon className="w-3.5 h-3.5" />
                  {selectedImage.category}
                </div>
                
                <h2 className="text-3xl sm:text-5xl font-bold font-serif text-white tracking-tight leading-[1.1] mb-6">
                  {selectedImage.title}
                </h2>
                
                <div className="flex items-center gap-2 text-slate-400 mb-10">
                  <Calendar className="w-4 h-4" />
                  <span className="text-xs font-bold tracking-widest uppercase">{selectedImage.date}</span>
                </div>

                <div className="w-12 h-[1px] bg-[#00209F] mb-10" />

                <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed font-lato">
                  {selectedImage.description}
                </p>

                {/* Decorative Elements */}
                <div className="mt-auto pt-16 hidden lg:block">
                  <div className="flex items-center gap-4 opacity-30">
                    <span className="w-8 h-8 rounded-full border border-white flex items-center justify-center text-[10px]">LH</span>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-white font-bold">Archives LEPAEH</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Separate component to handle individual transform hooks robustly
function GalleryItem({ item, onClick, scrollYProgress }: { item: any, onClick: () => void, scrollYProgress: any, key?: React.Key }) {
  // Translate Y based on speed for light parallax
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * item.speed]);

  const spanClass = 
    item.size === 'horizontal' ? 'col-span-1 md:col-span-2 row-span-1' :
    item.size === 'vertical' ? 'col-span-1 sm:row-span-2' : 
    'col-span-1 row-span-1';

  return (
    <motion.div
      layout
      layoutId={`gallery-item-${item.id}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`relative group cursor-pointer rounded-xl overflow-hidden border border-[#00209F]/20 dark:border-[#00209F]/50 shadow-sm dark:shadow-none ${spanClass}`}
      onClick={onClick}
      style={{ y }}
    >
      {/* Signature Glow Effect behind image (visible on hover) */}
       <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#002147]/60 via-[#E31837]/30 to-transparent opacity-0 group-hover:opacity-100 blur-[60px] transition-opacity duration-700 z-0 pointer-events-none mix-blend-screen" />

      {/* Image container */}
      <div className="w-full h-full relative z-10 overflow-hidden bg-black">
        <img 
          src={item.image} 
          alt={item.title}
          className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 filter grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-110"
        />
        
        {/* Hover Text Info Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#010409]/90 relative via-[#010409]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pb-10 px-8 flex flex-col justify-end">
          <span className="text-[10px] font-black tracking-widest text-[#E31837] uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
             {item.date}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold font-serif text-white leading-tight transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
            {item.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}
