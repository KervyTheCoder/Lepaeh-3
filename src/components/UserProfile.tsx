import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Upload, Check, AlertCircle, Shield, Layers } from 'lucide-react';
import { useAuth } from '../hooks/AuthContext';

// Premium preset avatars for beautiful profile customization
const PRESET_AVATARS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop'
];

const DEPARTMENTS = [
  "Conseil d'Administration",
  "Direction Administrative et Financière",
  "Département Juridique",
  "Direction de la Communication",
  "Direction Marketing",
  "Direction de la Santé et du Bien-être",
  "Direction Logistique",
  "Comité Disciplinaire",
  "Département Éducatif et Culturel",
  "Département Technologique"
];

export default function UserProfile() {
  const { 
    username, 
    avatarUrl, 
    department,
    updateProfile, 
    logout,
    setActiveDashboardTab
  } = useAuth();

  const [inputUsername, setInputUsername] = useState(username);
  const [inputAvatarUrl, setInputAvatarUrl] = useState(avatarUrl);
  const [showCustomAvatarInput, setShowCustomAvatarInput] = useState(false);
  const [customUrl, setCustomUrl] = useState('');

  // Password / Security Sub-section state
  const [showPasswordSection, setShowPasswordSection] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  // Validation States
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;

    // Validate Username length
    if (!inputUsername.trim()) {
      setUsernameError('Le nom d\'utilisateur ne peut pas être vide');
      hasError = true;
    } else if (inputUsername.trim().length < 3) {
      setUsernameError('Le nom d\'utilisateur doit contenir au moins 3 caractères');
      hasError = true;
    } else {
      setUsernameError('');
    }

    // Validate Security / Password if open
    if (showPasswordSection) {
      if (!currentPassword) {
        setPasswordError('Veuillez saisir votre mot de passe actuel');
        hasError = true;
      } else if (newPassword.length < 6) {
        setPasswordError('Le nouveau mot de passe doit contenir au moins 6 caractères');
        hasError = true;
      } else if (newPassword !== confirmPassword) {
        setPasswordError('Les mots de passe ne correspondent pas');
        hasError = true;
      } else {
        setPasswordError('');
      }
    }

    if (hasError) return;

    // Persist profile updates
    updateProfile(inputUsername.trim(), inputAvatarUrl, department);

    // Show temporary success feedback
    setSuccessMsg('Profil mis à jour avec succès !');
    setTimeout(() => {
      setSuccessMsg('');
      setActiveDashboardTab('tasks');
    }, 1500);
  };

  const selectPresetAvatar = (url: string) => {
    setInputAvatarUrl(url);
    setShowCustomAvatarInput(false);
  };

  const handleApplyCustomUrl = () => {
    if (customUrl.trim().startsWith('http')) {
      setInputAvatarUrl(customUrl.trim());
      setCustomUrl('');
      setShowCustomAvatarInput(false);
    }
  };

  return (
    <motion.div
      initial={{ scale: 0.98, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.98, opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full overflow-hidden rounded-[2.5rem] bg-white/40 dark:bg-white/5 backdrop-blur-2xl border border-[#00209F]/10 dark:border-white/10 shadow-sm p-6 sm:p-10 group transform-gpu card-glow select-none"
    >
      {/* Decorative Halo Background */}
      <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00209F]/10 via-[#E31837]/5 to-transparent opacity-60 dark:opacity-40 blur-[100px] pointer-events-none mix-blend-screen z-0" />

      {/* Close/Back Button */}
      <button 
        type="button"
        onClick={() => setActiveDashboardTab('tasks')}
        className="absolute top-6 right-6 p-2 rounded-full border border-gray-200/50 dark:border-white/10 text-slate-400 hover:text-[#E31837] hover:bg-slate-50 dark:hover:bg-white/10 transition-all z-20 cursor-pointer"
        aria-label="Fermer"
      >
        <X className="w-5 h-5" />
      </button>

      {/* Form Content Wrapper */}
      <div className="relative z-10">
        
        {/* Header */}
        <div className="mb-8 pr-12">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#E31837] mb-1 block">
            Mon Espace Personnel
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Mon <span className="text-[#E31837]">Profil</span>
          </h2>
        </div>

        {successMsg ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 flex flex-col items-center justify-center text-center text-emerald-800 dark:text-emerald-400 py-10 my-6"
          >
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4 animate-bounce">
              <Check className="w-6 h-6" />
            </div>
            <p className="font-bold text-sm">{successMsg}</p>
          </motion.div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6">
            
            {/* Profile Photo Customizer */}
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-gray-300 ml-1">
                Photo de profil
              </label>
              <div className="flex flex-col sm:flex-row items-center gap-5 p-4 rounded-3xl bg-white/40 dark:bg-black/20 border border-gray-200/50 dark:border-white/5">
                
                {/* Active Avatar */}
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#00209F] dark:border-white/20 shrink-0 shadow-inner flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-400">
                  {inputAvatarUrl ? (
                    <img 
                      src={inputAvatarUrl} 
                      alt="Avatar" 
                      className="w-full h-full object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <User className="w-8 h-8" />
                  )}
                </div>

                {/* Change options */}
                <div className="space-y-2 w-full">
                  <span className="text-xs text-slate-500 dark:text-gray-400 block mb-1 text-center sm:text-left">
                    Sélectionnez un preset ou ajoutez votre lien URL :
                  </span>
                  <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                    {PRESET_AVATARS.map((url, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => selectPresetAvatar(url)}
                        className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all cursor-pointer ${
                          inputAvatarUrl === url ? 'border-[#E31837] scale-110 shadow-md' : 'border-transparent hover:scale-105'
                        }`}
                      >
                        <img src={url} alt={`Preset ${i+1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </button>
                    ))}
                    
                    <button
                      type="button"
                      onClick={() => setShowCustomAvatarInput(!showCustomAvatarInput)}
                      className="w-10 h-10 rounded-full flex items-center justify-center border border-dashed border-gray-300 dark:border-white/20 hover:border-[#00209F] dark:hover:border-white hover:bg-[#00209F]/10 text-slate-500 dark:text-gray-400 transition-all cursor-pointer"
                    >
                      <Upload className="w-4 h-4" />
                    </button>
                  </div>

                  {showCustomAvatarInput && (
                    <div className="flex gap-2 mt-2 w-full">
                      <input
                        type="url"
                        value={customUrl}
                        onChange={(e) => setCustomUrl(e.target.value)}
                        placeholder="https://..."
                        className="bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-900 dark:text-white flex-1 focus:ring-1 focus:ring-[#00209F] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyCustomUrl}
                        className="bg-[#00209F] hover:bg-[#E31837] text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        Changer
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Username Input */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-gray-300 ml-1">
                Nom d'utilisateur
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={inputUsername}
                  onChange={(e) => setInputUsername(e.target.value)}
                  className="block w-full pl-12 pr-4 py-3.5 rounded-xl bg-white dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white focus:ring-1 focus:ring-[#00209F] focus:border-[#00209F] focus:outline-none transition-all placeholder-slate-400"
                  placeholder="Ex: Jean Dupont"
                />
              </div>
              {usernameError && (
                <div className="flex items-center gap-1 mt-1 text-[#E31837] text-xs font-bold">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {usernameError}
                </div>
              )}
            </div>

            {/* Department (Read-Only) */}
            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-gray-300 ml-1">
                Mon Département (Défini à l'inscription)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="block w-full pl-12 pr-4 py-3.5 rounded-xl bg-slate-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-slate-500 dark:text-gray-400 text-sm select-text font-medium">
                  {department}
                </div>
              </div>
            </div>

            {/* Password security section */}
            <div className="border-t border-gray-100 dark:border-white/10 pt-4">
              <button
                type="button"
                onClick={() => setShowPasswordSection(!showPasswordSection)}
                className="flex items-center gap-2 mb-3 text-sm font-bold text-[#00209F] dark:text-blue-405 hover:text-[#E31837] dark:hover:text-[#E31837] transition-colors cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                {showPasswordSection ? 'Masquer la sécurité' : 'Modifier le mot de passe'}
              </button>

              <AnimatePresence>
                {showPasswordSection && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden pt-2"
                  >
                    {/* Current Password */}
                    <div className="space-y-1">
                      <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-gray-400 ml-1">
                        Mot de passe actuel
                      </label>
                      <input
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="block w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F]"
                        placeholder="••••••••"
                      />
                    </div>

                    {/* New Password & Confirm */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-gray-400 ml-1">
                          Nouveau mot de passe
                        </label>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          className="block w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/30 border border-gray-200 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F]"
                          placeholder="Min. 6 car."
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-black uppercase tracking-widest text-slate-500 dark:text-gray-400 ml-1">
                          Vérifier le mot de passe
                        </label>
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="block w-full px-4 py-2.5 rounded-xl bg-white dark:bg-black/30 border border-gray-250 dark:border-white/10 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#00209F]"
                          placeholder="Confirmer"
                        />
                      </div>
                    </div>

                    {passwordError && (
                      <div className="flex items-center gap-1 text-[#E31837] text-xs font-bold pt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {passwordError}
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Actions for Submission */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-gray-100 dark:border-white/10 pt-6">
              {/* Logout button - text styling exactly as specified */}
              <button
                type="button"
                onClick={() => {
                  logout();
                  window.location.href = '/';
                }}
                className="text-[#E31837] hover:skew-x-2 text-xs font-black tracking-widest uppercase py-3 transition-all cursor-pointer"
              >
                Déconnexion
              </button>

              <div className="flex gap-3 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveDashboardTab('tasks')}
                  className="flex-1 sm:flex-none px-6 py-3.5 rounded-xl border border-gray-200 dark:border-white/10 text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/50 dark:hover:bg-white/5 transition-all text-xs font-bold tracking-widest uppercase cursor-pointer"
                >
                  Annuler
                </button>
                
                <button
                  type="submit"
                  className="flex-1 sm:flex-none relative group overflow-hidden rounded-xl flex items-center justify-center px-6 py-3.5 transition-all duration-300 shadow-[0_0_20px_rgba(0,32,159,0.2)] hover:shadow-[0_0_30px_rgba(227,24,55,0.3)] cursor-pointer"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] to-[#E31837] transition-opacity duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#E31837] to-[#00209F] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="relative z-10 font-bold uppercase tracking-widest text-xs text-white flex items-center gap-1 whitespace-nowrap">
                    Enregistrer les modifications
                  </span>
                </button>
              </div>
            </div>

          </form>
        )}
      </div>
    </motion.div>
  );
}
