import React, { useState, useEffect } from 'react';
import { Megaphone, Users, MessageSquare, Send, Calendar, Share2, FileText, PlusCircle, Trash2, Sparkles, Loader2, Newspaper } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { createNotification } from '../../services/notificationService';

interface ArticleItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
  size: 'large' | 'medium' | 'small';
  isNew: boolean;
  tags: string[];
  createdAt: any;
}

const PRESET_ART_MOCK = [
  { title: "Transformation numérique dans le Grand Nord", category: "Projets", readTime: "4 min", url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop" },
  { title: "Gouvernance Territoriale et Inclusion Publique", category: "Éditorial", readTime: "8 min", url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop" },
  { title: "Évaluation finale : Boursiers promotion 2025-2026", category: "Impact", readTime: "6 min", url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop" }
];

export default function CommunicationDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'articles'>('overview');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // --- ARTICLES STATE & FIRESTORE ---
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [isLoadingArticles, setIsLoadingArticles] = useState(true);
  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);

  const [artTitle, setArtTitle] = useState('');
  const [artExcerpt, setArtExcerpt] = useState('');
  const [artContent, setArtContent] = useState('');
  const [artAuthor, setArtAuthor] = useState('');
  const [artImage, setArtImage] = useState('');
  const [artCategory, setArtCategory] = useState('Éditorial');
  const [artReadTime, setArtReadTime] = useState('5 min');
  const [artSize, setArtSize] = useState<'large' | 'medium' | 'small'>('medium');
  const [artIsNew, setArtIsNew] = useState(true);
  const [artTagsString, setArtTagsString] = useState('Éducation, Innovation');

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  useEffect(() => {
    const q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().createdAt?.toDate ? 
          doc.data().createdAt.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 
          new Date().toLocaleDateString('fr-FR')
      })) as ArticleItem[];
      setArticles(data);
      setIsLoadingArticles(false);
    }, (error) => {
      console.error("Error fetching articles:", error);
      setIsLoadingArticles(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artTitle.trim() || !artContent.trim()) {
      alert('Veuillez remplir les champs obligatoires.');
      return;
    }

    try {
      const tagsParsed = artTagsString.split(',').map(t => t.trim()).filter(t => t.length > 0);
      const newArticle = {
        title: artTitle,
        excerpt: artExcerpt || "Résumé de l'article abordant l'avenir éducatif haïtien.",
        content: artContent,
        author: artAuthor || "Direction de la Communication LEPAEH",
        image: artImage || "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
        category: artCategory,
        readTime: artReadTime,
        size: artSize,
        isNew: artIsNew,
        tags: tagsParsed.length > 0 ? tagsParsed : [artCategory],
        createdAt: new Date()
      };

      const docRef = await addDoc(collection(db, 'articles'), newArticle);
      await createNotification({
        title: `Nouvel article : ${artTitle}`,
        description: artExcerpt || `Un nouvel article vient d'être publié par la Communication.`,
        category: 'articles',
        targetId: docRef.id
      });

      triggerToast(`L'article "${artTitle}" a été publié avec succès !`);
      setArtTitle(''); setArtExcerpt(''); setArtContent(''); setArtAuthor(''); setArtImage('');
    } catch (error) {
      console.error("Error adding article:", error);
      alert("Erreur lors de la publication.");
    }
  };

  const handleDeleteArticle = async (id: string, title: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
      triggerToast(`L'article "${title}" a été supprimé.`);
      setConfirmDeleteArticleId(null);
    } catch (error) {
      console.error("Error deleting article:", error);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 right-6 z-50 bg-[#E31837] text-white text-[10px] font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3"
          >
            <Sparkles size={16} className="text-amber-300 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-1 rounded-md bg-indigo-505/10 text-indigo-600 dark:text-indigo-400 text-[10px] font-black uppercase tracking-wider">
              Médias & Publics
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight">
            Direction de la <span className="text-[#E31837]">Communication</span>
          </h2>
          <p className="text-sm font-light text-slate-500 dark:text-gray-400 mt-1">
            Gestion de l'image externe, rédactions d'articles officiels, campagnes digitales et relations presse.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-slate-100/80 dark:bg-slate-900/40 p-1.5 rounded-2xl border border-gray-200/40 dark:border-slate-800/60 w-fit shrink-0">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'overview'
                ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <Users size={14} />
            Vue d'ensemble
          </button>
          <button
            onClick={() => setActiveTab('articles')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'articles'
                ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-md'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
            }`}
          >
            <FileText size={14} />
            Publier des Articles
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'overview' ? (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8"
          >
            {/* Campaign Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm text-left">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Canaux Réseaux</p>
                <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">14.8k abonnés</p>
                <div className="flex gap-2 mt-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" /> <span className="text-[10px] text-slate-400 font-mono">LinkedIn, FB, IG</span>
                </div>
              </div>

              <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm text-left">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Newsletter Union</p>
                <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">3,250 Abonnés</p>
                <div className="flex gap-2 mt-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> <span className="text-[10px] text-slate-400 font-mono">92% d'ouverture</span>
                </div>
              </div>

              <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm text-left">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Couverture Presse</p>
                <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">12 Articles</p>
                <div className="flex gap-2 mt-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> <span className="text-[10px] text-slate-400 font-mono">National & Local</span>
                </div>
              </div>

              <div className="p-6 rounded-[2rem] bg-white/60 dark:bg-black/20 border border-gray-100 dark:border-white/10 shadow-sm text-left">
                <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">Campagnes Actives</p>
                <p className="text-xl font-bold mt-1 text-slate-800 dark:text-white">3 en cours</p>
                <div className="flex gap-2 mt-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E31837]" /> <span className="text-[10px] text-slate-400 font-mono">Admissions 2026</span>
                </div>
              </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] backdrop-blur-3xl border border-gray-200/60 dark:border-white/10 shadow-sm space-y-4 text-left">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-[#E31837]" />
                  Communiqués de Presse & Brèves
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[10px] font-mono text-slate-400">Dernière modification : Il y a 2h</span>
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-600 text-[9px] font-bold uppercase">Brouillon</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Lancement de la plateforme éducative numérique interactive</p>
                    <p className="text-xs font-light text-slate-500 dark:text-slate-400">Présentation des bourses technologiques et d'accompagnement de fin d’études.</p>
                  </div>
                  <div className="p-4 rounded-xl bg-white/80 dark:bg-black/20 border border-slate-100 dark:border-white/5 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[10px] font-mono text-slate-400">Publié le 12 Juin</span>
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-bold uppercase">En ligne</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800 dark:text-white">Bilan de l'impact humanitaire à Cap-Haïtien</p>
                    <p className="text-xs font-light text-slate-500 dark:text-slate-400">Plus de 500 familles ont bénéficié de nos paniers de soins primaires complexes.</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-[2rem] bg-white/40 dark:bg-[#0c101d] border border-gray-100 dark:border-white/10 space-y-4 text-left">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#00209F]" />
                  Planning Éditorial
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E31837] mt-1.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white">Lundi 10h : Post Linkedin</p>
                      <p className="text-[10px] text-slate-400 font-light mt-0.5">Mise en avant de nos donateurs stratégiques.</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00209F] mt-1.5 shrink-0" />
                    <div>
                      <p className="font-semibold text-slate-800 dark:text-white">Mercredi 14h : Tribune presse</p>
                      <p className="text-[10px] text-slate-400 font-light mt-0.5">Envoi des invitations aux journalistes haïtiens.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="articles"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-8 text-left"
          >
            {/* Editor Form */}
            <div className="bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-8 shadow-xl max-w-5xl mx-auto">
              <form onSubmit={handleAddArticle} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Titre</label>
                    <input
                      type="text"
                      required
                      value={artTitle}
                      onChange={(e) => setArtTitle(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Auteur</label>
                    <input
                      type="text"
                      value={artAuthor}
                      onChange={(e) => setArtAuthor(e.target.value)}
                      className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Contenu</label>
                  <div className="bg-white dark:bg-black/20 rounded-xl overflow-hidden border border-gray-200 dark:border-slate-800">
                    <ReactQuill 
                      theme="snow"
                      value={artContent}
                      onChange={setArtContent}
                      className="min-h-[300px] mb-12 dark:text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl text-xs font-bold uppercase tracking-widest shadow-md"
                >
                  <PlusCircle size={15} />
                  Publier l'Article
                </button>
              </form>
            </div>

            {/* List */}
            <div className="max-w-5xl mx-auto space-y-4">
              <h3 className="text-sm font-black uppercase tracking-wider">Articles publiés ({articles.length})</h3>
              <div className="space-y-3">
                {isLoadingArticles ? (
                  <div className="flex items-center justify-center py-10"><Loader2 className="animate-spin" /></div>
                ) : articles.map(art => (
                  <div key={art.id} className="p-4 bg-white/40 dark:bg-black/20 border border-gray-200/50 dark:border-white/10 rounded-2xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                        <img src={art.image} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="text-xs font-black truncate">{art.title}</h4>
                        <p className="text-[10px] text-slate-400">{art.date} • {art.author}</p>
                      </div>
                    </div>
                    <button onClick={() => handleDeleteArticle(art.id, art.title)} className="p-2 text-red-500 hover:bg-red-50 rounded-lg">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

