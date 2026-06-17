import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  db 
} from '../firebase';
import { 
  doc, 
  getDoc, 
  collection, 
  addDoc 
} from 'firebase/firestore';
import { 
  FileText, 
  Mail, 
  Phone, 
  Check, 
  ChevronRight, 
  AlertCircle, 
  ArrowLeft, 
  Sparkles, 
  Send,
  Upload
} from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

interface FormField {
  id: string;
  label: string;
  type: 'text' | 'textarea' | 'email' | 'phone' | 'checkbox' | 'select' | 'file';
  required: boolean;
  options?: string;
  placeholder?: string;
}

interface CustomForm {
  id: string;
  title: string;
  targetId?: string;
  targetType?: string;
  fields: FormField[];
  createdAt?: any;
}

export default function CustomFormPage() {
  const { formId } = useParams<{ formId: string }>();
  const [formData, setFormData] = useState<CustomForm | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Dynamic form state
  const [responses, setResponses] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // File names list to display inside the form
  const [fileNames, setFileNames] = useState<Record<string, string>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchForm = async () => {
      try {
        if (!formId) {
          setError("Identifiant de formulaire manquant.");
          setLoading(false);
          return;
        }

        const docRef = doc(db, 'custom_forms', formId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const fetchedData = docSnap.data() as CustomForm;
          setFormData(fetchedData);
          
          // Initialize responses map
          const initialResponses: Record<string, any> = {};
          fetchedData.fields.forEach(field => {
            if (field.type === 'checkbox') {
              initialResponses[field.label] = false;
            } else {
              initialResponses[field.label] = '';
            }
          });
          setResponses(initialResponses);
        } else {
          setError("Le formulaire d'inscription demandé n'existe plus ou est en cours de configuration.");
        }
      } catch (err: any) {
        console.error("Error fetching custom form:", err);
        setError("Impossible de charger le formulaire. Veuillez réessayer tard.");
      } finally {
        setLoading(false);
      }
    };

    fetchForm();
  }, [formId]);

  const handleInputChange = (label: string, val: any) => {
    setResponses(prev => ({ ...prev, [label]: val }));
  };

  const handleFileChange = (label: string, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setFileNames(prev => ({ ...prev, [label]: file.name }));
      // We simulate uploading file by saving the filename
      setResponses(prev => ({ ...prev, [label]: `Fichier joint : ${file.name}` }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;

    setIsSubmitting(true);

    try {
      // Find candidate identity details to bridge into standard Admissions collection
      let candidateName = 'Candidat Anonyme';
      let candidateEmail = 'Non renseigné';
      let candidatePhone = 'Non renseigné';

      // Smart discovery of credentials from dynamic fields
      formData.fields.forEach(field => {
        const value = responses[field.label];
        if (!value) return;

        const lowerLabel = field.label.toLowerCase();
        
        if (field.type === 'email' || lowerLabel.includes('email') || lowerLabel.includes('courriel')) {
          candidateEmail = value;
        } else if (field.type === 'phone' || lowerLabel.includes('téléphone') || lowerLabel.includes('tel') || lowerLabel.includes('phone') || lowerLabel.includes('whatsapp')) {
          candidatePhone = value;
        } else if (
          (field.type === 'text' && (lowerLabel.includes('nom') || lowerLabel.includes('prenom') || lowerLabel.includes('prénom') || lowerLabel.includes('complet'))) 
        ) {
          if (candidateName === 'Candidat Anonyme') {
            candidateName = value;
          } else {
            candidateName = `${candidateName} ${value}`; // Append if they have split Nom / Prénom
          }
        }
      });

      // Format rich dynamic results beautifully as the motivation/responses field
      let richResponsesMark = "📋 RÉPONSES AU FORMULAIRE PERSONNALISÉ :\n\n";
      formData.fields.forEach(field => {
        const val = responses[field.label];
        const displayVal = typeof val === 'boolean' 
          ? (val ? 'Oui (Coché)' : 'Non (Non coché)') 
          : (val || 'Non renseigné');
        richResponsesMark += `• **${field.label}** : ${displayVal}\n`;
      });

      // Standard Firestore Admissions schema integration
      await addDoc(collection(db, 'admissions'), {
        type: `Formulaire Personnalisé (${formData.targetType === 'training' ? 'Formation' : formData.targetType === 'event' ? 'Événement' : 'Activité'})`,
        targetTitle: formData.title,
        name: candidateName,
        email: candidateEmail,
        phone: candidatePhone,
        motivation: richResponsesMark,
        date: new Date().toLocaleDateString('fr-FR'),
        status: 'pending',
        createdAt: new Date(),
        dynamicFormId: formData.id
      });

      setIsSuccess(true);
    } catch (err) {
      console.error("Submission failed:", err);
      alert("Une erreur est survenue lors de la soumission de votre dossier. Veuillez réessayer.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative overflow-x-hidden">
      <SecondaryNav />

      {/* Decorative ambient gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/5 dark:bg-white/3 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-[#E31837]/5 dark:bg-white/3 blur-[120px] pointer-events-none rounded-full" />

      {/* Hero Banner */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-[#00209F]/10 via-[#00209F]/5 to-transparent dark:from-[#00209F]/20 dark:via-transparent dark:to-transparent border-b border-gray-100 dark:border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Link 
            to="/programme/formations" 
            className="inline-flex items-center gap-2 text-xs font-bold text-[#00209F] dark:text-blue-400 uppercase tracking-widest hover:text-[#E31837] transition-all mb-4 group"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
            Retour aux programmes
          </Link>
          {loading ? (
            <div className="h-4 bg-slate-200 dark:bg-white/10 rounded-full w-24 mx-auto animate-pulse mb-4"></div>
          ) : formData ? (
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E31837] block mb-2">
              Formulaire d'Inscription Officiel
            </span>
          ) : null}
          <h1 className="text-3xl md:text-5xl font-black font-serif text-[#00209F] dark:text-white uppercase tracking-tight leading-tight max-w-2xl mx-auto">
            {loading ? (
              <div className="h-10 bg-slate-200 dark:bg-white/10 rounded-xl w-3/4 mx-auto animate-pulse"></div>
            ) : formData ? (
              formData.title
            ) : (
              "Formulaire Non Trouvé"
            )}
          </h1>
          <p className="text-xs uppercase font-black tracking-widest text-slate-400 mt-4">LEPAEH • RECRUTEMENT CIVIQUE</p>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-3xl mx-auto px-6 py-16 relative z-10">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-slate-400"
            >
              <div className="w-10 h-10 border-4 border-t-[#00209F] border-[#00209F]/10 rounded-full animate-spin mb-4" />
              <p className="text-xs font-bold uppercase tracking-widest">Génération du formulaire personnalisé...</p>
            </motion.div>
          ) : error ? (
            <motion.div 
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-white/3 border border-rose-500/10 rounded-[2.5rem] p-12 text-center shadow-xl space-y-6"
            >
              <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center mx-auto text-rose-500">
                <AlertCircle className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-serif font-black text-[#00209F] dark:text-white uppercase">Accès Impossible</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">{error}</p>
              <div className="pt-4">
                <Link 
                  to="/programme/formations" 
                  className="px-6 py-3.5 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white hover:shadow-lg transition-all rounded-2xl text-xs font-bold uppercase tracking-widest"
                >
                  Découvrir nos syllabus
                </Link>
              </div>
            </motion.div>
          ) : isSuccess ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-white/3 border border-emerald-500/20 rounded-[2.5rem] p-12 text-center shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl pointer-events-none rounded-full" />
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto text-emerald-600 mb-6 border border-emerald-500/20 shadow-inner">
                <Check className="w-10 h-10" />
              </div>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600 dark:text-emerald-400 block mb-1">
                Dossier transmis avec succès
              </span>
              <h2 className="text-2xl md:text-3xl font-serif font-black text-slate-800 dark:text-white uppercase tracking-tight">
                Candidature Enregistrée !
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mt-4 leading-relaxed">
                Merci d'avoir postulé à <strong className="text-slate-700 dark:text-white font-bold">{formData?.title}</strong>. Notre équipe académique examinera vos réponses et vous contactera par email ou téléphone dans un délai de 15 jours ouvrables.
              </p>
              <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  to="/programme/formations" 
                  className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 dark:bg-white/5 dark:hover:bg-white/10 text-slate-700 dark:text-white transition-all rounded-2xl text-xs font-bold uppercase tracking-widest"
                >
                  Retour aux formations
                </Link>
                <Link 
                  to="/" 
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white hover:shadow-lg transition-all rounded-2xl text-xs font-bold uppercase tracking-widest"
                >
                  Page d'accueil
                </Link>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="form-container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/70 dark:bg-white/3 backdrop-blur-3xl border border-black/5 dark:border-white/5 shadow-2xl rounded-[2.5rem] p-8 md:p-12 overflow-hidden relative"
            >
              <header className="mb-10 text-center md:text-left border-b border-gray-100 dark:border-white/5 pb-6">
                <h3 className="text-xl font-bold font-serif text-[#00209F] dark:text-white uppercase flex items-center gap-3">
                  <span className="w-6 h-[1px] bg-[#E31837] hidden md:inline-block" />
                  Formulaire de candidature
                </h3>
                <p className="text-[10px] uppercase font-black tracking-widest text-[#E31837] mt-1.5 pl-0 md:pl-9">
                  Tous les champs requis (*) doivent être complétés avec soin
                </p>
              </header>

              <form onSubmit={handleSubmit} className="space-y-6">
                {formData?.fields.map((field) => {
                  const isRequired = field.required;
                  return (
                    <div key={field.id} className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 block pl-1">
                        {field.label} {isRequired && <span className="text-[#E31837]">*</span>}
                      </label>

                      {/* Text / Email / Phone Inputs */}
                      {(field.type === 'text' || field.type === 'email' || field.type === 'phone') && (
                        <input
                          type={field.type === 'email' ? 'email' : 'text'}
                          required={isRequired}
                          value={responses[field.label] || ''}
                          onChange={(e) => handleInputChange(field.label, e.target.value)}
                          placeholder={field.placeholder || `Votre ${field.label.toLowerCase()}`}
                          className="w-full h-[54px] px-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-transparent focus:border-[#00209F] dark:focus:border-[#E31837] outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 text-sm text-slate-800 dark:text-white"
                        />
                      )}

                      {/* Textarea */}
                      {field.type === 'textarea' && (
                        <textarea
                          required={isRequired}
                          rows={4}
                          value={responses[field.label] || ''}
                          onChange={(e) => handleInputChange(field.label, e.target.value)}
                          placeholder={field.placeholder || "Rédigez votre réponse ici..."}
                          className="w-full p-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-transparent focus:border-[#00209F] dark:focus:border-[#E31837] outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-gray-600 text-sm text-slate-800 dark:text-white resize-none"
                        />
                      )}

                      {/* Select Dropdown */}
                      {field.type === 'select' && (
                        <div className="relative">
                          <select
                            required={isRequired}
                            value={responses[field.label] || ''}
                            onChange={(e) => handleInputChange(field.label, e.target.value)}
                            className="w-full h-[54px] px-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-transparent focus:border-[#00209F] dark:focus:border-[#E31837] outline-none transition-all text-sm text-slate-800 dark:text-white appearance-none cursor-pointer"
                          >
                            <option value="">Sélectionnez une option...</option>
                            {field.options?.split(',').map((opt, i) => (
                              <option key={i} value={opt.trim()} className="dark:bg-[#030712] text-slate-800 dark:text-white">
                                {opt.trim()}
                              </option>
                            ))}
                          </select>
                          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 dark:text-gray-650">
                            ▼
                          </div>
                        </div>
                      )}

                      {/* Checkbox */}
                      {field.type === 'checkbox' && (
                        <div className="flex items-start gap-3 p-4 bg-black/5 dark:bg-white/5 rounded-2xl cursor-pointer" onClick={() => handleInputChange(field.label, !responses[field.label])}>
                          <input
                            type="checkbox"
                            checked={responses[field.label] || false}
                            onChange={(e) => handleInputChange(field.label, e.target.checked)}
                            className="mt-1 accent-[#00209F]"
                            onClick={(e) => e.stopPropagation()}
                          />
                          <span className="text-xs font-light text-slate-600 dark:text-slate-300 leading-normal select-none">
                            {field.placeholder || `J'accepte les conditions liées à ce champ.`}
                          </span>
                        </div>
                      )}

                      {/* File Upload Field */}
                      {field.type === 'file' && (
                        <div className="relative">
                          <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 dark:border-slate-800/80 hover:border-[#00209F] dark:hover:border-[#E31837] rounded-2xl py-6 px-4 bg-black/5 dark:bg-white/2 cursor-pointer group transition-all text-center">
                            {fileNames[field.label] ? (
                              <>
                                <Check className="w-8 h-8 text-emerald-500 mb-2 group-hover:scale-110 transition-transform" />
                                <span className="text-xs font-bold text-slate-700 dark:text-white truncate max-w-xs">{fileNames[field.label]}</span>
                                <span className="text-[10px] text-slate-400 mt-1">Cliquer pour modifier le fichier</span>
                              </>
                            ) : (
                              <>
                                <Upload className="w-8 h-8 text-slate-450 group-hover:text-[#00209F] dark:group-hover:text-[#E31837] mb-2 group-hover:scale-110 transition-transform" />
                                <span className="text-xs font-bold text-slate-700 dark:text-stone-300">Sélectionner un document</span>
                                <span className="text-[10px] text-slate-400 mt-0.5">PDF, DOCX, JPG ou PNG (Max 5Mo)</span>
                              </>
                            )}
                            <input
                              type="file"
                              required={isRequired}
                              onChange={(e) => handleFileChange(field.label, e)}
                              className="hidden"
                              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                            />
                          </label>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Submit Row */}
                <div className="pt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full min-h-[56px] rounded-2xl bg-gradient-to-r from-[#00209F] to-[#E31837] text-white hover:shadow-xl hover:scale-[1.01] transition-all cursor-pointer font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin" />
                        Traitement en cours...
                      </>
                    ) : (
                      <>
                        Transmettre le Dossier
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
