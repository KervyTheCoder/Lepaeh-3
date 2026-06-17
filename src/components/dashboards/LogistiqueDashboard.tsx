import React from 'react';
import { Truck, Box, MapPin, ClipboardList, PenTool, Calendar } from 'lucide-react';

export default function LogistiqueDashboard() {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-black uppercase tracking-wider">
              Transit & Infrastructures
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Direction <span className="text-[#E31837]">Logistique</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Coordination des approvisionnements, aménagement des espaces de conférence et déploiement des expéditions de terrain.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Truck className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest">En mouvement</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Ordinateurs Distribués</p>
          <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">45 Postes</p>
          <div className="font-mono text-[9px] text-emerald-500 font-bold mt-1">✓ Tous fonctionnels</div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Salles de Conférence</p>
          <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">3 Réservées</p>
          <div className="font-mono text-[9px] text-[#00209F] font-bold mt-1">Prochains Jours</div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Stock Consommables</p>
          <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">82% Rempli</p>
          <div className="font-mono text-[9px] text-amber-500 font-bold mt-1">Réassort Juillet</div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Véhicules de Liaison</p>
          <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">2 Actifs</p>
          <div className="font-mono text-[9px] text-blue-500 font-bold mt-1">Carburant OK</div>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Transit register */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Box className="w-5 h-5 text-[#E31837]" />
            Inventaire & Approvisionnement des Matériels
          </h3>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-slate-800 dark:text-white">Lot de 500 Manuels de Réference Culturelle</p>
                <p className="text-slate-400">Lieu : Entrepôt Est Port-au-Prince</p>
              </div>
              <span className="px-2 py-1 rounded bg-[#00209F]/10 text-[#00209F] font-bold">Disponible</span>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 flex justify-between items-center text-xs">
              <div>
                <p className="font-bold text-slate-800 dark:text-white">Projecteurs Haut de Gamme 4K HDMI</p>
                <p className="text-slate-400">Assignation : Amphithéâtre Principal</p>
              </div>
              <span className="px-2 py-1 rounded bg-yellow-500/10 text-yellow-600 font-bold">En prêt</span>
            </div>
          </div>
        </div>

        {/* Deliveries roadmap */}
        <div className="p-6 rounded-[2rem] bg-indigo-505/5 dark:bg-blue-950/10 border border-blue-500/10 space-y-4">
          <h3 className="text-base font-bold text-[#00209F] dark:text-blue-400 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Livraisons Prévues
          </h3>
          <ul className="space-y-4 text-xs font-light text-slate-600 dark:text-slate-300">
            <li className="p-3 bg-white/60 dark:bg-black/30 border border-gray-100 dark:border-white/5 rounded-xl">
              <p className="font-bold text-[#E31837]">Cap-Haïtien • 18 Juin :</p>
              <p className="text-[11px] text-slate-500 mt-1">Acheminement des kits médicaux et du syllabus éducatif imprimé.</p>
            </li>
            <li className="p-3 bg-white/60 dark:bg-black/30 border border-gray-100 dark:border-white/5 rounded-xl">
              <p className="font-bold text-[#00209F]">Les Cayes • 25 Juin :</p>
              <p className="text-[11px] text-slate-500 mt-1">Installation des modules de batterie solaire complémentaires.</p>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
