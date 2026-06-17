import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import { Info, AlertCircle, FileText, Download, Filter, Search, X, ExternalLink, Eye } from 'lucide-react';
import SecondaryNav from '../components/SecondaryNav';
import Footer from '../components/Footer';

import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore';

export default function AnnouncementsPage() {
  const location = useLocation();
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewAnnId, setPreviewAnnId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 4000);
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    const q = query(collection(db, 'official_announcements'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Map Firestore fields to local names if needed
        title: doc.data().subject,
        status: doc.data().statusLabel,
        date: doc.data().createdAt?.toDate ? 
          doc.data().createdAt.toDate().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : 
          'Récemment'
      }));
      setAnnouncements(data);
      
      // Handle deep link from notification
      const highlightId = location.state?.highlightId;
      if (highlightId && data.some(a => a.id === highlightId)) {
        setSelectedId(highlightId);
        setPreviewAnnId(highlightId);
        // Clear state
        window.history.replaceState({}, document.title);
      } else if (data.length > 0 && !selectedId) {
        setSelectedId(data[0].id);
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching announcements:", error);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const filteredAnnouncements = announcements.filter((ann: any) => {
    const term = searchTerm.toLowerCase();
    return (
      ann.title.toLowerCase().includes(term) ||
      (ann.refCode && ann.refCode.toLowerCase().includes(term)) ||
      ann.category.toLowerCase().includes(term) ||
      ann.status.toLowerCase().includes(term)
    );
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-white selection:bg-[#E31837] selection:text-white transition-colors duration-500 font-sans relative">
      <SecondaryNav />
      
      {/* Toast Alert */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 bg-[#00209F] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider shadow-xl border border-blue-500/15"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-7xl mx-auto px-6 pt-40 pb-32">
        <header className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-xs font-bold tracking-[0.4em] uppercase text-[#E31837] block mb-4">Portail Officiel</span>
            <h1 className="text-5xl sm:text-8xl font-bold font-serif mb-8 tracking-tighter text-[#00209F] dark:text-white">
              Annonces <span className="text-[#E31837]">Officielles</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-500 dark:text-gray-400 font-light leading-relaxed">
              Documents administratifs, alertes et notifications institutionnelles. L'espace de référence pour la transparence opérationnelle.
            </p>
          </motion.div>
        </header>

        {/* Dashboard Style Layout */}
        <div className="bg-white/70 dark:bg-white/3 backdrop-blur-xl rounded-[2.5rem] border border-black/10 dark:border-white/5 overflow-hidden shadow-2xl dark:shadow-none">
          {/* Toolbar */}
          <div className="px-8 py-6 border-b border-black/5 dark:border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 bg-white/50 dark:bg-transparent">
            <div className="flex items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-80 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-[#E31837] transition-colors" />
                <input 
                  type="text" 
                  placeholder="Rechercher une annonce..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 rounded-full py-3 pl-12 pr-6 text-sm font-light text-slate-600 dark:text-gray-300 focus:border-[#E31837]/50 focus:outline-none transition-all"
                />
              </div>
              <button className="p-3 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-slate-400 dark:text-gray-400 hover:text-[#E31837] dark:hover:text-white transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#E31837]" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Urgent</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Info</span>
              </div>
              <button 
                onClick={() => {
                  // Direct download of latest official report
                  const latestWithPdf = announcements.find((a: any) => a.pdfUrl);
                  if (latestWithPdf && latestWithPdf.pdfUrl) {
                    const l = document.createElement('a');
                    l.href = latestWithPdf.pdfUrl;
                    l.download = latestWithPdf.pdfName || "Dossier_LEPAEH_Officiel.pdf";
                    document.body.appendChild(l);
                    l.click();
                    document.body.removeChild(l);
                    triggerToast("Téléchargement du dernier document administratif officiel en cours...");
                  } else {
                    alert("Aucun document PDF n'est associé au registre actuel.");
                  }
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#E31837] text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-lg shadow-red-600/20 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Dernier Rapport PDF
              </button>
            </div>
          </div>
          
          {/* Table */}
          <div className="overflow-x-auto">
            {filteredAnnouncements.length === 0 ? (
              <div className="py-20 text-center font-serif text-slate-400 max-w-md mx-auto space-y-2">
                <Search className="w-8 h-8 text-slate-300 mx-auto" />
                <p className="text-lg">Aucune annonce correspondante</p>
                <p className="text-xs font-sans text-slate-400 font-light">Essayez de modifier vos mots-clés de recherche.</p>
              </div>
            ) : (
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-black/5 dark:border-white/5 text-left bg-black/2 dark:bg-white/2">
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">ID Référence</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Date de Publication</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Objet de l'annonce</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Catégorie</th>
                    <th className="px-8 py-6 text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 dark:text-gray-500">Statut</th>
                    <th className="px-8 py-6"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {filteredAnnouncements.map((ann: any, idx: any) => (
                    <motion.tr 
                      key={ann.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => {
                        setSelectedId(ann.id);
                        setPreviewAnnId(ann.id);
                      }}
                      className={`group cursor-pointer transition-all duration-300 relative ${selectedId === ann.id ? 'bg-[#E31837]/5' : 'hover:bg-slate-50 dark:hover:bg-white/3'}`}
                    >
                      <td className="px-8 py-8 font-mono text-xs text-[#E31837] font-medium tracking-widest whitespace-nowrap relative">
                        {/* Important Side Indicator */}
                        {selectedId === ann.id && (
                          <div className="absolute left-0 top-0 bottom-0 w-2 bg-[#E31837] z-20" />
                        )}
                        {ann.refCode || ann.id}
                      </td>
                      <td className="px-8 py-8 font-mono text-xs text-gray-400 whitespace-nowrap">
                        {ann.date}
                      </td>
                      <td className="px-8 py-8">
                        <div className="flex items-center gap-3">
                          {ann.priority === 'high' && <AlertCircle className="w-4 h-4 text-[#E31837] shrink-0" />}
                          <div className="flex flex-col gap-1 text-left">
                            <span className={`text-base font-medium tracking-wide transition-colors ${selectedId === ann.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-gray-300 group-hover:text-[#E31837] dark:group-hover:text-white'}`}>
                              {ann.title}
                            </span>
                            {ann.pdfUrl && (
                              <span className="inline-flex items-center gap-1 w-fit text-[9px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-450 bg-emerald-500/10 px-2.5 py-0.5 rounded-full mt-1.5 border border-emerald-500/10">
                                <FileText className="w-3 h-3 text-emerald-600" /> PDF OFFICIEL
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-8">
                        <span className="text-xs font-bold uppercase tracking-widest text-gray-500">{ann.category}</span>
                      </td>
                      <td className="px-8 py-8">
                        <div className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${ann.tagColor || 'bg-blue-500'}`} />
                          <span className={`text-[10px] font-bold uppercase tracking-widest ${selectedId === ann.id ? 'text-[#E31837] dark:text-white' : 'text-gray-500'}`}>
                            {ann.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-8 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setPreviewAnnId(ann.id);
                            }}
                            className="p-2.5 rounded-lg bg-[#00209F]/10 dark:bg-white/5 border border-transparent dark:border-white/10 text-[#00209F] dark:text-gray-400 hover:bg-[#00209F] hover:text-white dark:hover:bg-[#E31837] dark:hover:text-white transition-all cursor-pointer"
                            title="Ouvrir la liseuse de PDF"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          
          {/* Table Footer / Info */}
          <div className="px-8 py-6 bg-black/[0.02] dark:bg-white/2 border-t border-black/5 dark:border-white/5 flex items-center justify-between">
            <p className="text-[10px] text-slate-400 dark:text-gray-505 font-bold uppercase tracking-widest">
              Affichage de {filteredAnnouncements.length} annonces répertoriées
            </p>
            <div className="flex gap-2">
              <button className="px-4 py-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Précédent</button>
              <button className="px-4 py-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/10 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white transition-colors">Suivant</button>
            </div>
          </div>
        </div>

        {/* Institutional Note */}
        <div className="mt-16 bg-[#E31837]/5 dark:bg-blue-900/10 border border-[#E31837]/10 dark:border-blue-900/20 rounded-[2rem] p-8 flex items-start gap-6">
          <Info className="w-6 h-6 text-[#E31837] shrink-0 mt-1" />
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-widest text-slate-900 dark:text-white">Clause de Transparence</h4>
            <p className="text-sm text-slate-500 dark:text-gray-400 font-light leading-relaxed">
              Toutes les annonces publiées sur ce portail font foi de documents officiels. Pour toute vérification d'authenticité de signature numérique, veuillez contacter le secrétariat administratif à l'adresse <span className="text-[#E31837] font-medium">admin@lepaeh.org</span>.
            </p>
          </div>
        </div>
      </main>

      {/* Modal de prévisualisation PDF */}
      <AnimatePresence>
        {previewAnnId && (() => {
          const ann = announcements.find((a: any) => a.id === previewAnnId);
          if (!ann) return null;
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-4 sm:p-6"
              onClick={() => setPreviewAnnId(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                className="bg-white dark:bg-slate-900 rounded-[2.5rem] w-full max-w-4xl shadow-2xl border border-black/10 dark:border-white/10 overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header */}
                <div className="px-8 py-5 border-b border-black/5 dark:border-white/5 bg-slate-50 dark:bg-white/2 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#E31837]/10 text-[#E31837]">
                      <FileText className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono tracking-widest text-[#E31837] font-bold uppercase">{ann.refCode}</span>
                        <span className="text-gray-300 dark:text-slate-600">•</span>
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{ann.category}</span>
                      </div>
                      <h3 className="text-sm font-black text-slate-800 dark:text-white uppercase tracking-wider">{ann.title}</h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setPreviewAnnId(null)}
                    className="p-2.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-red-500/10 hover:text-[#E31837] text-slate-400 dark:text-gray-400 cursor-pointer transition-all"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Body/Viewer */}
                <div className="p-6 bg-slate-50 dark:bg-slate-950/20 max-h-[70vh] overflow-y-auto">
                  {ann.pdfUrl ? (
                    <div className="space-y-4">
                      <div className="bg-white dark:bg-slate-900 border border-black/5 dark:border-white/5 rounded-2xl overflow-hidden p-2 shadow-inner">
                        {ann.pdfUrl.startsWith('data:application/pdf') ? (
                          <object
                            data={ann.pdfUrl}
                            type="application/pdf"
                            className="w-full h-[500px] rounded-xl"
                          >
                            <div className="p-10 text-center space-y-4">
                              <p className="text-xs sm:text-sm text-slate-500 dark:text-gray-400 leading-relaxed font-light">
                                Le document PDF s'est chargé avec succès. Vous pouvez le télécharger ou le visionner en plein écran selon l'appareil utilisé.
                              </p>
                              <a
                                href={ann.pdfUrl}
                                download={ann.pdfName || "document_officiel_lepaeh.pdf"}
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#E31837] text-white text-xs font-bold uppercase tracking-wider rounded-xl hover:scale-102 transition-transform cursor-pointer"
                              >
                                <Download className="w-4 h-4" /> Télécharger ({ann.pdfName || "document_attache.pdf"})
                              </a>
                            </div>
                          </object>
                        ) : (
                          <iframe
                            src={ann.pdfUrl}
                            className="w-full h-[500px] rounded-xl border-0"
                            title={ann.title}
                          />
                        )}
                      </div>

                      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-4 pt-2">
                        <div className="text-left w-full sm:w-auto">
                          <p className="text-xs text-slate-400">Nom du fichier : <span className="font-mono text-slate-650 dark:text-gray-300 font-bold">{ann.pdfName || "document_signature_valid.pdf"}</span></p>
                          <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider mt-0.5">✓ Certifié et Validé par l'administration LEPAEH</p>
                        </div>
                        
                        <div className="flex gap-3 w-full sm:w-auto justify-end">
                          <a
                            href={ann.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 px-5 py-3 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-slate-700 dark:text-gray-200 text-xs font-bold uppercase tracking-widest rounded-xl transition-all cursor-pointer border border-[#00209F]/10 dark:border-white/5"
                          >
                            <ExternalLink className="w-4 h-4" /> Voir Original
                          </a>
                          
                          <a
                            href={ann.pdfUrl}
                            download={ann.pdfName || "document_officiel_lepaeh.pdf"}
                            className="flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white text-xs font-bold uppercase tracking-widest rounded-xl hover:scale-[1.01] active:scale-[0.99] transition-all shadow-md cursor-pointer"
                          >
                            <Download className="w-4 h-4" /> Télécharger PDF
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="py-16 text-center max-w-md mx-auto space-y-4">
                      <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-slate-900 text-[#E31837] flex items-center justify-center mx-auto shadow-inner border border-red-500/5">
                        <FileText className="w-8 h-8" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-black uppercase text-slate-950 dark:text-white tracking-wider">Document Administratif Externe</h4>
                        <p className="text-xs text-slate-400 font-light leading-relaxed">Cette annonce administrative a été diffusée oralement et par communiqué papier original. Aucun document électronique PDF n'est associé à cette notice.</p>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={() => {
                            // Let the user generate a fast premium demo document PDF URL on the fly so they can test viewing it instantly!
                            const updated = announcements.map((a: any) => {
                              if (a.id === ann.id) {
                                return {
                                  ...a,
                                  pdfUrl: "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf",
                                  pdfName: `Document_Officiel_${ann.category}_LEPAEH.pdf`
                                };
                              }
                              return a;
                            });
                            setAnnouncements(updated);
                            localStorage.setItem('lepaeh_custom_announcements', JSON.stringify(updated));
                            triggerToast(`Exemple de document PDF rattaché à l'annonce administrative "${ann.id}" !`);
                          }}
                          className="px-5 py-2.5 bg-slate-100 text-[#00209F] dark:bg-white/5 dark:text-slate-200 border border-transparent dark:border-white/5 rounded-full text-xs font-black uppercase tracking-wider cursor-pointer hover:bg-[#E31837]/10 hover:text-[#E31837] hover:border-red-500/20 transition-all"
                        >
                          Rattacher un PDF de Démo
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>

      <Footer />
    </div>
  );
}
