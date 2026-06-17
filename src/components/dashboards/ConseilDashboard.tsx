import React, { useState } from 'react';
import { Shield, Vote, Users, TrendingUp, CheckCircle, FileText, AlertTriangle } from 'lucide-react';

export default function ConseilDashboard() {
  const [votes, setVotes] = useState([
    { id: 1, title: "Adoption du budget triennal 2026-2029", yes: 8, no: 1, abstain: 1, status: "Adopté" },
    { id: 2, title: "Ouverture de la nouvelle antenne Sud", yes: 10, no: 0, abstain: 0, status: "Adopté" },
    { id: 3, title: "Réforme de la charte de déontologie", yes: 4, no: 2, abstain: 3, status: "En cours" }
  ]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider">
              Haute Direction
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Conseil <span className="text-[#E31837]">d'Administration</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Espace de pilotage stratégique de l'Union nationale et d'approbation réglementaire.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Shield className="w-5 h-5 text-[#00209F] dark:text-blue-400" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest">Contrôle Sécurisé</span>
        </div>
      </div>

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">Membres Actifs</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">12 Conseillers</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <Vote className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">Résolutions Votées</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">48 Actes</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">Taux Approbation</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">91.4%</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-red-500/10 text-red-600 dark:text-red-400">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">Objectifs Q2</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">9 / 10 Atteints</p>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Col: Executive Resolutions */}
        <div className="lg:col-span-2 space-y-4">
          <div className="p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <Vote className="w-5 h-5 text-[#E31837]" />
              Derniers Tableaux de Votes du Conseil
            </h3>
            
            <div className="space-y-4">
              {votes.map((vote) => (
                <div key={vote.id} className="p-4 rounded-2xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{vote.title}</p>
                    <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded ${
                      vote.status === 'Adopté' 
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-amber-500/10 text-amber-600 dark:text-amber-400'
                    }`}>
                      {vote.status}
                    </span>
                  </div>
                  
                  {/* Visual vote bar */}
                  <div className="space-y-1">
                    <div className="h-2 rounded-full overflow-hidden bg-slate-100 dark:bg-white/5 flex">
                      <div className="bg-emerald-500 h-full" style={{ width: `${(vote.yes / (vote.yes + vote.no + vote.abstain)) * 100}%` }} />
                      <div className="bg-red-500 h-full" style={{ width: `${(vote.no / (vote.yes + vote.no + vote.abstain)) * 100}%` }} />
                      <div className="bg-slate-400 h-full" style={{ width: `${(vote.abstain / (vote.yes + vote.no + vote.abstain)) * 100}%` }} />
                    </div>
                    <div className="flex justify-between text-[11px] font-mono text-slate-400 dark:text-slate-500">
                      <span>Oui: {vote.yes}</span>
                      <span>Non: {vote.no}</span>
                      <span>Abstentions: {vote.abstain}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Col: High Priority Guidelines */}
        <div className="space-y-4">
          <div className="p-6 rounded-[2rem] bg-gradient-to-br from-[#00209F]/5 to-[#E31837]/5 dark:from-[#00209F]/10 dark:to-transparent border border-[#00209F]/10 dark:border-white/5 shadow-sm space-y-4">
            <h3 className="text-base font-bold text-[#00209F] dark:text-blue-400 flex items-center gap-2">
              <FileText className="w-5 h-5" />
              Directives Actuelles
            </h3>
            
            <ul className="space-y-3">
              <li className="flex gap-3 text-xs font-light text-slate-600 dark:text-slate-300">
                <span className="font-bold text-[#E31837]">•</span>
                <span>Développement prioritaire du réseau d’entraide dans les départements régionaux (Grand Anse & Nord).</span>
              </li>
              <li className="flex gap-3 text-xs font-light text-slate-600 dark:text-slate-300">
                <span className="font-bold text-[#E31837]">•</span>
                <span>Optimisation de la synergie budgétaire avec le pôle technologique pour les infrastructures cloud.</span>
              </li>
              <li className="flex gap-3 text-xs font-light text-slate-600 dark:text-slate-300">
                <span className="font-bold text-[#E31837]">•</span>
                <span>Révisions protocolaires suite au décret de protection civile.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] border border-gray-100 dark:border-white/10 flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-orange-500/10 text-orange-600 dark:text-orange-400">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-800 dark:text-white">Alerte Gouvernance</p>
                <p className="text-[11px] font-light text-slate-500 dark:text-slate-400 mt-1">Audit financier de mi-parcours en attente de soumission avant le 30 juin.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
