import React, { useState, useEffect } from 'react';
import { db } from '../../firebase';
import { collection, onSnapshot, query, orderBy, doc, updateDoc, deleteDoc, setDoc } from 'firebase/firestore';
import { 
  Trash2, 
  Check, 
  X, 
  Mail, 
  Phone, 
  Building, 
  Search, 
  Clock, 
  Sparkles, 
  UserPlus, 
  Handshake, 
  FileText,
  CheckCircle2,
  AlertCircle,
  Download
} from 'lucide-react';

interface AdminApplicationsTabProps {
  activeSubTab: 'rejoindre' | 'partenariat';
  triggerToast: (msg: string) => void;
}

export default function AdminApplicationsTab({ activeSubTab, triggerToast }: AdminApplicationsTabProps) {
  // Safe helper to convert any potential date/Timestamp objects to readable string
  const safeFormatDate = (val: any): string => {
    if (!val) return 'Inconnu';
    if (typeof val === 'string') return val;
    if (val instanceof Date) return val.toLocaleDateString('fr-FR');
    if (typeof val.toDate === 'function') {
      try {
        return val.toDate().toLocaleDateString('fr-FR');
      } catch (e) {
        console.error(e);
      }
    }
    if (typeof val === 'object') {
      if (typeof val.seconds === 'number') {
        try {
          return new Date(val.seconds * 1000).toLocaleDateString('fr-FR');
        } catch (e) {
          console.error(e);
        }
      }
      try {
        const str = String(val);
        if (str !== '[object Object]') return str;
      } catch (e) {}
    }
    return 'Inconnu';
  };

  // Join Applications states
  const [admissions, setAdmissions] = useState<any[]>([]);
  const [loadingAdmissions, setLoadingAdmissions] = useState(true);
  
  // Partnership requests states
  const [partnerships, setPartnerships] = useState<any[]>([]);
  const [loadingPartnerships, setLoadingPartnerships] = useState(true);

  // Filter & Search states
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Confirmation states to bypass native alert blocks
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Feed with raw local storage admissions and real-time Firestore admissions
  useEffect(() => {
    // 1. Fetch real-time admissions from Firestore
    const qAdmissions = query(collection(db, 'admissions'), orderBy('date', 'desc'));
    const unsubscribeAdmissions = onSnapshot(qAdmissions, (snapshot) => {
      const dbAdmissions = snapshot.docs.map(doc => ({
        id: doc.id,
        isFirestore: true,
        ...doc.data()
      }));

      // 2. Fetch from LocalStorage fallback if any
      let localAdmissions: any[] = [];
      try {
        const cached = localStorage.getItem('lepaeh_custom_admissions');
        if (cached) {
          localAdmissions = JSON.parse(cached).map((item: any) => ({
            ...item,
            isFirestore: false
          }));
        }
      } catch (err) {
        console.error("Local storage read error", err);
      }

      // Merge keeping Firestore items first, and removing duplicates if any
      const merged: any[] = [...dbAdmissions];
      localAdmissions.forEach((localItem) => {
        if (!merged.some(item => item.id === localItem.id || (item.email === localItem.email && item.targetTitle === localItem.targetTitle))) {
          merged.push(localItem);
        }
      });

      // Sort by date/timestamp
      setAdmissions(merged);
      setLoadingAdmissions(false);
    }, (error) => {
      console.error("Error loading admissions from Firestore:", error);
      // Fallback only to local storage if Firestore has error/empty permission
      try {
        const cached = localStorage.getItem('lepaeh_custom_admissions');
        if (cached) {
          setAdmissions(JSON.parse(cached));
        }
      } catch (e) {}
      setLoadingAdmissions(false);
    });

    return () => unsubscribeAdmissions();
  }, []);

  // Fetch partnerships from Firestore
  useEffect(() => {
    const qPartnerships = query(collection(db, 'partnership_requests'), orderBy('createdAt', 'desc'));
    const unsubscribePartnerships = onSnapshot(qPartnerships, (snapshot) => {
      const data = snapshot.docs.map(doc => {
        const docData = doc.data();
        return {
          id: doc.id,
          name: docData.name,
          email: docData.email,
          organization: docData.organization || docData.organisation || 'N/A',
          vision: docData.vision || docData.message || '',
          status: docData.status || 'pending',
          createdAt: docData.createdAt?.toDate ? docData.createdAt.toDate().toLocaleDateString('fr-FR') : docData.createdAt || 'N/A'
        };
      });
      setPartnerships(data);
      setLoadingPartnerships(false);
    }, (error) => {
      console.error("Error loading partnerships from Firestore:", error);
      setLoadingPartnerships(false);
    });

    return () => unsubscribePartnerships();
  }, []);

  // Action methods: Admissions
  const handleUpdateAdmissionStatus = async (item: any, newStatus: 'approved' | 'rejected' | 'pending') => {
    if (item.isFirestore) {
      try {
        await updateDoc(doc(db, 'admissions', item.id), { status: newStatus });
        triggerToast(`Statut mis à jour : Candidature ${newStatus === 'approved' ? 'approuvée' : 'refusée'}.`);
      } catch (err) {
        console.error("Failed to update Firestore:", err);
        triggerToast("Erreur lors de la mise à jour sur le serveur.");
      }
    } else {
      // Local fallback item status update
      try {
        const updated = admissions.map(app => {
          if (app.id === item.id) {
            return { ...app, status: newStatus };
          }
          return app;
        });
        localStorage.setItem('lepaeh_custom_admissions', JSON.stringify(updated.filter(a => !a.isFirestore)));
        setAdmissions(updated);
        triggerToast(`Statut mis à jour localement : Candidature ${newStatus === 'approved' ? 'approuvée' : 'refusée'}.`);
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleDeleteAdmission = async (item: any) => {
    if (item.isFirestore) {
      try {
        await deleteDoc(doc(db, 'admissions', item.id));
        triggerToast("Candidature supprimée avec succès !");
      } catch (err) {
        console.error(err);
        triggerToast("Erreur lors de la suppression.");
      }
    } else {
      try {
        const filtered = admissions.filter(app => app.id !== item.id);
        localStorage.setItem('lepaeh_custom_admissions', JSON.stringify(filtered.filter(a => !a.isFirestore)));
        setAdmissions(filtered);
        triggerToast("Candidature supprimée localement.");
      } catch (e) {
        console.error(e);
      }
    }
    setConfirmDeleteId(null);
  };

  // Action methods: Partnerships
  const handleUpdatePartnershipStatus = async (item: any, newStatus: 'approved' | 'contacted' | 'rejected' | 'pending') => {
    try {
      await updateDoc(doc(db, 'partnership_requests', item.id), { status: newStatus });
      triggerToast(`Partenariat mis à jour : Statut "${newStatus.toUpperCase()}".`);
    } catch (err) {
      console.error(err);
      triggerToast("Erreur lors de la mise à jour statut.");
    }
  };

  const handleDeletePartnership = async (itemId: string) => {
    try {
      await deleteDoc(doc(db, 'partnership_requests', itemId));
      triggerToast("Demande de partenariat supprimée avec succès.");
    } catch (err) {
      console.error(err);
      triggerToast("Erreur lors de la suppression.");
    }
    setConfirmDeleteId(null);
  };

  // Filtration logic
  const isRejoindre = activeSubTab === 'rejoindre';

  // Helper to ensure the "Adhesions & Candidatures" tab does not receive training, activity, or event registrations
  const isMembershipOrVolunteerCandidature = (item: any): boolean => {
    const typeStr = (item.type || '').toLowerCase();
    const titleStr = (item.targetTitle || '').toLowerCase();

    // If type explicitly contains Équipe / Bénévolat, it's definitely a candidature/membership
    if (
      typeStr.includes('équipe') || 
      typeStr.includes('bénévolat') || 
      typeStr.includes('benevolat') || 
      typeStr.includes('candidat') || 
      typeStr.includes('adhesion') || 
      typeStr.includes('adhésion')
    ) {
      return true;
    }

    // If type explicitly contains Événement, Programme, or Formulaire Personnalisé, it is a registration for an inscription
    if (
      typeStr.includes('événement') || 
      typeStr.includes('evenement') || 
      typeStr.includes('programme') || 
      typeStr.includes('formulaire personnalisé') || 
      typeStr.includes('formulaire personnalise') ||
      typeStr.includes('inscription')
    ) {
      return false;
    }

    // Fallback checks on titles
    if (
      titleStr.includes('bénévolat') || 
      titleStr.includes('benevolat') || 
      titleStr.includes('stage') || 
      titleStr.includes('expertise') || 
      titleStr.includes('candidature')
    ) {
      return true;
    }

    if (
      titleStr.includes('certificat') || 
      titleStr.includes('formation') || 
      titleStr.includes('cours') || 
      titleStr.includes('conférence') || 
      titleStr.includes('conference') || 
      titleStr.includes('colloque') ||
      titleStr.includes('atelier') ||
      titleStr.includes('session')
    ) {
      return false;
    }

    return true;
  };

  const rawList = isRejoindre 
    ? admissions.filter(isMembershipOrVolunteerCandidature) 
    : partnerships;
  const loading = isRejoindre ? loadingAdmissions : loadingPartnerships;

  const filteredList = rawList.filter(item => {
    const text = searchText.toLowerCase();
    const nameMatch = (item.name || '').toLowerCase().includes(text);
    const emailMatch = (item.email || '').toLowerCase().includes(text);
    const detailMatch = isRejoindre 
      ? (item.targetTitle || '').toLowerCase().includes(text) || (item.motivation || '').toLowerCase().includes(text)
      : (item.organization || '').toLowerCase().includes(text) || (item.vision || '').toLowerCase().includes(text);

    const matchesSearch = nameMatch || emailMatch || detailMatch;
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Decorative Title Banner */}
      <div className="flex items-center justify-between gap-4 flex-wrap border-b border-gray-100 dark:border-white/5 pb-5">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E31837] block mb-1">
            Recherches & Traitements
          </span>
          <h2 className="text-2xl font-black font-serif text-[#00209F] dark:text-white uppercase tracking-tight flex items-center gap-3">
            {isRejoindre ? <UserPlus className="w-6 h-6 text-[#E31837]" /> : <Handshake className="w-6 h-6 text-[#E31837]" />}
            {isRejoindre ? "Adhésions & Candidatures" : "Demandes de Partenariat"}
          </h2>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono bg-[#00209F]/5 dark:bg-white/5 text-[#00209F] dark:text-slate-300 px-3 py-1.5 rounded-xl border border-[#00209F]/10 dark:border-white/5">
          <Clock className="w-3.5 h-3.5 text-[#E31837]" />
          <span>Total : {filteredList.length} demandes</span>
        </div>
      </div>

      {/* Modern Filter Suite */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Search */}
        <div className="md:col-span-8 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={isRejoindre ? "Rechercher par nom, email, pôle ou motivation..." : "Rechercher par nom, email, institution ou vision..."}
            className="w-full bg-slate-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-2xl pl-11 pr-4 py-3 text-xs outline-none focus:border-[#00209F] dark:focus:border-[#E31837] focus:ring-1 focus:ring-[#00209F] transition-all"
          />
        </div>

        {/* Status Filter */}
        <div className="md:col-span-4 select-wrapper relative">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-50 dark:bg-white/5 border border-gray-200/50 dark:border-white/10 rounded-2xl px-4 py-3 text-xs outline-none focus:border-[#00209F] dark:focus:border-[#E31837] cursor-pointer appearance-none"
          >
            <option value="all" className="dark:bg-slate-900">Tous les statuts</option>
            <option value="pending" className="dark:bg-slate-900">⌛ En attente</option>
            <option value="approved" className="dark:bg-slate-900">✅ Approuvé</option>
            {isRejoindre ? (
              <option value="rejected" className="dark:bg-slate-900">❌ Décliné</option>
            ) : (
              <>
                <option value="contacted" className="dark:bg-slate-900">💬 Contacté</option>
                <option value="rejected" className="dark:bg-slate-900">❌ Décliné</option>
              </>
            )}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
            ▼
          </div>
        </div>
      </div>

      {/* Main Request Pipeline Display */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Sparkles className="w-8 h-8 text-[#E31837] animate-spin mb-3" />
          <p className="text-xs font-bold uppercase tracking-widest">Chargement des données...</p>
        </div>
      ) : filteredList.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-[2rem] bg-white/10 text-slate-400 text-center">
          <AlertCircle className="w-10 h-10 text-amber-500/80 mb-3" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Aucune demande trouvée</p>
          <p className="text-xs font-light text-slate-400 max-w-sm mt-1">Vous n'avez pas encore reçu d'applications correspondant à ce statut ou cette recherche.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {filteredList.map((item) => (
            <div 
              key={item.id} 
              className={`relative rounded-[2rem] border p-6 bg-white dark:bg-white/3 transition-all duration-300 shadow-sm ${
                item.status === 'approved' 
                  ? 'border-emerald-500/20 shadow-[0_10px_35px_rgba(16,185,129,0.02)]' 
                  : item.status === 'contacted'
                  ? 'border-blue-500/20 shadow-[0_10px_35px_rgba(59,130,246,0.02)]'
                  : item.status === 'rejected'
                  ? 'border-rose-500/10 opacity-75'
                  : 'border-amber-500/20 focus-within:border-[#00209F]'
              }`}
            >
              {/* Card Header information */}
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                <div>
                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    {/* Role / Type Tag */}
                    <span className="text-[9px] font-black tracking-widest uppercase bg-[#00209F]/10 dark:bg-white/10 text-[#00209F] dark:text-blue-300 px-2.5 py-1 rounded-full">
                      {isRejoindre ? (item.type || 'Adhésion') : 'Partenariat'}
                    </span>
                    
                    {/* Status Badge */}
                    <span className={`text-[9px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full ${
                      item.status === 'approved' 
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400' 
                        : item.status === 'contacted'
                        ? 'bg-blue-500/15 text-blue-600 dark:text-blue-400'
                        : item.status === 'rejected'
                        ? 'bg-rose-500/15 text-rose-600 dark:text-rose-450'
                        : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 animate-pulse'
                    }`}>
                      {item.status === 'approved' ? 'Accepte' : item.status === 'contacted' ? 'Contacte' : item.status === 'rejected' ? 'Decline' : 'En Attente'}
                    </span>
                  </div>

                  <div className="mb-2">
                    <span className="text-[9px] font-black text-[#E31837] uppercase tracking-wider block mb-0.5">
                      {isRejoindre ? "POSTE / PROGRAMME :" : "ORGANISATION :"}
                    </span>
                    <h3 className="text-xl font-black font-serif text-[#00209F] dark:text-white uppercase leading-tight tracking-tight">
                       {isRejoindre ? item.targetTitle : item.organization}
                    </h3>
                  </div>

                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                    {item.name}
                  </p>
                </div>

                {/* Submission Date Flag */}
                <div className="text-[10px] font-mono text-slate-400 self-start md:self-auto shrink-0 bg-slate-50 dark:bg-black/10 px-3 py-1.5 rounded-xl border border-gray-100 dark:border-white/5">
                  Reçu le {isRejoindre ? safeFormatDate(item.date) : safeFormatDate(item.createdAt)}
                </div>
              </div>

              {/* Message message detailing why they want to apply */}
              <div className="bg-slate-50 dark:bg-black/15 border border-slate-100 dark:border-white/5 rounded-2xl p-4 mb-5">
                <span className="text-[9px] font-black uppercase tracking-wider text-slate-400 block mb-1">
                  {isRejoindre ? "Lettre de Motivation" : "Vision de Collaboration Institutionnelle"}
                </span>
                <p className="text-xs font-light text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line mb-3">
                  {isRejoindre ? (item.motivation || 'Aucun message de motivation rédigé.') : item.vision}
                </p>
                {item.cvUrl && (
                  <a 
                    href={item.cvUrl} 
                    download={item.cvName || 'cv_portfolio'}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-[#E31837]/10 text-[#E31837] hover:bg-[#E31837] hover:text-white rounded-xl text-xs font-bold transition-colors"
                  >
                    <Download className="w-4 h-4" /> 
                    {item.cvName || 'Télécharger le CV / Portfolio'}
                  </a>
                )}
              </div>

              {/* Contact Credentials & Actions Row */}
              <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 pt-4 border-t border-gray-100 dark:border-white/5">
                {/* Contact metadata links */}
                <div className="flex items-center gap-4 flex-wrap text-slate-500 dark:text-slate-400 text-xs font-mono">
                  <a href={`mailto:${item.email}`} className="hover:text-[#E31837] flex items-center gap-1.5 transition-colors text-xs">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="underline select-all">{item.email}</span>
                  </a>
                  {item.phone && item.phone !== 'Non renseigné' && (
                    <a href={`tel:${item.phone}`} className="hover:text-[#00209F] flex items-center gap-1.5 transition-colors text-xs">
                      <Phone className="w-4 h-4 text-slate-400" />
                      <span className="select-all">{item.phone}</span>
                    </a>
                  )}
                </div>

                {/* Actions suite */}
                <div className="flex items-center gap-2 flex-wrap">
                  {/* Change Status Buttons */}
                  {item.status !== 'approved' && (
                    <button
                      onClick={() => isRejoindre 
                        ? handleUpdateAdmissionStatus(item, 'approved') 
                        : handleUpdatePartnershipStatus(item, 'approved')
                      }
                      className="px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl bg-emerald-500/10 hover:bg-emerald-500 hover:text-white text-emerald-600 dark:text-emerald-450 border border-transparent transition-all cursor-pointer flex items-center gap-1"
                      title="Approuver la demande"
                    >
                      <Check className="w-3.5 h-3.5" /> Accepter
                    </button>
                  )}

                  {!isRejoindre && item.status !== 'contacted' && (
                    <button
                      onClick={() => handleUpdatePartnershipStatus(item, 'contacted')}
                      className="px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl bg-blue-500/10 hover:bg-blue-500 hover:text-white text-blue-600 dark:text-blue-400 border border-transparent transition-all cursor-pointer flex items-center gap-3"
                      title="Changer le statut en contacté"
                    >
                      💬 Marquer Contacté
                    </button>
                  )}

                  {item.status !== 'rejected' && (
                    <button
                      onClick={() => isRejoindre 
                        ? handleUpdateAdmissionStatus(item, 'rejected') 
                        : handleUpdatePartnershipStatus(item, 'rejected')
                      }
                      className="px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl bg-rose-500/10 hover:bg-[#E31837] hover:text-white text-[#E31837] dark:text-rose-400 border border-transparent transition-all cursor-pointer flex items-center gap-1"
                      title="Décliner la demande"
                    >
                      <X className="w-3.5 h-3.5" /> Décliner
                    </button>
                  )}

                  {/* Spacer */}
                  <div className="w-[1px] h-6 bg-gray-200 dark:bg-white/10 mx-1 hidden sm:block" />

                  {/* Delete Item button with custom confirm timer block */}
                  <button
                    onClick={() => {
                      if (confirmDeleteId === item.id) {
                        isRejoindre ? handleDeleteAdmission(item) : handleDeletePartnership(item.id);
                        setConfirmDeleteId(null);
                      } else {
                        setConfirmDeleteId(item.id);
                        setTimeout(() => setConfirmDeleteId(prev => prev === item.id ? null : prev), 4000);
                      }
                    }}
                    className={`px-3 py-2 text-[10px] font-black uppercase tracking-wider rounded-xl border cursor-pointer flex items-center gap-1.5 transition-all ${
                      confirmDeleteId === item.id
                        ? 'bg-[#E31837] border-red-600 text-white font-bold animate-pulse'
                        : 'border-transparent text-slate-400 hover:bg-rose-500/10 hover:text-[#E31837]'
                    }`}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    {confirmDeleteId === item.id ? "Confirmer ?" : ""}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
