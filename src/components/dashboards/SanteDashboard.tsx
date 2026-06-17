import React from 'react';
import { Heart, Activity, AlertCircle, ShieldAlert, Calendar, Droplet } from 'lucide-react';

export default function SanteDashboard() {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider">
              Soins & Prévention
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Direction de la <span className="text-[#E31837]">Santé & du Bien-être</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Mise en place de protocoles de soins d'urgences, d'écoute psychologique et de séances de prévention sportive.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Heart className="w-5 h-5 text-emerald-500" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest">Veille Médicale</span>
        </div>
      </div>

      {/* Health Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Consultations Offertes</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">120 Sessions</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-[#E31837]/10 text-[#E31837]">
            <Droplet className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Don de Sang Collecté</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">45 Litres</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Membres Autorisés</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">5 Praticiens</p>
          </div>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Trousse Secours</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">100% Prêts</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Active Wellness Campaigns */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#00209F]" />
            Campagnes de Vaccination & Écoute active
          </h3>

          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5">
              <div className="flex justify-between items-start">
                <p className="font-bold text-sm text-slate-800 dark:text-white">Journée de Sensibilisation Bucco-Dentaire</p>
                <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 text-[10px] font-bold">À Venir (22 Juin)</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Visite des écoles du Nord-Ouest avec distribution gratuite de brosses de haute qualité.</p>
            </div>

            <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5">
              <div className="flex justify-between items-start">
                <p className="font-bold text-sm text-slate-800 dark:text-white">Écoute Psychologique Ligne d'Urgence</p>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">Actif (24/7)</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Prise en charge téléphonique gratuite des étudiants en situation d'épuisement ou de stress académique.</p>
            </div>
          </div>
        </div>

        {/* First Aid tips */}
        <div className="p-6 rounded-[2rem] bg-[#00209F]/5 dark:bg-emerald-950/10 border border-[#00209F]/10 dark:border-white/5 space-y-4">
          <h3 className="text-base font-bold text-[#00209F] dark:text-emerald-400 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Consignes d’Urgence
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300 font-light leading-relaxed">
            En cas d'accident corporel durant un rassemblement LEPAEH, la première consigne est de sanctuariser la zone puis de contacter immédiatement le médecin de garde.
          </p>
          <div className="p-3 bg-white/60 dark:bg-black/45 rounded-xl border border-gray-100 dark:border-white/5 text-xs">
            <span className="font-bold text-[#E31837]">Urgence Interne :</span> +509 3788-XXXX<br/>
            <span className="font-bold text-slate-500 dark:text-slate-400 text-[10px]">Ligne réservée aux directeurs de pôles</span>
          </div>
        </div>

      </div>
    </div>
  );
}
