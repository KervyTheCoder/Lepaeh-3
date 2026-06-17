import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { 
  User, 
  Mail, 
  Lock, 
  Phone, 
  Briefcase, 
  Layers, 
  Calendar, 
  CheckSquare, 
  ArrowRight, 
  AlertCircle, 
  CheckCircle2, 
  Home, 
  Eye, 
  EyeOff,
  ShieldAlert
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav';
import HaloGradient from '../components/HaloGradient';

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

export default function SignupPage() {
  // Form fields states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [occupation, setOccupation] = useState('');
  const [department, setDepartment] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rgpdAccepted, setRgpdAccepted] = useState(false);

  // Focus & visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Errors states
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Password Strength Evaluation
  const passwordStrength = useMemo(() => {
    if (!password) return { score: 0, label: 'Vide', color: 'bg-gray-300 dark:bg-white/10' };
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[a-z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    if (score <= 2) {
      return { score, label: 'Faible', color: 'bg-[#E31837]' };
    } else if (score <= 4) {
      return { score, label: 'Moyen', color: 'bg-yellow-500' };
    } else {
      return { score, label: 'Excellent', color: 'bg-emerald-500' };
    }
  }, [password]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!firstName.trim()) newErrors.firstName = 'Le prénom est requis';
    if (!lastName.trim()) newErrors.lastName = 'Le nom est requis';
    
    if (!age) {
      newErrors.age = 'L\'âge est requis';
    } else {
      const parsedAge = parseInt(age, 10);
      if (isNaN(parsedAge) || parsedAge < 16 || parsedAge > 100) {
        newErrors.age = 'Veuillez saisir un âge valide (entre 16 et 100 ans)';
      }
    }

    if (!occupation.trim()) newErrors.occupation = 'L\'occupation est requise';
    if (!department) newErrors.department = 'Veuillez sélectionner un département';

    if (!email.trim()) {
      newErrors.email = 'L\'adresse e-mail est requise';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'L\'adresse e-mail est invalide';
    }

    if (!phone.trim()) {
      newErrors.phone = 'Le numéro de téléphone est requis';
    } else if (!/^\+?[0-9\s-]{8,15}$/.test(phone)) {
      newErrors.phone = 'Le numéro de téléphone est invalide';
    }

    if (!password) {
      newErrors.password = 'Le mot de passe est requis';
    } else if (password.length < 8) {
      newErrors.password = 'Le mot de passe doit contenir au moins 8 caractères';
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
    }

    if (!rgpdAccepted) {
      newErrors.rgpd = 'Vous devez accepter les conditions d\'utilisation';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Save user profile to Firestore
        await setDoc(doc(db, 'users', user.uid), {
          firstName,
          lastName,
          age: parseInt(age, 10),
          occupation,
          department,
          email,
          phone,
          role: 'user', // Default role
          createdAt: serverTimestamp()
        });

        // Send email verification
        await sendEmailVerification(user);
        
        // Sign out immediately so they have to verify their email before logging in natively
        await auth.signOut();

        setIsSubmitting(false);
        setIsSuccess(true);
      } catch (error: any) {
        setIsSubmitting(false);
        let errorMessage = 'Une erreur est survenue lors de l\'inscription.';
        if (error.code === 'auth/email-already-in-use') {
          errorMessage = 'Cette adresse e-mail est déjà utilisée.';
        } else if (error.code === 'auth/weak-password') {
          errorMessage = 'Le mot de passe est trop faible.';
        } else if (error.code === 'auth/invalid-email') {
          errorMessage = 'L\'adresse e-mail est invalide.';
        } else if (error.code === 'auth/operation-not-allowed') {
          errorMessage = 'La connexion par e-mail/mot de passe n\'est pas activée. Veuillez l\'activer dans la console Firebase (Authentication > Sign-in method).';
        } else if (error.code === 'permission-denied') {
           errorMessage = 'Permission refusée par la base de données. Les règles de sécurité doivent être mises à jour.';
        } else {
           errorMessage = "Erreur: " + error.message;
        }
        setErrors((prev) => ({ ...prev, firebase: errorMessage }));
      }
    }
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] dark:bg-[#030712] flex items-center justify-center p-4 overflow-y-auto overflow-x-hidden selection:bg-[#E31837] selection:text-white font-lato transition-colors duration-500">
      <SecondaryNav />

      {/* Global Brand Glow Halos Background */}
      <HaloGradient color="navy" className="top-[-10%] left-[-10%] w-[50vw] h-[50vw] fixed opacity-40 dark:opacity-40" />
      <HaloGradient color="red" className="bottom-[-10%] right-[-10%] w-[45vw] h-[45vw] fixed opacity-30 dark:opacity-30" />

      {/* Primary Card container with responsive width limits */}
      <div id="signup-container" className="relative z-10 w-full max-w-lg my-12">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="signup-form"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative overflow-hidden rounded-[2.5rem] bg-white/70 dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_0_100px_rgba(0,32,159,0.15)] flex flex-col group card-glow transition-all duration-300"
            >
              {/* Card Hover Glow dynamic element */}
              <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#002147]/40 via-[#E31837]/20 to-transparent opacity-0 group-hover:opacity-100 blur-[80px] transition-opacity duration-1000 z-0 pointer-events-none mix-blend-screen" />

              <div className="relative z-10 p-6 sm:p-10">
                
                {/* Header Title Section */}
                <div className="text-center mb-8 relative">
                  <Link 
                    to="/" 
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#00209F]/5 dark:bg-white/5 text-[#00209F] dark:text-white hover:text-[#E31837] transition-all mb-4 mx-auto group/home border border-[#00209F]/10 dark:border-white/10 shadow-sm"
                    title="Retourner à la page d'accueil"
                  >
                    <Home className="w-5 h-5 group-hover/home:-translate-y-0.5 transition-transform" />
                  </Link>
                  <h1 className="text-3xl font-extrabold font-serif text-[#00209F] dark:text-white tracking-tight mb-2">
                    Créer un compte
                  </h1>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
                    S'inscrire sur le portail <span className="text-[#E31837]">LEPAEH</span>
                  </p>
                </div>

                {/* Grid Inputs Form */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* First name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                        Prénom
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          id="first-name-input"
                          type="text"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          className={`block w-full pl-10 pr-3 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.firstName ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="Jean"
                        />
                      </div>
                      {errors.firstName && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                          <AlertCircle className="w-3 h-3" /> {errors.firstName}
                        </p>
                      )}
                    </div>

                    {/* Last name */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                        Nom de famille
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <User className="w-4 h-4" />
                        </div>
                        <input
                          id="last-name-input"
                          type="text"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          className={`block w-full pl-10 pr-3 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.lastName ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="Dupont"
                        />
                      </div>
                      {errors.lastName && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                          <AlertCircle className="w-3 h-3" /> {errors.lastName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Age */}
                    <div className="space-y-1.5 sm:col-span-1">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                        Âge
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Calendar className="w-4 h-4" />
                        </div>
                        <input
                          id="age-input"
                          type="number"
                          min="16"
                          max="100"
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          className={`block w-full pl-10 pr-3 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.age ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="24"
                        />
                      </div>
                      {errors.age && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1 leading-tight">
                          <AlertCircle className="w-3 h-3 shrink-0" /> {errors.age}
                        </p>
                      )}
                    </div>

                    {/* Occupation */}
                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                        Occupation Actuelle
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <input
                          id="occupation-input"
                          type="text"
                          value={occupation}
                          onChange={(e) => setOccupation(e.target.value)}
                          className={`block w-full pl-10 pr-3 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.occupation ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="Ex: Étudiant en Sciences..."
                        />
                      </div>
                      {errors.occupation && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                          <AlertCircle className="w-3 h-3" /> {errors.occupation}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Department select */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                      Département Visé
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                        <Layers className="w-4 h-4" />
                      </div>
                      <select
                        id="department-select"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        className={`block w-full pl-10 pr-10 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.department ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                      >
                        <option value="" className="bg-white text-slate-400 dark:bg-slate-900">-- Choisir un département --</option>
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept} className="bg-white text-slate-950 dark:bg-slate-900 dark:text-white">
                            {dept}
                          </option>
                        ))}
                      </select>
                    </div>
                    {errors.department && (
                      <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                        <AlertCircle className="w-3 h-3" /> {errors.department}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                        Adresse E-mail
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Mail className="w-4 h-4" />
                        </div>
                        <input
                          id="email-input"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className={`block w-full pl-10 pr-3 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.email ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="prenom.nom@gmail.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Telephone */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                        Téléphone
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Phone className="w-4 h-4" />
                        </div>
                        <input
                          id="phone-input"
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className={`block w-full pl-10 pr-3 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.phone ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="+509 3456-7890"
                        />
                      </div>
                      {errors.phone && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                          <AlertCircle className="w-3 h-3" /> {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Password & Strength Validation Section */}
                  <div className="space-y-4">
                    {/* Password Field */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1 flex justify-between items-center">
                        <span>Mot de passe</span>
                        {password && (
                          <span className="text-[9px] font-black uppercase tracking-wider text-slate-550 dark:text-slate-400">
                            Force : <span className={
                              passwordStrength.label === 'Faible' ? 'text-[#E31837]' : 
                              passwordStrength.label === 'Moyen' ? 'text-amber-500' : 'text-emerald-500'
                            }>{passwordStrength.label}</span>
                          </span>
                        )}
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          id="password-input"
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className={`block w-full pl-10 pr-10 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.password ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-650 dark:hover:text-white transition-colors"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Power Score Bar Indicator */}
                      {password && (
                        <div className="h-1.5 w-full bg-slate-200 dark:bg-white/10 rounded-full mt-2 overflow-hidden flex">
                          <div 
                            className={`h-full transition-all duration-500 rounded-full ${passwordStrength.color}`}
                            style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                          />
                        </div>
                      )}

                      {errors.password && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                          <AlertCircle className="w-3 h-3" /> {errors.password}
                        </p>
                      )}
                    </div>

                    {/* Password confirmation */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-[#00209F] dark:text-slate-300 ml-1">
                        Confirmer le mot de passe
                      </label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                          <Lock className="w-4 h-4" />
                        </div>
                        <input
                          id="confirm-password-input"
                          type={showConfirmPassword ? 'text' : 'password'}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className={`block w-full pl-10 pr-10 py-3 rounded-xl bg-white dark:bg-black/25 border ${errors.confirmPassword ? 'border-[#E31837] focus:ring-[#E31837]' : 'border-gray-200 dark:border-white/10 focus:border-[#00209F] focus:ring-[#00209F]'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 text-xs focus:ring-1 focus:outline-none transition-all duration-300 shadow-sm`}
                          placeholder="••••••••"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-650 dark:hover:text-white transition-colors"
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-1 pl-1">
                          <AlertCircle className="w-3 h-3" /> {errors.confirmPassword}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* RGPD validation legal clause */}
                  <div className="space-y-1 bg-[#00209F]/5 dark:bg-white/5 p-4 rounded-2xl border border-[#00209F]/5 dark:border-white/5 shadow-sm">
                    <div className="flex items-start gap-3">
                      <div className="flex items-center h-5">
                        <input
                          id="rgpd-checkbox"
                          type="checkbox"
                          checked={rgpdAccepted}
                          onChange={(e) => setRgpdAccepted(e.target.checked)}
                          className="w-4 h-4 rounded border-gray-300 dark:border-white/10 text-[#00209F] focus:ring-[#00209F] bg-white dark:bg-black/40 cursor-pointer"
                        />
                      </div>
                      <div className="text-xs">
                        <label htmlFor="rgpd-checkbox" className="font-light text-slate-600 dark:text-slate-300 select-none leading-relaxed cursor-pointer hover:text-[#00209F] dark:hover:text-white transition-colors">
                          En soumettant cette demande, j'accepte les conditions d'utilisation et la politique de confidentialité RGPD de l'Union LEPAEH.
                        </label>
                      </div>
                    </div>
                    {errors.rgpd && (
                      <p className="text-[10px] text-[#E31837] font-bold flex items-center gap-1 mt-2.5 pl-1">
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" /> {errors.rgpd}
                      </p>
                    )}
                  </div>

                  {/* Firebase Error Message */}
                  {errors.firebase && (
                    <div className="bg-[#E31837]/10 border border-[#E31837]/30 text-[#E31837] p-3 rounded-lg text-xs font-bold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      {errors.firebase}
                    </div>
                  )}

                  {/* Master Submit Button styling from-[#00209F] to-[#E31837] */}
                  <button
                    id="submit-signup-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative group overflow-hidden rounded-xl flex items-center justify-center px-8 py-4 transition-all duration-300 shadow-[0_0_20px_rgba(0,32,159,0.3)] hover:shadow-[0_0_30px_rgba(227,24,55,0.4)] mt-4 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] to-[#E31837] transition-opacity duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#E31837] to-[#00209F] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <span className="relative z-10 font-black uppercase tracking-widest text-[11px] text-white flex items-center gap-2">
                      {isSubmitting ? 'Traitement en cours...' : 'Soumettre la candidature'}
                      {!isSubmitting && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                    </span>
                  </button>

                  {/* Return Link back to login option panel */}
                  <div className="text-center pt-3">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Déjà membre ?{' '}
                      <Link 
                        to="/login"
                        className="font-bold text-[#E31837] hover:text-[#00209F] dark:hover:text-white hover:underline transition-all"
                      >
                        Se connecter
                      </Link>
                    </p>
                  </div>

                </form>

              </div>
            </motion.div>
          ) : (
            /* Custom Success Message Screen */
            <motion.div
              key="signup-success"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative overflow-hidden rounded-[2.5rem] bg-white/70 dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_0_100px_rgba(0,32,159,0.15)] p-8 sm:p-12 text-center group card-glow"
            >
              {/* Halos internally */}
              <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#002147]/40 via-[#E31837]/20 to-transparent blur-[80px]" />

              <div className="relative z-10 space-y-6 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center animate-bounce mb-3">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#E31837]">
                    Demande de compte reçue
                  </span>
                  <h2 className="text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
                    Candidature Enregistrée !
                  </h2>
                </div>

                <div className="p-5.5 rounded-2xl bg-slate-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/5 text-center max-w-sm shadow-sm">
                  <p className="text-xs sm:text-sm font-light leading-relaxed text-slate-600 dark:text-slate-300">
                    Votre demande a été enregistrée. <b>Un e-mail de vérification vous a été envoyé.</b> Veuillez vérifier votre boîte de réception (et vos spams) pour confirmer votre adresse e-mail. Notre équipe examinera ensuite votre profil sous peu.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-4">
                  <Link
                    to="/"
                    className="w-full sm:w-auto px-6 py-4 rounded-xl border border-gray-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-all font-bold text-xs tracking-widest uppercase text-center bg-white/40 dark:bg-transparent shadow-sm"
                  >
                    Retour à l'accueil
                  </Link>
                  <Link
                    to="/login"
                    className="w-full sm:w-auto relative group overflow-hidden rounded-xl flex items-center justify-center px-6 py-4 transition-all duration-300 shadow-[0_0_20px_rgba(0,32,159,0.3)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-[#00209F] to-[#E31837] transition-opacity duration-300" />
                    <span className="relative z-10 font-bold uppercase tracking-widest text-xs text-white">
                      Retourner à la connexion
                    </span>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
