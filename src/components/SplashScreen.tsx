import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

// Use a module-level lock to prevent double triggering/flickering in React 18 StrictMode or state updates
let globalSplashShown = false;

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(() => !globalSplashShown);

  // Instant high-speed theme synchronization from storage / system preference
  useEffect(() => {
    if (globalSplashShown) {
      setIsVisible(false);
      return;
    }

    const raw = localStorage.getItem('theme');
    const saved = raw ? raw.replace(/"/g, '') : null;
    const isDark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    
    const html = document.documentElement;
    if (isDark) {
      html.classList.add('dark');
      html.style.backgroundColor = '#030712';
    } else {
      html.classList.remove('dark');
      html.style.backgroundColor = '#f8fafc';
    }

    // 1.2 seconds initial delay, then trigger exit
    const timer = setTimeout(() => {
      setIsVisible(false);
      globalSplashShown = true;
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
           key="splash"
           initial={{ opacity: 1 }}
           exit={{ opacity: 0 }}
           transition={{ duration: 0.5, ease: "easeInOut" }}
           className="fixed inset-0 z-[9999] bg-[#f8fafc] dark:bg-[#030712] overflow-hidden flex flex-col justify-center items-center pointer-events-none transition-colors duration-300"
        >
            {/* Navy Blue Halo Top Right */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 0.15, scale: 1 }}
               transition={{ duration: 2.5, ease: "easeOut" }}
               className="absolute -top-[30%] -right-[20%] w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full bg-[#00209F] dark:bg-[#00209F]/30 blur-[100px]"
            />
            {/* Red Signature Halo Bottom Left */}
            <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 0.12, scale: 1 }}
               transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
               className="absolute -bottom-[30%] -left-[20%] w-[70vw] h-[70vw] max-w-[700px] max-h-[700px] rounded-full bg-[#E31837] dark:bg-[#E31837]/20 blur-[100px]"
            />

            {/* Content Container */}
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                className="relative z-10 w-full max-w-sm px-8 aspect-[2/1] flex flex-col justify-center items-center"
            >
                {/* Image Container with precise aspect-ratio to match object-contain */}
                <div className="relative w-full h-full flex justify-center items-center">
                  {/* Original Logo with its authentic brand colors */}
                  <img 
                     src="https://i.postimg.cc/9fhn58tK/447983.png" 
                     alt="LEPAEH"
                     className="absolute inset-0 w-full h-full object-contain transition-all duration-300"
                  />
                  
                  {/* Shimmer Overlay */}
                  <div className="absolute inset-0 shimmer-mask overflow-hidden pointer-events-none">
                      <div className="absolute -inset-y-1/2 w-[150%] bg-gradient-to-r from-transparent via-white/80 to-transparent animate-luxury-shimmer blur-[1px] dark:via-white/40" />
                  </div>
                </div>
            </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
