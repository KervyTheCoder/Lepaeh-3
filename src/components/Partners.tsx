import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

type Partner = {
  name: string;
  image: string;
};

const PartnerLogo: React.FC<{ partner: Partner }> = ({ partner }) => {
  const [imgSrc, setImgSrc] = React.useState(partner.image);
  const [isHovered, setIsHovered] = React.useState(false);

  // Sync image source if partner object changes
  React.useEffect(() => {
    setImgSrc(partner.image);
  }, [partner.image]);

  return (
    <div 
      className="flex justify-center items-center w-48 sm:w-64 h-24 sm:h-32 px-8 shrink-0 transition-all duration-500 ease-in-out cursor-pointer hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img 
        src={imgSrc} 
        alt={partner.name}
        loading="lazy"
        className={`max-w-full max-h-full object-contain transition-all duration-500 ease-in-out ${isHovered ? 'opacity-100 grayscale-0' : 'opacity-50 grayscale dark:opacity-100 dark:grayscale-0'}`}
        onError={() => {
          setImgSrc('https://i.postimg.cc/5QcJg7Jk/logo.png');
        }}
      />
    </div>
  );
}

export default function Partners() {
  const [partners, setPartners] = React.useState<Partner[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    const q = query(collection(db, 'partners'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const partnersData = snapshot.docs.map(doc => ({
        name: doc.data().name,
        image: doc.data().logoUrl || 'https://i.postimg.cc/5QcJg7Jk/logo.png'
      }));
      setPartners(partnersData);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching partners:", error);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (partners.length === 0 && !isLoading) {
    return null;
  }

  return (
    <section className="bg-white dark:bg-[#030712] py-10 sm:py-14 relative overflow-hidden transition-colors" id="partners">
      
      {/* Top Title Container */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-6 sm:mb-8 flex flex-col items-center relative z-10">
        <motion.h2 
          className="luxury-title font-serif text-3xl sm:text-4xl tracking-wide select-none no-outline-hover text-slate-900 dark:text-white uppercase"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="text-[#00209F] dark:text-blue-400">Nos</span> <span className="text-[#E31837]">Partenaires</span>
        </motion.h2>
      </div>

      {/* Marquee Banner */}
      <div className="relative w-full h-32 sm:h-40 bg-white/50 dark:bg-[#030712]/50 backdrop-blur-sm border-y border-gray-100 dark:border-white/5 shadow-[0_-4px_20px_rgba(0,0,0,0.02),0_4px_20px_rgba(0,0,0,0.02)] transition-colors flex items-center overflow-hidden">
        
        {/* Decorative background elements for subtle gradient animation effect inside the banner area */}
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-blue-200/30 dark:bg-blue-900/20 blur-[80px] pointer-events-none transition-colors duration-300"></div>
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-[#E31837]/5 dark:bg-[#E31837]/10 blur-[80px] pointer-events-none transition-colors duration-300"></div>

        {/* Animation en arrière-plan (Logos) */}
        <div className="absolute inset-0 flex items-center pl-[150px] sm:pl-[250px]">
          <div className="flex animate-marquee hover:![animation-play-state:paused] min-w-max">
            {/* First original set */}
            <div className="flex items-center shrink-0">
              {partners.map((partner, idx) => (
                <PartnerLogo key={`${partner.name}-1-${idx}`} partner={partner} />
              ))}
            </div>
            {/* Second duplicate set for seamless scrolling */}
            <div className="flex items-center shrink-0">
              {partners.map((partner, idx) => (
                <PartnerLogo key={`${partner.name}-2-${idx}`} partner={partner} />
              ))}
            </div>
          </div>
        </div>

        {/* Le Bloc Fixe à Gauche */}
        <div className="relative z-10 h-full w-64 sm:w-80 flex flex-col justify-center pl-6 sm:pl-12 bg-gradient-to-r from-white via-white to-transparent dark:from-[#030712] dark:via-[#030712] dark:to-transparent pointer-events-none">
          <div className="pointer-events-auto w-fit pr-12">
            <Link to="/partners" className="group flex items-center gap-2 text-xs sm:text-sm font-lato font-semibold text-[#00209F] dark:text-white hover:text-[#E31837] dark:hover:text-[#E31837] transition-colors uppercase">
              VOIR PLUS
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}


