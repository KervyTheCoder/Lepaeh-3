import React, { useState, useEffect } from 'react';
import { 
  collection, 
  onSnapshot, 
  query, 
  orderBy, 
  doc, 
  updateDoc, 
  deleteDoc 
} from 'firebase/firestore';
import { db } from '../../firebase';
import { 
  BookOpen, 
  Calendar, 
  Activity, 
  Mail, 
  Phone, 
  Check, 
  X, 
  Search, 
  Filter, 
  Trash2, 
  Send, 
  Sparkles, 
  Clock, 
  MapPin, 
  AlertCircle, 
  CheckCircle2, 
  Copy, 
  ExternalLink 
} from 'lucide-react';

interface InscriptionRequest {
  id: string;
  name: string;
  email: string;
  phone?: string;
  type: string;
  targetTitle: string;
  motivation?: string;
  status: 'pending' | 'approved' | 'rejected';
  date?: any;
  createdAt?: any;
}

const STATIC_TRAININGS = [
  "Gouvernance Territoriale",
  "Mentorat Jeunes Leaders",
  "Innovation Publique"
];

const STATIC_EVENTS = [
  "Forum International du Leadership",
  "Hackathon Civique 2025",
  "Gala de l'Excellence LEAD"
];

const STATIC_ACTIVITIES = [
  "Clubs de Débat & d'Art Oratoire",
  "Carrefours Littéraires et Poétiques",
  "Projet d'Éducation Civique & Artistique"
];

interface AdminInscriptionsTabProps {
  triggerToast: (message: string) => void;
}

export default function AdminInscriptionsTab({ triggerToast }: AdminInscriptionsTabProps) {
  // Nested sub-tabs matching user's request
  const [activeSubTab, setActiveSubTab] = useState<'formation' | 'evenement' | 'activite'>('formation');
  
  // Data States
  const [inscriptions, setInscriptions] = useState<InscriptionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Search & Filter
  const [searchText, setSearchText] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  
  // Custom states
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Dynamic filter states for matching creations
  const [dbTrainings, setDbTrainings] = useState<any[]>([]);
  const [dbEvents, setDbEvents] = useState<any[]>([]);
  const [dbActivities, setDbActivities] = useState<any[]>([]);
  const [selectedTargetTitle, setSelectedTargetTitle] = useState<string>('all');

  // Safe Date formatter
  const safeFormatDate = (val: any): string => {
    if (!val) return 'Date non disponible';
    if (typeof val === 'string') return val;
    if (val instanceof Date) return val.toLocaleDateString('fr-FR');
    if (typeof val.toDate === 'function') {
      try {
        return val.toDate().toLocaleDateString('fr-FR');
      } catch (e) {
        console.error(e);
      }
    }
    if (typeof val === 'object' && typeof val.seconds === 'number') {
      try {
        return new Date(val.seconds * 1000).toLocaleDateString('fr-FR');
      } catch (e) {
        console.error(e);
      }
    }
    return 'Inconnu';
  };

  // Sync with Firestore in Real-Time
  useEffect(() => {
    const q = query(collection(db, 'admissions'), orderBy('createdAt', 'desc'));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: data.name || 'Nom Inconnu',
          email: data.email || 'Email Inconnu',
          phone: data.phone || '',
          type: data.type || '',
          targetTitle: data.targetTitle || 'Sans titre',
          motivation: data.motivation || '',
          status: data.status || 'pending',
          date: data.date,
          createdAt: data.createdAt
        } as InscriptionRequest;
      });
      setInscriptions(docs);
      setLoading(false);
    }, (error) => {
      console.error("Error subscribing to admissions: ", error);
      
      // Fallback local storage
      try {
        const cached = localStorage.getItem('lepaeh_custom_admissions');
        if (cached) {
          setInscriptions(JSON.parse(cached));
        }
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Fetch created items of each category in real-time
  useEffect(() => {
    // 1. Fetch trainings
    const unsub1 = onSnapshot(collection(db, 'trainings'), (snapshot) => {
      const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      items.sort((a: any, b: any) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
        return dateB.getTime() - dateA.getTime();
      });
      setDbTrainings(items);
    }, (err) => console.error(err));

    // 2. Fetch events
    const unsub2 = onSnapshot(collection(db, 'events'), (snapshot) => {
      const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      items.sort((a: any, b: any) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
        return dateB.getTime() - dateA.getTime();
      });
      setDbEvents(items);
    }, (err) => console.error(err));

    // 3. Fetch cultural activities
    const unsub3 = onSnapshot(collection(db, 'cultural_activities'), (snapshot) => {
      const items = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      items.sort((a: any, b: any) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
        return dateB.getTime() - dateA.getTime();
      });
      setDbActivities(items);
    }, (err) => console.error(err));

    return () => {
      unsub1();
      unsub2();
      unsub3();
    };
  }, []);

  // Reset selected title filter whenever activeSubTab changes
  useEffect(() => {
    setSelectedTargetTitle('all');
  }, [activeSubTab]);

  // Helper to distinguish professional program/event/activity inscriptions from generic volunteer or membership applications
  const isInscription = (item: InscriptionRequest): boolean => {
    const typeStr = (item.type || '').toLowerCase();
    const titleStr = (item.targetTitle || '').toLowerCase();

    // Candidates or volunteer roles are NOT inscriptions
    if (
      typeStr.includes('équipe') || 
      typeStr.includes('bénévolat') || 
      typeStr.includes('benevolat') || 
      typeStr.includes('candidat') || 
      typeStr.includes('adhesion') || 
      typeStr.includes('adhésion')
    ) {
      return false;
    }

    if (
      titleStr.includes('bénévolat') || 
      titleStr.includes('benevolat') || 
      titleStr.includes('stage') || 
      titleStr.includes('expertise') || 
      titleStr.includes('candidature')
    ) {
      return false;
    }

    return true;
  };

  // Helper classification logic to accurately place candidates in respective subtabs
  const classifyAdmission = (item: InscriptionRequest): 'formation' | 'evenement' | 'activite' => {
    const typeStr = (item.type || '').toLowerCase();
    const titleStr = (item.targetTitle || '').toLowerCase().trim();
    const motStr = (item.motivation || '').toLowerCase();

    // 1. Check exact static mappings first
    if (STATIC_TRAININGS.some(t => t.toLowerCase().trim() === titleStr)) return 'formation';
    if (STATIC_EVENTS.some(e => e.toLowerCase().trim() === titleStr)) return 'evenement';
    if (STATIC_ACTIVITIES.some(a => a.toLowerCase().trim() === titleStr)) return 'activite';

    // 2. Direct active items title match from DB so any created training/event/activity are accurately classified
    const existsInTrainings = dbTrainings.some(t => (t.title || '').toLowerCase().trim() === titleStr);
    if (existsInTrainings) return 'formation';

    const existsInEvents = dbEvents.some(e => (e.title || '').toLowerCase().trim() === titleStr);
    if (existsInEvents) return 'evenement';

    const existsInActivities = dbActivities.some(a => (a.title || '').toLowerCase().trim() === titleStr);
    if (existsInActivities) return 'activite';

    // 2. Custom form types contain target type string
    if (typeStr.includes('formation') || typeStr.includes('training') || typeStr.includes('certificat')) {
      return 'formation';
    }
    if (typeStr.includes('événement') || typeStr.includes('evenement') || typeStr.includes('conférence') || typeStr.includes('colloque') || typeStr.includes('agenda')) {
      return 'evenement';
    }
    if (typeStr.includes('activité') || typeStr.includes('activite') || typeStr.includes('networking') || typeStr.includes('atelier')) {
      return 'activite';
    }

    // 3. Fallback Title analysis string matching
    if (
      titleStr.includes('certificat') || 
      titleStr.includes('formation') || 
      titleStr.includes('cours') || 
      titleStr.includes('syllabus') || 
      titleStr.includes('étudier') ||
      titleStr.includes('module')
    ) {
      return 'formation';
    }

    if (
      titleStr.includes('conférence') || 
      titleStr.includes('conference') || 
      titleStr.includes('colloque') || 
      titleStr.includes('réunion') || 
      titleStr.includes('table ronde') || 
      titleStr.includes('séance') ||
      titleStr.includes('evenement') ||
      titleStr.includes('événement')
    ) {
      return 'evenement';
    }

    // Default fallbacks back to activite
    return 'activite';
  };

  // Filter requests based on Sub Tab + Search filters
  const filteredList = inscriptions.filter(item => {
    // 0. Ensure it is actually an inscription registration (not a candidacy or membership)
    if (!isInscription(item)) return false;

    // 1. Classification Match
    const classification = classifyAdmission(item);
    if (classification !== activeSubTab) return false;

    // 2. Search Text
    const term = searchText.toLowerCase();
    const matchesSearch = 
      item.name.toLowerCase().includes(term) ||
      item.email.toLowerCase().includes(term) ||
      (item.targetTitle || '').toLowerCase().includes(term) ||
      (item.motivation || '').toLowerCase().includes(term) ||
      (item.phone || '').toLowerCase().includes(term);
    
    if (!matchesSearch) return false;

    // 3. Status Filter
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;

    // 4. Specific dynamic target option filter
    if (selectedTargetTitle !== 'all') {
      const matchTitle = (item.targetTitle || '').toLowerCase().trim();
      const filterTitle = selectedTargetTitle.toLowerCase().trim();
      if (matchTitle !== filterTitle) return false;
    }

    return true;
  });

  // Action Handlers
  const handleUpdateStatus = async (id: string, newStatus: 'approved' | 'rejected' | 'pending') => {
    try {
      await updateDoc(doc(db, 'admissions', id), { status: newStatus });
      triggerToast(`Le statut du dossier a été mis à jour : ${newStatus === 'approved' ? 'Accepté' : newStatus === 'rejected' ? 'Décliné' : 'En attente'}`);
    } catch (e) {
      console.error(e);
      triggerToast("Erreur lors de la mise à jour.");
    }
  };

  const handleDeleteRequest = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'admissions', id));
      triggerToast("Demande supprimée définitivement.");
      setConfirmDeleteId(null);
    } catch (e) {
      console.error(e);
      triggerToast("Erreur lors de la suppression.");
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
    triggerToast("Copié dans le presse-papier !");
  };

  // No automatic email sending utilities are used as emails are sent manually now

  return (
    <div className="space-y-6">
      
      {/* Title Header with Stats */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 dark:border-white/5 pb-6">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#E31837] mb-1 block">Inscriptions aux modules</span>
          <h2 className="text-2xl font-black font-serif text-[#00209F] dark:text-white uppercase tracking-tight">Demandes d'inscription</h2>
          <p className="text-xs font-light text-slate-500 dark:text-slate-400 mt-1 max-w-xl">
            Retrouvez et validez ici toutes les demandes d'inscription reçues via vos programmes d'apprentissage, conférences et formulaires sur-mesure.
          </p>
        </div>

        {/* Real-time Counter Badge Group */}
        <div className="flex gap-2 shrink-0">
          <div className="bg-[#00209F]/5 dark:bg-white/5 border border-gray-100 dark:border-white/5 rounded-2xl px-4 py-2.5 text-center min-w-[70px]">
            <p className="text-xl font-bold font-mono text-[#00209F] dark:text-blue-400 leading-none">{inscriptions.filter(isInscription).length}</p>
            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-1">Total</p>
          </div>
          <div className="bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/10 rounded-2xl px-4 py-2.5 text-center min-w-[70px]">
            <p className="text-xl font-bold font-mono text-amber-600 dark:text-amber-400 leading-none">
              {inscriptions.filter(i => isInscription(i) && i.status === 'pending').length}
            </p>
            <p className="text-[9px] text-amber-500 font-bold uppercase tracking-wider mt-1">Attente</p>
          </div>
          <div className="bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/10 rounded-2xl px-4 py-2.5 text-center min-w-[70px]">
            <p className="text-xl font-bold font-mono text-emerald-600 dark:text-emerald-400 leading-none">
              {inscriptions.filter(i => isInscription(i) && i.status === 'approved').length}
            </p>
            <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-wider mt-1">Acceptés</p>
          </div>
        </div>
      </div>

      {/* Nested Sub-Tabs Navigator matching user's exact specification */}
      <div className="flex flex-col sm:flex-row justify-between gap-4 bg-slate-50 dark:bg-white/3 p-2 rounded-3xl border border-gray-200/50 dark:border-white/5">
        
        {/* Three Nested Sub Tabs: Formation, Evenement, Activite */}
        <div className="flex flex-wrap gap-1">
          <button
            onClick={() => setActiveSubTab('formation')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
              activeSubTab === 'formation'
                ? 'bg-[#00209F] text-white shadow-md shadow-[#00209F]/15'
                : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-white/5 hover:text-[#00209F] dark:hover:text-white'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Formations
            <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] bg-black/10 dark:bg-white/10 text-slate-500 dark:text-slate-300 font-mono">
              {inscriptions.filter(i => isInscription(i) && classifyAdmission(i) === 'formation').length}
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('evenement')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
              activeSubTab === 'evenement'
                ? 'bg-[#E31837] text-white shadow-md shadow-[#E31837]/15'
                : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-white/5 hover:text-[#E31837] dark:hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            Événements
            <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] bg-black/10 dark:bg-white/10 text-slate-500 dark:text-slate-300 font-mono">
              {inscriptions.filter(i => isInscription(i) && classifyAdmission(i) === 'evenement').length}
            </span>
          </button>

          <button
            onClick={() => setActiveSubTab('activite')}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
              activeSubTab === 'activite'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/15'
                : 'text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-white/5 hover:text-emerald-600 dark:hover:text-white'
            }`}
          >
            <Activity className="w-4 h-4" />
            Activités
            <span className="ml-1 px-1.5 py-0.5 rounded-full text-[9px] bg-black/10 dark:bg-white/10 text-slate-500 dark:text-slate-300 font-mono">
              {inscriptions.filter(i => isInscription(i) && classifyAdmission(i) === 'activite').length}
            </span>
          </button>
        </div>

        {/* Search Input inline with tabs */}
        <div className="relative min-w-[200px] sm:max-w-xs flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-450 dark:text-slate-550" />
          <input
            type="text"
            placeholder="Rechercher un dossier..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="w-full text-xs py-2 bg-white dark:bg-[#121824] border border-gray-200 dark:border-white/5 rounded-2xl pl-10 pr-4 placeholder:text-slate-400 text-slate-800 dark:text-white outline-none focus:border-[#00209F] focus:ring-1 focus:ring-[#00209F]"
          />
        </div>
      </div>

      {/* Secondary Status Filters */}
      <div className="flex items-center justify-between flex-wrap gap-4 pt-2">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex gap-1">
            {(['all', 'pending', 'approved', 'rejected'] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  statusFilter === st
                    ? 'bg-[#00209F]/10 dark:bg-white/10 text-[#00209F] dark:text-white'
                    : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5'
                }`}
              >
                {st === 'all' ? 'Tous les dossiers' : st === 'pending' ? 'En Attente' : st === 'approved' ? 'Acceptés' : 'Déclinés'}
              </button>
            ))}
          </div>

          {/* Dynamic source choice dropdown filter depending on active sub-tab category */}
          <div className="flex items-center gap-2">
            <label className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest whitespace-nowrap">
              {activeSubTab === 'formation' ? 'PROVENANCE FORMATION' : activeSubTab === 'evenement' ? 'PROVENANCE ÉVÉNEMENT' : 'PROVENANCE ACTIVITÉ'} :
            </label>
            <select
              value={selectedTargetTitle}
              onChange={(e) => setSelectedTargetTitle(e.target.value)}
              className="text-xs font-bold py-2.5 px-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25 rounded-[1rem] text-slate-800 dark:text-slate-250 shadow-sm outline-none focus:ring-2 focus:ring-[#00209F]/50 dark:focus:ring-white/30 transition-all duration-300 cursor-pointer max-w-[320px] truncate"
            >
              <option value="all">
                {activeSubTab === 'formation' ? 'Toutes les formations (Même créées)' : activeSubTab === 'evenement' ? 'Tous les événements' : 'Toutes les activités'}
              </option>
              {activeSubTab === 'formation' && (
                <>
                  <optgroup label="Formations Standard">
                    {STATIC_TRAININGS.map((title) => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </optgroup>
                  {dbTrainings.length > 0 && (
                    <optgroup label="Formations Créées (DB)">
                      {dbTrainings.map((t) => (
                        <option key={t.id} value={t.title}>{t.title}</option>
                      ))}
                    </optgroup>
                  )}
                </>
              )}
              {activeSubTab === 'evenement' && (
                <>
                  <optgroup label="Événements Standard">
                    {STATIC_EVENTS.map((title) => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </optgroup>
                  {dbEvents.length > 0 && (
                    <optgroup label="Événements Créés (DB)">
                      {dbEvents.map((ev) => (
                        <option key={ev.id} value={ev.title}>{ev.title}</option>
                      ))}
                    </optgroup>
                  )}
                </>
              )}
              {activeSubTab === 'activite' && (
                <>
                  <optgroup label="Activités Standard">
                    {STATIC_ACTIVITIES.map((title) => (
                      <option key={title} value={title}>{title}</option>
                    ))}
                  </optgroup>
                  {dbActivities.length > 0 && (
                    <optgroup label="Activités Créées (DB)">
                      {dbActivities.map((act) => (
                        <option key={act.id} value={act.title}>{act.title}</option>
                      ))}
                    </optgroup>
                  )}
                </>
              )}
            </select>
          </div>
        </div>

        <p className="text-[10px] text-slate-400 font-bold tracking-wider uppercase font-mono">
          {filteredList.length} dossier{filteredList.length > 1 ? 's' : ''} correspondant{filteredList.length > 1 ? 's' : ''}
        </p>
      </div>

      {/* Loading state indicator */}
      {loading ? (
        <div className="flex flex-col items-center justify-center p-20 bg-white/20 dark:bg-white/3 rounded-[2.5rem] border border-gray-150 dark:border-white/5">
          <Sparkles className="w-8 h-8 text-[#E31837] animate-pulse mb-3" />
          <p className="text-xs font-semibold text-slate-500">Chargement des demandes d'inscription...</p>
        </div>
      ) : filteredList.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center p-16 bg-white/20 dark:bg-white/2 rounded-[2.5rem] border border-dashed border-gray-200 dark:border-white/10">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center text-slate-400 mb-4">
            <Filter className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-slate-700 dark:text-white">Aucun dossier trouvé</h4>
          <p className="text-xs text-slate-400 max-w-sm mt-1">Il n'y a aucune inscription de type {activeSubTab === 'formation' ? 'formation' : activeSubTab === 'evenement' ? 'événement' : 'activité'} correspondant à vos filtres actuels.</p>
        </div>
      ) : (
        /* Symmetrical Rich Grid layout of Application Cards */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-6">
          {filteredList.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-[2.5rem] border p-6 sm:p-8 bg-white dark:bg-white/3 flex flex-col justify-between transition-all duration-300 shadow-sm hover:translate-y-[-2px] ${
                item.status === 'approved'
                  ? 'border-emerald-500/20 shadow-[0_10px_35px_rgba(16,185,129,0.02)]'
                  : item.status === 'rejected'
                  ? 'border-rose-500/10 opacity-80'
                  : 'border-yellow-500/20 shadow-[0_10px_35px_rgba(245,158,11,0.02)]'
              }`}
            >
              
              {/* Header Info */}
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    
                    {/* Inner Badge categorization */}
                    <span className={`text-[8px] font-black tracking-widest uppercase px-2.5 py-1 rounded-full ${
                      activeSubTab === 'formation'
                        ? 'bg-[#00209F]/10 text-[#00209F] dark:bg-[#00209F]/20 dark:text-blue-300'
                        : activeSubTab === 'evenement'
                        ? 'bg-[#E31837]/10 text-[#E31837] dark:bg-[#E31837]/20 dark:text-red-300'
                        : 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300'
                    }`}>
                      {classifyAdmission(item).toUpperCase()}
                    </span>

                    {/* Status indicator */}
                    <span className={`text-[8px] font-black tracking-widest uppercase px-2 py-0.5 rounded-md ${
                      item.status === 'approved'
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : item.status === 'rejected'
                        ? 'bg-rose-500/15 text-rose-600'
                        : 'bg-amber-500/15 text-amber-600 dark:text-amber-400 animate-pulse'
                    }`}>
                      {item.status === 'approved' ? 'Admis' : item.status === 'rejected' ? 'Refusé' : 'En Attente'}
                    </span>
                  </div>

                  {/* Submission date */}
                  <div className="text-[9px] font-mono text-slate-400 px-3 py-1 rounded-xl bg-slate-50 dark:bg-black/10 border border-gray-150/40 dark:border-white/5 shrink-0">
                    {safeFormatDate(item.createdAt || item.date)}
                  </div>
                </div>

                <div className="mb-6">
                  <span className="text-[10px] font-black text-[#E31837] uppercase tracking-[0.2em] block mb-1">PROGRAMME / ÉVÉNEMENT :</span>
                  <h3 className="text-xl font-black font-serif text-[#00209F] dark:text-white leading-tight tracking-tight">
                    {item.targetTitle}
                  </h3>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2 py-0.5 rounded-md bg-slate-50 dark:bg-white/5 border border-gray-100 dark:border-white/5">
                      {item.type || 'Inscription Directe'}
                    </span>
                  </div>
                </div>

                {/* Candidate detail frame */}
                <div className="bg-slate-50 dark:bg-black/20 border border-gray-100 dark:border-white/5 rounded-2xl p-4 gap-3 mb-4 space-y-2 text-left">
                  <div className="flex items-center justify-between border-b border-dashed border-gray-200 dark:border-white/10 pb-2 mb-2">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-100 font-serif uppercase tracking-wider">{item.name}</p>
                    <button 
                      onClick={() => handleCopyText(item.name, item.id + '-name')}
                      className="text-slate-400 hover:text-slate-600"
                      title="Copier le nom"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                    <span className="flex items-center gap-1.5 min-w-0">
                      <Mail className="w-3.5 h-3.5 shrink-0 text-[#00209F]" />
                      <a href={`mailto:${item.email}`} className="truncate hover:underline select-all">{item.email}</a>
                    </span>
                    <button 
                      onClick={() => handleCopyText(item.email, item.id + '-email')}
                      className="text-slate-400 hover:text-slate-600 shrink-0 ml-2"
                      title="Copier l'email"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {item.phone && (
                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                      <span className="flex items-center gap-1.5 min-w-0">
                        <Phone className="w-3.5 h-3.5 shrink-0 text-emerald-600" />
                        <a href={`tel:${item.phone}`} className="hover:underline select-all">{item.phone}</a>
                      </span>
                      <button 
                        onClick={() => handleCopyText(item.phone || '', item.id + '-phone')}
                        className="text-slate-400 hover:text-slate-600 shrink-0"
                        title="Copier le téléphone"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Responses/Motivation markdown area */}
                {item.motivation && (
                  <div className="mt-2 text-left">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">RÉPONSES DU CANDIDAT :</span>
                    <div className="bg-slate-50/80 dark:bg-white/2 rounded-2xl p-4 border border-gray-100 dark:border-white/5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-sans max-h-36 overflow-y-auto custom-scrollbar whitespace-pre-wrap">
                      {item.motivation}
                    </div>
                  </div>
                )}
              </div>

              {/* Functional Actions Group including Accepts Email send trigger */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-6 pt-4 border-t border-gray-100 dark:border-white/5">
                
                {/* Delete button wrapper */}
                <div className="flex items-center gap-1.5">
                  {confirmDeleteId === item.id ? (
                    <button
                      onClick={() => handleDeleteRequest(item.id)}
                      className="bg-rose-600 hover:bg-rose-700 text-white rounded-xl px-3 py-2 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5 animate-bounce" />
                      Confirmer la suppression
                    </button>
                  ) : (
                    <button
                      onClick={() => setConfirmDeleteId(item.id)}
                      className="text-slate-400 hover:text-rose-600 p-2 rounded-xl hover:bg-rose-500/10 transition-colors"
                      title="Supprimer la demande"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                  {confirmDeleteId === item.id && (
                    <button 
                      onClick={() => setConfirmDeleteId(null)}
                      className="text-xs p-1.5 text-slate-400 hover:text-slate-600 rounded-lg dark:hover:bg-slate-800"
                    >
                      Annuler
                    </button>
                  )}
                </div>

                {/* Admission Accept or Reject Actions */}
                <div className="flex items-center gap-2 justify-end">
                  
                  {/* Rejected action toggle */}
                  {item.status !== 'rejected' && (
                    <button
                      onClick={() => handleUpdateStatus(item.id, 'rejected')}
                      className="px-3.5 py-2 hover:bg-[#E31837] hover:text-white text-[#E31837] px-3.5 py-2 border border-transparent rounded-xl text-[10px] font-bold uppercase tracking-wider transition-colors bg-rose-50/20 dark:bg-rose-950/10 cursor-pointer flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" />
                      DÉCLINER
                    </button>
                  )}

                  {/* Standard Pending fallback */}
                  {item.status === 'rejected' && (
                    <button
                      onClick={() => handleUpdateStatus(item.id, 'pending')}
                      className="px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Remettre en attente
                    </button>
                  )}

                  {/* Standard approved fallback */}
                  {item.status === 'approved' && (
                    <button
                      onClick={() => handleUpdateStatus(item.id, 'pending')}
                      className="px-3.5 py-2 hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Remettre en attente
                    </button>
                  )}

                  {/* Primary Accept button */}
                  {item.status !== 'approved' && (
                    <button
                      onClick={() => handleUpdateStatus(item.id, 'approved')}
                      className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500 hover:text-white text-emerald-600 dark:text-emerald-400 border border-transparent transition-all rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      ACCEPTER
                    </button>
                  )}

                </div>

              </div>
              
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
