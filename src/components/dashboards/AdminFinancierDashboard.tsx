import React, { useState } from 'react';
import { CreditCard, DollarSign, ArrowUpRight, ArrowDownRight, Briefcase, FileCheck, Landmark } from 'lucide-react';

export default function AdminFinancierDashboard() {
  const [transactions] = useState([
    { id: 1, label: "Frais hébergement serveur infonuagique", amount: -180.00, dept: "Pôle Technologique", date: "12 Juin", status: "Payé" },
    { id: 2, label: "Subvention d'excellence de recherche", amount: -1500.00, dept: "Pôle Éducatif", date: "10 Juin", status: "En attente" },
    { id: 3, label: "Cotisations annuelles membres régies", amount: 2450.00, dept: "Trésorerie Centrale", date: "08 Juin", status: "Validé" },
    { id: 4, label: "Acquisition équipements télécoms", amount: -850.00, dept: "Direction Logistique", date: "05 Juin", status: "Payé" }
  ]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-[#00209F]/10 text-[#00209F] dark:text-blue-400 text-[10px] font-black uppercase tracking-wider">
              Finances & Ressources
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Direction <span className="text-[#E31837]">Administrative & Financière</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Gestion du patrimoine, de la fiscalité interne, de la comptabilité générale et analytique.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Landmark className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">Compte Actif</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Trésorerie Globale</p>
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">48,250.00 $</p>
          <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-bold flex items-center gap-1 mt-1">
            <ArrowUpRight className="w-3.5 h-3.5" /> +12.5% vs trimestre précédent
          </span>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Dépenses Mensuelles</p>
            <div className="p-2 rounded-xl bg-red-500/10 text-red-600">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">3,120.00 $</p>
          <span className="text-[10px] text-red-500 dark:text-red-400 font-bold flex items-center gap-1 mt-1">
            <ArrowDownRight className="w-3.5 h-3.5" /> -4.2% d'économies d'échelle
          </span>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Budget Consommé (2026)</p>
            <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">34.8%</p>
          <div className="w-full bg-gray-100 dark:bg-white/5 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-[#00209F] h-full" style={{ width: '34.8%' }} />
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Rapprochements Fiscaux</p>
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-600">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-800 dark:text-white">100% Conforme</p>
          <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-bold flex items-center gap-1 mt-1">
            Aucune anomalie détectée
          </span>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Ledger & Transactions */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-[#E31837]" />
            Grand Livre des Flux Récents
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-gray-100 dark:border-white/5 text-slate-400 dark:text-slate-500 font-bold">
                  <th className="py-3 px-2">Label</th>
                  <th className="py-3 px-2">Département</th>
                  <th className="py-3 px-2">Montant</th>
                  <th className="py-3 px-2">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5 font-light text-slate-600 dark:text-slate-300">
                {transactions.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="py-3 px-2 font-medium">{t.label}</td>
                    <td className="py-3 px-2 font-mono text-[10px]">{t.dept}</td>
                    <td className={`py-3 px-2 font-bold ${t.amount < 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {t.amount.toFixed(2)} $
                    </td>
                    <td className="py-3 px-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        t.status === 'Payé' || t.status === 'Validé' 
                          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' 
                          : 'bg-yellow-500/10 text-yellow-600'
                      }`}>
                        {t.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Financial Guidelines */}
        <div className="p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] border border-gray-100 dark:border-white/10 space-y-4">
          <h3 className="text-base font-bold text-[#00209F] dark:text-blue-400">Directives Comptables</h3>
          <p className="text-xs font-light text-slate-500 dark:text-slate-400 leading-relaxed">
            Chaque note de frais doit être accompagnée des justificatifs certifiés conformes et de la signature du responsable de la direction émettrice. Les remboursements s'effectuent sous un délai maximal de 5 jours ouvrés.
          </p>
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-800 dark:text-amber-400 text-xs">
            <p className="font-bold mb-1">Rappel important :</p>
            Clôture comptable mensuelle le 25. Merci de transmettre tous vos rapports à temps.
          </div>
        </div>

      </div>
    </div>
  );
}
