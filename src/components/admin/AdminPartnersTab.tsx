import React, { useState, useEffect } from 'react';
import { 
  Handshake, 
  PlusCircle, 
  Trash2, 
  Sparkles, 
  Loader2,
  Layers
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { collection, onSnapshot, query, addDoc, deleteDoc, doc, orderBy } from 'firebase/firestore';
import { db } from '../../firebase';

interface Partner {
  id: string;
  name: string;
  type: 'strategic' | 'ecosystem';
  role: string;
  logoUrl: string;
  impactDescription: string;
  featuredProject: string;
  createdAt?: any;
}

const PRESET_PARTNER_LOGOS = [
  { name: 'AUF', url: 'https://i.postimg.cc/q777L6Xv/auf.png' },
  { name: 'BID', url: 'https://i.postimg.cc/mD8zYv8K/bid.png' },
  { name: 'Banque Mondiale', url: 'https://i.postimg.cc/XvGzZzGz/wb.png' },
  { name: 'UNESCO', url: 'https://i.postimg.cc/Y9zZzGz/unesco.png' }
];

export default function AdminPartnersTab() {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isLoadingPartners, setIsLoadingPartners] = useState(true);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [confirmDeletePartnerId, setConfirmDeletePartnerId] = useState<string | null>(null);

  const [partnerName, setPartnerName] = useState('');
  const [partnerType, setPartnerType] = useState<'strategic' | 'ecosystem'>('ecosystem');
  const [partnerRole, setPartnerRole] = useState('');
  const [partnerLogoUrl, setPartnerLogoUrl] = useState('');
  const [partnerImpactDescription, setPartnerImpactDescription] = useState('');
  const [partnerFeaturedProject, setPartnerFeaturedProject] = useState('');

  const triggerToast = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 3000);
  };

  useEffect(() => {
    const q = query(collection(db, 'partners'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Partner[];
      setPartners(data);
      setIsLoadingPartners(false);
    });
    return () => unsubscribe();
  }, []);

  const handleAddPartner = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!partnerName.trim() || !partnerLogoUrl.trim()) {
      alert('Nom et Logo requis.');
      return;
    }

    try {
      await addDoc(collection(db, 'partners'), {
        name: partnerName,
        type: partnerType,
        role: partnerRole,
        logoUrl: partnerLogoUrl,
        impactDescription: partnerImpactDescription,
        featuredProject: partnerFeaturedProject,
        createdAt: new Date()
      });
      triggerToast(`Partenaire "${partnerName}" ajouté !`);
      setPartnerName('');
      setPartnerRole('');
      setPartnerLogoUrl('');
      setPartnerImpactDescription('');
      setPartnerFeaturedProject('');
    } catch (error) {
      console.error(error);
      alert('Erreur lors de l\'ajout.');
    }
  };

  const handleDeletePartner = async (id: string, name: string) => {
    try {
      await deleteDoc(doc(db, 'partners', id));
      triggerToast(`Partenaire "${name}" retiré.`);
      setConfirmDeletePartnerId(null);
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
            className="fixed top-24 right-6 z-50 bg-[#E31837] text-white text-xs font-black uppercase tracking-widest px-6 py-4 rounded-2xl shadow-xl border border-red-400/20"
          >
            <Sparkles size={16} className="inline mr-2" />
            {successMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-left border-b border-gray-100 dark:border-slate-800 pb-2">
        <h2 className="text-2xl font-black uppercase tracking-wider text-slate-900 dark:text-white font-serif">PARTENAIRES STRATÉGIQUES</h2>
        <p className="text-xs text-slate-450 dark:text-slate-400 mt-1">Gérez les alliances institutionnelles de l'organisation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white/50 dark:bg-slate-950/20 backdrop-blur-md border border-gray-200/60 dark:border-slate-800/40 rounded-3xl p-6 shadow-xl">
          <form onSubmit={handleAddPartner} className="space-y-4 text-left">
            <div>
              <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">Nom du partenaire</label>
              <input
                type="text"
                required
                placeholder="Ex: AUF Caraïbe"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                className="w-full text-xs px-4 py-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl outline-none text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">Type</label>
                <select
                  value={partnerType}
                  onChange={(e) => setPartnerType(e.target.value as any)}
                  className="w-full text-xs px-3 py-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl text-slate-900 dark:text-white"
                >
                  <option value="strategic">Stratégique</option>
                  <option value="ecosystem">Écosystème</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">Rôle</label>
                <input
                  type="text"
                  placeholder="Ex: Sponsor d'Impact"
                  value={partnerRole}
                  onChange={(e) => setPartnerRole(e.target.value)}
                  className="w-full text-xs px-4 py-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl text-slate-900 dark:text-white"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-black uppercase text-slate-500 block mb-1">URL Logo</label>
              <input
                type="url"
                required
                value={partnerLogoUrl}
                onChange={(e) => setPartnerLogoUrl(e.target.value)}
                className="w-full text-xs px-4 py-3 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl text-slate-900 dark:text-white"
              />
            </div>

            {partnerType === 'strategic' && (
              <div className="space-y-4 pt-2">
                <label className="text-[9px] font-black uppercase text-[#E31837] block mb-1">Description d'Impact</label>
                <textarea
                  value={partnerImpactDescription}
                  onChange={(e) => setPartnerImpactDescription(e.target.value)}
                  rows={3}
                  className="w-full text-xs px-4 py-2 bg-white/80 dark:bg-black/30 border border-gray-200 dark:border-slate-800/60 rounded-xl outline-none text-slate-900 dark:text-white"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#00209F] to-[#E31837] text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:scale-[1.02] transition-all shadow-md cursor-pointer"
            >
              <PlusCircle size={15} />
              Publier le Partenaire
            </button>
          </form>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Layers size={16} className="text-[#00209F]" />
            <h3 className="text-sm font-black uppercase text-slate-800 dark:text-white tracking-wider">Liste des Partenaires ({partners.length})</h3>
          </div>

          <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
            {isLoadingPartners ? (
              <div className="flex flex-col items-center py-20">
                <Loader2 className="w-8 h-8 text-[#00209F] animate-spin mb-4" />
                <p className="text-[10px] text-slate-400 font-black">Chargement...</p>
              </div>
            ) : (
              partners.map((p) => (
                <div key={p.id} className="p-4 bg-white/80 dark:bg-slate-900/60 border border-gray-200/60 dark:border-slate-800/60 rounded-2xl flex items-center justify-between gap-4 shadow-sm">
                  <div className="flex items-center gap-4 min-w-0">
                    <img src={p.logoUrl} alt="" className="w-12 h-12 object-contain" referrerPolicy="no-referrer" />
                    <div className="min-w-0 text-left">
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">{p.name}</h4>
                      <p className="text-[10px] text-slate-500 font-semibold">{p.role}</p>
                    </div>
                  </div>
                  <button onClick={() => handleDeletePartner(p.id, p.name)} className="p-2 text-red-500 hover:bg-red-500/10 rounded-xl">
                    <Trash2 size={14} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
