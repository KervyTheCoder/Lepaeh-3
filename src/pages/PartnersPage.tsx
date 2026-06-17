import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Handshake, ExternalLink, ArrowRight, Building2, Globe2, GraduationCap, Users } from 'lucide-react';
import HaloGradient from '../components/HaloGradient';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

import { collection, onSnapshot, query, orderBy, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

const impactStats = [
  { label: 'Institutions partenaires', value: '+50', icon: Building2 },
  { label: 'Continents d\'impact', value: '3', icon: Globe2 },
  { label: 'Leaders formés par an', value: '10k', icon: GraduationCap },
  { label: 'Engagement communautaire', value: '95%', icon: Users },
];

export default function PartnersPage() {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [partnerName, setPartnerName] = useState('');
  const [partnerEmail, setPartnerEmail] = useState('');
  const [partnerOrg, setPartnerOrg] = useState('');
  const [partnerVision, setPartnerVision] = useState('');

  const [strategic, setStrategic] = useState<any[]>([]);
  const [ecosystem, setEcosystem] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    const q = query(collection(db, 'partners'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const partners = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Map strategic
      const strat = partners.filter((p: any) => p.type === 'strategic').map((p: any) => ({
        id: p.id,
        name: p.name,
        role: p.role,
        logo: p.logoUrl,
        impact: p.impactDescription,
        realization: p.featuredProject
      }));
      
      // Map ecosystem
      const eco = partners.filter((p: any) => p.type === 'ecosystem').map((p: any) => ({
        id: p.id,
        name: p.name,
        logo: p.logoUrl
      }));

      setStrategic(strat);
      setEcosystem(eco);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching partners:", error);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, 'partnership_requests'), {
        name: partnerName,
        email: partnerEmail,
        organization: partnerOrg,
        vision: partnerVision,
        status: 'pending',
        createdAt: new Date()
      });
      setIsFormSubmitted(true);
      setPartnerName('');
      setPartnerEmail('');
      setPartnerOrg('');
      setPartnerVision('');
      setTimeout(() => setIsFormSubmitted(false), 3500);
    } catch (err) {
      console.error("Error saving partnership request:", err);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative overflow-x-hidden">
      <SecondaryNav />

      {/* Hero Section Immersive */}
      <header className="relative pt-32 pb-16 px-6 lg:px-12 overflow-hidden flex items-center min-h-[50vh]">
        {/* Giant Watermark Logo */}
        <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <img 
            src="https://i.postimg.cc/9fhn58tK/447983.png" 
            alt="Watermark" 
            className="w-[120%] opacity-[0.02] dark:opacity-[0.03] rotate-[-15deg] scale-150 filter grayscale transition-opacity duration-1000"
          />
        </div>

        <div className="absolute inset-0 z-0">
          <HaloGradient color="navy" className="top-0 -left-1/4 w-[1000px] h-[1000px] opacity-10 dark:opacity-20" />
          <HaloGradient color="red" className="bottom-0 -right-1/4 w-[1000px] h-[1000px] opacity-10 dark:opacity-20" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="text-xs font-black tracking-[0.6em] uppercase text-[#E31837] block mb-4">
                SYNERGIES & IMPACT
              </span>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-serif tracking-tighter leading-[0.9] text-[#00209F] dark:text-white">
                L'Impact par <br />
                <span className="text-[#E31837]">l'Alliance</span>
              </h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:pt-10"
            >
              <div className="relative pl-8 border-l border-black/5 dark:border-white/10">
                <p className="text-base sm:text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-4">
                  La philosophie de partenariat de la LEPAEH repose sur la co-création de valeur durable. Nous ne cherchons pas des donateurs, mais des alliés stratégiques capables de transformer radicalement l'écosystème éducatif haïtien par l'innovation partagée.
                </p>
                <div className="flex gap-12">
                  <div>
                    <span className="block text-2xl font-bold font-serif text-[#002147] dark:text-white">+50</span>
                    <span className="text-xs uppercase tracking-widest text-[#E31837] font-bold">Membres Actifs</span>
                  </div>
                  <div>
                    <span className="block text-2xl font-bold font-serif text-[#002147] dark:text-white">98%</span>
                    <span className="text-xs uppercase tracking-widest text-[#E31837] font-bold">Taux de Rétention</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Section 'Partenaires Stratégiques' (The Spotlight) */}
      <section className="py-16 px-6 bg-white/30 dark:bg-transparent transition-colors">
        <div className="max-w-7xl mx-auto space-y-16">
          {strategic.map((partner, idx) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col lg:items-center gap-8 lg:gap-12 ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
            >
              {/* Image Container */}
              <div className="flex-1 group">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[2.5rem] shadow-2xl dark:shadow-none hover:shadow-red-600/10 transition-all duration-700">
                  <img 
                    src={partner.logo} 
                    alt={partner.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Text Container */}
              <div className="flex-1 relative">
                <div className={`pl-8 relative overflow-hidden backdrop-blur-xl bg-white/40 dark:bg-white/5 p-8 rounded-[2rem] border-y border-black/5 dark:border-white/5 transition-all duration-500 hover:bg-white/60 dark:hover:bg-white/10 ${idx % 2 === 0 ? 'border-l-4 border-l-[#E31837]' : 'border-r-4 border-r-[#002147]'}`}>
                  <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-2">
                    {partner.role}
                  </span>
                  <h3 className="text-2xl lg:text-3xl font-bold font-serif mb-4 text-[#00209F] dark:text-white tracking-tight">
                    {partner.name}
                  </h3>
                  <p className="text-base text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-6">
                    {partner.impact}
                  </p>
                  <div className="flex items-center gap-8">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#E31837]/60 block mb-1">PROJET PHARE</span>
                      <span className="text-sm font-semibold dark:text-white/80">{partner.realization}</span>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05, x: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#00209F] dark:text-blue-300 hover:text-[#E31837] dark:hover:text-[#E31837] transition-colors group"
                    >
                      <span>Voir la réalisation</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Section 'Écosystème' (The Logo Cloud Interactif) */}
      <section className="py-16 overflow-hidden border-y border-black/5 dark:border-white/5 bg-[#f8fafc] dark:bg-[#030712] transition-colors relative">
        {/* Background Accents */}
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-[#E31837]/5 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/2 right-0 w-64 h-64 bg-[#002147]/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 mb-10 text-center relative z-10">
          <h2 className="text-sm font-black tracking-[0.5em] uppercase text-slate-400 dark:text-gray-500 mb-2 items-center flex justify-center gap-4">
            <span className="h-[1px] w-12 bg-current" />
            ÉCOSYSTÈME GLOBAL
            <span className="h-[1px] w-12 bg-current" />
          </h2>
          <p className="text-slate-500 dark:text-gray-400 font-light max-w-2xl mx-auto text-sm">
            Une coalition pluri-institutionnelle de plus de 50 entités engagées pour l'émancipation académique et civique.
          </p>
        </div>

        {/* Logo Cloud Marquee / Grid */}
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-10 items-center">
            {ecosystem.map((partner, idx) => (
              <motion.div
                key={partner.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group relative flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer h-24"
              >
                {/* Reveal Halo on Hover */}
                <div className="absolute inset-0 bg-[#E31837]/10 dark:bg-white/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 scale-150" />
                
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain opacity-40 group-hover:opacity-100 transition-opacity duration-500 scale-90 group-hover:scale-100"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 'Indicateurs d'Impact' */}
      <section className="py-16 px-6 relative">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] z-0 pointer-events-none opacity-20 transition-opacity">
          <HaloGradient color="navy" className="w-full h-full" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12">
            {impactStats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                className="text-center group"
              >
                <div className="inline-flex h-12 w-12 rounded-xl bg-black/5 dark:bg-white/5 items-center justify-center mb-4 group-hover:bg-[#E31837] group-hover:text-white transition-all duration-500">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div className="text-4xl lg:text-5xl font-black font-serif text-slate-900 dark:text-white mb-2 tracking-tighter transition-transform duration-500 group-hover:scale-110">
                  {stat.value}
                </div>
                <div className="text-xs font-black uppercase tracking-[0.3em] text-[#E31837] opacity-80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Formulaire de Co-création (Devenir Partenaire) */}
      <section className="py-16 px-6 bg-white dark:bg-[#030712] transition-colors relative overflow-hidden">
        {/* Asymmetric Background Flare */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-[#E31837]/5 via-transparent to-transparent blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/2" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-12 xl:col-span-5">
            <motion.div
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1 }}
            >
              <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-4 tracking-tighter leading-tight text-[#00209F] dark:text-white">
                Inventons le futur <br />
                <span className="text-[#E31837]">Ensemble</span>
              </h2>
              <p className="text-base text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-6 italic border-l-2 border-[#E31837] pl-4 py-1">
                "Nous ne croyons pas aux transactions, mais aux transformations. Prenons rendez-vous pour dessiner les contours de notre prochaine collaboration structurante."
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-xs font-bold tracking-widest text-slate-400 dark:text-gray-500 uppercase">
                  <Handshake className="w-4 h-4 text-[#E31837]" />
                  PROCESSUS DE COLLABORATION EN 4 ÉTAPES
                </div>
                <ul className="grid grid-cols-1 gap-4">
                  {['Alignement Stratégique', 'Design de Programme', 'Validation Éthique', 'Lancement Impact'].map((step, i) => (
                    <li key={step} className="flex items-center gap-3 text-sm font-medium">
                      <span className="h-6 w-6 rounded-full border border-black/5 dark:border-white/10 flex items-center justify-center text-[10px] text-[#E31837] font-bold">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-12 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative p-6 lg:p-10 rounded-[2.5rem] bg-white/40 dark:bg-white/3 backdrop-blur-3xl border border-black/5 dark:border-white/5 shadow-2xl dark:shadow-none overflow-hidden"
            >
              {/* Internal Accent Halo */}
              <div className="absolute -bottom-1/4 -right-1/4 w-96 h-96 bg-[#002147]/5 dark:bg-white/5 blur-[80px] pointer-events-none" />

              <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
                <AnimatePresence mode="wait">
                  {isFormSubmitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.1 }}
                      className="text-center py-12"
                    >
                      <div className="h-16 w-16 rounded-full bg-[#E31837]/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-[#E31837]" />
                      </div>
                      <h4 className="text-xl font-bold font-serif mb-1">Message Transmis</h4>
                      <p className="text-slate-500 dark:text-gray-400 text-xs font-light">Nos conseillers stratégiques vous répondront sous 48h.</p>
                    </motion.div>
                  ) : (
                    <motion.div key="form" className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="group relative">
                          <input 
                            type="text" 
                            required
                            placeholder="Nom complet"
                            value={partnerName}
                            onChange={(e) => setPartnerName(e.target.value)}
                            className="w-full bg-transparent border-b border-black/10 dark:border-white/20 py-2 outline-none focus:border-[#E31837] dark:focus:border-[#E31837] transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 font-light text-base"
                          />
                          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E31837] transition-all duration-500 group-focus-within:w-full" />
                        </div>
                        <div className="group relative">
                          <input 
                            type="email" 
                            required
                            placeholder="Adresse e-mail institutionnelle"
                            value={partnerEmail}
                            onChange={(e) => setPartnerEmail(e.target.value)}
                            className="w-full bg-transparent border-b border-black/10 dark:border-white/20 py-2 outline-none focus:border-[#E31837] dark:focus:border-[#E31837] transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 font-light text-base"
                          />
                          <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E31837] transition-all duration-500 group-focus-within:w-full" />
                        </div>
                      </div>

                      <div className="group relative">
                        <input 
                          type="text" 
                          required
                          placeholder="Organisation / Institution"
                          value={partnerOrg}
                          onChange={(e) => setPartnerOrg(e.target.value)}
                          className="w-full bg-transparent border-b border-black/10 dark:border-white/20 py-2 outline-none focus:border-[#E31837] dark:focus:border-[#E31837] transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 font-light text-base"
                        />
                         <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E31837] transition-all duration-500 group-focus-within:w-full" />
                      </div>

                      <div className="group relative">
                        <textarea 
                          rows={2}
                          required
                          placeholder="Décrivez votre vision de partenariat..."
                          value={partnerVision}
                          onChange={(e) => setPartnerVision(e.target.value)}
                          className="w-full bg-transparent border-b border-black/10 dark:border-white/20 py-2 outline-none focus:border-[#E31837] dark:focus:border-[#E31837] transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 font-light text-base resize-none"
                        />
                         <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#E31837] transition-all duration-500 group-focus-within:w-full" />
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl text-xs font-black tracking-[0.5em] uppercase hover:bg-[#E31837] dark:hover:bg-[#E31837] dark:hover:text-white transition-all duration-300 shadow-lg"
                      >
                        Initier la co-création
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const CheckCircle2 = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);
