import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare,
  PlusCircle,
  Save,
  Trash2,
  Edit2,
  X,
  User,
  Quote,
  Loader2,
  Star,
  Check
} from 'lucide-react';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc, updateDoc, orderBy } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../firebase';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  createdAt: any;
  status?: string;
}

export default function AdminTestimonialsTab() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  
  // Local toast message state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Form states matching fields: name, role, comment
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [comment, setComment] = useState('');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  useEffect(() => {
    const q = query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      console.log("DEBUG: Testimonials snapshot received, mapping docs...");
      const testimonialsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Testimonial[];
      console.log("DEBUG: Mapped testimonials:", testimonialsData.length);
      setTestimonials(testimonialsData);
      setIsLoading(false);
    }, (error) => {
      console.error("DEBUG: Error in onSnapshot:", error);
      handleFirestoreError(error, OperationType.LIST, 'testimonials');
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    try {
      if (editingId) {
        console.log("DEBUG: Updating testimonial:", editingId);
        await updateDoc(doc(db, 'testimonials', editingId), {
          name,
          role: role || '',
          comment
        });
        setEditingId(null);
        triggerToast("Le témoignage a été modifié avec succès !");
      } else {
        console.log("DEBUG: Adding new testimonial");
        await addDoc(collection(db, 'testimonials'), {
          name,
          role: role || '',
          comment,
          createdAt: new Date(),
          status: 'approved' // Manually added are approved by default
        });
        setIsAdding(false);
        triggerToast("Nouveau témoignage ajouté et publié !");
      }

      setName('');
      setRole('');
      setComment('');
    } catch (error) {
      console.error("DEBUG: Error saving testimonial:", error);
      alert('Erreur lors de l\'enregistrement du témoignage.');
    }
  };

  const handleEdit = (t: Testimonial) => {
    setEditingId(t.id);
    setName(t.name);
    setRole(t.role);
    setComment(t.comment);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id: string) => {
    console.log("DEBUG: handleDelete called with ID:", id);
    if (!id) {
      console.error("DEBUG: No ID provided for deletion");
      return;
    }

    try {
      console.log("DEBUG: Deleting document at testimonials/" + id);
      await deleteDoc(doc(db, 'testimonials', id));
      console.log("DEBUG: Document successfully deleted");
      setConfirmDeleteId(null);
      triggerToast("Témoignage supprimé avec succès !");
    } catch (error) {
      console.error("DEBUG: Failed to delete doc:", error);
      try {
        handleFirestoreError(error, OperationType.DELETE, `testimonials/${id}`);
      } catch (logError) {
        // handleFirestoreError throws after logging, which is expected
      }
      alert('Erreur: Impossible de supprimer le témoignage. Vérifiez les permissions Firestore ou la console.');
    }
  };

  const handleApprove = async (id: string, name: string) => {
    try {
      await updateDoc(doc(db, 'testimonials', id), {
        status: 'approved'
      });
      triggerToast(`Le témoignage de "${name}" a été approuvé et publié !`);
    } catch (error) {
      console.error("DEBUG: Error approving testimonial:", error);
      alert('Erreur lors de l\'approbation.');
    }
  };

  const cancelEdit = () => {
    setIsAdding(false);
    setEditingId(null);
    setName('');
    setRole('');
    setComment('');
  };

  const activeTestimonials = testimonials.filter(t => t.status !== 'pending');
  const receivedTestimonials = testimonials.filter(t => t.status === 'pending');

  return (
    <div className="space-y-8 pb-12">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-600 border border-purple-100 dark:border-purple-500/20">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif text-slate-900 dark:text-white">Témoignages</h2>
            <p className="text-xs text-slate-500">Gérez les témoignages de vos membres et participants (Base de données en temps réel)</p>
          </div>
        </div>

        {!isAdding && !isLoading && (
          <button
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            Ajouter un témoignage
          </button>
        )}
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden mb-10"
          >
            <div className="bg-white/60 dark:bg-black/20 border border-gray-200/50 dark:border-white/10 rounded-2xl p-6 relative">
              <button 
                onClick={cancelEdit}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 dark:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2 uppercase tracking-widest">
                <PlusCircle className="w-4 h-4 text-purple-500" />
                {editingId ? 'Modifier Témoignage' : 'Nouveau Témoignage'}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Nom complet *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:border-purple-500 transition-colors"
                      placeholder="Ex: Jean Dupont"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Rôle / Statut</label>
                    <input
                      type="text"
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:border-purple-500 transition-colors"
                      placeholder="Ex: Participant 2024"
                    />
                  </div>
                </div>

                <div className="space-y-1 mt-4">
                  <label className="text-[9px] font-bold text-gray-400 uppercase tracking-wider block">Commentaire / Témoignage *</label>
                  <textarea
                    required
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-white dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none focus:border-purple-500 transition-colors resize-none"
                    placeholder="Ce programme m'a beaucoup apporté..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all cursor-pointer shadow-md mt-6 flex flex-row justify-center items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {editingId ? 'Enregistrer les modifications' : 'Publier le témoignage'}
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-purple-600 animate-spin mb-4" />
          <p className="text-xs text-slate-500 font-medium tracking-widest uppercase">Chargement des témoignages...</p>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Section: Témoignages Reçus (En attente d'approbation) */}
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-white/5 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 bg-amber-500/10 text-amber-500 rounded-lg">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 className="text-md font-black uppercase tracking-wider text-slate-800 dark:text-white">
                    Témoignages reçus ({receivedTestimonials.length})
                  </h3>
                  <p className="text-[11px] text-slate-500">Témoignages soumis par les membres du site en attente de modération</p>
                </div>
              </div>
              <span className="px-3 py-1 bg-amber-100 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-widest rounded-full">
                À modérer
              </span>
            </div>

            {receivedTestimonials.length === 0 ? (
              <div className="py-10 text-center bg-white/40 dark:bg-black/10 rounded-2xl border border-dashed border-gray-200 dark:border-slate-800 flex flex-col items-center">
                <Check className="w-8 h-8 text-green-500 mb-2" />
                <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Aucun témoignage en attente d'approbation</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {receivedTestimonials.map((t) => (
                  <div key={t.id} className="bg-white dark:bg-slate-950/60 border border-amber-500/20 rounded-2xl p-6 relative flex flex-col justify-between hover:shadow-md transition-all duration-300">
                    <div className="mb-4 text-amber-500/20 dark:text-amber-400/20">
                      <Quote className="w-10 h-10" />
                    </div>

                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 italic mb-6 leading-relaxed flex-1">
                      "{t.comment}"
                    </p>

                    <div className="border-t border-gray-100 dark:border-white/5 pt-4 flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center shrink-0">
                          <User className="w-5 h-5 text-amber-600" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{t.name}</h4>
                          <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider truncate">{t.role}</p>
                        </div>
                      </div>

                      <div className="flex gap-2 justify-end pt-2 border-t border-slate-50 dark:border-white/5">
                        {confirmDeleteId === t.id ? (
                          <div className="flex items-center gap-1">
                            <span className="text-[10px] font-bold text-red-600 px-1">Rejeter ?</span>
                            <button 
                              onClick={() => handleDelete(t.id)}
                              className="px-2.5 py-1 bg-red-600 text-white rounded text-[10px] font-black uppercase tracking-wider"
                            >
                              Oui
                            </button>
                            <button 
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-white rounded text-[10px] font-black uppercase tracking-wider"
                            >
                              Non
                            </button>
                          </div>
                        ) : (
                          <>
                            <button
                              onClick={() => handleApprove(t.id, t.name)}
                              className="px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider flex items-center gap-1 transition-all cursor-pointer shadow-sm hover:shadow active:scale-95"
                            >
                              <Check className="w-3.5 h-3.5" /> Approver / Publier
                            </button>
                            <button
                              onClick={() => setConfirmDeleteId(t.id)}
                              className="p-1.5 text-red-500 hover:bg-red-500/10 rounded-lg transition-all"
                              title="Rejeter et supprimer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Témoignages Actifs */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-purple-600/10 text-purple-600 rounded-lg">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-md font-black uppercase tracking-wider text-slate-800 dark:text-white">
                  Témoignages Actifs ({activeTestimonials.length})
                </h3>
                <p className="text-[11px] text-slate-500">Témoignages visibles publiquement sur la page principale</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeTestimonials.map((t) => (
                <div key={t.id} className="bg-white/80 dark:bg-[#030712]/50 border border-gray-200/60 dark:border-white/10 rounded-2xl p-6 relative group flex flex-col justify-between hover:shadow-lg transition-all duration-300">
                  <div className="absolute top-4 right-4 flex gap-2 z-50">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleEdit(t);
                      }}
                      className="flex items-center gap-1.5 px-3 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all shadow-md cursor-pointer relative z-50 text-[10px] font-bold"
                      title="Modifier"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                      <span>Modifier</span>
                    </button>
                    {confirmDeleteId === t.id ? (
                      <div className="flex items-center gap-1 bg-white dark:bg-slate-800 px-2 py-1 border border-red-500/30 rounded-full shadow-md z-50 transition-all">
                        <span className="text-[9px] font-bold text-red-600 dark:text-red-400 px-1">Retirer ?</span>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(t.id);
                          }}
                          className="px-2 py-1 bg-red-600 text-white rounded-full hover:bg-red-700 text-[10px] font-bold transition-all"
                        >
                          Oui
                        </button>
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            setConfirmDeleteId(null);
                          }}
                          className="px-2 py-1 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white rounded-full hover:bg-slate-300 dark:hover:bg-slate-600 text-[10px] font-bold transition-all"
                        >
                          Non
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setConfirmDeleteId(t.id);
                        }}
                        className="flex items-center gap-1.5 px-3 py-2 bg-red-600 text-white rounded-full hover:bg-red-700 transition-all shadow-md cursor-pointer relative z-50 text-[10px] font-bold"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Supprimer</span>
                      </button>
                    )}
                  </div>

                  <div className="mb-4 text-purple-500/20 dark:text-purple-400/20">
                    <Quote className="w-10 h-10" />
                  </div>

                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 italic mb-6 leading-relaxed flex-1">
                    "{t.comment}"
                  </p>

                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-100 to-indigo-100 dark:from-purple-900/40 dark:to-indigo-900/40 flex items-center justify-center border border-purple-200/50 dark:border-purple-700/30 shrink-0">
                      <User className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{t.name}</h4>
                      {t.role && (
                        <p className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider truncate">{t.role}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {activeTestimonials.length === 0 && !isAdding && (
                <div className="col-span-full py-16 text-center bg-white/40 dark:bg-black/20 rounded-2xl border border-dashed border-gray-300 dark:border-slate-800 flex flex-col items-center">
                  <MessageSquare className="w-8 h-8 text-slate-300 mb-3" />
                  <p className="text-sm text-slate-400 font-medium">Aucun témoignage enregistré</p>
                  <button 
                    onClick={() => setIsAdding(true)}
                    className="mt-4 text-xs font-bold tracking-widest uppercase text-purple-600 hover:text-purple-700 cursor-pointer"
                  >
                    Ajouter un témoignage
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Floating Success Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-[9999] bg-green-600 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2 border border-green-500 hover:scale-105 transition-all text-xs font-bold uppercase tracking-wider">
          <Check className="w-4 h-4" />
          {toastMessage}
        </div>
      )}
    </div>
  );
}
