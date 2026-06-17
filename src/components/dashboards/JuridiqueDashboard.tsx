import React from 'react';
import { Shield, Scale, FileText, AlertCircle, FileLock } from 'lucide-react';

export default function JuridiqueDashboard() {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-black uppercase tracking-wider">
              Conformité & Conseil
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Département <span className="text-[#E31837]">Juridique</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Garant de la conformité statutaire de l'Union, rédaction des conventions de partenariat et gestion des risques contractuels.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Scale className="w-5 h-5 text-purple-600 dark:text-purple-400" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest">Actes Légaux</span>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Main tasks container */}
        <div className="md:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm space-y-6">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#E31837]" />
            Dossiers en cours d'instruction
          </h3>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Examen de la Charte de l'Adhérent 2026</p>
                <p className="text-xs font-light text-slate-500 dark:text-slate-400 mt-1">Vérification de la conformité vis-à-vis des dispositions régionales.</p>
              </div>
              <span className="px-2 py-1 rounded bg-yellow-500/10 text-yellow-600 text-[10px] font-bold uppercase whitespace-nowrap">En révision</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Contrat-cadre de Partenariat Technologique</p>
                <p className="text-xs font-light text-slate-500 dark:text-slate-400 mt-1">Clauses de confidentialité et RGPD pour les données des apprenants.</p>
              </div>
              <span className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold uppercase whitespace-nowrap">Validé</span>
            </div>

            <div className="p-4 rounded-2xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Statuts de l'antenne Académie Port-au-Prince</p>
                <p className="text-xs font-light text-slate-500 dark:text-slate-400 mt-1">Enregistrement administratif auprès des autorités constitutionnelles.</p>
              </div>
              <span className="px-2 py-1 rounded bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold uppercase whitespace-nowrap font-mono">Soumis</span>
            </div>
          </div>
        </div>

        {/* Legal Quick Docs box */}
        <div className="space-y-6">
          <div className="p-6 rounded-[2rem] bg-[#00209F]/5 dark:bg-purple-950/10 border border-[#00209F]/10 dark:border-white/5 space-y-4">
            <h3 className="text-base font-bold text-[#00209F] dark:text-purple-400 flex items-center gap-2">
              <FileLock className="w-5 h-5" />
              Répertoire Légal
            </h3>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300 font-light">
              <li className="p-2 rounded-xl bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:text-[#E31837] cursor-pointer transition-colors">
                • Statuts Originaux de l'Union (PDF)
              </li>
              <li className="p-2 rounded-xl bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:text-[#E31837] cursor-pointer transition-colors">
                • Formulaire standard de décharge (Docx)
              </li>
              <li className="p-2 rounded-xl bg-white/50 dark:bg-white/5 border border-gray-100 dark:border-white/5 hover:text-[#E31837] cursor-pointer transition-colors">
                • Accord NDA générique pour bénévoles (PDF)
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-[2rem] bg-amber-500/10 border border-amber-500/20 flex gap-3 items-start">
            <AlertCircle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-bold text-amber-800 dark:text-amber-400">Veille Réglementaire</p>
              <p className="text-[11px] text-amber-700/80 dark:text-amber-400/80 font-light mt-1">
                La mise en conformité avec la nouvelle charte nationale fiscale doit être approuvée d'ici le 1er juillet.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
