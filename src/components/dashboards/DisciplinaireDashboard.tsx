import React from 'react';
import { ShieldAlert, FileText, CheckCircle, Users, Scale, MessageSquare } from 'lucide-react';

export default function DisciplinaireDashboard() {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-red-500/10 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-wider">
              Déontologie & arbitrage
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Comité <span className="text-[#E31837]">Disciplinaire</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Garant du respect du règlement intérieur, modérateur de litiges, arbitrages de conciliations et gardien des valeurs de l'Union.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Scale className="w-5 h-5 text-red-600" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest">Arbitrage</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Chartes Signées</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">100% Membres</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Médiations Closes</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">14 Conquises</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-yellow-500/10 text-yellow-600">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Cas en instruction</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">1 Actif</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-red-500/10 text-red-600">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Membres Auditeurs</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">3 Arbitres</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cases */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#E31837]" />
            Registre d'observations de Conciliations
          </h3>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 text-xs space-y-1">
              <div className="flex justify-between items-center font-bold">
                <span className="text-slate-800 dark:text-white">Dossier REF#2026-03</span>
                <span className="text-[#00209F] font-mono text-[10px]">Résolu</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400">Médiation de répartition d’usage de ressources évènementielles logistiques dans l'antenne Grand-Anse. Accord mutuel signé avec succès le 5 Juin.</p>
            </div>
          </div>
        </div>

        {/* Ethics Reminder code */}
        <div className="p-6 rounded-[2rem] bg-amber-500/5 dark:bg-red-950/10 border border-red-500/10 space-y-4">
          <h3 className="text-base font-bold text-red-600 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Code de Déontologie
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            Tout membre ou sympathisant s’engage à proscrire la discrimination, l’irrespect mutuel et le détournement à but privé de l'autorité morale et du logo de l’Union nationale LEPAEH.
          </p>
          <div className="p-3 bg-red-500/10 text-red-800 dark:text-red-400 text-xs font-bold rounded-xl text-center">
            Tolérance Zéro pour tout écart éthique.
          </div>
        </div>

      </div>
    </div>
  );
}
