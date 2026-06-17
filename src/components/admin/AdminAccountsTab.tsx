import React from 'react';
import { Users, UserCheck, UserX, Info } from 'lucide-react';

export interface UserAccount {
  id: string;
  name: string;
  department: string;
  role: string;
  status: 'active' | 'suspended' | 'pending';
  email: string;
}

interface AdminAccountsTabProps {
  users: UserAccount[];
  handleUserStatusChange: (id: string, currentStatus: string, action: 'accept' | 'activate' | 'suspend') => void;
  handlePasswordReset: (email: string) => void;
}

export default function AdminAccountsTab({ users, handleUserStatusChange, handlePasswordReset }: AdminAccountsTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight mb-2 uppercase">
            Registre des Demandes <span className="text-[#E31837]">& Comptes</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-light leading-relaxed">
            Administrez les accréditations, examinez les propositions de boursiers et activez/suspendez les permissions de rôles.
          </p>
        </div>
        <span className="px-4 py-1.5 rounded-full bg-[#00209F]/10 dark:bg-white/5 text-xs font-bold uppercase tracking-wider text-[#00209F] dark:text-gray-300">
          {users.length} comptes
        </span>
      </div>

      {/* accounts responsive grid table */}
      <div className="overflow-x-auto rounded-[2rem] border border-gray-200 dark:border-white/10 bg-white/50 dark:bg-black/20 backdrop-blur-3xl shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 bg-gray-50/50 dark:bg-slate-900/35 text-slate-500 dark:text-slate-400 uppercase tracking-widest text-[9px] font-black">
              <th className="p-5 font-bold uppercase tracking-widest text-[10px]">Utilisateur Nom</th>
              <th className="p-5 font-bold uppercase tracking-widest text-[10px]">Département</th>
              <th className="p-5 font-bold uppercase tracking-widest text-[10px]">Grade / Rôle</th>
              <th className="p-5 font-bold uppercase tracking-widest text-[10px]">Statut</th>
              <th className="p-5 text-right font-bold uppercase tracking-widest text-[10px]">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-white/10">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50/50 dark:hover:bg-slate-900/10 transition-colors group">
                <td className="p-5">
                  <div className="font-extrabold text-[#00209F] dark:text-blue-300 group-hover:text-[#E31837] transition-colors text-sm">
                    {user.name}
                  </div>
                  <div className="text-xs text-slate-450 font-mono mt-0.5">{user.email}</div>
                </td>
                <td className="p-5 font-semibold text-slate-600 dark:text-slate-300">
                  {user.department}
                </td>
                <td className="p-5 font-light text-slate-500 dark:text-slate-400">
                  {user.role}
                </td>
                <td className="p-5 font-semibold">
                  {user.status === 'active' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                      Actif
                    </span>
                  )}
                  {user.status === 'suspended' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest bg-[#E31837]/15 text-[#E31837] border border-[#E31837]/25">
                      Désactivé
                    </span>
                  )}
                  {user.status === 'pending' && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-widest bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/25 animate-pulse">
                      Candidat
                    </span>
                  )}
                </td>
                <td className="p-5 text-right">
                  <div className="flex items-center justify-end gap-1.5 flex-wrap">
                    <button
                      onClick={() => handlePasswordReset(user.email)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-500/10 text-slate-600 dark:text-slate-300 hover:bg-slate-500 border border-slate-500/20 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest cursor-pointer"
                    >
                      Reset MdP
                    </button>
                    {user.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleUserStatusChange(user.id, user.status, 'accept')}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 border border-emerald-500/25 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest cursor-pointer"
                        >
                          <UserCheck className="w-3.5 h-3.5" /> Activer
                        </button>
                        <button
                          onClick={() => handleUserStatusChange(user.id, user.status, 'suspend')}
                          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E31837]/10 text-[#E31837] hover:bg-[#E31837]/80 border border-[#E31837]/20 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest cursor-pointer"
                        >
                          <UserX className="w-3.5 h-3.5" /> Désactiver
                        </button>
                      </>
                    )}
                    {user.status === 'suspended' && (
                      <button
                        onClick={() => handleUserStatusChange(user.id, user.status, 'activate')}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#00209F]/15 text-blue-600 dark:text-blue-300 hover:bg-[#00209F] border border-blue-500/25 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest cursor-pointer"
                      >
                        <UserCheck className="w-3.5 h-3.5" /> Activer
                      </button>
                    )}
                    {user.status === 'active' && (
                      <button
                        onClick={() => handleUserStatusChange(user.id, user.status, 'suspend')}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E31837]/10 text-[#E31837] hover:bg-[#E31837]/80 border border-[#E31837]/20 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest cursor-pointer"
                      >
                        <UserX className="w-3.5 h-3.5" /> Désactiver
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-start gap-4 p-5 rounded-[2rem] bg-amber-500/5 border border-amber-500/10 text-amber-800 dark:text-amber-300/90 text-xs">
        <Info className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
        <p className="font-light leading-relaxed">
          <strong>Note de sécurité :</strong> Le rôle "Directeur de Pôle" ou "Expert" permet d'effectuer des modifications directes. Pour la gestion des mots de passe, seuls les réinitialisations par e-mail sont autorisées par Firebase pour des raisons de sécurité (le mot de passe original ne peut jamais être lu en clair).
        </p>
      </div>
    </div>
  );
}
