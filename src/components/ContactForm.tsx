import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      // Reset form
      setFormData({
        nome: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
      });
    }, 1200);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <section className="bg-[#FAFAFA] dark:bg-[#030712] py-10 sm:py-14 scroll-mt-20 transition-colors" id="contact">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div 
          className="text-center mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="luxury-title text-3xl sm:text-4xl tracking-wide text-[#00209F] dark:text-white">
            <span className="text-[#00209F] dark:text-[#00209F]">Contactez-</span><span className="text-[#E31837]">nous</span>
          </h2>
          <p className="mt-3 max-w-2xl mx-auto text-base sm:text-lg font-light tracking-wide text-slate-500 dark:text-gray-400 leading-relaxed">
            Une question, un projet de partenariat ou le désir de vous engager à nos côtés ? N'hésitez pas à nous écrire.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Side: Contact Information */}
          <motion.div 
            className="lg:col-span-5 space-y-8"
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#00209F] dark:text-white tracking-wide mb-4">
                Parlons de l'avenir
              </h3>
              <p className="text-lg font-light tracking-wide leading-relaxed text-slate-500 dark:text-gray-400">
                Notre équipe est engagée pour apporter un changement concret. Nous sommes à votre écoute pour collaborer et bâtir ensemble de nouvelles dynamiques en Haïti.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone item */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-[#00209F] dark:text-gray-100 border border-black/5 dark:border-white/10">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#00209F] dark:text-blue-300 mb-1">Téléphone</h4>
                  <p className="text-base text-slate-600 dark:text-gray-300 font-light">+509 33 23 63 21</p>
                </div>
              </div>

              {/* Email item */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-[#00209F] dark:text-gray-100 border border-black/5 dark:border-white/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#00209F] dark:text-blue-300 mb-1">E-mail</h4>
                  <p className="text-base text-slate-600 dark:text-gray-300 font-light">info@lepaeh.org / contact@lepaeh.org</p>
                </div>
              </div>

              {/* Location item */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-[#00209F] dark:text-gray-100 border border-black/5 dark:border-white/10">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#00209F] dark:text-blue-300 mb-1">Localisation</h4>
                  <p className="text-base text-slate-600 dark:text-gray-300 font-light">Port-au-Prince, Haïti</p>
                </div>
              </div>

              {/* Clock item */}
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 h-11 w-11 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-[#00209F] dark:text-gray-100 border border-black/5 dark:border-white/10">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-widest text-[#00209F] dark:text-blue-300 mb-1">Heures d'ouverture</h4>
                  <p className="text-base text-slate-600 dark:text-gray-300 font-light">Lundi - Vendredi : 9h00 - 17h00</p>
                </div>
              </div>
            </div>

            {/* Note box */}
            <div className="p-6 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm dark:shadow-none card-glow">
              <span className="text-xs font-bold text-[#E31837] uppercase tracking-widest block mb-1">Efficacité engagée</span>
              <p className="text-sm text-gray-500 font-light leading-relaxed">
                Notre secrétariat traite l'ensemble des requêtes sous un délai de 24 à 48 heures ouvrées.
              </p>
            </div>
          </motion.div>

          {/* Right Side: Elegant Contact Form Card */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 45 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-white/40 dark:bg-white/5 rounded-[2.5rem] border border-black/5 dark:border-white/10 p-8 sm:p-10 md:p-12 shadow-xl dark:shadow-none relative overflow-hidden backdrop-blur-xl card-glow">
              {submitted ? (
                /* Success State with beautiful message and icons */
                <div className="text-center py-12 px-4 space-y-6 animate-fade-in">
                  <div className="mx-auto h-16 w-16 bg-green-50 rounded-full flex items-center justify-center border border-green-100">
                    <CheckCircle className="w-10 h-10 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-[#00209F] dark:text-white mb-2">Message envoyé !</h3>
                    <p className="text-base text-gray-500 dark:text-gray-300 font-light max-w-sm mx-auto leading-relaxed">
                      Merci pour votre message. Notre équipe administrative vous répondra avec le plus grand soin.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center justify-center px-6 py-3 border border-gray-200 dark:border-white/20 text-xs font-bold uppercase tracking-wider text-[#00209F] dark:text-white hover:border-[#E31837] dark:hover:border-[#E31837] hover:text-[#E31837] dark:hover:text-[#E31837] rounded-full transition-all duration-300"
                  >
                    Envoyer un autre message
                  </button>
                </div>
              ) : (
                /* Interactive Form State */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="nome" className="text-xs font-bold text-[#00209F] dark:text-gray-300 uppercase tracking-wider">
                        NOM COMPLET <span className="text-[#E31837]">*</span>
                      </label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        required
                        value={formData.nome}
                        onChange={handleChange}
                        placeholder="Ex: Jean-Pierre Alexis"
                        className="w-full text-base font-light tracking-wide rounded-xl border border-black/10 dark:border-white/10 px-5 py-3.5 bg-black/5 dark:bg-white/5 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:border-[#E31837] focus:ring-1 focus:ring-[#E31837] outline-none transition-all duration-300 focus:bg-transparent dark:focus:bg-transparent"
                      />
                    </div>

                    {/* Email input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-bold text-[#00209F] dark:text-gray-300 uppercase tracking-wider">
                        ADRESSE E-MAIL <span className="text-[#E31837]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Ex: alexis@exemple.com"
                        className="w-full text-base font-light tracking-wide rounded-xl border border-black/10 dark:border-white/10 px-5 py-3.5 bg-black/5 dark:bg-white/5 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:border-[#E31837] focus:ring-1 focus:ring-[#E31837] outline-none transition-all duration-300 focus:bg-transparent dark:focus:bg-transparent"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone input */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-xs font-bold text-[#00209F] dark:text-gray-300 uppercase tracking-wider">
                        TÉLÉPHONE <span className="text-gray-400 text-[10px]">(OPTIONNEL)</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Ex: +509 33 23 63 21"
                        className="w-full text-base font-light tracking-wide rounded-xl border border-black/10 dark:border-white/10 px-5 py-3.5 bg-black/5 dark:bg-white/5 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:border-[#E31837] focus:ring-1 focus:ring-[#E31837] outline-none transition-all duration-300 focus:bg-transparent dark:focus:bg-transparent"
                      />
                    </div>

                    {/* Subject category drop-down */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="subject" className="text-xs font-bold text-[#00209F] dark:text-gray-300 uppercase tracking-wider">
                        OBJET DE VOTRE DEMANDE <span className="text-[#E31837]">*</span>
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full text-base font-light tracking-wide rounded-xl border border-black/10 dark:border-white/10 px-5 py-3.5 bg-black/5 dark:bg-white/5 text-slate-600 dark:text-gray-300 focus:border-[#E31837] focus:ring-1 focus:ring-[#E31837] outline-none transition-all duration-300 appearance-none focus:bg-transparent dark:focus:bg-transparent"
                      >
                        <option value="" className="bg-[#f8fafc] text-slate-900 dark:bg-[#030712] dark:text-white">Sélectionnez une option</option>
                        <option value="Partenariat" className="bg-[#f8fafc] text-slate-900 dark:bg-[#030712] dark:text-white">Rejoindre / Partenariat</option>
                        <option value="Volontariat" className="bg-[#f8fafc] text-slate-900 dark:bg-[#030712] dark:text-white">Devenir Volontaire</option>
                        <option value="Donation" className="bg-[#f8fafc] text-slate-900 dark:bg-[#030712] dark:text-white">Faire une donation</option>
                        <option value="Questions" className="bg-[#f8fafc] text-slate-900 dark:bg-[#030712] dark:text-white">Questions Générales</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-2">
                      <label htmlFor="message" className="text-xs font-bold text-[#00209F] dark:text-gray-300 uppercase tracking-wider">
                        VOTRE MESSAGE <span className="text-[#E31837]">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Comment l'équipe de la LEPAEH peut-elle vous aider ?"
                        className="w-full text-base font-light tracking-wide rounded-xl border border-black/10 dark:border-white/10 px-5 py-3.5 bg-black/5 dark:bg-white/5 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-gray-500 focus:border-[#E31837] focus:ring-1 focus:ring-[#E31837] outline-none transition-all duration-300 resize-none focus:bg-transparent dark:focus:bg-transparent"
                      ></textarea>
                  </div>

                  {/* Submit Button with Signature Gradient */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 border border-transparent rounded-full shadow-sm text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#00209F] to-[#E31837] transition-all hover:scale-[1.02] active:scale-95 disabled:scale-100 disabled:opacity-75 focus:outline-none hover:opacity-95"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>ENVOYER LE MESSAGE</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
