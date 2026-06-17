import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Newspaper, 
  Megaphone, 
  PlusCircle, 
  Trash2, 
  Sparkles, 
  Calendar, 
  Layers, 
  ExternalLink,
  Tag,
  Clock,
  Briefcase,
  AlertCircle,
  Download,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, addDoc, deleteDoc, doc } from 'firebase/firestore';
import { createNotification } from '../../services/notificationService';

// Interfaces for Media Items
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

interface PressItem {
  id: string;
  mediaName: string;
  mediaType: string;
  title: string;
  date?: string;
  description: string;
  url: string;
  logoUrl?: string;
  createdAt: any;
}

interface AnnouncementItem {
  id: string;
  refCode: string;
  category: string;
  subject: string;
  statusLabel: string;
  priority: 'low' | 'medium' | 'high';
  tagColor: string;
  pdfUrl?: string;
  pdfName?: string;
  createdAt: any;
}

export default function AdminMediaTab() {
  const [subTab, setSubTab] = useState<'articles' | 'press' | 'announcements'>('articles');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [confirmDeleteArticleId, setConfirmDeleteArticleId] = useState<string | null>(null);
  const [confirmDeletePressId, setConfirmDeletePressId] = useState<string | null>(null);
  const [confirmDeleteAnnouncementId, setConfirmDeleteAnnouncementId] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // --- 1. ARTICLES STATE & FIRESTORE ---
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [isLoadingArticles, setIsLoadingArticles] = useState(true);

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

  // Fetch articles from Firestore in real-time
  useEffect(() => {
    const q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Map date if it's a Firestore timestamp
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
    if (!artTitle.trim()) {
      alert('Veuillez entrer un titre.');
      return;
    }
    if (!artContent.trim()) {
      alert('Veuillez rédiger le contenu de l\'article.');
      return;
    }

    try {
      const tagsParsed = artTagsString
        .split(',')
        .map(t => t.trim())
        .filter(t => t.length > 0);

      const newArticle = {
        title: artTitle,
        excerpt: artExcerpt || "Résumé de l'article abordant l'avenir éducatif haïtien.",
        content: artContent,
        author: artAuthor || "Rédaction LEPAEH",
        image: artImage || "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop",
        category: artCategory,
        readTime: artReadTime,
        size: artSize,
        isNew: artIsNew,
        tags: tagsParsed.length > 0 ? tagsParsed : [artCategory],
        createdAt: new Date()
      };

      const docRef = await addDoc(collection(db, 'articles'), newArticle);
      
      // Create notification
      await createNotification({
        title: `Nouvel article : ${artTitle}`,
        description: artExcerpt || `Un nouvel article vient d'être publié dans la catégorie ${artCategory}.`,
        category: 'articles',
        targetId: docRef.id
      });

      triggerToast(`L'article "${artTitle}" a été publié avec succès !`);

      // Reset Form
      setArtTitle('');
      setArtExcerpt('');
      setArtContent('');
      setArtAuthor('');
      setArtImage('');
      setArtCategory('Éditorial');
      setArtReadTime('5 min');
      setArtSize('medium');
      setArtIsNew(true);
      setArtTagsString('Éducation, Innovation');
    } catch (error) {
      console.error("Error adding article:", error);
      alert("Erreur lors de la publication de l'article.");
    }
  };

  const handleDeleteArticle = async (id: string, title: string) => {
    try {
      await deleteDoc(doc(db, 'articles', id));
      triggerToast(`L'article "${title}" a été supprimé.`);
      setConfirmDeleteArticleId(null);
    } catch (error) {
      console.error("Error deleting article:", error);
      alert("Erreur lors de la suppression.");
    }
  };


  // --- 2. PRESS STATE & FIRESTORE ---
  const [pressEntries, setPressEntries] = useState<PressItem[]>([]);
  const [isLoadingPress, setIsLoadingPress] = useState(true);

  const [pressMedia, setPressMedia] = useState('');
  const [pressType, setPressType] = useState('Presse Écrite');
  const [pressTitle, setPressTitle] = useState('');
  const [pressDesc, setPressDesc] = useState('');
  const [pressLink, setPressLink] = useState('');
  const [pressLogo, setPressLogo] = useState('');

  // Fetch press coverage from Firestore in real-time
  useEffect(() => {
    const q = query(collection(db, 'lepaeh_in_the_media'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as PressItem[];
      setPressEntries(data);
      setIsLoadingPress(false);
    }, (error) => {
      console.error("Error fetching media entries:", error);
      setIsLoadingPress(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddPress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pressTitle.trim() || !pressMedia.trim()) {
      alert('Veuillez spécifier le titre et le nom du média.');
      return;
    }

    try {
      const newPress = {
        mediaName: pressMedia,
        mediaType: pressType,
        title: pressTitle,
        description: pressDesc || "Sujet abordant les travaux de transition sociale et institutionnelle portés par nos équipes.",
        url: pressLink || "#",
        logoUrl: pressLogo || "",
        createdAt: new Date()
      };

      await addDoc(collection(db, 'lepaeh_in_the_media'), newPress);
      triggerToast(`La parution de "${pressMedia}" a été ajoutée avec succès !`);

      // Reset Form
      setPressMedia('');
      setPressTitle('');
      setPressDesc('');
      setPressLink('');
      setPressLogo('');
    } catch (error) {
      console.error("Error adding media entry:", error);
      alert("Erreur lors de l'ajout à Firestore.");
    }
  };

  const handleDeletePress = async (id: string, title: string) => {
    try {
      await deleteDoc(doc(db, 'lepaeh_in_the_media', id));
      triggerToast(`Parution retirée.`);
      setConfirmDeletePressId(null);
    } catch (error) {
      console.error("Error deleting media entry:", error);
      alert("Erreur lors de la suppression.");
    }
  };


  // --- 3. ANNOUNCEMENTS STATE & FIRESTORE ---
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [isLoadingAnnouncements, setIsLoadingAnnouncements] = useState(true);

  const [annRef, setAnnRef] = useState('');
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState('Administration');
  const [annStatus, setAnnStatus] = useState('Information');
  const [annPriority, setAnnPriority] = useState<'low' | 'medium' | 'high'>('low');
  const [annPdfUrl, setAnnPdfUrl] = useState('');
  const [annPdfName, setAnnPdfName] = useState('');
  const [isPdfUploading, setIsPdfUploading] = useState(false);
  const [isDraggingPdf, setIsDraggingPdf] = useState(false);

  // Fetch announcements from Firestore in real-time
  useEffect(() => {
    const q = query(collection(db, 'official_announcements'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as AnnouncementItem[];
      setAnnouncements(data);
      setIsLoadingAnnouncements(false);
    }, (error) => {
      console.error("Error fetching announcements:", error);
      setIsLoadingAnnouncements(false);
    });
    return () => unsubscribe();
  }, []);

  const handlePdfFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processPdfFile(file);
    }
  };

  const processPdfFile = (file: File) => {
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      alert('Veuillez sélectionner un fichier PDF valide.');
      return;
    }
    // Limit to 2.5MB for safety
    if (file.size > 2.5 * 1024 * 1024) {
      alert('Le fichier est trop volumineux (max 2.5 Mo pour la sauvegarde en cache local).');
      return;
    }

    setIsPdfUploading(true);
    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64 = uploadEvent.target?.result as string;
      setAnnPdfUrl(base64);
      setAnnPdfName(file.name);
      setIsPdfUploading(false);
      triggerToast(`Fichier PDF "${file.name}" attaché avec succès !`);
    };
    reader.onerror = () => {
      alert('Erreur lors de la lecture du fichier.');
      setIsPdfUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleAddAnnouncement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim()) {
      alert('Veuillez renseigner un titre pour l\'annonce.');
      return;
    }

    const computedRef = annRef.trim() || `${annCategory.slice(0, 3).toUpperCase()}-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    
    let tagColor = 'bg-blue-500';
    if (annPriority === 'high' || annStatus === 'Urgent') {
      tagColor = 'bg-[#E31837]';
    } else if (annPriority === 'medium' || annStatus === 'Echéance') {
      tagColor = 'bg-amber-500';
    }

    try {
      const newAnn = {
        refCode: computedRef,
        subject: annTitle,
        category: annCategory,
        statusLabel: annStatus,
        priority: annPriority,
        tagColor: tagColor,
        pdfUrl: annPdfUrl || "",
        pdfName: annPdfName || "",
        createdAt: new Date()
      };

      const docRef = await addDoc(collection(db, 'official_announcements'), newAnn);
      
      // Create notification
      await createNotification({
        title: `Annonce officielle : ${computedRef}`,
        description: annTitle,
        category: 'annonces officielles',
        targetId: docRef.id
      });

      triggerToast(`L'annonce officielle "${computedRef}" a été créée !`);

      // Reset Form
      setAnnRef('');
      setAnnTitle('');
      setAnnCategory('Administration');
      setAnnStatus('Information');
      setAnnPriority('low');
      setAnnPdfUrl('');
      setAnnPdfName('');
    } catch (error) {
      console.error("Error adding announcement:", error);
      alert("Erreur lors de la création de l'annonce.");
    }
  };

  const handleDeleteAnnouncement = async (id: string, refCode: string) => {
    try {
      await deleteDoc(doc(db, 'official_announcements', id));
      triggerToast(`Annonce administrative supprimée.`);
      setConfirmDeleteAnnouncementId(null);
    } catch (error) {
      console.error("Error deleting announcement:", error);
      alert("Erreur lors de la suppression.");
    }
  };

  // Pre-sets
  const PRESET_ART_MOCK = [
    { title: "Transformation numérique dans le Grand Nord", category: "Projets", readTime: "4 min", url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop" },
    { title: "Gouvernance Territoriale et Inclusion Publique", category: "Éditorial", readTime: "8 min", url: "https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=800&auto=format&fit=crop" },
    { title: "Évaluation finale : Boursiers promotion 2025-2026", category: "Impact", readTime: "6 min", url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=800&auto=format&fit=crop" }
  ];

  return (
    <div className="space-y-8 animate-fadeIn text-slate-800 dark:text-slate-200">
      
      {/* Toast Alert message display */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 bg-[#E31837] text-white text-xs font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 border border-red-400/20"
          >
            <Sparkles size={16} className="text-amber-300 animate-spin" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-[#f8fafc] dark:bg-[#090d1a] border-b border-gray-100 dark:border-slate-800 pb-2">
        <div className="text-left">
          <h2 className="text-2xl font-black uppercase tracking-wider text-slate-900 dark:text-white font-serif">REGISTRE DES MÉDIAS</h2>
          <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">
            Gérez tout le contenu rédactionnel, la revue de presse média et les annonces administratives officielles.
          </p>
        </div>

        {/* Local Sub-Tab Switcher */}
        <div className="flex bg-slate-100/80 dark:bg-slate-900/40 p-1.5 rounded-2xl border border-gray-200/40 dark:border-slate-800/60 w-fit shrink-0 self-start sm:self-center">
          <button
            onClick={() => setSubTab('articles')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
              subTab === 'articles'
                ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText size={13} />
            Articles ({articles.length})
          </button>
          
          <button
            onClick={() => setSubTab('press')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
              subTab === 'press'
                ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Newspaper size={13} />
            Lepaeh dans les Médias ({pressEntries.length})
          </button>

          <button
            onClick={() => setSubTab('announcements')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all duration-300 ${
              subTab === 'announcements'
                ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Megaphone size={13} />
            Annonces Officiel ({announcements.length})
          </button>
        </div>
      </div>

      {subTab === 'articles' && (
        <div className="space-y-12">
          
          {/* Create Article Form */}
          <div className="bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-8 shadow-xl max-w-6xl mx-auto">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div className="p-2 rounded-xl bg-blue-500/10 text-[#00209F] dark:text-blue-400">
                <PlusCircle size={20} />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-wider">Créer un Article</h3>
                <p className="text-[10px] text-slate-400">Rédigez et publiez une nouvelle analyse de fond.</p>
              </div>
            </div>

            <form onSubmit={handleAddArticle} className="space-y-4 text-left">
              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Titre de l'article</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: L'éducation, levier fondamental de la reconstruction..."
                  value={artTitle}
                  onChange={(e) => setArtTitle(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Résumé / Extrait (Excerpt)</label>
                <textarea
                  placeholder="Expliquez en 2 phrases l'essentiel de cet article..."
                  value={artExcerpt}
                  onChange={(e) => setArtExcerpt(e.target.value)}
                  rows={2}
                  className="w-full text-xs px-4 py-2.5 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Auteur de l'article</label>
                <input
                  type="text"
                  placeholder="Ex: Jean Dupont ou Rédaction LEPAEH"
                  value={artAuthor}
                  onChange={(e) => setArtAuthor(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Contenu de l'article (Éditeur Riche)</label>
                <div className="bg-white dark:bg-black/20 rounded-xl overflow-hidden border border-gray-200 dark:border-slate-800 transition-all focus-within:border-[#00209F]">
                  <ReactQuill 
                    theme="snow"
                    value={artContent}
                    onChange={setArtContent}
                    placeholder="Rédigez votre article ici..."
                    className="min-h-[400px] mb-12 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Catégorie</label>
                  <select
                    value={artCategory}
                    onChange={(e) => {
                      setArtCategory(e.target.value);
                      if (artTagsString.includes('Éducation') || artTagsString === '') {
                        setArtTagsString(`${e.target.value}, Éducation`);
                      }
                    }}
                    className="w-full text-xs p-3 bg-white/85 dark:bg-black/35 border border-gray-250 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white"
                  >
                    <option value="Éditorial">Éditorial</option>
                    <option value="Projets">Projets</option>
                    <option value="Pédagogie">Pédagogie</option>
                    <option value="Impact">Impact</option>
                    <option value="Recherche">Recherche</option>
                  </select>
                </div>

                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Mots-clés (Tag séparé par ",")</label>
                  <input
                    type="text"
                    placeholder="Éducation, Souveraineté"
                    value={artTagsString}
                    onChange={(e) => setArtTagsString(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-250 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Lecture</label>
                  <input
                    type="text"
                    value={artReadTime}
                    onChange={(e) => setArtReadTime(e.target.value)}
                    placeholder="E.g. 5 min"
                    className="w-full text-xs px-3 py-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl text-center text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Taille Grille</label>
                  <select
                    value={artSize}
                    onChange={(e) => setArtSize(e.target.value as any)}
                    className="w-full text-xs p-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="large">Spacieuse</option>
                    <option value="medium">Moyenne</option>
                    <option value="small">Petite</option>
                  </select>
                </div>
                <div className="flex flex-col justify-center items-center">
                  <label className="text-[9px] font-black uppercase tracking-wider text-[#E31837] mb-1">Tag Nouveau</label>
                  <input
                    type="checkbox"
                    checked={artIsNew}
                    onChange={(e) => setArtIsNew(e.target.checked)}
                    className="w-5 h-5 accent-[#E31837] outline-none cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Adresse de l'image (URL)</label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={artImage}
                  onChange={(e) => setArtImage(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-205 dark:border-slate-800 rounded-xl outline-none text-slate-900 dark:text-white"
                />

                {/* Templates pre-selection */}
                <div className="mt-2.5">
                  <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest block mb-1.5">Ou modèles rapides de rédaction :</span>
                  <div className="flex flex-col gap-1.5">
                    {PRESET_ART_MOCK.map((m, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => {
                          setArtTitle(m.title);
                          setArtCategory(m.category);
                          setArtReadTime(m.readTime);
                          setArtImage(m.url);
                        }}
                        className="text-left text-[9px] px-3 py-1.5 rounded-lg bg-slate-100/70 dark:bg-slate-900/60 text-slate-650 dark:text-slate-350 border border-transparent hover:border-[#00209F] transition-all truncate"
                      >
                        <span className="font-extrabold text-[#E31837] mr-1.5">[{m.category}]</span> {m.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {artImage && (
                <div className="h-24 rounded-xl border border-gray-100 dark:border-slate-800 flex items-center justify-center p-1 bg-slate-50 dark:bg-black/30 overflow-hidden">
                  <img src={artImage} alt="Aperçu article" className="max-h-full max-w-full object-cover rounded-md" referrerPolicy="no-referrer" />
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md cursor-pointer mt-4"
              >
                <PlusCircle size={15} />
                Publier l'Article
              </button>
            </form>
          </div>

          {/* List existing articles */}
          <div className="space-y-4 text-left max-w-6xl mx-auto w-full">
            <div className="flex items-center gap-2">
              <Layers size={16} className="text-[#00209F] dark:text-blue-400" />
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">Registre des Articles ({articles.length})</h3>
            </div>

            <div className="space-y-3 max-h-[1000px] overflow-y-auto pr-1">
              {isLoadingArticles ? (
                <div className="flex flex-col items-center justify-center py-20 col-span-full">
                  <Loader2 className="w-8 h-8 text-[#00209F] animate-spin mb-4" />
                  <p className="text-[10px] text-slate-400 uppercase font-black">Chargement des parutions...</p>
                </div>
              ) : articles.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-10 bg-white/50 dark:bg-slate-950/20 rounded-3xl border border-dashed border-gray-200">Aucun article enregistré dans Firestore.</p>
              ) : (
                articles.map((art) => (
                  <div
                    key={art.id}
                    className="p-4 bg-white/85 dark:bg-slate-900/60 border border-gray-200/50 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-4 shadow-sm hover:border-[#00209F]/30 dark:hover:border-white/20 transition-all group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-14 h-14 rounded-lg bg-slate-100 dark:bg-black/40 overflow-hidden flex items-center justify-center border border-gray-100 shrink-0">
                        <img src={art.image} alt={art.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300">
                            {art.category}
                          </span>
                          {art.isNew && (
                            <span className="text-[8px] font-black uppercase px-2 py-0.5 rounded-full bg-[#E31837]/10 text-[#E31837]">
                              Nouveau
                            </span>
                          )}
                          <span className="text-[8px] font-mono text-slate-400 dark:text-slate-500">
                            {art.date} • {art.readTime}
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-slate-900 dark:text-white truncate mt-1 leading-snug group-hover:text-[#00209F] dark:group-hover:text-blue-400 transition-colors">
                          {art.title}
                        </h4>
                        <p className="text-[10px] text-slate-450 dark:text-slate-400 truncate leading-relaxed mt-0.5 font-light">
                          {art.excerpt}
                        </p>
                      </div>
                    </div>

                    {confirmDeleteArticleId === art.id ? (
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleDeleteArticle(art.id, art.title)}
                          className="bg-red-600 text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-red-700 hover:scale-105 transition-all"
                        >
                          Oui
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteArticleId(null)}
                          className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-slate-300 transition-all"
                        >
                          Non
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteArticleId(art.id)}
                        className="p-2.5 rounded-xl text-red-500 dark:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-505/20 transition-all cursor-pointer shrink-0 hover:scale-110 active:scale-95"
                        title="Supprimer l'article"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {subTab === 'press' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Create Press Entry Form */}
          <div className="lg:col-span-5 bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                <Newspaper size={20} />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-wider">Publication Presse</h3>
                <p className="text-[10px] text-slate-400">Ajoutez une mention de la LEPAEH écrite, audio ou télévisée.</p>
              </div>
            </div>

            <form onSubmit={handleAddPress} className="space-y-4 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Nom du Média</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Le Nouvelliste"
                    value={pressMedia}
                    onChange={(e) => setPressMedia(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Type de Média</label>
                  <select
                    value={pressType}
                    onChange={(e) => setPressType(e.target.value)}
                    className="w-full text-xs p-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="Presse Écrite">Presse Écrite</option>
                    <option value="Télévision">Télévision</option>
                    <option value="Radio">Radio</option>
                    <option value="Média en ligne">Média en ligne</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Titre de l'édit public</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Entretiens avec le comité de la transition académique..."
                  value={pressTitle}
                  onChange={(e) => setPressTitle(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Description / Citation clé</label>
                <textarea
                  placeholder="Expliquez brièvement l'objet de l'émission ou l'article..."
                  value={pressDesc}
                  onChange={(e) => setPressDesc(e.target.value)}
                  rows={3}
                  className="w-full text-xs px-4 py-2 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Adresse Lien (URL)</label>
                  <input
                    type="text"
                    value={pressLink}
                    onChange={(e) => setPressLink(e.target.value)}
                    placeholder="https://..."
                    className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Icône / Logo Média (URL)</label>
                  <input
                    type="url"
                    value={pressLogo}
                    onChange={(e) => setPressLogo(e.target.value)}
                    placeholder="Facultatif"
                    className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              {pressLogo && (
                <div className="px-3 py-2 bg-slate-50 dark:bg-black/40 rounded-xl flex items-center justify-center gap-2 max-h-16 overflow-hidden">
                  <span className="text-[8px] font-black text-slate-400 uppercase">Aperçu :</span>
                  <img src={pressLogo} alt="Média" className="max-h-12 w-auto object-contain" referrerPolicy="no-referrer" />
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md cursor-pointer mt-4"
              >
                <PlusCircle size={15} />
                Ajouter à la revue de presse
              </button>
            </form>
          </div>

          {/* List Press Items */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="flex items-center gap-2">
              <Newspaper size={16} className="text-[#00209F] dark:text-blue-400" />
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">Revue de Presse ({pressEntries.length})</h3>
            </div>

            <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
              {isLoadingPress ? (
                <div className="flex flex-col items-center justify-center py-20 col-span-full">
                  <Loader2 className="w-8 h-8 text-[#00209F] animate-spin mb-4" />
                  <p className="text-[10px] text-slate-400 uppercase font-black">Chargement des parutions...</p>
                </div>
              ) : pressEntries.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-10 bg-white/50 dark:bg-slate-950/20 rounded-3xl border border-dashed border-gray-200">Aucune mention de presse enregistrée dans Firestore.</p>
              ) : (
                pressEntries.map((item) => (
                  <div
                    key={item.id}
                    className="p-4 bg-white/85 dark:bg-slate-900/60 border border-gray-200/50 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-4 shadow-sm group hover:border-[#E31837]/30 transition-all text-left"
                  >
                    <div className="min-w-0 flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-black/30 flex items-center justify-center text-[#E31837] font-black uppercase shrink-0 border border-gray-100 dark:border-slate-800">
                        {item.logoUrl ? <img src={item.logoUrl} alt={item.mediaName} className="w-full h-full object-cover rounded-full" /> : (item.mediaName?.charAt(0) || "?")}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[8px] font-black uppercase tracking-wider bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-300 px-2 py-0.5 rounded-full">
                            {item.mediaType}
                          </span>
                          <span className="text-[9px] font-bold text-slate-900 dark:text-white">{item.mediaName}</span>
                          <span className="text-[8px] font-mono text-slate-400">
                            {item.createdAt?.toDate ? item.createdAt.toDate().toLocaleDateString('fr-FR') : 'Date inconnue'}
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-slate-900 dark:text-white truncate mt-1">
                          {item.title}
                        </h4>
                        <p className="text-[10px] text-slate-500 dark:text-gray-400 line-clamp-2 leading-relaxed mt-0.5">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {item.url && item.url !== '#' && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-xl text-blue-500 hover:bg-blue-500/10"
                          title="Ouvrir le lien"
                        >
                          <ExternalLink size={14} />
                        </a>
                      )}
                      {confirmDeletePressId === item.id ? (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleDeletePress(item.id, item.title)}
                            className="bg-red-600 text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-red-700 transition"
                          >
                            Oui
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeletePressId(null)}
                            className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-slate-300 transition"
                          >
                            Non
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeletePressId(item.id)}
                          className="p-2.5 rounded-xl text-red-500 dark:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-505/20 transition-all cursor-pointer hover:scale-110 active:scale-95"
                          title="Retirer la parution"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {subTab === 'announcements' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Create Announcement Form */}
          <div className="lg:col-span-5 bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-6 shadow-xl">
            <div className="flex items-center gap-3 mb-6 border-b border-gray-100 dark:border-slate-800 pb-4">
              <div className="p-2 rounded-xl bg-red-500/10 text-[#E31837]">
                <Megaphone size={20} />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-wider">Créer une Annonce</h3>
                <p className="text-[10px] text-slate-400">Publiez une déclaration ou notification administrative.</p>
              </div>
            </div>

            <form onSubmit={handleAddAnnouncement} className="space-y-4 text-left">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Réf / Code Annonce</label>
                  <input
                    type="text"
                    placeholder="Ex: ADM-2026-002"
                    value={annRef}
                    onChange={(e) => setAnnRef(e.target.value)}
                    className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:border-[#00209F] outline-none text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Catégorie</label>
                  <select
                    value={annCategory}
                    onChange={(e) => setAnnCategory(e.target.value)}
                    className="w-full text-xs p-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="Administration">Administration</option>
                    <option value="Sécurité">Sécurité</option>
                    <option value="Programmes">Programmes</option>
                    <option value="Partenariats">Partenariats</option>
                    <option value="Communication">Communication</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Sujet de l'annonce</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Clôture des inscriptions ou Suspension de cours..."
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl focus:outline-none text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Libellé Statut</label>
                  <select
                    value={annStatus}
                    onChange={(e) => setAnnStatus(e.target.value)}
                    className="w-full text-xs p-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="Information">Information</option>
                    <option value="Urgent">Urgent</option>
                    <option value="Echéance">Échéance</option>
                  </select>
                </div>
                <div>
                  <label className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-1">Priorité administrative</label>
                  <select
                    value={annPriority}
                    onChange={(e) => setAnnPriority(e.target.value as any)}
                    className="w-full text-xs p-3 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-white"
                  >
                    <option value="low">Faible / Standard</option>
                    <option value="medium">Modérée</option>
                    <option value="high">Critique / Immédiate</option>
                  </select>
                </div>
              </div>

              {/* Portion pour Uploader le PDF officiel de l'annonce */}
              <div className="space-y-2 border-t border-dashed border-gray-200 dark:border-slate-800/80 pt-4">
                <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                  DOCUMENT PDF DE L'ANNONCE
                </label>

                {/* Drag and Drop Zone */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingPdf(true);
                  }}
                  onDragLeave={() => setIsDraggingPdf(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingPdf(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) {
                      processPdfFile(file);
                    }
                  }}
                  className={`border-2 border-dashed rounded-2xl p-4 text-center transition-all duration-300 relative ${
                    isDraggingPdf
                      ? 'border-[#E31837] bg-[#E31837]/5'
                      : annPdfUrl
                      ? 'border-emerald-500 bg-emerald-50/10 dark:bg-emerald-950/10'
                      : 'border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-black/10 hover:border-[#00209F]/40'
                  }`}
                >
                  <input
                    type="file"
                    id="annPdfInput"
                    accept="application/pdf"
                    onChange={handlePdfFileChange}
                    className="hidden"
                  />
                  
                  {isPdfUploading ? (
                    <div className="flex flex-col items-center justify-center py-2 space-y-2">
                      <div className="w-6 h-6 border-2 border-[#E31837] border-t-transparent rounded-full animate-spin" />
                      <span className="text-[10px] text-gray-500 uppercase tracking-wider">Traitement du document...</span>
                    </div>
                  ) : annPdfUrl ? (
                    <div className="flex flex-col items-center">
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 mb-2">
                        <FileText size={20} />
                      </div>
                      <p className="text-[11px] font-black text-slate-800 dark:text-emerald-300 truncate max-w-full px-2 leading-tight">
                        {annPdfName || "document_attache.pdf"}
                      </p>
                      <p className="text-[9px] text-[#E31837] font-semibold mt-1">
                        Stocké localement (prêt pour la publication)
                      </p>
                      
                      <button
                        type="button"
                        onClick={() => {
                          setAnnPdfUrl('');
                          setAnnPdfName('');
                        }}
                        className="mt-3 text-[9px] px-3 py-1 bg-red-100 text-red-750 hover:bg-red-205 dark:bg-red-950/40 dark:text-red-400 rounded-md font-bold uppercase tracking-wider transition-colors cursor-pointer"
                      >
                        Retirer le fichier
                      </button>
                    </div>
                  ) : (
                    <label
                      htmlFor="annPdfInput"
                      className="cursor-pointer flex flex-col items-center justify-center py-2 group transition-transform"
                    >
                      <div className="p-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/20 text-[#E31837] mb-2">
                        <Download size={18} className="rotate-180" />
                      </div>
                      <p className="text-[11px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-wide">
                        Glissez-déposez le PDF officiel ici
                      </p>
                      <p className="text-[10px] text-gray-400 mt-1">
                        ou <span className="text-[#00209F] dark:text-blue-400 underline font-bold">parcourez vos fichiers</span> (Max 2.5Mo)
                      </p>
                    </label>
                  )}
                </div>

                {/* Saisie d'une URL de PDF alternative ou auto-génération */}
                {!annPdfUrl && (
                  <div className="space-y-1">
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest block text-center">OU METTRE UNE URL DE PDF</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ex: https://archive.org/details/mon-pdf.pdf"
                        value={annPdfUrl}
                        onChange={(e) => {
                          setAnnPdfUrl(e.target.value);
                          setAnnPdfName(e.target.value.split('/').pop() || 'document_officiel.pdf');
                        }}
                        className="flex-1 text-[10px] px-3 py-2 bg-white/85 dark:bg-black/35 border border-gray-200 dark:border-slate-800 rounded-xl outline-none text-slate-950 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          // Insert standard premium test document template URL
                          const testUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";
                          setAnnPdfUrl(testUrl);
                          setAnnPdfName("LEPAEH_Document_Officiel_Reference.pdf");
                          triggerToast("Exemple de document administratif attaché !");
                        }}
                        className="text-[9px] px-2.5 py-1.5 bg-slate-100 dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl font-black uppercase text-slate-700 dark:text-slate-300 hover:text-white hover:bg-[#00209F] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Modèle Démo
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md cursor-pointer mt-4"
              >
                <PlusCircle size={15} />
                Diffuser l'Annonce
              </button>
            </form>
          </div>

          {/* List Announcements */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="flex items-center gap-2">
              <Megaphone size={16} className="text-[#00209F] dark:text-blue-400" />
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-800 dark:text-white">Registre Officiel ({announcements.length})</h3>
            </div>

            <div className="space-y-3 max-h-[620px] overflow-y-auto pr-1">
              {isLoadingAnnouncements ? (
                <div className="flex flex-col items-center justify-center py-20 col-span-full">
                  <Loader2 className="w-8 h-8 text-[#E31837] animate-spin mb-4" />
                  <p className="text-[10px] text-slate-400 uppercase font-black">Traitement des annonces...</p>
                </div>
              ) : announcements.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-10 bg-white/50 dark:bg-slate-950/20 rounded-3xl border border-dashed border-gray-200">Aucune annonce administrative enregistrée dans Firestore.</p>
              ) : (
                announcements.map((ann) => (
                  <div
                    key={ann.id}
                    className="p-4 bg-white/85 dark:bg-slate-900/60 border border-gray-200/50 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-4 shadow-sm hover:border-[#E31837]/30 transition-all text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[8px] font-mono text-[#E31837] tracking-widest font-extrabold uppercase bg-red-500/5 px-2 py-0.5 rounded border border-red-500/10">
                          {ann.refCode}
                        </span>
                        <span className="text-[8px] font-bold text-slate-400">
                          {ann.createdAt?.toDate ? ann.createdAt.toDate().toLocaleDateString('fr-FR') : 'Date...'}
                        </span>
                        <span className="text-[8px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-gray-400">
                          {ann.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 mt-2">
                        <span className={`w-2 h-2 rounded-full shrink-0 ${ann.tagColor}`} />
                        <h4 className="text-xs font-black text-slate-900 dark:text-white line-clamp-1">
                          {ann.subject}
                        </h4>
                      </div>
                      
                      {ann.pdfUrl && ann.pdfUrl !== "" && (
                        <div className="mt-2 flex items-center gap-1 text-[9px] text-emerald-650 dark:text-emerald-450 font-black uppercase tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-md w-fit">
                          <FileText size={10} className="text-emerald-650" />
                          <span>PDF: {ann.pdfName || "Document"}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={`text-[8px] font-black uppercase px-2 py-1 rounded-md ${
                        ann.priority === 'high' 
                          ? 'bg-red-100 text-red-800 dark:bg-red-950/40 dark:text-red-300' 
                          : ann.priority === 'medium'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300'
                      }`}>
                        {ann.statusLabel}
                      </span>

                      {confirmDeleteAnnouncementId === ann.id ? (
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleDeleteAnnouncement(ann.id, ann.refCode)}
                            className="bg-red-600 text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-red-700 transition"
                          >
                            Oui
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteAnnouncementId(null)}
                            className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white px-2 py-1 rounded text-[10px] font-bold hover:bg-slate-300 transition"
                          >
                            Non
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteAnnouncementId(ann.id)}
                          className="p-2.5 rounded-xl text-red-500 dark:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-505/20 transition-all cursor-pointer hover:scale-110 active:scale-95"
                          title="Retirer l'annonce"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
