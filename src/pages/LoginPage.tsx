import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, ArrowRight, AlertCircle, Home, Loader2, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav';
import HaloGradient from '../components/HaloGradient';
import { useAuth } from '../hooks/AuthContext';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase';
import { doc, getDoc } from 'firebase/firestore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [firebaseError, setFirebaseError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth(); // Compatibility, handles non-firebase login aspects if any

  const [isResetLoading, setIsResetLoading] = useState(false);
  const [resetMessage, setResetMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleForgotPassword = async () => {
    if (!email) {
      setEmailError('Veuillez saisir votre adresse e-mail pour réinitialiser votre mot de passe');
      return;
    }
    
    setIsResetLoading(true);
    setResetMessage(null);
    setEmailError('');

    try {
      const { sendPasswordResetEmail } = await import('firebase/auth');
      await sendPasswordResetEmail(auth, email);
      setResetMessage({ 
        type: 'success', 
        text: 'Un e-mail de réinitialisation a été envoyé à votre adresse.' 
      });
    } catch (error: any) {
      console.error("Error resetting password:", error);
      let message = "Erreur lors de l'envoi de l'e-mail de réinitialisation.";
      if (error.code === 'auth/user-not-found') {
        message = "Aucun utilisateur trouvé avec cette adresse e-mail.";
      }
      setResetMessage({ type: 'error', text: message });
    } finally {
      setIsResetLoading(false);
    }
  };

  const validate = () => {
    let isValid = true;
    if (!email) {
      setEmailError('L\'adresse e-mail est requise');
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      setEmailError('L\'adresse e-mail est invalide');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (!password) {
      setPasswordError('Le mot de passe est requis');
      isValid = false;
    } else if (password.length < 6) {
      setPasswordError('Le mot de passe doit contenir au moins 6 caractères');
      isValid = false;
    } else {
      setPasswordError('');
    }

    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setFirebaseError('');
      
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        if (!user.emailVerified) {
          setFirebaseError("Votre adresse email n'a pas encore été vérifiée. Veuillez vérifier votre boîte de réception.");
          // Optionally signing them out so they don't stay in a half-logged-in state
          await auth.signOut();
          setIsSubmitting(false);
          return;
        }

        // Fetch role to know where to redirect
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const userData = userDoc.data();
        
        if (userData?.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/dashboard');
        }
      } catch (error: any) {
        let message = "Erreur de connexion. Vérifiez vos identifiants.";
        if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
          message = "Email ou mot de passe incorrect.";
        } else if (error.code === 'auth/too-many-requests') {
          message = "Trop de tentatives échouées. Réessayez plus tard.";
        }
        setFirebaseError(message);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-[#030712] flex items-center justify-center p-4 overflow-hidden transition-colors duration-500 font-lato">
      <SecondaryNav />

      {/* Global Halos */}
      <HaloGradient color="navy" className="top-[-10%] left-[-10%] w-[50vw] h-[50vw] fixed" />
      <HaloGradient color="red" className="bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] fixed" />
      
      {/* Central Mega-Card */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="relative overflow-hidden rounded-[2.5rem] bg-white/70 dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_0_100px_rgba(0,32,159,0.15)] flex flex-col group transform-gpu card-glow">
          
          {/* Card Signature Glow behind form elements */}
          <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#002147]/60 via-[#E31837]/30 to-transparent opacity-0 group-hover:opacity-100 blur-[80px] transition-opacity duration-1000 z-0 pointer-events-none mix-blend-screen" />

          <div className="relative z-10 p-8 sm:p-12">
            <div className="text-center mb-10">
              <Link to="/" className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#00209F]/5 dark:bg-white/5 text-[#00209F] dark:text-white hover:text-[#E31837] transition-colors mb-6 mx-auto group/home border border-[#00209F]/10 dark:border-white/10 shadow-sm">
                <Home className="w-5 h-5 group-hover/home:-translate-y-0.5 transition-transform" />
              </Link>
              <h1 className="text-3xl sm:text-4xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight mb-3">
                Bon retour
              </h1>
              <p className="text-sm font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                Portail <span className="text-[#E31837]">LEPAEH</span>
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Email Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-gray-300 ml-1">
                  Adresse E-mail
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`block w-full pl-12 pr-4 py-4 rounded-xl bg-white dark:bg-black/20 border ${emailError ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F] dark:focus:border-blue-400 dark:focus:ring-blue-400'} text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                    placeholder="nom@exemple.com"
                  />
                </div>
                <AnimatePresence>
                  {emailError && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-1 mt-2 text-[#E31837] text-xs font-bold"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {emailError}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Password Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-gray-300 ml-1">
                  Mot de passe
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`block w-full pl-12 pr-4 py-4 rounded-xl bg-white dark:bg-black/20 border ${passwordError ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F] dark:focus:border-blue-400 dark:focus:ring-blue-400'} text-slate-900 dark:text-white placeholder-slate-400 focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                    placeholder="••••••••"
                  />
                </div>
                <AnimatePresence>
                  {passwordError && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center gap-1 mt-2 text-[#E31837] text-xs font-bold"
                    >
                      <AlertCircle className="w-3.5 h-3.5" />
                      {passwordError}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Firebase Error Message */}
              <AnimatePresence>
                {firebaseError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-[#E31837]/10 border border-[#E31837]/30 text-[#E31837] p-3 rounded-lg text-xs font-bold flex items-center gap-2"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {firebaseError}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Reset Password Message */}
              <AnimatePresence>
                {resetMessage && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`${resetMessage.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-500' : 'bg-[#E31837]/10 border-[#E31837]/30 text-[#E31837]'} p-3 rounded-lg text-xs font-bold flex items-center gap-2`}
                  >
                    {resetMessage.type === 'success' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                    {resetMessage.text}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full relative group overflow-hidden rounded-xl flex items-center justify-center px-8 py-4 transition-all duration-300 shadow-[0_0_20px_rgba(0,32,159,0.3)] hover:shadow-[0_0_30px_rgba(227,24,55,0.4)] mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] to-[#E31837] transition-opacity duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#E31837] to-[#00209F] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <span className="relative z-10 font-bold uppercase tracking-widest text-xs text-white flex items-center gap-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Connexion en cours...
                    </>
                  ) : (
                    <>
                      Se connecter
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </span>
              </button>

            </form>

            <div className="mt-8 flex flex-col items-center gap-4 border-t border-gray-200 dark:border-white/10 pt-8">
              <button 
                type="button"
                onClick={handleForgotPassword}
                disabled={isResetLoading}
                className="text-sm text-slate-500 hover:text-[#00209F] dark:text-gray-400 dark:hover:text-white font-medium transition-colors disabled:opacity-50"
              >
                {isResetLoading ? 'Envoi...' : 'Mot de passe oublié ?'}
              </button>
              <p className="text-sm text-slate-500 dark:text-gray-400">
                Pas encore de compte ?{' '}
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(true)}
                  className="font-bold text-[#00209F] hover:text-[#E31837] dark:text-blue-400 dark:hover:text-[#E31837] transition-colors"
                >
                  Créer un compte
                </button>
              </p>
            </div>

          </div>
        </div>
      </motion.div>

      {/* Join Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-lg overflow-hidden rounded-[2.5rem] bg-white/70 dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_0_100px_rgba(0,32,159,0.15)] p-8 sm:p-10 group transform-gpu card-glow"
            >
              {/* Card Signature Glow behind form elements */}
              <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#002147]/60 via-[#E31837]/30 to-transparent opacity-0 group-hover:opacity-100 blur-[80px] transition-opacity duration-1000 z-0 pointer-events-none mix-blend-screen" />
              
              <div className="relative z-10">
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight mb-4">Processus d'adhésion LEPAEH</h2>
                
                <p className="text-slate-600 dark:text-slate-300 font-lato leading-relaxed mb-10">
                  Pour créer un compte, vous devez d'abord soumettre une demande d'adhésion officielle. Notre équipe analysera votre candidature. Une fois approuvée, vous recevrez un email contenant un lien sécurisé pour finaliser votre inscription.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-end">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="w-full sm:w-auto px-6 py-4 rounded-xl border border-gray-200 dark:border-white/10 text-slate-500 hover:text-[#00209F] dark:text-slate-300 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors font-bold text-xs tracking-widest uppercase"
                  >
                    Fermer
                  </button>
                  <Link
                    to="/team/postuler"
                    className="w-full sm:w-auto relative group overflow-hidden rounded-xl flex items-center justify-center px-6 py-4 transition-all duration-300 shadow-[0_0_20px_rgba(0,32,159,0.3)] hover:shadow-[0_0_30px_rgba(227,24,55,0.4)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] to-[#E31837] transition-opacity duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#E31837] to-[#00209F] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <span className="relative z-10 font-bold uppercase tracking-widest text-xs text-white text-center">
                      Remplir le formulaire
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
