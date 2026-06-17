import React from 'react';
import { ArrowRight, Bell, ClipboardList } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import HaloGradient from './HaloGradient';
import { useAuth } from '../hooks/AuthContext';

export default function Hero() {
  const { isAuthenticated, setActiveDashboardTab } = useAuth();
  const navigate = useNavigate();

  const fadeInUpVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: (customDelay: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1] as any,
        delay: customDelay,
      },
    }),
  };

  const goToDashboardTab = (tab: string) => {
    setActiveDashboardTab(tab);
    navigate('/dashboard');
  };

  return (
    <div className="relative bg-white dark:bg-[#030712] transition-colors duration-300 pt-28 pb-12 lg:pt-36 lg:pb-16 overflow-hidden flex items-center">
      <div className="relative z-10 w-full max-w-[120rem] mx-auto px-2 sm:px-4 lg:px-8 flex flex-col items-center">
        <motion.div 
          className="w-full relative group"
          initial="hidden"
          animate="visible"
          custom={0.1}
          variants={fadeInUpVariants}
        >
          <img
            src="https://i.postimg.cc/k5Gq3Hg6/lrepaeh.png"
            alt="Hero Graphic"
            className="w-full h-auto object-contain drop-shadow-2xl transform transition-transform duration-700 hover:scale-[1.02] transform-gpu"
          />
        </motion.div>

        <div className="w-full max-w-3xl mx-auto mt-4 sm:-mt-8 -translate-y-2 sm:-translate-y-[40px] md:-translate-y-[75px] text-center flex flex-col items-center relative z-10 px-6">
          <motion.p 
            className="font-serif text-[10px] sm:text-sm tracking-[0.3em] uppercase text-[#E31837] mb-3 font-semibold"
            initial="hidden"
            animate="visible"
            custom={0.3}
            variants={fadeInUpVariants}
          >
            LEADERS ENGAGÉS POUR LE PROGRÈS L'AUTONOMISATION ET L'ÉMERGENCE D'HAÏTI.
          </motion.p>
          
          <motion.h1 
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-[#00209F] dark:bg-gradient-to-r dark:from-[#00209F] dark:to-[#E31837] dark:bg-clip-text dark:text-transparent mb-2 select-none drop-shadow-sm no-outline-hover transition-all transform-gpu will-change-transform will-change-opacity uppercase tracking-tight text-center w-full"
            initial="hidden"
            animate="visible"
            custom={0.45}
            variants={fadeInUpVariants}
          >
            Bienvenue
          </motion.h1>

          <motion.div 
            className="mt-8 flex flex-col sm:flex-row gap-6 justify-center items-center"
            initial="hidden"
            animate="visible"
            custom={0.6}
            variants={fadeInUpVariants}
          >
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => goToDashboardTab('tasks')}
                  className="inline-flex items-center justify-center gap-3 px-12 py-5 text-base font-black uppercase tracking-widest rounded-full text-white bg-gradient-to-r from-[#00209F] to-[#E31837] hover:scale-105 hover:opacity-95 hover:ring-2 hover:ring-offset-2 hover:ring-[#E31837] transition-all duration-300 shadow-[0_8px_30px_rgba(227,24,55,0.2)] focus:outline-none"
                >
                  <ClipboardList className="w-5 h-5" />
                  Mes Tâches
                </button>
                <button
                  onClick={() => goToDashboardTab('notifications')}
                  className="p-5 rounded-full bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 text-[#00209F] dark:text-white hover:text-[#E31837] dark:hover:text-[#E31837] hover:border-[#E31837] hover:scale-110 transition-all duration-300 shadow-lg relative group"
                  aria-label="Notifications"
                >
                  <Bell className="w-6 h-6 group-hover:rotate-12 transition-transform" />
                  <span className="absolute top-4 right-4 w-3 h-3 bg-[#E31837] border-2 border-white dark:border-[#030712] rounded-full animate-pulse"></span>
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/team/postuler"
                  className="inline-flex items-center justify-center px-12 py-5 text-base font-medium uppercase tracking-widest rounded-full text-white bg-gradient-to-r from-[#00209F] to-[#E31837] hover:scale-105 hover:opacity-95 hover:ring-2 hover:ring-offset-2 hover:ring-[#E31837] transition-all duration-300 shadow-[0_8px_30px_rgba(0,0,0,0.12)] focus:outline-none"
                >
                  Rejoignez-nous
                </Link>
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-12 py-5 text-base font-medium uppercase tracking-widest rounded-full text-blue-900 dark:text-gray-100 bg-white dark:bg-[#030712] border border-gray-200 dark:border-white/10 hover:border-[#E31837] dark:hover:border-[#E31837] hover:text-[#E31837] dark:hover:text-[#E31837] transition-all duration-300"
                >
                  Connecter a son compte
                </Link>
              </>
            )}
          </motion.div>
        </div>
      </div>

      {/* Decorative background elements with continuous animation */}
      <HaloGradient color="navy" className="top-0 right-0 -mr-20 -mt-20 w-[40rem] h-[40rem]" />
      <HaloGradient color="navy" className="bottom-0 left-0 -ml-20 -mb-20 w-[30rem] h-[30rem]" />
      <HaloGradient color="red" className="top-0 left-0 -ml-20 -mt-20 w-[35rem] h-[35rem]" />
      <HaloGradient color="red" className="bottom-0 right-0 -mr-20 -mb-20 w-[30rem] h-[30rem]" />
    </div>
  );
}
