import React from 'react';
import { Target, TrendingUp, DollarSign, Award, Percent, Star } from 'lucide-react';

export default function MarketingDashboard() {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider">
              Croissance & Partenariats
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Direction <span className="text-[#E31837]">Marketing</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Positionnement de marque, recherche de mécénats, structuration des campagnes de fundraising et analyse d’engagement.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Target className="w-5 h-5 text-amber-500" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest">Performance</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Fonds Collectés</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">12,500.00 $</p>
          <div className="flex gap-2 mt-2 text-[10px] text-emerald-500 font-bold">
            <TrendingUp className="w-3.5 h-3.5" /> +18.4% objectif Q2
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Coût d'Acquisition</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">1.84 $ / lead</p>
          <div className="flex gap-2 mt-2 text-[10px] text-blue-500 font-bold">
            -4.5% de réduction CPA
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Sponsors Actifs</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">8 Partenaires</p>
          <div className="flex gap-2 mt-2 text-[10px] text-[#00209F] font-semibold">
            Inclusion de Air Caraïbes
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Conversion Form</p>
          <p className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">8.4%</p>
          <div className="flex gap-2 mt-2 text-[10px] text-purple-500 font-semibold">
            Au-dessus de la moyenne (5%)
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* active sponsorships */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] border border-gray-200/60 dark:border-white/10 space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-[#E31837]" />
            Campagnes Mécénats & Fundraising
          </h3>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 flex justify-between items-center">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Campagne : Excellence Éducation Cap-Haitien</p>
                <p className="text-xs text-slate-400">Objectif d'achat de 20 ordinateurs portables durcis.</p>
              </div>
              <p className="text-xs font-bold text-[#00209F] dark:text-blue-400">92% Collecté</p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 flex justify-between items-center">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Opération : Climatiseurs Salle Polytechnique</p>
                <p className="text-xs text-slate-400">Mécénat d'entreprises locales à hauteur de 5000 $.</p>
              </div>
              <p className="text-xs font-bold text-[#00209F] dark:text-blue-400">60% Collecté</p>
            </div>
          </div>
        </div>

        {/* Brand identity docs */}
        <div className="p-6 rounded-[2rem] bg-[#00209F]/5 dark:bg-amber-950/10 border border-[#00209F]/10 dark:border-white/5 space-y-4">
          <h3 className="text-base font-bold text-[#00209F] dark:text-amber-400 flex items-center gap-2">
            <Star className="w-5 h-5" />
            Ressources de Marque
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-light leading-relaxed">
            Consultez notre charte graphique pour conserver l’excellence et la régence visuelle de l’Union LEPAEH.
          </p>
          <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <li className="p-2 bg-white/50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5">
              🎨 Logos officiels vectoriels (.AI, .PNG)
            </li>
            <li className="p-2 bg-white/50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5">
              📖 Charte colorimétrique (Hex #00209F, #E31837)
            </li>
            <li className="p-2 bg-white/50 dark:bg-white/5 rounded-xl border border-gray-100 dark:border-white/5">
              📄 Modèle de présentation corporate 2026
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
