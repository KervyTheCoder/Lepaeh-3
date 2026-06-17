import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';
import DepartmentGears from '../components/DepartmentGears';

export default function DepartmentsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white overflow-x-hidden transition-colors duration-500 font-sans relative">
      <SecondaryNav />
      
      {/* 1. Hero Section 'Structure de Force' */}
      <header className="relative pt-48 pb-10 px-6 overflow-hidden bg-white dark:bg-[#030712] transition-colors duration-500">
        {/* Background Texture Logic */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.05]" 
          style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }} 
        />
        
        <div className="absolute inset-0 z-0">
          <HaloGradient color="red" className="top-1/4 -right-1/4 w-[1000px] h-[1000px] opacity-10 dark:opacity-40" />
          <HaloGradient color="navy" className="bottom-1/4 -left-1/4 w-[1000px] h-[1000px] opacity-10 dark:opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-black tracking-[0.6em] text-[#E31837] uppercase block mb-10">
              ARCHITECTURE INSTITUTIONNELLE
            </span>
            <h1 className="text-5xl lg:text-9xl font-bold font-serif mb-12 tracking-tighter leading-none text-[#00209F] dark:text-white">
              <span className="text-[#00209F] dark:text-[#00209F]">L'Ingénierie de</span> <br />
              <span className="text-[#E31837]">l'Organisation</span>
            </h1>
            <p className="text-xl lg:text-2xl text-slate-500 dark:text-gray-400 max-w-4xl mx-auto font-light leading-relaxed">
              Une structure à 8 pôles synergiques conçue pour transformer la vision stratégique en impact social concret. Une rigueur organisationnelle au service d'Haïti.
            </p>
          </motion.div>
        </div>
      </header>

      {/* 2. Mechanism of Departments (Beautiful interactive spinning gears) */}
      <main className="relative z-10">
        <DepartmentGears />
      </main>

      <Footer />
    </div>
  );
}
