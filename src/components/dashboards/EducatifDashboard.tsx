import React from 'react';
import { GraduationCap, BookOpen, Award, Users, Pocket, Landmark } from 'lucide-react';

export default function EducatifDashboard() {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-[#00209F]/10 text-[#00209F] dark:text-blue-400 text-[10px] font-black uppercase tracking-wider font-mono">
              Académique & Patrimoine
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Département <span className="text-[#E31837]">Éducatif & Culturel</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Création de syllabus scolaires de pointe, bourses académiques d'excellence et organisation d'activités culturelles et historiques.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <GraduationCap className="w-5 h-5 text-[#00209F] dark:text-blue-400" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest">Syllabus Académique</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Total Boursiers</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">350 Étudiants</p>
          <div className="text-[10px] text-emerald-500 font-bold mt-1">94% Certifiés</div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Conférences Culturelles</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">14 / an</p>
          <div className="text-[10px] text-[#00209F] font-bold mt-1">Membres Actifs</div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Professeurs Partenaires</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">25 Lecteurs</p>
          <div className="text-[10px] text-indigo-500 font-bold mt-1">Université d'État d'Haïti</div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Syllabus Actifs</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">6 Modules</p>
          <div className="text-[10px] text-purple-500 font-bold mt-1">En conformité</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Academic program outline */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-[#E31837]" />
            Programmes d'Imprégnation Culturelle & Bourses d'excellence
          </h3>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 space-y-2">
              <div className="flex justify-between items-start text-xs">
                <span className="font-bold text-slate-800 dark:text-white text-sm">Bourse d'Excellence LEPAEH 2026</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase">Ouvert</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Attribution de bourses d'études complètes pour les bacheliers émérites désireux de poursuivre un cursus STEM en Haïti.</p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 space-y-2">
              <div className="flex justify-between items-start text-xs">
                <span className="font-bold text-slate-800 dark:text-white text-sm">Exposition Historique : Les Héros de l'Indépendance</span>
                <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 text-[10px] font-bold uppercase font-mono">En Planification</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Série de conférences itinérantes dans les lycées avec projection d'archives inédites et débats intellectuels.</p>
            </div>
          </div>
        </div>

        {/* Resources list */}
        <div className="p-6 rounded-[2rem] bg-indigo-505/5 dark:bg-blue-950/10 border border-[#00209F]/10 space-y-4">
          <h3 className="text-base font-bold text-[#00209F] dark:text-blue-400 flex items-center gap-2">
            <Award className="w-5 h-5" />
            Syllabus Disponible
          </h3>
          <ul className="space-y-2 text-xs font-light text-slate-600 dark:text-slate-300">
            <li className="p-2 bg-white/55 dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-xl hover:text-[#E31837] cursor-pointer transition-colors">
              📖 Module 1 : Histoire d'Haïti et dynamique caribéenne
            </li>
            <li className="p-2 bg-white/55 dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-xl hover:text-[#E31837] cursor-pointer transition-colors">
              📖 Module 2 : Rhétorique et Plaidoyer citoyen des jeunes
            </li>
            <li className="p-2 bg-white/55 dark:bg-white/5 border border-slate-100 dark:border-white/5 rounded-xl hover:text-[#E31837] cursor-pointer transition-colors">
              📖 Module 3 : Économie de la culture et entrepreneuriat social
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
