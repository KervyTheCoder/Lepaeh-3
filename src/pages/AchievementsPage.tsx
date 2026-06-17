import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import { Star, Settings, Cloud, FlaskConical, Rocket } from 'lucide-react';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

const ICONS = [Star, Settings, Cloud, FlaskConical, Rocket];
const COLORS = ["bg-[#00209F]", "bg-green-500", "bg-orange-500", "bg-teal-500", "bg-[#E31837]"];
const ALIGNS = ["right", "left", "left", "right", "right"];
const POSITIONS = [
  { top: "5%", left: "50%" },
  { top: "25.6%", left: "80%" },
  { top: "50%", left: "50%" },
  { top: "74.4%", left: "20%" },
  { top: "95%", left: "50%" }
];

export default function AchievementsPage() {
  const [activePin, setActivePin] = useState<number | null>(null);
  const [realisations, setRealisations] = useState<any[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const q = query(collection(db, 'realisations'), orderBy('step', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc, index) => {
        const item = doc.data();
        const iconIndex = index % ICONS.length;
        const colorIndex = index % COLORS.length;
        const alignIndex = index % ALIGNS.length;
        // Calculate a safe vertical top percentage ensuring no overlap and extending the page if needed
        const topPercentage = Math.max(5, (index / Math.max(1, snapshot.docs.length - 1)) * 95);
        const cycle = index % 4;
        let leftPercentage = "50%";
        if (cycle === 1) leftPercentage = "80%";
        else if (cycle === 3) leftPercentage = "20%";

        return {
          id: doc.id,
          step: item.step || index + 1,
          title: item.title || `REALISATION ${index + 1}`,
          desc: item.description || '',
          year: item.year || '',
          imageUrl: item.image || '',
          icon: React.createElement(ICONS[iconIndex], { className: "w-5 h-5 sm:w-6 sm:h-6 text-white" }),
          color: COLORS[colorIndex],
          align: ALIGNS[alignIndex],
          pos: { top: `${topPercentage}%`, left: leftPercentage }
        };
      });
      setRealisations(data);
    });
    return () => unsubscribe();
  }, []);

  return (
     <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col font-sans overflow-hidden">
        <SecondaryNav />
        
        <main className="flex-grow pt-32 pb-40 px-4 sm:px-6">
           <div className="max-w-5xl mx-auto relative">
              <div className="text-center mb-20 relative z-10">
                 <h1 className="text-4xl sm:text-5xl font-black text-[#00209F] dark:text-white tracking-tight uppercase">
                    NOS RÉALISATIONS
                 </h1>
                 <p className="mt-4 text-slate-500 dark:text-gray-400 font-medium text-lg">
                    Une histoire d'impact et d'engagement.
                 </p>
              </div>

              {/* Desktop Roadmap (S-Curve) with 3D Perspective */}
              <div 
                className="relative w-full max-w-full overflow-x-hidden overflow-y-hidden h-[700px] md:h-[900px]" 
                style={{ perspective: isMobile ? "800px" : "1500px" }}
              >
                 <div 
                   className="absolute inset-x-2 md:inset-x-8 inset-y-8 md:inset-y-12" 
                   style={{ 
                     transformStyle: "preserve-3d", 
                     transform: isMobile 
                       ? "rotateX(30deg) rotateZ(0deg) scale(0.85)" 
                       : "rotateX(45deg) rotateZ(0deg) scaleY(1.2)" 
                   }}
                 >
                    {/* Dark/Thick road layer for 3D depth */}
                    <svg className="absolute inset-0 w-full h-full opacity-60 dark:opacity-40" style={{ transform: "translateZ(-20px)" }} viewBox="0 0 100 100" preserveAspectRatio="none">
                       <path 
                         d="M 50 0 L 50 5 C 90 5, 90 45, 50 50 C 10 55, 10 95, 50 95 L 50 100" 
                         stroke="#334155" 
                         strokeWidth="100" 
                         fill="none" 
                         vectorEffect="non-scaling-stroke" 
                         strokeLinecap="round"
                       />
                    </svg>
                    
                    <svg className="absolute inset-0 w-full h-full drop-shadow-xl opacity-90 dark:opacity-80" style={{ transform: "translateZ(0px)" }} viewBox="0 0 100 100" preserveAspectRatio="none">
                       <path 
                         d="M 50 0 L 50 5 C 90 5, 90 45, 50 50 C 10 55, 10 95, 50 95 L 50 100" 
                         stroke="#475569" 
                         strokeWidth="100" 
                         fill="none" 
                         vectorEffect="non-scaling-stroke" 
                         strokeLinecap="round"
                       />
                       <path 
                         d="M 50 0 L 50 5 C 90 5, 90 45, 50 50 C 10 55, 10 95, 50 95 L 50 100" 
                         stroke="white" 
                         strokeWidth="6" 
                         strokeDasharray="24 24" 
                         fill="none" 
                         vectorEffect="non-scaling-stroke" 
                       />
                    </svg>

                    {realisations.map((node) => (
                       <div 
                          key={node.step}
                          className="absolute z-10 w-0 h-0 transition-all duration-700"
                          style={{ 
                            top: node.pos.top, 
                            left: node.pos.left, 
                            transformStyle: "preserve-3d"
                          }}
                       >
                         {/* Drop shadow on asphalt */}
                         <div className="absolute w-12 h-4 sm:w-16 sm:h-5 bg-black/40 blur-[4px] sm:blur-[6px] rounded-[100%]" style={{ transform: "translate(-50%, -50%) translateZ(1px)" }}></div>

                         {/* Stand up vertically: inverse transform to stand straight towards camera */}
                         <div className="absolute" style={{ bottom: "0px", left: "-32px", width: "64px", transformOrigin: "bottom center", transform: "translateZ(2px) scaleY(0.83333) rotateX(-45deg)" }}>
                           <motion.div 
                              initial={{ opacity: 0, y: 30 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true, margin: "-100px" }}
                              className="relative z-20 group cursor-pointer flex flex-col items-center"
                              onClick={() => setActivePin(activePin === node.step ? null : node.step)}
                           >
                              {/* 3D Map Pin */}
                              <div 
                                 className={`relative flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-[50%_50%_50%_0] border-[4px] border-white dark:border-slate-800 transition-transform duration-300 ${activePin === node.step ? '-translate-y-2 scale-110' : 'group-hover:-translate-y-2 group-hover:scale-110'} ${node.color} shrink-0`}
                                 style={{ 
                                   transform: 'rotate(-45deg)', 
                                   transformOrigin: '50% 50%', 
                                   marginBottom: '10px',
                                   filter: 'drop-shadow(0 15px 10px rgba(0,0,0,0.3))' 
                                 }}
                              >
                                 <div className="w-full h-full flex items-center justify-center font-bold text-white text-lg sm:text-2xl" style={{ transform: 'rotate(45deg)' }}>
                                     {node.step}
                                 </div>
                              </div>
                              
                              <span className={`absolute -top-2 sm:-top-3 -right-2 sm:-right-3 w-7 h-7 sm:w-9 sm:h-9 bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-full flex items-center justify-center shadow-md border border-slate-200 dark:border-slate-700 transition-transform duration-300 ${activePin === node.step ? 'scale-110 -translate-y-2' : 'group-hover:scale-110 group-hover:-translate-y-2'} z-30`}>
                                {(React.cloneElement as any)(node.icon, { className: `w-3.5 h-3.5 sm:w-4 sm:h-4 text-[${node.color.replace('bg-[', '').replace(']', '')}] text-blue-500 md:text-currentColor` })}
                              </span>
                              
                              {/* Infobubble Tooltip */}
                              <div className={`hidden md:block absolute ${node.align === 'right' ? 'left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-[108%] ml-0 md:ml-4' : 'left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-auto md:right-[108%] mr-0 md:mr-4'} bottom-[110%] md:bottom-8 w-56 sm:w-64 md:w-72 bg-white dark:bg-slate-800 p-4 sm:p-5 rounded-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.2)] border border-slate-100 dark:border-slate-700/50 cursor-default transition-all duration-300 z-30 ${activePin === node.step ? 'opacity-100 pointer-events-auto -translate-y-2' : 'opacity-0 pointer-events-none group-hover:opacity-100 group-hover:-translate-y-2 group-hover:pointer-events-auto'}`}>
                                 <div className={`absolute -bottom-2 md:bottom-4 w-4 h-4 bg-white dark:bg-slate-800 rotate-45 transform left-1/2 -translate-x-1/2 md:translate-x-0 border-r border-b ${node.align === 'right' ? 'md:-left-2 md:border-r-0 md:border-l md:border-b' : 'md:-right-2 md:border-b-0 md:border-r md:border-t'} border-slate-100 dark:border-slate-700/50`}></div>
                                 {node.imageUrl && (
                                   <div className="w-full h-32 mb-3 bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden">
                                     <img src={node.imageUrl} alt={node.title} className="w-full h-full object-cover" />
                                   </div>
                                 )}
                                 <h4 className="font-bold text-slate-900 dark:text-white text-[14px] sm:text-[15px] uppercase leading-tight mb-2 hover:text-[#00209F] dark:hover:text-blue-400 transition-colors">{node.title} {node.year && `(${node.year})`}</h4>
                                 <p className="text-slate-500 dark:text-slate-400 text-[12px] sm:text-[13px] leading-relaxed">{node.desc}</p>
                              </div>
                           </motion.div>
                         </div>
                       </div>
                    ))}

                    {/* End Goal: Finish Line */}
                    <div 
                      className="absolute left-[50%] z-20 w-0 h-0"
                      style={{ top: "100%", transformStyle: "preserve-3d" }}
                    >
                        {/* Shadow */}
                        <div className="absolute w-20 h-6 bg-black/40 blur-[6px] rounded-[100%]" style={{ transform: "translate(-50%, -50%) translateZ(1px)" }}></div>
                        
                        <div className="absolute" style={{ bottom: "0px", left: "-140px", width: "280px", transformOrigin: "bottom center", transform: "translateZ(2px) scaleY(0.83333) rotateX(-45deg)" }}>
                          <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative flex flex-col items-center group cursor-pointer"
                          >
                            <div className="w-16 h-16 transform -rotate-12 bg-white rounded-xl shadow-[0_15px_15px_-5px_rgba(0,0,0,0.3)] overflow-hidden border-[4px] border-slate-800 flex flex-wrap group-hover:scale-110 transition-transform duration-300">
                               <div className="w-1/2 h-1/2 bg-slate-900"></div><div className="w-1/2 h-1/2 bg-white"></div>
                               <div className="w-1/2 h-1/2 bg-white"></div><div className="w-1/2 h-1/2 bg-slate-900"></div>
                            </div>
                            <div className="mt-4 mb-6 md:mb-8 bg-white dark:bg-slate-800 px-6 py-4 rounded-xl shadow-[0_20px_50px_-5px_rgba(0,0,0,0.15)] border border-slate-100 dark:border-slate-700 text-center w-[280px]">
                              <p className="font-bold text-slate-900 dark:text-white text-sm">ÉVOLUTION CONTINUE</p>
                              <p className="text-slate-500 dark:text-slate-400 text-xs mt-1 leading-relaxed">Mises à jour et nouvelles fonctionnalités.</p>
                            </div>
                          </motion.div>
                        </div>
                    </div>
                 </div>
              </div>
           </div>
                     {/* Mobile Modal Overlay */}
            <AnimatePresence>
              {isMobile && activePin !== null && (
                <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={() => setActivePin(null)}>
                  {realisations
                    .filter((node) => node.step === activePin)
                    .map((node) => (
                      <motion.div
                        key={node.step}
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-sm bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700/50 cursor-default font-sans text-left"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {node.imageUrl && (
                          <div className="w-full h-36 mb-4 bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden">
                            <img src={node.imageUrl} alt={node.title} className="w-full h-full object-cover" />
                          </div>
                        )}
                        <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-white ${node.color} mb-3`}>
                          Étape {node.step}
                        </span>
                        <h4 className="font-bold text-slate-900 dark:text-white text-base uppercase leading-tight mb-2">
                          {node.title} {node.year && `(${node.year})`}
                        </h4>
                        <p className="text-slate-500 dark:text-gray-400 text-xs sm:text-sm leading-relaxed mb-6">
                          {node.desc}
                        </p>
                        <button
                          onClick={() => setActivePin(null)}
                          className="w-full py-3 bg-slate-900 dark:bg-slate-700 hover:bg-slate-800 dark:hover:bg-slate-600 rounded-xl text-xs font-bold text-white transition-colors"
                        >
                          Fermer
                        </button>
                      </motion.div>
                    ))}
                </div>
              )}
            </AnimatePresence>
          </main>
         
         <Footer />
     </div>
  );
}

