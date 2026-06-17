import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Send, Calendar, Users, MapPin, Info, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

export default function EventProposalPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const data = Object.fromEntries(formData.entries());
    
    const subject = encodeURIComponent(`Proposition d'Événement : ${data.title}`);
    const body = encodeURIComponent(`
Détails de la Proposition d'Événement
-----------------------------------
Titre : ${data.title}
Date Souhaitée : ${data.date}
Lieu : ${data.location}

Description & Objectifs :
${data.description}

Informations de Contact
-----------------------
Organisation / Responsable : ${data.org}
E-mail : ${data.email}
Téléphone : ${data.phone}
    `);

    window.location.href = `mailto:CONTACT@LEPAEH.ORG?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#030712] flex flex-col pt-32">
        <SecondaryNav />
        <main className="flex-1 flex items-center justify-center px-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-xl w-full p-12 rounded-[3.5rem] bg-[#f8fafc] dark:bg-white/5 border border-black/10 dark:border-white/10 text-center relative overflow-hidden"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8">
              <Send className="w-10 h-10 text-green-500" />
            </div>
            <h1 className="text-4xl font-bold font-serif mb-6 text-[#00209F] dark:text-white">Merci pour votre proposition !</h1>
            <p className="text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed mb-10">
              Notre équipe événementielle examinera votre demande et vous contactera dans les plus brefs délais pour discuter des détails.
            </p>
            <Link to="/programme/evenements" className="inline-flex items-center gap-3 text-xs font-black uppercase tracking-widest text-[#E31837] hover:translate-x-2 transition-transform">
              <ArrowLeft className="w-4 h-4" /> Retour aux événements
            </Link>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans">
      <SecondaryNav />
      
      <main className="max-w-4xl mx-auto px-6 pt-40 pb-32">
        <header className="mb-16">
          <Link to="/programme/evenements" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-[#E31837] transition-colors mb-8 group">
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Retour
          </Link>
          <span className="text-[10px] font-black tracking-[0.5em] text-[#E31837] uppercase mb-4 block">COLLABORATION ÉVÉNEMENTIELLE</span>
          <h1 className="text-4xl sm:text-7xl font-bold font-serif tracking-tight text-[#00209F] dark:text-white">
            Proposer un <span className="text-[#E31837]">Événement</span>
          </h1>
        </header>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Section 1: Basic Info */}
          <section className="p-10 rounded-[3rem] bg-[#f8fafc] dark:bg-white/5 border border-black/5 dark:border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Calendar className="w-24 h-24" />
            </div>
            <h2 className="text-xl font-bold font-serif mb-8 flex items-center gap-4 text-[#00209F] dark:text-blue-400">
               <span className="w-8 h-[1px] bg-[#E31837]" />
               Détails de l'Événement
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Titre de l'événement</label>
                <input required name="title" type="text" placeholder="Ex: Forum sur le Leadership" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/20 border border-black/10 dark:border-white/10 focus:border-[#E31837] outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-gray-600" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Date souhaitée</label>
                <input required name="date" type="date" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/20 border border-black/10 dark:border-white/10 focus:border-[#E31837] outline-none transition-all" />
              </div>
              <div className="space-y-4 md:col-span-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Objectifs & Description</label>
                <textarea required name="description" rows={4} placeholder="Décrivez brièvement le but de l'événement..." className="w-full px-6 py-4 rounded-3xl bg-white dark:bg-black/20 border border-black/10 dark:border-white/10 focus:border-[#E31837] outline-none transition-all placeholder:text-slate-300 dark:placeholder:text-gray-600 resize-none" />
              </div>
            </div>
          </section>

          {/* Section 2: Contact Info */}
          <section className="p-10 rounded-[3rem] bg-[#f8fafc] dark:bg-white/5 border border-black/5 dark:border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5">
               <Users className="w-24 h-24" />
            </div>
            <h2 className="text-xl font-bold font-serif mb-8 flex items-center gap-4 text-[#00209F] dark:text-blue-400">
               <span className="w-8 h-[1px] bg-[#E31837]" />
               Informations de Contact
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Nom de l'Organisation / Responsable</label>
                <input required name="org" type="text" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/20 border border-black/10 dark:border-white/10 focus:border-[#E31837] outline-none transition-all" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Adresse E-mail</label>
                <input required name="email" type="email" placeholder="contact@exemple.com" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/20 border border-black/10 dark:border-white/10 focus:border-[#E31837] outline-none transition-all" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Téléphone</label>
                <input required name="phone" type="tel" className="w-full px-6 py-4 rounded-2xl bg-white dark:bg-black/20 border border-black/10 dark:border-white/10 focus:border-[#E31837] outline-none transition-all" />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-4">Lieu envisagé</label>
                <div className="relative">
                  <MapPin className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                  <input required name="location" type="text" placeholder="Port-au-Prince, Cap-Haïtien..." className="w-full pl-14 pr-6 py-4 rounded-2xl bg-white dark:bg-black/20 border border-black/10 dark:border-white/10 focus:border-[#E31837] outline-none transition-all" />
                </div>
              </div>
            </div>
          </section>

          <div className="flex flex-col items-center gap-8 pt-8">
            <p className="text-center text-xs text-slate-400 max-w-lg leading-relaxed flex items-center gap-3">
              <Info className="w-5 h-5 shrink-0" />
              En soumettant ce formulaire, vous acceptez d'être contacté par notre pôle Communication pour approfondir votre projet.
            </p>
            <button type="submit" className="px-16 py-6 bg-gradient-to-r from-[#00209F] to-[#E31837] text-sm font-black uppercase tracking-[0.3em] text-white rounded-full hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-[#E31837]/20 group">
              Envoyer la proposition
              <Send className="inline-block ml-4 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </form>
      </main>

      <Footer />
    </div>
  );
}
