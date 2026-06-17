import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Mail, ChevronRight, AlertCircle, Loader2, ShieldCheck, Fingerprint } from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import HaloGradient from '../HaloGradient';

interface AdminGatewayProps {
  onSuccess: () => void;
}

export default function AdminGateway({ onSuccess }: AdminGatewayProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Documentation specified: admin/qN62svgXnW1eqpft4Gxc
      const adminDocRef = doc(db, 'admin', 'qN62svgXnW1eqpft4Gxc');
      const adminSnap = await getDoc(adminDocRef);

      if (adminSnap.exists()) {
        const data = adminSnap.data();
        if (data.email === email && String(data.password) === password) {
          // Success!
          sessionStorage.setItem('lepaeh_admin_gate', 'true');
          onSuccess();
        } else {
          setError('Identifiants de sécurité incorrects.');
        }
      } else {
        setError('Le serveur de sécurité est momentanément indisponible.');
      }
    } catch (err) {
      console.error("Gateway error:", err);
      setError('Une erreur de connexion est survenue.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] flex items-center justify-center p-4 relative overflow-hidden font-lato">
      <HaloGradient color="navy" className="top-[-10%] left-[-10%] w-[50vw] h-[50vw] fixed opacity-50" />
      <HaloGradient color="red" className="bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] fixed opacity-50" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-2xl border-2 border-gray-200 dark:border-slate-800/60 rounded-[2.5rem] p-8 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.05)] relative z-10"
      >
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center mb-6 text-[#E31837] shadow-xl">
            <Fingerprint className="w-8 h-8" />
          </div>
          <span className="text-[10px] font-black tracking-[0.4em] text-[#E31837] uppercase mb-1">Passerelle de Sécurité</span>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Accès Administrateur</h2>
          <p className="text-[10px] font-bold text-slate-400 mt-2 max-w-[240px]">Veuillez vous authentifier pour accéder à la console centrale.</p>
        </div>

        <form onSubmit={handleVerify} className="space-y-4">
          <div className="space-y-4">
            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#00209F] transition-colors">
                <Mail size={16} />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email de sécurité"
                className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-slate-800 h-14 pl-12 pr-4 rounded-2xl text-sm font-semibold outline-none focus:border-[#00209F] dark:focus:border-[#00209F] transition-all"
              />
            </div>

            <div className="relative group">
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#E31837] transition-colors">
                <Lock size={16} />
              </div>
              <input
                type="password"
                required
                pattern="[0-9]*"
                inputMode="numeric"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Code numérique"
                className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-slate-800 h-14 pl-12 pr-4 rounded-2xl text-sm font-semibold outline-none focus:border-[#E31837] dark:focus:border-[#E31837] transition-all"
              />
            </div>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/20 text-[#E31837] rounded-xl text-[10px] font-black uppercase tracking-wider"
              >
                <AlertCircle size={14} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-14 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-2xl text-xs font-black uppercase tracking-[0.2em] shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 hover:scale-[1.02] transition-all active:scale-[0.98] disabled:opacity-50 disabled:grayscale"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                Vérifier l'accès
                <ChevronRight size={16} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
            <p className="text-[9px] font-black uppercase tracking-widest text-slate-400">LEPAEH Central Security Hub</p>
        </div>
      </motion.div>
    </div>
  );
}
