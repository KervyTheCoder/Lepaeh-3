import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HaloGradient from './HaloGradient';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

export default function Projects() {
  const [culturalActivities, setCulturalActivities] = useState<any[]>([]);

  useEffect(() => {
    const q = query(collection(db, 'cultural_activities'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCulturalActivities(data.slice(0, 3)); // Showing top 3 as in original design
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="bg-[#FAFAFA] dark:bg-[#030712] py-10 md:py-14 transition-colors" id="events">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div 
          className="text-center mb-8 md:mb-10"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="luxury-title text-3xl sm:text-4xl tracking-wide text-[#00209F] dark:text-white">
            <span className="text-[#00209F]">Activité culturelle et</span> <span className="text-[#E31837]">éducative</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg font-light tracking-wide text-slate-500 dark:text-gray-400">
            Des actions réelles menant à un changement concret sur le terrain.
          </p>
        </motion.div>
 
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 lg:gap-12">
          {culturalActivities.map((activity, idx) => (
            <motion.div 
              key={activity.id} 
              className="group relative flex flex-col rounded-[1.5rem] sm:rounded-[2rem] bg-white dark:bg-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-none hover:shadow-[0_20px_60px_rgb(0,0,0,0.08)] active:scale-95 hover:ring-2 hover:ring-[#E31837] dark:hover:ring-[#E31837] border border-transparent dark:border-white/10 dark:hover:border-transparent transition-all duration-500 overflow-hidden transform hover:-translate-y-2 no-outline-hover bg-white/20 dark:bg-white/5 transform-gpu cursor-pointer card-glow animate-fade-in"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Halo Glow Effect */}
              <HaloGradient color={idx % 2 === 0 ? 'navy' : 'red'} className="inset-0" />
              <div className="flex-shrink-0 relative overflow-hidden h-24 sm:h-64 bg-slate-800/50">
                <img className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] transform-gpu" src={activity.image} alt={activity.title} loading="lazy" />
              </div>
              <div className="flex-1 p-3 sm:p-10 flex flex-col justify-between relative z-10">
                <div className="flex-1">
                  <p className="text-[10px] sm:text-sm font-medium tracking-widest uppercase text-[#002147] dark:text-blue-300 mb-1 sm:mb-4">
                    {activity.levelName}
                  </p>
                  <div className="block mt-1 sm:mt-2 no-outline-hover">
                    <p className="text-[13px] sm:text-2xl font-bold leading-tight text-[#00209F] dark:text-white group-hover:text-[#E31837] dark:group-hover:text-[#E31837] mb-1 sm:mb-4 tracking-wide transition-colors duration-300">
                      {activity.title}
                    </p>
                    <p className="text-[11px] sm:text-base text-slate-500 dark:text-gray-400 font-light leading-relaxed">
                      {activity.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link 
            to="/programme/activites" 
            className="group flex items-center gap-4 px-12 py-5 rounded-full border border-black/10 dark:border-white/10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 dark:text-gray-400 hover:text-[#00209F] dark:hover:text-blue-400 hover:border-[#00209F]/30 dark:hover:border-blue-400/30 transition-all duration-300"
          >
            VOIR TOUTES NOS ACTIVITÉS
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
