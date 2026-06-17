import React, { useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react';
import { Map, Users, LayoutDashboard, Award } from 'lucide-react';
import HaloGradient from './HaloGradient';

const stats = [
  { id: 1, name: 'DÉPARTEMENTS SERVIS', value: '2', Icon: Map, layout: '' },
  { id: 2, name: 'JEUNES ENGAGÉS', value: '100+', Icon: Users, layout: '' },
  { id: 3, name: 'PROJETS ACTIFS', value: '10+', Icon: LayoutDashboard, layout: '' },
  { id: 4, name: "ANNÉE D'IMPACT", value: '1', Icon: Award, layout: '' },
];

function AnimatedNumber({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  const match = value.match(/^(.*?)([\d,]+)(.*)$/);
  const prefix = match ? match[1] : '';
  const numberStr = match ? match[2].replace(/,/g, '') : '0';
  const targetNumber = parseInt(numberStr, 10);
  const suffix = match ? match[3] : '';
  const usesComma = match ? match[2].includes(',') : false;
  
  const mv = useMotionValue(0);
  const blurMv = useMotionValue(0);
  
  const formattedText = useTransform(mv, (latest) => {
    const intValue = Math.round(latest);
    const numStr = usesComma ? intValue.toLocaleString('en-US') : intValue.toString();
    return `${prefix}${numStr}${suffix}`;
  });

  const blurFilter = useTransform(blurMv, (latest) => `blur(${latest}px)`);

  useEffect(() => {
    if (isInView && targetNumber > 0) {
      let lastVal = 0;
      let lastTime = performance.now();
      const controls = animate(mv, targetNumber, {
        duration: 2, 
        ease: "easeOut",
        onUpdate: (val) => {
          const currentTime = performance.now();
          const dt = currentTime - lastTime;
          if (dt > 0) {
            const velocity = Math.abs(val - lastVal) / dt;
            blurMv.set(Math.min(velocity * 0.15, 2)); 
          }
          lastVal = val;
          lastTime = currentTime;
        },
        onComplete: () => {
          blurMv.set(0);
        }
      });
      return () => controls.stop();
    }
  }, [isInView, targetNumber, mv, blurMv]);

  // If not a number, just return the string
  if (isNaN(targetNumber)) {
    return <span className={className}>{value}</span>;
  }

  return (
    <motion.span 
      ref={ref} 
      className={className}
      style={{ 
        filter: blurFilter, 
        display: 'inline-block', 
        willChange: 'filter' 
      }}
    >
      {formattedText}
    </motion.span>
  );
}

export default function Impact() {
  return (
    <div className="bg-[#f8fafc] dark:bg-[#030712] py-12 md:py-16 relative overflow-hidden transition-colors" id="impact">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Header Section (Left aligned) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <motion.div 
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="luxury-title-left text-[#00209F] dark:text-white text-3xl sm:text-4xl tracking-wide">
                <span className="text-[#00209F] dark:text-[#00209F]">NOTRE IMPACT</span> <span className="text-[#E31837]">EN CHIFFRES</span>
              </h2>
              <p className="mt-4 text-base sm:text-lg tracking-wide leading-relaxed text-slate-600 dark:text-white/80 font-lato font-light lg:max-w-md">
                Changement mesurable guidé par la passion, le dévouement et le soutien de la communauté.
              </p>
            </motion.div>
          </div>

          {/* Bento Grid layout */}
          <div className="lg:col-span-8">
            <motion.dl 
              className="grid grid-cols-2 lg:grid-cols-4 auto-rows-[minmax(120px,auto)] sm:auto-rows-[minmax(180px,auto)] gap-3 sm:gap-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              {stats.map((stat, idx) => {
                const { Icon } = stat;
                return (
                   <motion.div 
                    key={stat.id} 
                    className={`relative flex flex-col justify-center gap-y-2 sm:gap-y-4 p-5 sm:p-10 rounded-2xl bg-white/70 dark:bg-white/5 backdrop-blur-sm sm:backdrop-blur-md hover:backdrop-blur-xl border border-black/10 dark:border-white/10 active:scale-95 hover:-translate-y-[5px] hover:shadow-[0_15px_30px_rgba(0,0,0,0.05)] dark:hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out group overflow-hidden cursor-pointer ${stat.layout} transform-gpu card-glow`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + idx * 0.1, ease: 'easeOut' }}
                  >
                    {/* Halo Glow Effect */}
                    <HaloGradient color={idx % 2 === 0 ? 'navy' : 'red'} className="inset-0" />

                    {/* Subtle gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10 flex flex-col h-full justify-center">
                      <Icon className="w-6 h-6 sm:w-10 sm:h-10 text-[#E31837] stroke-[1.5] mb-1 sm:mb-2" />
                      
                      <dd className="text-3xl sm:text-6xl font-bold font-serif tracking-tight">
                        <AnimatedNumber 
                          value={stat.value} 
                          className="bg-gradient-to-r from-[#00209F] to-[#E31837] bg-clip-text text-transparent"
                        />
                      </dd>
                      
                      <dt className="text-[10px] sm:text-sm font-lato uppercase tracking-[0.1em] sm:tracking-[0.15em] leading-tight sm:leading-relaxed text-slate-500 dark:text-white/80 mt-1 sm:mt-2">
                        {stat.name}
                      </dt>
                    </div>
                  </motion.div>
                );
              })}
            </motion.dl>
          </div>
        </div>
      </div>
    </div>
  );
}
