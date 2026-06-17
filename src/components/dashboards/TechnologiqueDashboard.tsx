import React, { useState } from 'react';
import { Cpu, Server, Shield, HardDrive, RefreshCw, Activity, Terminal } from 'lucide-react';

export default function TechnologiqueDashboard() {
  const [uptime, setUptime] = useState("99.98%");
  const [latency, setLatency] = useState("24 ms");
  const [backupsStatus, setBackupsStatus] = useState("Opérationnel - 04:00 AM");

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-red-500/10 text-red-600 dark:text-red-400 text-[10px] font-black uppercase tracking-wider font-mono">
              Infrastructure & DevOps
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Département <span className="text-[#E31837]">Technologique</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Gestion des serveurs cloud, architecture logicielle du portail de l'Union, cybersécurité et intégration d'outils digitaux.
          </p>
        </div>
        <div className="flex items-center gap-3 bg-white dark:bg-black/30 p-3 rounded-2xl border border-gray-200 dark:border-white/10 shadow-sm">
          <Cpu className="w-5 h-5 text-red-500" />
          <span className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-widest font-mono">NODE ONLINE</span>
        </div>
      </div>

      {/* Metrics Tech */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono">Serveurs Cloud</p>
            <Server className="w-4 h-4 text-[#00209F] dark:text-blue-400" />
          </div>
          <p className="text-xl font-mono font-bold text-emerald-500">{uptime}</p>
          <p className="text-[10px] text-slate-400 mt-1">Disponibilité garantie SLA 99.9%</p>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono">Lenteur Réseau</p>
            <Activity className="w-4 h-4 text-[#E31837]" />
          </div>
          <p className="text-xl font-mono font-bold text-slate-800 dark:text-white">{latency}</p>
          <p className="text-[10px] text-slate-400 mt-1">Ping moyen Google Edge Port</p>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono">Sauvegardes BD</p>
            <HardDrive className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-xs font-bold text-slate-800 dark:text-white truncate mt-1">{backupsStatus}</p>
          <p className="text-[10px] text-emerald-500 mt-1">✓ Firestore synchrone chiffré</p>
        </div>

        <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <p className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono">Certifications SSL</p>
            <Shield className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-xl font-bold text-slate-800 dark:text-white">Active</p>
          <p className="text-[10px] text-emerald-500 mt-1">✓ Valide jusqu'en 2027</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Terminal Logs or Actions */}
        <div className="lg:col-span-2 p-6 rounded-[2rem] bg-[#030712] border border-white/15 shadow-2xl relative overflow-hidden space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
              Console Systèmes Cloud LEPAEH (v4.2.1-lts)
            </h3>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          </div>

          <div className="p-4 bg-black/60 rounded-xl font-mono text-[11px] text-emerald-400 space-y-1.5 min-h-[160px] overflow-y-auto">
            <p className="text-slate-500">[2026-06-15 09:00:15] Initialize secure connection on main-cluster-prod...</p>
            <p className="text-slate-500">[2026-06-15 09:00:17] Database handshakes: ok (latency 12ms)</p>
            <p className="text-[#E31837]">[2026-06-15 09:00:22] Warning: Minor CPU spikes noticed on node-3-b (44% load)</p>
            <p className="text-emerald-300">[2026-06-15 09:01:05] Automatic daily security sweep completed. 0 vulnerabilities found.</p>
            <p className="text-white font-bold">&gt;_ System is idle and healthy.</p>
          </div>
        </div>

        {/* Resources or Git status */}
        <div className="p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] border border-gray-100 dark:border-white/10 space-y-4">
          <h3 className="text-base font-bold text-[#00209F] dark:text-blue-400">Projets Git & Cloud</h3>
          <ul className="space-y-3 text-xs font-light text-slate-500 dark:text-slate-400">
            <li className="flex justify-between items-center bg-white dark:bg-black/20 p-2.5 rounded-xl border border-gray-100 dark:border-white/5">
              <span>Portail de l'Union v3.0</span>
              <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">Deployé</span>
            </li>
            <li className="flex justify-between items-center bg-white dark:bg-black/20 p-2.5 rounded-xl border border-gray-100 dark:border-white/5">
              <span>Syllabus Interactive App</span>
              <span className="text-[10px] font-mono text-blue-600 font-bold bg-blue-500/10 px-2 py-0.5 rounded">En cours</span>
            </li>
            <li className="flex justify-between items-center bg-white dark:bg-black/20 p-2.5 rounded-xl border border-gray-100 dark:border-white/5">
              <span>API Gateway Services</span>
              <span className="text-[10px] font-mono text-purple-600 font-bold bg-purple-500/10 px-2 py-0.5 rounded">99.98% Health</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}
