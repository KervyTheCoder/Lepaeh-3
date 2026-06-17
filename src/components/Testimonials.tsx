import React, { useState, useEffect } from 'react';
import { Quote, User, Loader2, Star, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, query, orderBy, addDoc } from 'firebase/firestore';
import { db } from '../firebase';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  image?: string;
  status?: string;
}

function getInitials(name: string) {
  if (!name) return '??';
  return name
    .split(' ')
    .filter(Boolean)
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newComment, setNewComment] = useState('');

  // Rating and Star Hover States
  const [ctaHoverIndex, setCtaHoverIndex] = useState<number | null>(null);
  const [modalRating, setModalRating] = useState<number>(5);
  const [modalHoverRating, setModalHoverRating] = useState<number | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const testimonialsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Testimonial[];
      
      // Filter out pending testimonials in the user-facing list
      const visibleTestimonials = testimonialsData.filter(t => t.status !== 'pending');
      setTestimonials(visibleTestimonials);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching testimonials:", error);
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleOpenModal = (initialRating: number = 5) => {
    setIsModalOpen(true);
    setSubmitSuccess(false);
    setNewName('');
    setNewRole('');
    setNewComment('');
    setModalRating(initialRating);
    setModalHoverRating(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSubmitTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'testimonials'), {
        name: newName.trim(),
        role: newRole.trim() || 'Membre',
        comment: newComment.trim(),
        rating: modalRating,
        status: 'pending',
        createdAt: new Date()
      });
      setSubmitSuccess(true);
    } catch (error) {
      console.error("Error submitting testimonial:", error);
      alert("Une erreur est survenue lors de la soumission de votre témoignage.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-white dark:bg-[#030712] py-12 flex justify-center items-center">
        <Loader2 className="w-8 h-8 text-[#00209F] animate-spin" />
      </div>
    );
  }

  const currentTestimonial = testimonials[currentIndex] || testimonials[0];

  return (
    <div id="testimonials" className="bg-white dark:bg-[#030712] py-12 sm:py-16 overflow-hidden transition-colors">
      {/* SVG definition of the star gradient (using corporate colors #00209F to #E31837) */}
      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <linearGradient id="starGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00209F" />
            <stop offset="100%" stopColor="#E31837" />
          </linearGradient>
        </defs>
      </svg>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            className="luxury-title text-3xl sm:text-4xl tracking-wide mb-8 text-slate-900 dark:text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[#00209F] dark:text-[#00209F]">Témoignages</span> <span className="text-[#E31837]">de nos membres</span>
          </motion.h2>
          
          {testimonials.length > 0 ? (
            <motion.div 
              className="relative min-h-[220px] sm:min-h-[160px] pb-4"
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.0, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <Quote className="text-gray-50 dark:text-gray-800 opacity-50 dark:opacity-20 h-32 w-32 absolute top-0 left-1/2 -translate-x-1/2 -z-10" fill="currentColor" />
              
              <div className="relative z-10 w-full pt-8 h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    {currentTestimonial.image ? (
                      <img 
                        src={currentTestimonial.image} 
                        alt={currentTestimonial.name} 
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover mb-6 border-4 border-white dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:shadow-none transform-gpu"
                      />
                    ) : (
                      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-6 border-[1px] border-white/20 shadow-xl bg-gradient-to-br from-[#002147] via-[#E31837] to-[#002147] flex items-center justify-center animate-glow-pulse relative overflow-hidden group/avatar transform-gpu">
                        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover/avatar:opacity-100 transition-opacity duration-500" />
                        <span className="text-2xl sm:text-3xl font-bold font-serif text-white/90 drop-shadow-md select-none tracking-tighter">
                          {getInitials(currentTestimonial.name)}
                        </span>
                      </div>
                    )}
                    <p className="text-xl md:text-2xl text-slate-600 dark:text-gray-300 leading-relaxed font-light mb-6 max-w-3xl italic">
                      "{currentTestimonial.comment}"
                    </p>
                    <div>
                      <h4 className="text-lg font-bold text-[#002147] dark:text-white tracking-wide">{currentTestimonial.name}</h4>
                      <p className="text-sm text-slate-500 dark:text-gray-400 uppercase tracking-widest mt-1">{currentTestimonial.role}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Dots */}
              {testimonials.length > 1 && (
                <div className="flex justify-center gap-3 mt-4 pb-2">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentIndex(idx)}
                      className={`w-2 h-2 rounded-full transition-all duration-500 ${
                        idx === currentIndex ? 'bg-[#E31837] w-10' : 'bg-gray-200 dark:bg-white/10 hover:bg-gray-400 dark:hover:bg-white/30'
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          ) : (
            <div className="py-8 text-center text-slate-500 dark:text-slate-400">
              Aucun témoignage publié pour le moment. Soyez le premier à partager votre expérience !
            </div>
          )}

          {/* Interactive 5-Star CTA Section */}
          <motion.div 
            className="mt-6 pt-6 border-t border-gray-100 dark:border-white/5 flex flex-col items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div 
              onMouseLeave={() => setCtaHoverIndex(null)}
              className="flex justify-center gap-2 cursor-pointer transition-all duration-300 group"
              title="Cliquez pour donner votre témoignage"
            >
              {[0, 1, 2, 3, 4].map((index) => {
                const isFilled = ctaHoverIndex !== null ? index <= ctaHoverIndex : false;
                return (
                  <Star
                    key={index}
                    onMouseEnter={() => setCtaHoverIndex(index)}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenModal(index + 1);
                    }}
                    className={`w-8 h-8 transition-all duration-300 hover:scale-130 active:scale-90 ${
                      isFilled 
                        ? 'filter drop-shadow-[0_0_8px_rgba(227,24,55,0.45)]' 
                        : 'stroke-slate-300 dark:stroke-slate-700'
                    }`}
                    fill={isFilled ? "url(#starGradient)" : "none"}
                    stroke={isFilled ? "url(#starGradient)" : "currentColor"}
                    strokeWidth={1.5}
                  />
                );
              })}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-gray-400 transition-colors">
              Vous appréciez notre impact ? Survolez les étoiles pour nous évaluer et laissez votre témoignage !
            </p>
            <button
              onClick={() => handleOpenModal()}
              className="px-6 py-2.5 bg-gradient-to-r from-[#00209F] to-[#E31837] hover:scale-105 active:scale-95 text-white rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center gap-2 mt-1"
            >
              Donner mon témoignage
            </button>
          </motion.div>
        </div>
      </div>

      {/* Submission Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[9999]">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full relative border border-gray-100 dark:border-white/10 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Background accent blobs */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#00209F]/10 rounded-full blur-2xl -ml-16 -mb-16 pointer-events-none" />

              <button 
                onClick={handleCloseModal}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700/80 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {!submitSuccess ? (
                <div>
                  <div className="flex flex-col items-center text-center mb-6">
                    <div 
                      className="flex gap-1.5 mb-2 cursor-pointer"
                      onMouseLeave={() => setModalHoverRating(null)}
                    >
                      {[1, 2, 3, 4, 5].map((starValue) => {
                        const isFilled = modalHoverRating !== null ? starValue <= modalHoverRating : starValue <= modalRating;
                        return (
                          <Star 
                            key={starValue}
                            onClick={() => setModalRating(starValue)}
                            onMouseEnter={() => setModalHoverRating(starValue)}
                            className={`w-9 h-9 transition-all duration-200 hover:scale-125 active:scale-90 ${
                              isFilled 
                                ? 'filter drop-shadow-[0_0_8px_rgba(227,24,55,0.45)]' 
                                : 'stroke-slate-300 dark:stroke-slate-700'
                            }`}
                            fill={isFilled ? "url(#starGradient)" : "none"}
                            stroke={isFilled ? "url(#starGradient)" : "currentColor"}
                            strokeWidth={1.5}
                          />
                        );
                      })}
                    </div>
                    <h3 className="text-lg font-black uppercase tracking-wider text-slate-800 dark:text-white">
                      Partagez votre avis !
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm">
                      Dites-nous comment LEPAEH a impacté votre parcours. Votre témoignage sera publié après validation de l'équipe administrative.
                    </p>
                  </div>

                  <form onSubmit={handleSubmitTestimonial} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Nom complet *
                      </label>
                      <input 
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Ex: Jean-Baptiste Joseph"
                        className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] dark:text-white transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Rôle / Statut
                      </label>
                      <input 
                        type="text"
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value)}
                        placeholder="Ex: Participant 2025, Bénévole, Partenaire, Étudiant"
                        className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] dark:text-white transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        Commentaire / Témoignage *
                      </label>
                      <textarea 
                        required
                        rows={4}
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Rédigez votre témoignage ici..."
                        className="w-full text-xs px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl outline-none focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F] dark:text-white transition-all resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 bg-gradient-to-r from-[#00209F] to-indigo-700 hover:from-[#001c87] hover:to-indigo-800 disabled:from-slate-400 disabled:to-slate-400 disabled:cursor-not-allowed text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-md mt-4 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Soumission en cours...
                        </>
                      ) : (
                        'Soumettre mon témoignage'
                      )}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-950/40 border border-green-200/50 dark:border-green-800/40 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mb-4 animate-bounce">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-wider text-slate-800 dark:text-white mb-2">
                    Témoignage envoyé !
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mb-6 leading-relaxed">
                    Merci infiniment pour vos mots. Votre témoignage a été reçu avec succès et est en attente d'approbation par nos modérateurs avant d'apparaître publiquement sur notre site.
                  </p>
                  <button
                    onClick={handleCloseModal}
                    className="px-6 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-full text-xs font-black uppercase tracking-widest transition-all cursor-pointer"
                  >
                    Fermer la fenêtre
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
