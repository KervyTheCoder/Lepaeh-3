import React, { useState, useEffect } from 'react';
import { 
  ImageIcon, 
  PlusCircle, 
  Trash2, 
  Sparkles, 
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc, orderBy } from 'firebase/firestore';
import { db } from '../../firebase';

interface GalleryItem {
  id: string;
  title: string;
  image: string;
  description: string;
  category: 'Événements' | 'Terrain' | 'Conférences';
  date: string;
  size: 'square' | 'horizontal' | 'vertical';
  createdAt?: any;
}

export default function AdminGalleryTab() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoadingGallery, setIsLoadingGallery] = useState(true);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [photoTitle, setPhotoTitle] = useState('');
  const [photoDescription, setPhotoDescription] = useState('');
  const [photoImage, setPhotoImage] = useState('');
  const [photoCategory, setPhotoCategory] = useState<'Événements' | 'Terrain' | 'Conférences'>('Événements');
  const [photoDate, setPhotoDate] = useState('');
  const [photoSize, setPhotoSize] = useState<'square' | 'horizontal' | 'vertical'>('square');

  const triggerToast = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  useEffect(() => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as GalleryItem[];
      setGallery(data);
      setIsLoadingGallery(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddPhoto = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photoTitle.trim() || !photoImage.trim()) {
      alert('Titre et Image requis.');
      return;
    }

    try {
      await addDoc(collection(db, 'gallery'), {
        title: photoTitle,
        description: photoDescription,
        image: photoImage,
        category: photoCategory,
        date: photoDate,
        size: photoSize,
        createdAt: new Date()
      });
      triggerToast(`Photo "${photoTitle}" ajoutée !`);
      setPhotoTitle('');
      setPhotoDescription('');
      setPhotoImage('');
      setPhotoDate('');
    } catch (error) {
      console.error(error);
      alert('Erreur lors de l\'ajout.');
    }
  };

  const handleDeletePhoto = async (id: string, title: string) => {
    try {
      await deleteDoc(doc(db, 'gallery', id));
      triggerToast(`Photo "${title}" supprimée.`);
      setConfirmDeleteId(null);
    } catch (error) {
      console.error(error);
      alert('Erreur lors de la suppression.');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn text-slate-800 dark:text-slate-200">
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-6 z-50 bg-[#E31837] text-white text-xs font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 border border-red-400/20"
          >
            <Sparkles size={16} className="text-amber-300" />
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-left border-b border-gray-100 dark:border-slate-800 pb-2">
        <h2 className="text-2xl font-black uppercase tracking-wider text-slate-900 dark:text-white font-serif">MUR DE LA GALERIE</h2>
        <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">Gérez l'exposition visuelle des impacts sur le terrain.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-6 shadow-xl">
          <form onSubmit={handleAddPhoto} className="space-y-4 text-left">
            <div>
              <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">Titre de la capture</label>
              <input
                type="text"
                required
                placeholder="Ex: Sommet de l'Innovation"
                value={photoTitle}
                onChange={(e) => setPhotoTitle(e.target.value)}
                className="w-full text-xs px-4 py-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">Catégorie</label>
                <select
                  value={photoCategory}
                  onChange={(e) => setPhotoCategory(e.target.value as any)}
                  className="w-full text-xs p-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl text-slate-900 dark:text-white"
                >
                  <option value="Événements">Événements</option>
                  <option value="Terrain">Terrain</option>
                  <option value="Conférences">Conférences</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">Date</label>
                <input
                  type="text"
                  placeholder="Ex: 12 Juin 2026"
                  value={photoDate}
                  onChange={(e) => setPhotoDate(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl outline-none text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">Taille Grille</label>
              <select
                value={photoSize}
                onChange={(e) => setPhotoSize(e.target.value as any)}
                className="w-full text-xs p-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl text-slate-900 dark:text-white"
              >
                <option value="square">Carré 1x1</option>
                <option value="horizontal">Horizontal 2x1</option>
                <option value="vertical">Vertical 1x2</option>
              </select>
            </div>

            <div>
              <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">URL Image</label>
              <input
                type="url"
                required
                value={photoImage}
                onChange={(e) => setPhotoImage(e.target.value)}
                className="w-full text-xs px-4 py-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.02] transition-all shadow-md cursor-pointer"
            >
              <PlusCircle size={15} />
              Publier l'Image
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <ImageIcon size={16} className="text-[#00209F]" />
            <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-wider">Aperçu Galerie ({gallery.length})</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
            {isLoadingGallery ? (
              <div className="flex flex-col items-center py-20 col-span-2">
                <Loader2 className="w-8 h-8 text-[#00209F] animate-spin mb-4" />
                <p className="text-[10px] text-slate-400 font-black">Chargement...</p>
              </div>
            ) : (
              gallery.map((item) => (
                <div key={item.id} className="p-3 bg-white/80 dark:bg-slate-900/60 border border-gray-200/60 dark:border-slate-800/60 rounded-2xl flex flex-col gap-3 shadow-sm group">
                  <div className="h-28 rounded-xl overflow-hidden bg-black/5">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
                  </div>
                  <div className="flex justify-between items-center px-1">
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{item.title}</h4>
                    <button onClick={() => handleDeletePhoto(item.id, item.title)} className="text-red-500 hover:bg-red-500/10 p-1.5 rounded-lg">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
