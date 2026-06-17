import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Wallet, 
  Scale, 
  MessageSquare, 
  BarChart3, 
  HeartPulse, 
  Truck, 
  ShieldAlert,
  ChevronRight,
  X,
  Target,
  Clock,
  Shield,
  Zap,
  CheckCircle2,
  Lock,
  GraduationCap,
  Cpu
} from 'lucide-react';
import HaloGradient from './HaloGradient';

interface DepartmentDetail {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  type: "governance" | "operational" | "support";
  missions: string[];
  kpis: { label: string; value: string; progress: number }[];
  accentColor: string; // "navy" or "red"
  brandHex: string; // "#00209F" or "#E31837"
}

const DEPARTMENTS: DepartmentDetail[] = [
  {
    id: "ca",
    title: "Conseil d'Administration",
    shortTitle: "Conseil Admin",
    description: "Définir les orientations stratégiques et superviser l'ensemble de l'organisation.",
    icon: Users,
    type: "governance",
    missions: [
      "Élaboration de la vision stratégique et validation des projets majeurs.",
      "Contrôle de la gouvernance et approbation des budgets annuels.",
      "Évaluation des performances institutionnelles de l'organisation.",
      "Représentation officielle de LEPAEH auprès des partenaires stratégiques."
    ],
    kpis: [
      { label: "Vision Stratégique 2030", value: "85%", progress: 85 },
      { label: "Indice de Transparence Éthique", value: "100%", progress: 100 },
      { label: "Impact Régional", value: "Excellent", progress: 90 }
    ],
    accentColor: "navy",
    brandHex: "#00209F"
  },
  {
    id: "daf",
    title: "Direction Administrative et Financière",
    shortTitle: "Admin & Finance",
    description: "Assurer la gestion administrative et financière de l'organisation.",
    icon: Wallet,
    type: "support",
    missions: [
      "Gestion des ressources financières, comptabilité et élaboration des budgets.",
      "Pilotage des ressources humaines et gestion des archives administratives.",
      "Préparation des rapports financiers et contrôle rigoureux des dépenses.",
      "Optimisation des recettes pour garantir la pérennité de la mission."
    ],
    kpis: [
      { label: "Optimisation de Budget", value: "92%", progress: 92 },
      { label: "Numérisation des Processus RH", value: "70%", progress: 70 },
      { label: "Conformité Fiscale", value: "100%", progress: 100 }
    ],
    accentColor: "red",
    brandHex: "#E31837"
  },
  {
    id: "jur",
    title: "Département Juridique",
    shortTitle: "Pôle Légal",
    description: "Garantir la conformité légale des activités de LEPAEH et protéger les intérêts de l'organisation.",
    icon: Scale,
    type: "support",
    missions: [
      "Rédiger et réviser les contrats, conventions et protocoles d'accord académiques.",
      "Assurer l'enregistrement légal auprès des institutions compétentes.",
      "Conseil juridique aux membres sur les droits humains et la citoyenneté.",
      "Médiation interne et veille au respect des lois et réglementations."
    ],
    kpis: [
      { label: "Conformité Légale Globale", value: "100%", progress: 100 },
      { label: "Protocoles Nationaux Actifs", value: "24", progress: 75 },
      { label: "Traitement des Dossiers", value: "95%", progress: 95 }
    ],
    accentColor: "navy",
    brandHex: "#00209F"
  },
  {
    id: "comm",
    title: "Direction de la Communication",
    shortTitle: "Communication",
    description: "Promouvoir l'image de LEPAEH et assurer une communication efficace avec le public.",
    icon: MessageSquare,
    type: "operational",
    missions: [
      "Gestion des réseaux sociaux et production de contenus visuels d'impact.",
      "Rédaction des communiqués de presse et relation avec les médias.",
      "Publication des bulletins d'information, rapports trimestriels et annuels.",
      "Diffusion des opportunités de formation et couverture des activités."
    ],
    kpis: [
      { label: "Portée Médiatique Annuelle", value: "1M+ Vues", progress: 85 },
      { label: "Taux d'Engagement Médias", value: "25%", progress: 65 },
      { label: "Publications d'Impact", value: "48 / an", progress: 80 }
    ],
    accentColor: "red",
    brandHex: "#E31837"
  },
  {
    id: "mkt",
    title: "Direction Marketing",
    shortTitle: "Marketing & Growth",
    description: "Développer la visibilité, les partenariats et les opportunités de financement.",
    icon: BarChart3,
    type: "operational",
    missions: [
      "Développement de la marque LEPAEH et recherche de sponsors stratégiques.",
      "Élaboration de campagnes de collecte de fonds et promotion des projets.",
      "Études de marché, analyse d'impact et valorisation des réalisations.",
      "Recherche active de partenariats durables pour le financement de la mission."
    ],
    kpis: [
      { label: "Objectif Levée de Fonds", value: "95% Obtenu", progress: 95 },
      { label: "Alliances Secteur Privé", value: "45 Membres", progress: 85 },
      { label: "Rapport Coût-Impact", value: "Sécurisé", progress: 90 }
    ],
    accentColor: "navy",
    brandHex: "#00209F"
  },
  {
    id: "sante",
    title: "Direction de la Santé et du Bien-être",
    shortTitle: "Santé & Bien-être",
    description: "Contribuer à l'amélioration de la santé physique, mentale et sociale des bénéficiaires.",
    icon: HeartPulse,
    type: "operational",
    missions: [
      "Organisation de campagnes de sensibilisation sanitaire et promotion de la santé mentale.",
      "Programmes de prévention, d'éducation sur l'hygiène et la nutrition.",
      "Soutien psychosocial aux jeunes et organisation d'activités sportives.",
      "Coordination d'actions récréatives pour le bien-être des communautés."
    ],
    kpis: [
      { label: "Bénéficiaires Prise en Charge", value: "15 000+", progress: 75 },
      { label: "Déploiement Cliniques", value: "5 Depts", progress: 70 },
      { label: "Formations Secourisme", value: "120 Sessions", progress: 85 }
    ],
    accentColor: "red",
    brandHex: "#E31837"
  },
  {
    id: "log",
    title: "Direction Logistique",
    shortTitle: "Logistique",
    description: "Assurer le bon déroulement matériel des activités de l'organisation.",
    icon: Truck,
    type: "operational",
    missions: [
      "Gestion des équipements, des stocks et organisation des déplacements.",
      "Coordination du transport et préparation des espaces d'activités.",
      "Gestion du matériel pour les formations et les grands événements.",
      "Maintenance opérationnelle des infrastructures et des ressources logistiques."
    ],
    kpis: [
      { label: "Disponibilité de Flotte", value: "98%", progress: 98 },
      { label: "Réactivité Déploiement", value: "<24 heures", progress: 90 },
      { label: "Sécurisation Fret", value: "100%", progress: 100 }
    ],
    accentColor: "navy",
    brandHex: "#00209F"
  },
  {
    id: "disc",
    title: "Comité Disciplinaire",
    shortTitle: "Éthique & Discipline",
    description: "Veiller au respect des valeurs, de l'éthique et des règlements internes.",
    icon: ShieldAlert,
    type: "support",
    missions: [
      "Réception et traitement confidentiel des plaintes et doléances.",
      "Conduite d'enquêtes disciplinaires et application des sanctions prévues.",
      "Promotion de l'éthique, de l'intégrité et prévention des comportements contraires.",
      "Arbitrage des différends au regard de la Charte d'Éthique de l'Union."
    ],
    kpis: [
      { label: "Résolution Médiations", value: "100%", progress: 100 },
      { label: "Audits de Comportement", value: "80% Effectué", progress: 80 },
      { label: "Conformité Charte", value: "Optimale", progress: 95 }
    ],
    accentColor: "red",
    brandHex: "#E31837"
  },
  {
    id: "edu",
    title: "Département Éducatif et Culturel",
    shortTitle: "Éducatif & Culture",
    description: "Promouvoir l'éducation, le leadership et la culture haïtienne.",
    icon: GraduationCap,
    type: "operational",
    missions: [
      "Organisation de formations, programmes d'alphabétisation et éducation civique.",
      "Promotion du leadership des jeunes et organisation d'activités culturelles.",
      "Valorisation du patrimoine et gestion des ressources pédagogiques.",
      "Coordination des bourses d'excellence et encadrement académique."
    ],
    kpis: [
      { label: "Boursiers Mentorés", value: "350 Étudiants", progress: 90 },
      { label: "Événements Culturels", value: "14 / an", progress: 80 },
      { label: "Satisfaction Académique", value: "94%", progress: 94 }
    ],
    accentColor: "navy",
    brandHex: "#00209F"
  },
  {
    id: "tech",
    title: "Département Technologique",
    shortTitle: "Pôle Technologique",
    description: "Développer et gérer les solutions numériques de LEPAEH.",
    icon: Cpu,
    type: "support",
    missions: [
      "Gestion du site web officiel et développement de plateformes numériques.",
      "Sécurisation informatique, gestion des bases de données et maintenance.",
      "Transformation digitale et formation numérique des membres.",
      "Innovation technologique et déploiement de solutions Cloud sur-mesure."
    ],
    kpis: [
      { label: "Disponibilité Système", value: "99.98%", progress: 99 },
      { label: "Projets Digitaux Livrés", value: "8 Actifs", progress: 85 },
      { label: "Sécurité & Audits", value: "Conforme", progress: 100 }
    ],
    accentColor: "red",
    brandHex: "#E31837"
  }
];

export default function DepartmentGears() {
  const [selectedDept, setSelectedDept] = useState<DepartmentDetail | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="department-gears" className="relative py-32 px-6 overflow-hidden bg-white dark:bg-[#030712] transition-colors duration-500">
      {/* Dynamic Background Halos */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
        <HaloGradient color="navy" className="top-10 left-10 w-[500px] h-[500px]" />
        <HaloGradient color="red" className="bottom-10 right-10 w-[500px] h-[500px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-20 text-center max-w-3xl mx-auto">
          <motion.span 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-black tracking-[0.5em] text-[#E31837] uppercase block mb-4"
          >
            SYNERGIE & ENGRENAGES
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-6xl font-bold font-serif tracking-tight text-[#00209F] dark:text-white"
          >
            Le Mécanisme <span className="text-[#E31837]">Institutionnel</span>
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="h-1 bg-[#E31837] mx-auto mt-6 mb-8"
          />
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-slate-600 dark:text-gray-400 font-light leading-relaxed text-sm md:text-base"
          >
            Découvrez nos 10 directions organisées comme un mécanisme d'horlogerie de haute précision. 
            Chaque pôle interagit en parfaite synergie opérationnelle pour catalyser la réussite de notre mission.
          </motion.p>
        </div>

        {/* ----------------- DESKTOP LAYOUT (Circular clockwork network) ----------------- */}
        <div className="hidden lg:flex items-center justify-center min-h-[1150px] relative py-20 overflow-visible">
          
          {/* Circular Connecting Lines Background */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            {/* Main connecting circular orbital tracks to project high-end engineering feel */}
            <div className="absolute w-[800px] h-[800px] rounded-full border-2 border-dashed border-[#00209F]/10 dark:border-white/5 animate-[spin_160s_linear_infinite]" />
            <div className="absolute w-[620px] h-[620px] rounded-full border border-dotted border-[#E31837]/20 dark:border-white/5 animate-[spin_100s_linear_infinite_reverse]" />
            <div className="absolute w-[1000px] h-[1000px] rounded-full border border-dashed border-slate-200/20 dark:border-white/5" />
            
            {/* SVG straight projection lines reaching out to gears */}
            <svg className="absolute w-[1000px] h-[1000px] opacity-25 dark:opacity-40" viewBox="0 0 100 100">
              {DEPARTMENTS.map((_, index) => {
                const angle = (index * 360) / DEPARTMENTS.length - 90;
                const radians = (angle * Math.PI) / 180;
                // Center is 50, 50. Projected radius reaches 36%
                const x2 = 50 + 36 * Math.cos(radians);
                const y2 = 50 + 36 * Math.sin(radians);
                return (
                  <line 
                    key={index} 
                    x1="50" 
                    y1="50" 
                    x2={x2} 
                    y2={y2} 
                    stroke={index % 2 === 0 ? "#00209F" : "#E31837"} 
                    strokeWidth="0.3"
                    strokeDasharray="2, 3"
                  />
                );
              })}
            </svg>
          </div>

          {/* Glowing halos at contact points between the outer gears */}
          <div className="absolute w-[1000px] h-[1000px] pointer-events-none z-10">
            {Array.from({ length: DEPARTMENTS.length }).map((_, k) => {
              const stepAngle = 360 / DEPARTMENTS.length;
              const angle = (k * stepAngle) - 90 + (stepAngle / 2);
              const radians = (angle * Math.PI) / 180;
              const radius = 360; 
              const dist = radius * Math.cos((stepAngle / 2) * Math.PI / 180);
              const cx = 500 + dist * Math.cos(radians);
              const cy = 500 + dist * Math.sin(radians);
              return (
                <div 
                  key={k} 
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${cx}px`, top: `${cy}px` }}
                >
                  {/* Subtle touch contact shadow to show physical pressure/meshing depth */}
                  <div className="absolute -inset-4 rounded-full bg-slate-950/25 dark:bg-black/50 blur-[5px] -z-10" />
                  
                  {/* Glowing touch halo aura (navy/red symbiotic contact spark) */}
                  <div className={`w-6 h-6 rounded-full relative flex items-center justify-center ${
                    k % 2 === 0 
                      ? 'bg-gradient-to-r from-[#00209F]/40 to-[#E31837]/40' 
                      : 'bg-gradient-to-r from-[#E31837]/40 to-[#00209F]/40'
                  } blur-[3px] animate-pulse`} />
                  
                  {/* Central glowing micro core spark */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                </div>
              );
            })}
          </div>

          {/* Central Synergic Core Wheel representing the LEPAEH Heart - Massive Central Motor */}
          <div className="absolute z-20 w-80 h-80 rounded-full bg-white/95 dark:bg-[#030712]/95 border-2 border-slate-200 dark:border-white/10 shadow-[0_30px_80px_rgba(0,32,159,0.18)] dark:shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl flex flex-col items-center justify-center text-center p-8 transition-all duration-500">
            {/* Rotating backdrop inner motor gear */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
              className="absolute inset-4 opacity-[0.03] dark:opacity-[0.07] pointer-events-none"
            >
              <svg className="w-full h-full text-current" viewBox="0 0 100 100">
                {Array.from({ length: 24 }).map((_, i) => (
                  <rect
                    key={i}
                    x="46"
                    y="2"
                    width="8"
                    height="12"
                    transform={`rotate(${i * (360 / 24)}, 50, 50)`}
                    className="fill-slate-800 dark:fill-white"
                  />
                ))}
                <circle cx="50" cy="50" r="40" className="stroke-slate-800 dark:stroke-white stroke-2 fill-transparent" />
              </svg>
            </motion.div>

            {/* Concentric rotating guide tracks */}
            <div className="absolute inset-4 rounded-full border border-dashed border-[#E31837]/20 animate-[spin_50s_linear_infinite]" />
            <div className="absolute inset-8 rounded-full border border-dotted border-[#00209F]/20 animate-[spin_30s_linear_infinite_reverse]" />
            
            <span className="text-[10px] font-black tracking-[0.4em] text-[#E31837] mb-2 uppercase">UNION LEPAEH</span>
            <h3 className="text-xl font-black tracking-widest text-[#00209F] dark:text-white uppercase leading-none mb-1">
              MOTEUR DE
            </h3>
            <h3 className="text-[#E31837] text-xl font-black tracking-widest uppercase leading-none mb-4">
              SYNERGIE
            </h3>
            <p className="text-[11px] font-normal text-slate-500 dark:text-slate-400 max-w-[200px] leading-relaxed">
              10 pôles d'action intégrés fonctionnant en symbiose cinématique
            </p>
            
            {/* Embedded glowing dot indicators */}
            <div className="flex gap-2.5 mt-5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00209F] animate-ping" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#E31837] animate-pulse" />
            </div>
          </div>

          {/* 10 Circularly positioned gears around the center - Radically scaled up */}
          <div className="relative w-[1000px] h-[1000px] flex items-center justify-center">
            {DEPARTMENTS.map((dept, index) => {
              const angle = (index * 360) / DEPARTMENTS.length - 90; // Adjust starting point to top center
              const radians = (angle * Math.PI) / 180;
              // Positioning using absolute coordinates around a 500px center of the 1000px container
              // Radius is exactly 360px for perfect physical gear overlapping tooth fitment
              const radius = 360; 
              const lx = 500 + radius * Math.cos(radians);
              const ly = 500 + radius * Math.sin(radians);
              
              const isEven = index % 2 === 0;
              const isHovered = hoveredIdx === index;
              const DeptIcon = dept.icon;

              return (
                <div 
                  key={dept.id}
                  className="absolute"
                  style={{
                    left: `${lx}px`,
                    top: `${ly}px`,
                    transform: 'translate(-50%, -50%)',
                    zIndex: isHovered ? 40 : 30
                  }}
                  onMouseEnter={() => setHoveredIdx(index)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Dynamic Glow Aura Behind the Gear */}
                  <div className={`absolute -inset-10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none -z-10 bg-radial ${
                    dept.accentColor === "navy" 
                      ? "from-[#00209F]/25 to-transparent" 
                      : "from-[#E31837]/25 to-transparent"
                  }`} />

                  {/* Complete Clickable Gear Block */}
                  <button 
                    onClick={() => setSelectedDept(dept)}
                    className="relative focus:outline-none flex flex-col items-center group cursor-pointer"
                    title={dept.title}
                  >
                    {/* Rotating Cogwheel wrapper with precise physical dimensions (276px) */}
                    <motion.div
                      initial={{ rotate: isEven ? 0 : 11.25 }} // Offset odd indices by half a pitch (11.25 deg) for beautiful static interlocking
                      animate={{ rotate: isEven ? 360 : -360 + 11.25 }}
                      transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
                      style={{ width: '276px', height: '276px' }}
                      className="relative flex items-center justify-center drop-shadow-xl select-none pointer-events-none"
                    >
                      {/* SVG Gear Drawing - 16 Highly Realistic Teeth */}
                      <svg className="absolute inset-0 w-full h-full text-slate-200 dark:text-white/5 transition-colors duration-500" viewBox="0 0 100 100">
                        {/* 16 Outer physical gear teeth */}
                        {Array.from({ length: 16 }).map((_, i) => (
                          <rect
                            key={i}
                            x="44"
                            y="1"
                            width="12"
                            height="18"
                            rx="3"
                            transform={`rotate(${i * (360 / 16)}, 50, 50)`}
                            className={`transition-colors duration-500 fill-current ${
                              isHovered 
                                ? dept.accentColor === 'navy' 
                                  ? 'text-[#00209F]/25 dark:text-[#00209F]/60'
                                  : 'text-[#E31837]/25 dark:text-[#E31837]/60'
                                : 'text-slate-200 dark:text-white/10'
                            }`}
                          />
                        ))}
                        
                        {/* Elegant outer metal rim */}
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="41" 
                          className={`transition-colors duration-500 stroke-[3.5] fill-transparent ${
                            isHovered 
                              ? dept.accentColor === 'navy' 
                                ? 'stroke-[#00209F]' 
                                : 'stroke-[#E31837]'
                              : 'stroke-slate-350 dark:stroke-white/15'
                          }`}
                        />

                        {/* Mid-structural circular track */}
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="28" 
                          className="stroke-slate-200 dark:stroke-white/5 stroke-[1.5] fill-transparent"
                        />

                        {/* High-end decorative spokes */}
                        {Array.from({ length: 6 }).map((_, i) => (
                          <circle
                            key={i}
                            cx={50 + 20 * Math.cos(i * Math.PI / 3)}
                            cy={50 + 20 * Math.sin(i * Math.PI / 3)}
                            r="5"
                            className="fill-white dark:fill-[#030712] stroke-slate-250 dark:stroke-white/10 stroke-[1]"
                          />
                        ))}

                        {/* Centered technical ring */}
                        <circle 
                          cx="50" 
                          cy="50" 
                          r="20" 
                          className={`transition-colors duration-500 stroke-[1.5] fill-transparent ${
                            isHovered 
                              ? dept.accentColor === 'navy' 
                                ? 'stroke-[#00209F]/50' 
                                : 'stroke-[#E31837]/50'
                              : 'stroke-slate-300 dark:stroke-white/10'
                          }`}
                        />
                      </svg>

                      {/* Moving outer dotted concentric dials inside the gear for tech detailing */}
                      <div className={`absolute w-[164px] h-[164px] rounded-full border border-dashed transition-colors duration-500 ${
                        isHovered 
                          ? dept.accentColor === 'navy' 
                            ? 'border-[#00209F]/50 animate-[spin_10s_linear_infinite]' 
                            : 'border-[#E31837]/50 animate-[spin_10s_linear_infinite_reverse]'
                          : 'border-slate-300/30 dark:border-white/10'
                      }`} />
                    </motion.div>

                    {/* Static Central Core - Always vertical and perfect to hold icon */}
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-white dark:bg-[#030712]/95 backdrop-blur-md border shadow-md flex items-center justify-center transition-all duration-500 ${
                      isHovered 
                        ? dept.accentColor === 'navy'
                          ? 'border-[#00209F] text-[#00209F] scale-110 shadow-[0_0_24px_rgba(0,32,159,0.35)]'
                          : 'border-[#E31837] text-[#E31837] scale-110 shadow-[0_0_24px_rgba(227,24,55,0.35)]'
                        : 'border-slate-200 dark:border-white/15 text-slate-600 dark:text-slate-300'
                    }`}>
                      <DeptIcon className={`w-10 h-10 transition-transform duration-500 ${isHovered ? 'scale-110' : ''}`} />
                    </div>

                    {/* Micro Tag Label (Floating beneath the massive gear) */}
                    <div className="absolute top-[284px] flex flex-col items-center">
                      <span className={`text-xs font-bold text-center px-4 py-1.5 rounded-full whitespace-nowrap transition-all duration-500 shadow-sm border ${
                        isHovered 
                          ? dept.accentColor === 'navy' 
                            ? 'bg-[#00209F] text-white border-[#00209F] translate-y-1 scale-105 shadow-md'
                            : 'bg-[#E31837] text-white border-[#E31837] translate-y-1 scale-105 shadow-md'
                          : 'bg-white/90 dark:bg-[#111827]/90 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-white/5'
                      }`}>
                        {dept.shortTitle}
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ----------------- MOBILE LAYOUT (Highly stylized vertical cascade) ----------------- */}
        {/* On mobile, gears physical lock vertical. Alternating left-right with overlapping teeth meshing perfectly. */}
        <div className="block lg:hidden relative py-10 px-2 overflow-visible">
          <p className="text-xs text-center text-slate-500 dark:text-slate-400 italic mb-10 max-w-sm mx-auto">
            Mécanisme cinématique vertical tactile. Touchez un pôle ou sa roue dentée pour en auditer les missions.
          </p>

          <div className="relative w-full max-w-[420px] mx-auto min-h-[1280px] overflow-visible">
            {/* Background curvy timeline connection wire running vertical */}
            <div className="absolute inset-0 pointer-events-none flex justify-center z-0">
              <svg className="w-full h-full opacity-10 dark:opacity-20" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path 
                  d="M 50 2 C 30 15, 70 30, 50 45 C 30 60, 70 75, 50 88 C 30 95, 70 98, 50 100" 
                  fill="transparent" 
                  stroke="url(#mobileLineGradient)" 
                  strokeWidth="1.5" 
                  strokeDasharray="4 4"
                />
                <defs>
                  <linearGradient id="mobileLineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00209F" />
                    <stop offset="100%" stopColor="#E31837" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {DEPARTMENTS.map((dept, idx) => {
              const DeptIcon = dept.icon;
              const isEven = idx % 2 === 0;
              
              // Mobile physics parameters
              // Gear size is 145px. Vertical spacing of 110px. Alternating X positions.
              const topPos = idx * 110;
              const isLeftGears = isEven;

              return (
                <div 
                  key={dept.id} 
                  className="absolute w-full h-[145px] overflow-visible z-10"
                  style={{ top: `${topPos}px` }}
                >
                  {/* Alternating touch glow sparks between vertical neighbors */}
                  {idx < DEPARTMENTS.length - 1 && (
                    <div 
                      className="absolute w-4 h-4 rounded-full bg-amber-400/50 blur-[1.5px] z-20 pointer-events-none animate-pulse"
                      style={{
                        left: "calc(50% - 8px)",
                        top: "127px"
                      }}
                    />
                  )}

                  {/* 1. INTERLOCKING FLUID ROTATING GEAR (Touch responsive) */}
                  <div 
                    className="absolute cursor-pointer flex items-center justify-center group"
                    style={{
                      width: "145px",
                      height: "145px",
                      left: isLeftGears ? "calc(50% - 120px)" : "calc(50% - 25px)"
                    }}
                    onClick={() => setSelectedDept(dept)}
                  >
                    {/* Rotating structural mechanism */}
                    <motion.div
                      initial={{ rotate: isEven ? 0 : 11.25 }}
                      animate={{ rotate: isEven ? 360 : -360 + 11.25 }}
                      transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
                      className="relative w-full h-full flex items-center justify-center drop-shadow-md pointer-events-none"
                    >
                      <svg className="absolute inset-0 w-full h-full text-slate-200 dark:text-white/5 transition-colors duration-500" viewBox="0 0 100 100">
                        {/* Cogwheel teeth */}
                        {Array.from({ length: 12 }).map((_, i) => (
                          <rect
                            key={i}
                            x="45"
                            y="2"
                            width="10"
                            height="16"
                            rx="2"
                            transform={`rotate(${i * (360 / 12)}, 50, 50)`}
                            className={`fill-current ${
                              dept.accentColor === "navy" 
                                ? 'text-[#00209F]/15 dark:text-[#00209F]/45' 
                                : 'text-[#E31837]/15 dark:text-[#E31837]/45'
                            }`}
                          />
                        ))}
                        <circle cx="50" cy="50" r="38" className={`stroke-2 fill-transparent ${dept.accentColor === "navy" ? 'stroke-[#00209F]/40' : 'stroke-[#E31837]/40'}`} />
                        <circle cx="50" cy="50" r="24" className="stroke-slate-300 dark:stroke-white/10 stroke-[1] fill-transparent" />
                      </svg>
                    </motion.div>

                    {/* Upright Icon core */}
                    <div className={`absolute w-12 h-12 rounded-full bg-white dark:bg-[#030712] border shadow-md flex items-center justify-center ${
                      dept.accentColor === "navy" ? 'border-[#00209F]/30 text-[#00209F]' : 'border-[#E31837]/30 text-[#E31837]'
                    }`}>
                      <DeptIcon className="w-5 h-5" />
                    </div>
                  </div>

                  {/* 2. ELEGANT ALIGNED CARD ON THE OPPOSITE SIDE OF THE GEAR */}
                  <motion.button
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedDept(dept)}
                    className="absolute top-8 p-3.5 h-[80px] rounded-xl bg-white/90 dark:bg-[#0a0a1a]/90 border border-slate-150 dark:border-white/5 shadow-md flex flex-col justify-center gap-0.5 text-left pointer-events-auto cursor-pointer"
                    style={{
                      width: "155px",
                      left: isLeftGears ? "calc(50% + 35px)" : "calc(50% - 190px)"
                    }}
                  >
                    <span className={`text-[8px] font-black uppercase tracking-widest ${dept.accentColor === 'navy' ? 'text-[#00209F]' : 'text-[#E31837]'}`}>
                      PÔLE 0{idx + 1} • {dept.type}
                    </span>
                    <h4 className="text-xs font-extrabold text-slate-800 dark:text-white leading-snug tracking-tight line-clamp-2">
                      {dept.shortTitle}
                    </h4>
                    <span className="text-[8px] font-medium text-[#E31837] dark:text-red-400 mt-1 flex items-center gap-0.5">
                      Fiche technique →
                    </span>
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ----------------- INTERACTIVE DRAWER / SLIDING PANEL ----------------- */}
        <AnimatePresence>
          {selectedDept && (
            <>
              {/* Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedDept(null)}
                className="fixed inset-0 bg-slate-950/60 backdrop-blur-md z-[100] cursor-pointer"
              />

              {/* sliding drawer */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 24, stiffness: 180 }}
                className="fixed top-0 right-0 h-full w-full sm:w-[540px] md:w-[650px] bg-white dark:bg-[#030712] z-[101] shadow-[-20px_0_60px_-15px_rgba(0,0,0,0.3)] overflow-y-auto flex flex-col border-l border-slate-150 dark:border-white/5"
              >
                
                {/* Header Section */}
                <div className="relative p-8 md:p-12 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-white/2">
                  <button 
                    onClick={() => setSelectedDept(null)}
                    className="absolute top-8 right-8 p-3 rounded-full bg-slate-200/50 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-[#E31837] hover:text-white transition-all duration-300 group shadow-sm"
                    title="Fermer"
                  >
                    <X className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
                  </button>

                  <div className="flex items-center gap-5 mt-4 mb-6">
                    {/* Glowing animated icon box */}
                    <div className={`p-4 rounded-2xl relative ${
                      selectedDept.accentColor === 'navy' 
                        ? 'bg-[#00209F]/10 text-[#00209F]' 
                        : 'bg-[#E31837]/10 text-[#E31837]'
                    }`}>
                      <selectedDept.icon className="w-8 h-8 relative z-10" />
                      <span className="absolute inset-0 rounded-2xl border border-dashed border-current opacity-40 animate-[spin_15s_linear_infinite]" />
                    </div>
                    
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[#E31837] block">
                        {selectedDept.type}
                      </span>
                      <h3 className="text-2xl md:text-3xl font-bold font-serif tracking-tight text-[#00209F] dark:text-white mt-1">
                        {selectedDept.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-base md:text-lg text-slate-600 dark:text-gray-300 font-light leading-relaxed italic border-l-2 border-[#E31837] pl-4">
                    "{selectedDept.description}"
                  </p>
                </div>

                {/* Core Scrollable Details */}
                <div className="p-8 md:p-12 space-y-10 flex-grow">
                  
                  {/* Strategic Missions List */}
                  <div className="space-y-6">
                    <h4 className="text-xs font-black tracking-[0.3em] text-slate-450 dark:text-gray-400 uppercase flex items-center gap-4">
                      MISSIONS STRATÉGIQUES
                      <div className="h-px flex-grow bg-slate-200 dark:bg-white/10" />
                    </h4>
                    
                    <div className="grid grid-cols-1 gap-4">
                      {selectedDept.missions.map((mission, i) => (
                        <div 
                          key={i} 
                          className="p-5 rounded-xl bg-slate-50 dark:bg-white/5 border border-slate-100 dark:border-white/5 transition-all duration-300 hover:border-red-500/25 group/card"
                        >
                          <div className="flex gap-4">
                            <span className="mt-0.5 flex-shrink-0 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border border-[#E31837] text-[#E31837] flex items-center justify-center text-[10px] font-bold">
                              {i + 1}
                            </span>
                            <p className="text-sm text-slate-600 dark:text-gray-300 font-light leading-relaxed">
                              {mission}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Operational Performances (KPIs) */}
                  <div className="space-y-6">
                    <h4 className="text-xs font-black tracking-[0.3em] text-slate-450 dark:text-gray-400 uppercase flex items-center gap-4">
                      OBJECTIFS & CERTIFICATIONS (KPI)
                      <div className="h-px flex-grow bg-slate-200 dark:bg-white/10" />
                    </h4>

                    <div className="space-y-6">
                      {selectedDept.kpis.map((kpi, idx) => (
                        <div key={idx} className="space-y-2">
                          <div className="flex justify-between items-end">
                            <div>
                              <span className="text-sm font-bold text-slate-800 dark:text-gray-200 block">
                                {kpi.label}
                              </span>
                              <span className="text-[10px] text-slate-400 font-light block">
                                Cible trimestrielle LEPAEH (Q3-2026)
                              </span>
                            </div>
                            <span className="text-xl font-bold font-serif text-[#E31837]">
                              {kpi.value}
                            </span>
                          </div>
                          
                          {/* Animated Progress Track */}
                          <div className="h-2 w-full bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${kpi.progress}%` }}
                              transition={{ duration: 1.2, delay: 0.15 }}
                              className="h-full rounded-full bg-gradient-to-r from-[#00209F] to-[#E31837]"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Collaboration Card */}
                  <div className="pt-6">
                    <div className="p-8 rounded-2xl bg-gradient-to-br from-[#00209F] to-[#00104e] text-white relative overflow-hidden flex flex-col md:flex-row items-center gap-6 shadow-xl card-glow">
                      {/* Backdoor glowing geometry lines */}
                      <span className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-[#E31837]/35 via-transparent to-transparent opacity-60" />
                      <div className="absolute w-40 h-40 right-[-40px] bottom-[-40px] border border-dashed border-white/10 rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />

                      <div className="flex-grow relative z-10 text-center md:text-left">
                        <h5 className="text-lg font-bold font-serif mb-1">Collaboration Inter-Pôles</h5>
                        <p className="text-xs text-slate-300 font-light max-w-sm mb-4 leading-relaxed">
                          La réussite de nos projets stratégiques repose sur la synergie fluide et l'alignement des compétences entre tous nos départements.
                        </p>
                        <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                          <span className="text-[9px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded border border-white/10 flex items-center gap-1.5">
                            <Lock className="w-3 h-3 text-[#E31837]" /> Éthique Certifiée
                          </span>
                          <span className="text-[9px] font-bold uppercase tracking-wider bg-white/15 px-2.5 py-1 rounded border border-white/10 flex items-center gap-1.5">
                            <Shield className="w-3 h-3 text-green-400" /> RGPD Compliant
                          </span>
                        </div>
                      </div>

                      <div className="flex-shrink-0 relative z-10">
                        <button 
                          onClick={() => {
                            setSelectedDept(null);
                            // Scroll to contact form or show application details
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="px-6 py-3.5 bg-[#E31837] text-white text-xs font-black uppercase tracking-wider rounded-xl hover:bg-white hover:text-[#00209F] transition-all duration-300 shadow-lg hover:scale-105 active:scale-95"
                        >
                          Nous Contacter
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="p-8 border-t border-slate-100 dark:border-white/5 text-center bg-slate-50 dark:bg-[#030712]">
                  <p className="text-[10px] uppercase tracking-widest text-slate-400 dark:text-gray-500 flex items-center justify-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#E31837]" /> Index d'Intégrité LEPAEH-2026
                  </p>
                </div>

              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
