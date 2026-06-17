import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, UserPlus, GraduationCap, Briefcase, FileText, Upload, X } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';
import { db } from '../firebase';
import { collection, addDoc } from 'firebase/firestore';

const roles = [
  {
    title: "Bénévolat de Terrain",
    icon: UserPlus,
    description: "Rejoignez nos équipes pour des missions directes au sein des communautés haïtiennes.",
    tag: "Social"
  },
  {
    title: "Stages Académiques",
    icon: GraduationCap,
    description: "Appliquez vos connaissances théoriques à des projets d'innovation éducative concrets.",
    tag: "Éducation"
  },
  {
    title: "Expertise Technique",
    icon: Briefcase,
    description: "Apportez vos compétences spécifiques (IT, Finance, Juridique) à nos directions.",
    tag: "Professionnel"
  }
];

export default function ApplyPage() {
  const [isSubmitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    opportunity: '',
    message: ''
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.size > 5 * 1024 * 1024) {
        alert("Le fichier est trop volumineux (Max 5 Mo)");
        return;
      }
      setSelectedFile(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  const removeFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    let cvUrl = null;
    let cvName = null;

    if (selectedFile) {
      if (selectedFile.size > 800 * 1024) {
        alert("Le fichier est trop volumineux (maximum 800 KB). Veuillez réduire la taille de votre CV.");
        setIsSubmitting(false);
        return;
      }
      try {
        const reader = new FileReader();
        const base64Promise = new Promise((resolve, reject) => {
          reader.onload = () => resolve(reader.result);
          reader.onerror = error => reject(error);
        });
        reader.readAsDataURL(selectedFile);
        cvUrl = await base64Promise;
        cvName = selectedFile.name;
      } catch (error) {
        console.error("Error formatting CV:", error);
      }
    }

    // Create new application
    const newApplication: any = {
      id: 'apply_' + Date.now(),
      type: 'Équipe / Bénévolat',
      targetTitle: formData.opportunity === 'benevolat' ? 'Bénévolat de Terrain' :
                   formData.opportunity === 'stage' ? 'Stage Académique' :
                   formData.opportunity === 'expert' ? 'Expertise Technique' : 'Autre candidature',
      name: formData.name,
      email: formData.email,
      phone: formData.phone || 'Non renseigné',
      motivation: formData.message,
      date: new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'pending' // pending | approved | rejected
    };

    if (cvUrl) {
      newApplication.cvUrl = cvUrl;
      newApplication.cvName = cvName;
    }

    try {
      // Save directly to Firestore for Admin Live view
      const docData: any = {
        type: newApplication.type,
        targetTitle: newApplication.targetTitle,
        name: newApplication.name,
        email: newApplication.email,
        phone: newApplication.phone,
        motivation: newApplication.motivation,
        date: newApplication.date,
        status: newApplication.status,
        createdAt: new Date()
      };
      if (cvUrl) {
        docData.cvUrl = cvUrl;
        docData.cvName = cvName;
      }
      await addDoc(collection(db, 'admissions'), docData);
    } catch (err) {
      console.error("Firestore integration error on candidatures:", err);
    }

    try {
      const existingAdmissions = localStorage.getItem('lepaeh_custom_admissions');
      const list = existingAdmissions ? JSON.parse(existingAdmissions) : [];
      localStorage.setItem('lepaeh_custom_admissions', JSON.stringify([newApplication, ...list]));
    } catch (err) {
      console.error("Error saving admission request:", err);
    }

    setSubmitted(true);
    setIsSubmitting(false);

    // Simulate reset after submission
    setTimeout(() => {
      setFormData({ name: '', email: '', phone: '', opportunity: '', message: '' });
      setSelectedFile(null);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-gray-900 dark:text-white selection:bg-[#E31837] selection:text-white overflow-x-hidden transition-colors duration-500">
      <SecondaryNav />
      
      {/* Hero Section */}
      <header className="relative pt-40 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <HaloGradient color="navy" className="top-1/4 -left-1/4 w-[1000px] h-[1000px] opacity-20 dark:opacity-40" />
          <HaloGradient color="red" className="bottom-1/4 -right-1/4 w-[1000px] h-[1000px] opacity-15 dark:opacity-30" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs sm:text-sm font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-6">
              ENGAGEMENT ET RECRUTEMENT
            </span>
            <h1 className="text-4xl sm:text-7xl font-bold font-serif mb-8 tracking-tight text-[#00209F] dark:text-white">
              Postuler à la <span className="text-[#E31837]">LEPAEH</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-gray-400 max-w-3xl mx-auto font-light leading-relaxed">
              Devenez acteur du changement. Rejoignez un écosystème dynamique dédié à l'émancipation d'Haïti par l'éducation et l'innovation sociale.
            </p>
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Opportunities Info */}
          <div className="lg:col-span-12 xl:col-span-5 space-y-12">
            <h2 className="text-3xl font-bold font-serif tracking-tight dark:text-white">
              <span className="text-[#00209F] dark:text-blue-400">Nos</span> <span className="text-[#E31837]">Opportunités</span>
            </h2>
            
            <div className="space-y-6">
              {roles.map((role, idx) => (
                <motion.div
                  key={role.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative p-8 rounded-[2rem] bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 hover:border-[#E31837]/30 shadow-sm dark:shadow-none hover:shadow-xl transition-all duration-500 overflow-hidden"
                >
                   {/* Internal Halo */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full z-0 pointer-events-none opacity-5 dark:opacity-10 group-hover:opacity-20 transition-opacity">
                    <HaloGradient color={idx % 2 === 0 ? "navy" : "red"} className="w-full h-full" />
                  </div>

                  <div className="relative z-10 flex gap-6">
                    <div className="p-4 rounded-2xl bg-gray-50 dark:bg-white/5 border border-gray-100 dark:border-white/10 text-[#00209F] dark:text-blue-400 group-hover:scale-110 transition-transform duration-500">
                      <role.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#E31837] mb-2 block">{role.tag}</span>
                      <h3 className="text-xl font-bold mb-3 font-serif text-gray-900 dark:text-white">{role.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 font-light leading-relaxed">
                        {role.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Resume upload hint */}
            <div className="p-8 rounded-[2rem] bg-[#E31837]/5 border border-[#E31837]/10 flex items-start gap-4 backdrop-blur-sm">
              <FileText className="w-6 h-6 text-[#E31837] shrink-0 mt-1" />
              <p className="text-sm text-slate-600 dark:text-gray-400 font-light leading-relaxed">
                <span className="font-bold text-slate-900 dark:text-white">Note :</span> Pour les candidatures spontanées, une lettre de motivation et un CV détaillé sont requis.
              </p>
            </div>
          </div>

          {/* Application Form */}
          <div className="lg:col-span-12 xl:col-span-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative bg-white/40 dark:bg-white/5 rounded-[3rem] border border-black/5 dark:border-white/10 p-8 sm:p-12 shadow-2xl dark:shadow-none backdrop-blur-xl overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-20 px-6 space-y-6"
                  >
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 text-green-500 mb-4 animate-bounce">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-3xl font-bold font-serif text-gray-900 dark:text-white">Candidature Envoyée !</h3>
                    <p className="text-gray-600 dark:text-gray-400 font-light max-w-sm mx-auto">
                      Merci pour votre intérêt envers la LEPAEH. Notre pôle RH étudiera votre profil et vous reviendra dans les meilleurs délais.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="text-sm font-bold text-[#E31837] uppercase tracking-widest hover:underline"
                    >
                      Envoyer une autre demande
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 pl-2">Nom Complet</label>
                        <input
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Ex: Jean-Pierre Pierre"
                          className="w-full text-base font-light tracking-wide rounded-2xl border border-black/10 dark:border-white/10 px-6 py-4 bg-black/5 dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] outline-none transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 pl-2">Adresse Email</label>
                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Ex: contact@lepaeh.org"
                          className="w-full text-base font-light tracking-wide rounded-2xl border border-black/10 dark:border-white/10 px-6 py-4 bg-black/5 dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] outline-none transition-all duration-300"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <label className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 pl-2">Téléphone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Ex: +509 0000 0000"
                          className="w-full text-base font-light tracking-wide rounded-2xl border border-black/10 dark:border-white/10 px-6 py-4 bg-black/5 dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] outline-none transition-all duration-300"
                        />
                      </div>
                      <div className="space-y-3">
                        <label className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 pl-2">Opportunité</label>
                        <select
                          required
                          name="opportunity"
                          value={formData.opportunity}
                          onChange={handleChange}
                          className="w-full text-base font-light tracking-wide rounded-2xl border border-black/10 dark:border-white/10 px-6 py-4 bg-black/5 dark:bg-white/5 text-gray-900 dark:text-white focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] outline-none transition-all duration-300 appearance-none cursor-pointer"
                        >
                          <option value="" className="dark:bg-[#030712]">Sélectionnez une option</option>
                          <option value="benevolat" className="dark:bg-[#030712]">Bénévolat</option>
                          <option value="stage" className="dark:bg-[#030712]">Stage Académique</option>
                          <option value="expert" className="dark:bg-[#030712]">Expertise Technique</option>
                          <option value="autre" className="dark:bg-[#030712]">Autre candidature</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <label className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 pl-2">Votre Message / Motivation</label>
                      <textarea
                        required
                        name="message"
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Parlez-nous de vos compétences et de votre motivation pour rejoindre la LEPAEH..."
                        className="w-full text-base font-light tracking-wide rounded-2xl border border-black/10 dark:border-white/10 px-6 py-4 bg-black/5 dark:bg-white/5 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] outline-none transition-all duration-300 resize-none"
                      />
                    </div>

                    {/* Resume Upload functional container */}
                    <div className="space-y-3">
                      <label className="text-xs font-bold tracking-[0.2em] uppercase text-gray-500 dark:text-gray-400 pl-2">Curriculum Vitae / Portfolio</label>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.doc,.docx"
                      />
                      <div 
                        onClick={triggerUpload}
                        className={`p-8 rounded-2xl border-2 border-dashed transition-all cursor-pointer text-center space-y-4 group/upload ${
                          selectedFile 
                            ? "border-[#E31837] bg-[#E31837]/5" 
                            : "border-black/10 dark:border-white/10 hover:border-[#E31837]/30"
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center transition-transform group-hover/upload:scale-110 ${
                          selectedFile ? "bg-[#E31837] text-white" : "bg-[#E31837]/10 text-[#E31837]"
                        }`}>
                          {selectedFile ? <CheckCircle2 className="w-5 h-5" /> : <Upload className="w-5 h-5" />}
                        </div>
                        <div>
                          {selectedFile ? (
                            <div className="flex flex-col items-center gap-2">
                              <p className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[250px]">{selectedFile.name}</p>
                              <button 
                                onClick={removeFile}
                                className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-[#E31837] hover:underline"
                              >
                                <X className="w-3 h-3" /> Supprimer
                              </button>
                            </div>
                          ) : (
                            <>
                              <p className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider">Joindre votre CV / Portfolio</p>
                              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-widest">(Format PDF recommandé - Max 5 Mo)</p>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`w-full inline-flex items-center justify-center gap-3 px-10 py-5 rounded-full text-sm font-bold text-white uppercase tracking-[0.2em] transition-all shadow-2xl group/btn ${isSubmitting ? 'bg-slate-400 dark:bg-slate-600 cursor-not-allowed' : 'bg-gradient-to-r from-[#00209F] to-[#E31837] hover:scale-105 hover:shadow-red-600/30'}`}
                    >
                      <span>{isSubmitting ? 'En cours de transmission...' : 'Envoyer ma candidature'}</span>
                      {!isSubmitting && <Send className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
