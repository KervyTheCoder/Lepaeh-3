import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, 
  Mail, 
  Linkedin, 
  Twitter, 
  X, 
  Quote, 
  Award, 
  Users, 
  Briefcase, 
  ChevronRight,
  TrendingUp,
  Globe,
  Palette
} from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';
import { db } from '../firebase';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  cv: string;
  quote?: string;
  specialty?: string;
  type?: 'director' | 'pillar';
}

const ShieldCheck = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1px" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.5 3.8 17 5 19 5a1 1 0 0 1 1 1z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>
);

const values = [
  { icon: Award, label: "Excellence", description: "Rigueur sans compromis" },
  { icon: Users, label: "Union", description: "Force du collectif" },
  { icon: ShieldCheck, label: "Intégrité", description: "Transparence absolue" }
];

export default function TeamPage() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [activePillars, setActivePillars] = useState<TeamMember[]>([]);

  const activeDirectors: TeamMember[] = [
    {
      name: "Jean Kevin Riccard ST VAL",
      role: "Fondateur Principal & Directeur Exécutif",
      bio: "Fondateur visionnaire de la LEPAEH, Jean Kevin Riccard ST VAL incarne un leadership multidimensionnel dédié à la renaissance d'Haïti. Son engagement transcende les secteurs, alliant rigueur juridique et dynamisme entrepreneurial pour catalyser un changement social profond. En tant que Directeur Exécutif, il orchestre la vision stratégique de l'organisation avec une détermination inébranlable, visant à bâtir une nation autonome, prospère et résiliente.",
      image: "https://i.postimg.cc/VsCZYk74/481852.jpg",
      cv: "Juriste de formation et journaliste peintre émérite. Entrepreneur accompli, il occupe le poste de PDG de TUSU Bar & Grill. Leader d'opinion et activiste social de terrain, il est le principal architecte et fondateur de la LEPAEH, mettant son expertise diversifiée au service de l'émergence citoyenne.",
      specialty: "Gouvernance & Stratégie",
      type: 'director'
    },
    {
      name: "Hermioné Herné",
      role: "Membre Fondatrice & Secrétaire Exécutive",
      bio: "Hermioné Herné est une force motrice au sein de la LEPAEH, alliant une expertise en communication à une passion indéfectible pour l'entrepreneuriat social. En tant que Secrétaire Exécutive, elle assure la cohérence des actions de la fondation et veille à l'excellence opérationnelle. Son parcours témoigne d'un engagement constant pour la transformation positive des structures sociales haïtiennes par l'action concrète et le plaidoyer médiatique.",
      image: "https://i.postimg.cc/zvKxpxLp/481856.jpg",
      cv: "Journaliste chevronnée et entrepreneuse audacieuse, elle dirige Freda en tant que PDG. Membre fondatrice de la LEPAEH et activiste sociale reconnue, elle apporte une vision stratégique en communication et une capacité éprouvée à mobiliser les ressources pour le progrès collectif.",
      specialty: "Action Sociale & Communication",
      type: 'director'
    },
    {
      name: "Irving Jonathan ST VAL",
      role: "Membre Fondateur & Conseiller Économique",
      bio: "Irving Jonathan ST VAL apporte une rigueur analytique indispensable au développement économique de la fondation. Spécialiste des dynamiques financières, il structure les initiatives visant à renforcer l'indépendance économique des communautés. Son leadership est ancré dans la conviction que l'autonomisation financière est le pilier fondamental de toute souveraineté nationale durable et d'un progrès social équitable.",
      image: "https://i.postimg.cc/Hs1Zj1Rm/481857.jpg",
      cv: "Économiste de profession et Masterant en Économie. Entrepreneur dynamique, il est co-propriétaire du restaurant TUSU Bar & Grill. Il est également le fondateur de \"Coin de la Finance\", une initiative innovante dédiée à l'éducation financière et à la promotion d'une culture économique solide en Haïti.",
      specialty: "Analyse Économique & Finance",
      type: 'director'
    },
    {
      name: "Mushe Caïna Gaëlle Lamartinière",
      role: "Membre Fondatrice & Secrétaire Générale",
      bio: "Mushe Caïna Gaëlle Lamartinière incarne la nouvelle génération de leaders engagés pour la réforme publique et la justice sociale. Sa présence au sein de la fondation garantit une intégrité administrative et une liaison efficace avec les enjeux juridiques actuels. Activiste dévouée, elle travaille sans relâche à la promotion des droits citoyens et à l'excellence des administrations publiques pour le bénéfice de tous.",
      image: "https://i.postimg.cc/jd687kYd/481855.jpg",
      cv: "Étudiante brillante en Sciences Juridiques et Administrations Publiques. Membre fondatrice de la LEPAEH et activiste sociale de terrain, elle se spécialise dans l'analyse des politiques publiques et l'organisation communautaire, apportant une perspective académique et pratique essentielle à l'organisation.",
      specialty: "Administration & Droit Public",
      type: 'director'
    }
  ];

  useEffect(() => {
    const q = query(collection(db, 'pillars'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const pillarsData = snapshot.docs.map(doc => {
          const data = doc.data();
          return {
            id: doc.id,
            name: data.pillarName || data.name || "Responsable",
            role: "Chef de Département",
            bio: data.description || data.bio || "",
            image: data.imageUrl || data.image || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80",
            specialty: data.departmentName || data.specialty || "Département",
            type: 'pillar',
            cv: data.cv || "Expertise départementale au service de la nation.",
          };
        }) as TeamMember[];
        setActivePillars(pillarsData);
      } else {
        // Fallback to defaults if collection is empty
        setActivePillars([
          {
            name: "Chef Dept. Ouest",
            role: "Chef de Département",
            bio: "Coordinateur principal pour le département de l'Ouest. Expert en gestion de crise et développement urbain.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
            cv: "Ph.D en Management Public. 15 ans d'expérience dans l'administration territoriale.",
            specialty: "Département Ouest",
            type: 'pillar'
          },
          {
            name: "Chef Dept. Nord",
            role: "Chef de Département",
            bio: "Coordinateur principal pour le département du Nord. Historien et expert en patrimoine culturel.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
            cv: "Master en Conservation du Patrimoine. Spécialiste de l'histoire coloniale d'Haïti.",
            specialty: "Département Nord",
            type: 'pillar'
          },
          {
            name: "Chef Dept. Sud",
            role: "Chef de Département",
            bio: "Coordinateur principal pour le département du Sud. Agronome spécialisé en résilience climatique.",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop",
            cv: "M.Sc. en Agroécologie. Expert en systèmes de production durable en milieu tropical.",
            specialty: "Département Sud",
            type: 'pillar'
          }
        ]);
      }
    });

    window.scrollTo(0, 0);
    return () => unsubscribe();
  }, []);

  const leadDirector = activeDirectors[0];
  const otherDirectors = activeDirectors.slice(1);

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white overflow-x-hidden transition-colors duration-500 font-sans relative">
      <SecondaryNav />
      
      {/* 1. Hero Section 'Manifesto' */}
      <header className="relative pt-48 pb-32 px-6 lg:px-12 overflow-hidden flex items-center min-h-[90vh] bg-white dark:bg-[#030712]">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="z-10"
          >
            <span className="text-xs font-black tracking-[0.6em] text-[#E31837] uppercase block mb-10">
              LEADERSHIP & ENGAGEMENT
            </span>
            <h1 className="text-6xl lg:text-[7rem] font-bold font-serif tracking-tighter leading-[0.85] text-[#00209F] dark:text-white mb-12">
              Bâtir <br />
              <span className="text-[#E31837]">Ensemble</span>
            </h1>
            <div className="relative pl-12 border-l-2 border-black/5 dark:border-white/10 max-w-xl">
              <p className="text-xl lg:text-2xl text-slate-500 dark:text-gray-400 font-light leading-relaxed italic">
                "La force du collectif est notre moteur. Derrière chaque programme de la LEPAEH se trouve une intelligence humaine dévouée, unie par l'excellence opérationnelle et la vision d'une Haïti prospère."
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            {/* Artistic Silhouette / Visual with Halos */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] z-0">
               <HaloGradient color="red" className="w-full h-full opacity-20 dark:opacity-40 animate-pulse" />
               <HaloGradient color="navy" className="w-[80%] h-[80%] absolute top-10 left-10 opacity-10 dark:opacity-30" />
            </div>
            <img 
              src="https://i.postimg.cc/9fhn58tK/447983.png" 
              alt="Leadership Vision" 
              className="w-full relative z-10 opacity-90 dark:opacity-100"
            />
          </motion.div>
        </div>
      </header>

      {/* 2. Section 'Le Directoire' (Bento Asymétrique) */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-[#f8fafc] dark:bg-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-sm font-black tracking-[0.5em] text-slate-400 dark:text-gray-500 uppercase mb-4">
              HAUTE DIRECTION
            </h2>
            <div className="w-24 h-1 bg-[#E31837] mx-auto lg:mx-0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-auto lg:h-[800px]">
             {/* Président (Large vertical slab) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              onClick={() => setSelectedMember(leadDirector)}
              className="lg:col-span-7 relative group overflow-hidden rounded-[3rem] cursor-pointer bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 backdrop-blur-3xl card-glow"
            >
              {/* Iridescent Border */}
              <div className="absolute inset-0 border-4 border-transparent group-hover:border-[#E31837]/30 transition-all duration-700 rounded-[3rem] z-20 pointer-events-none" />
              <img 
                src={leadDirector.image} 
                alt={leadDirector.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 brightness-75 group-hover:brightness-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002147] to-transparent opacity-60 dark:opacity-80 group-hover:opacity-40 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-12 lg:p-16 text-white w-full z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[10px] font-black tracking-[0.4em] uppercase text-[#E31837] mb-4 block">
                  {leadDirector.role}
                </span>
                <h3 className="text-4xl lg:text-6xl font-bold font-serif mb-6 tracking-tight">
                  {leadDirector.name}
                </h3>
                <p className="text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700 max-w-xl font-light leading-relaxed">
                  {leadDirector.bio}
                </p>
              </div>
            </motion.div>

            {/* Other Directors (Smaller stacked slabs) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              {otherDirectors.map((member, idx) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  onClick={() => setSelectedMember(member)}
                  className="flex-1 relative group overflow-hidden rounded-[3rem] cursor-pointer bg-white dark:bg-white/5 border border-black/5 dark:border-white/5 backdrop-blur-3xl card-glow"
                >
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-[#002147]/30 transition-all duration-700 rounded-[3rem] z-20 pointer-events-none" />
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 brightness-90 group-hover:brightness-100 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-100 group-hover:opacity-60 transition-opacity" />
                  <div className="absolute bottom-0 left-0 p-10 text-white z-10 w-full transition-transform duration-500 translate-y-2 group-hover:translate-y-0">
                    <span className="text-[10px] font-black tracking-[0.4em] uppercase text-[#E31837] mb-2 block">
                      {member.role}
                    </span>
                    <h3 className="text-3xl font-bold font-serif mb-2 tracking-tight">
                      {member.name}
                    </h3>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Section 'Les Piliers' (Layout 'Center Elevated') */}
      <section className="py-40 px-6 bg-white dark:bg-[#030712] transition-colors overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h2 className="text-xs font-black tracking-[0.5em] text-[#E31837] uppercase mb-4">
              ARCHITECTURE OPÉRATIONNELLE
            </h2>
            <h3 className="text-4xl lg:text-6xl font-bold font-serif tracking-tighter text-[#00209F] dark:text-white">
              Les Piliers <span className="text-[#E31837]">Départementaux</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 pt-20">
            {activePillars.map((member, idx) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.8 }}
                className="relative group w-full transition-all duration-700 card-glow z-10"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-xl dark:shadow-none bg-slate-100 dark:bg-white/5 border border-black/5 dark:border-white/5 group-hover:border-[#E31837]/30 transition-colors">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0 brightness-95 group-hover:brightness-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-[9px] font-black uppercase tracking-widest text-[#E31837] mb-2">{member.specialty}</span>
                  </div>
                </div>
                <div className="mt-6 text-center px-2">
                  <h4 className="text-lg font-bold font-serif text-[#00209F] dark:text-white mb-1 leading-tight">{member.name}</h4>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#E31837] mb-1">{member.specialty}</p>
                  <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-slate-400 dark:text-gray-500">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Section 'Culture & Valeurs' */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 border-y border-black/5 dark:border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 lg:gap-12">
            {values.map((v, idx) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`text-center group ${idx === 2 ? 'col-span-2 md:col-span-1' : ''}`}
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E31837]/5 text-[#E31837] mb-8 group-hover:bg-[#E31837] group-hover:text-white transition-all duration-500">
                  <v.icon className="w-8 h-8" strokeWidth={1} />
                </div>
                <h5 className="text-2xl font-bold font-serif mb-4 text-[#00209F] dark:text-white group-hover:tracking-widest transition-all">
                  {v.label}
                </h5>
                <p className="text-sm text-slate-400 dark:text-gray-500 font-light tracking-wide uppercase">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Member Drawer (Sliding Panel) */}
      <AnimatePresence>
        {selectedMember && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="fixed inset-0 bg-[#030712]/60 backdrop-blur-md z-[100] cursor-pointer"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full lg:w-[600px] bg-white dark:bg-[#030712] z-[101] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.3)] overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="relative h-[400px]">
                <img 
                  src={selectedMember.image} 
                  alt={selectedMember.name}
                  className="w-full h-full object-cover grayscale brightness-75"
                />
                <button 
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-8 right-8 p-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white hover:bg-[#E31837] transition-all"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute bottom-0 left-0 w-full p-12 bg-gradient-to-t from-white dark:from-[#030712] to-transparent">
                  <span className="text-[10px] font-black tracking-[0.4em] uppercase text-[#E31837] mb-4 block">
                    {selectedMember.role}
                  </span>
                  <h2 className="text-4xl lg:text-5xl font-bold font-serif tracking-tight text-[#00209F] dark:text-white">
                    {selectedMember.name}
                  </h2>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="p-12 space-y-12 pb-32">
                {/* Citation */}
                {selectedMember.quote && (
                  <div className="relative p-10 border border-black/5 dark:border-white/10 rounded-[2rem] bg-[#f8fafc] dark:bg-white/3 card-glow">
                    <Quote className="absolute -top-4 -left-4 w-12 h-12 text-[#E31837] opacity-20" strokeWidth={1} />
                    <p className="text-xl lg:text-2xl font-serif italic text-slate-700 dark:text-gray-300 leading-relaxed">
                      "{selectedMember.quote}"
                    </p>
                  </div>
                )}

                {/* CV Section */}
                <div className="space-y-6">
                  <h3 className="text-xs font-black tracking-[0.5em] text-[#E31837] uppercase flex items-center gap-4">
                    PARCOURS & EXPERTISE
                    <div className="h-px flex-1 bg-black/5 dark:bg-white/10" />
                  </h3>
                  <p className="text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed">
                    {selectedMember.cv}
                  </p>
                </div>

                {/* Detailed Bio */}
                <div className="space-y-6">
                   <h3 className="text-xs font-black tracking-[0.5em] text-[#E31837] uppercase flex items-center gap-4">
                    MISSION CHEZ LEPAEH
                    <div className="h-px flex-1 bg-black/5 dark:bg-white/10" />
                  </h3>
                  <p className="text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed">
                    {selectedMember.bio}
                  </p>
                </div>

                {/* Network & Socials */}
                <div className="pt-12 border-t border-black/5 dark:border-white/10 flex items-center justify-between">
                   <div className="flex gap-4">
                      {[Linkedin, Twitter, Mail].map((Icon, i) => (
                        <a 
                          key={i} 
                          href="#" 
                          className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 text-slate-400 hover:text-[#E31837] hover:bg-[#E31837]/5 transition-all"
                        >
                          <Icon className="w-5 h-5" />
                        </a>
                      ))}
                   </div>
                   <div className="text-[10px] font-black uppercase tracking-widest text-slate-300">
                     PROTECTION DES DONNÉES CERTIFIÉE
                   </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}

