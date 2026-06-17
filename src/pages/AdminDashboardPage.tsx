import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Calendar, 
  FileEdit, 
  ShieldCheck, 
  UserX, 
  UserCheck, 
  PlusCircle, 
  Clock, 
  MapPin, 
  Folder, 
  Inbox,
  TrendingUp,
  ChevronDown, 
  ChevronRight, 
  Save, 
  CheckCircle, 
  FileText, 
  Newspaper,
  Search,
  Eye,
  LogOut,
  Sparkles,
  Loader2,
  Info,
  Lock,
  Compass,
  Briefcase,
  Megaphone,
  BookOpen,
  Home,
  User,
  Settings,
  ClipboardList
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import HaloGradient from '../components/HaloGradient';
import { useAuth } from '../hooks/AuthContext';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User as FirebaseUser, sendPasswordResetEmail } from 'firebase/auth';
import { collection, onSnapshot, updateDoc, doc, query, addDoc, deleteDoc, where, getDocs } from 'firebase/firestore';
import { createNotification } from '../services/notificationService';
import { departments } from '../data/departments';

// Import our new extracted modular subcomponents
import AdminAccountsTab, { UserAccount } from '../components/admin/AdminAccountsTab';
import AdminAgendaTab from '../components/admin/AdminAgendaTab';
import AdminContentTab from '../components/admin/AdminContentTab';
import AdminTasksTab from '../components/admin/AdminTasksTab';
import AdminOrganisationTab from '../components/admin/AdminOrganisationTab';
import AdminMediaTab from '../components/admin/AdminMediaTab';
import AdminProgrammesTab from '../components/admin/AdminProgrammesTab';
import AdminTestimonialsTab from '../components/admin/AdminTestimonialsTab';
import AdminAchievementsTab from '../components/admin/AdminAchievementsTab';
import AdminApplicationsTab from '../components/admin/AdminApplicationsTab';
import AdminInscriptionsTab from '../components/admin/AdminInscriptionsTab';
import AdminPartnersTab from '../components/admin/AdminPartnersTab';
import AdminGalleryTab from '../components/admin/AdminGalleryTab';
import AdminStatsTab from '../components/admin/AdminStatsTab';
import AdminGateway from '../components/admin/AdminGateway';

export interface CMSItem {
  key: string;
  title: string;
  content: string;
  updatedAt: string;
}

export default function AdminDashboardPage() {
  const { username, avatarUrl, logout, role, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  
  const [isGateUnlocked, setIsGateUnlocked] = useState(
    () => sessionStorage.getItem('lepaeh_admin_gate') === 'true'
  );
  
  // Tab State matching layout tabs
  const [activeTab, setActiveTab] = useState<'stats' | 'accounts' | 'agenda' | 'content' | 'tasks' | 'organisation' | 'media' | 'programmes' | 'testimonials' | 'achievements' | 'app-rejoindre' | 'app-partenariat' | 'inscriptions' | 'partners' | 'gallery'>('stats');
  
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const isAdmin = isGateUnlocked; // For UI purposes within the dashboard
  const isAuthChecking = authLoading;

  useEffect(() => {
    // Role is now managed by AuthContext
  }, []);

  // --- TAB 1: USER ACCOUNTS STATES ---
  const [users, setUsers] = useState<UserAccount[]>([]);

  useEffect(() => {
    if (!isAdmin) return;

    // departments.forEach(async (dept, index) => {
    //     await setDoc(doc(db, 'departments', `dept_${index}`), { name: dept });
    // });
    
    const q = query(collection(db, 'users'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const usersData: UserAccount[] = snapshot.docs.map(doc => {
        const data = doc.data();
        return {
          id: doc.id,
          name: `${data.firstName || ''} ${data.lastName || ''}`.trim(),
          department: data.department || 'N/A',
          role: data.role || 'user',
          status: data.status || 'pending',
          email: data.email || 'N/A'
        };
      });
      setUsers(usersData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'users');
    });
    return () => unsubscribe();
  }, [isAdmin]);

  // --- TAB 2: EVENTS & AGENDA PLANNER STATES ---
  const [events, setEvents] = useState<any[]>([]);

  // Form Fields
  const [eventTitle, setEventTitle] = useState('');
  const [eventCategory, setEventCategory] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [eventTimeRange, setEventTimeRange] = useState('');
  const [eventDepartment, setEventDepartment] = useState('Tous les Pôles');
  const [eventLocation, setEventLocation] = useState('Visioconférence Google Meet');
  const [eventDescription, setEventDescription] = useState('');

  // Firestore sync for events
  useEffect(() => {
    if (!isAdmin) return;
    
    const q = query(collection(db, 'events'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const eventsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().date?.toDate ? doc.data().date.toDate() : new Date(doc.data().date)
      }));
      setEvents(eventsData);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'events');
    });
    return () => unsubscribe();
  }, [isAdmin]);

  // --- TAB 3: CONTENT CMS STATES ---
  const [cmsItems, setCmsItems] = useState<CMSItem[]>(() => {
    const cached = localStorage.getItem('lepaeh_cms_content');
    if (cached) return JSON.parse(cached);
    return [
      { key: 'org_missions', title: 'Missions Institutionnelles', content: 'Notre mission centrale est d\'ériger un écosystème de ralliement scientifique de boursiers, praticiens et experts académiques dévoués au développement holistique du territoire.', updatedAt: 'Modifié il y a 3j par l\'Admin' },
      { key: 'org_vision', title: 'Vision Stratégique 2030', content: 'Devenir le levier d\'excellence de référence intégrant innovation technologique ouverte, formation certifiante doctorale, et éthique d\'intervention pour la souveraineté scientifique.', updatedAt: 'Modifié il y a 5j par l\'Admin' },
      { key: 'org_valeurs', title: 'Valeurs Clés & Rigueur', content: 'Intégrité académique, Interdépendance de recherche, Transmission inclusive intergénérationnelle, Diversité disciplinaire.', updatedAt: 'Modifié la semaine dernière' },
      { key: 'team_membres', title: 'Membres & Conseil Scientifique', content: 'Coprésidences d\'Honneur : Pr. Alix Raymond (Technologie & IA) & Dr. Marie-Laure Celestin (Affaires Juridiques). Secrétariat : M. Jean-Baptiste Duval.', updatedAt: 'Modifié le mois dernier' },
      { key: 'team_engrenages', title: 'Pôles Cinématiques d\'Interdépendance', content: '8 Pôles s\'articulant en symbiose : Conseil d\'Administration, Direction Financière, Département Juridique, Communication, Marketing, Santé, Logistique, Comité Disciplinaire.', updatedAt: 'Synchronisé avec la structure du site' },
      { key: 'media_articles', title: 'Registre d\'Articles Scientifiques', content: 'Recherche-Action en IA alternative appliquée aux transitions climatiques tropicales : Un nouveau jalon méthodologique parachevé pour LEPAEH en 2026.', updatedAt: 'Modifié il y a 2j par l\'Admin' },
      { key: 'media_news', title: 'News, Communiqués & Alertes Flash', content: 'Le portail de bourses LEPAEH de recherche doctorale 2026-2027 est officiellement ouvert ! Les dossiers d\'occupation scientifique sont acceptés sous 30 jours.', updatedAt: 'Modifié hier par l\'Admin' },
      { key: 'prog_formations', title: 'Syllabus de Formations Spécialisées', content: '1. Machine Learning appliqué aux Sols (12 modules théoriques) • 2. Éléments Fondamentaux de Droit Public & Protection Institutionnelle (6 dossiers de cas).', updatedAt: 'Modifié il y a 4j par l\'Admin' },
      { key: 'prog_evenements', title: 'Séances, Colloques & Conférences', content: 'Grande Table Ronde d\'Interdépendance des Pôles : Tous les trimestres en direct du siège opérationnel LEPAEH.', updatedAt: 'Modifié il y a 8j par l\'Admin' }
    ];
  });

  // CMS internal States
  const [expandedSection, setExpandedSection] = useState<string | null>('organisation');
  const [activeCMSKey, setActiveCMSKey] = useState<string>('org_missions');
  const [editorText, setEditorText] = useState('');

  // Auto load active item content into editor
  const activeCMSItem = cmsItems.find(item => item.key === activeCMSKey) || cmsItems[0];
  
  useEffect(() => {
    if (activeCMSItem) {
      setEditorText(activeCMSItem.content);
    }
  }, [activeCMSKey]);

  // Badge state counters
  const [admissionsCount, setAdmissionsCount] = useState(0);
  const [partnershipsCount, setPartnershipsCount] = useState(0);
  const [inscriptionsCount, setInscriptionsCount] = useState(0);
  const [tasksCount, setTasksCount] = useState(0);

  useEffect(() => {
    if (!isAdmin) return;

    // Fetch admissions to count pending
    const unsubscribeAdmissions = onSnapshot(query(collection(db, 'admissions'), where('status', '==', 'pending')), (snapshot) => {
      let apps = 0;
      let ins = 0;
      
      snapshot.docs.forEach(doc => {
        const item = doc.data() as any;
        const typeStr = (item.type || '').toLowerCase();
        const titleStr = (item.targetTitle || '').toLowerCase();

        const isMembership = 
          typeStr.includes('équipe') || typeStr.includes('bénévolat') || typeStr.includes('benevolat') || 
          typeStr.includes('candidat') || typeStr.includes('adhesion') || typeStr.includes('adhésion');

        const isInscriptionRegistration = !isMembership && !(
          titleStr.includes('bénévolat') || titleStr.includes('benevolat') || 
          titleStr.includes('stage') || titleStr.includes('expertise') || titleStr.includes('candidature')
        );

        if (isMembership) apps++;
        if (isInscriptionRegistration) ins++;
      });
      
      setAdmissionsCount(apps);
      setInscriptionsCount(ins);
    });

    const unsubscribePartnerships = onSnapshot(query(collection(db, 'partnership_requests'), where('status', '==', 'pending')), (snapshot) => {
      setPartnershipsCount(snapshot.size);
    });

    const unsubscribeTasks = onSnapshot(query(collection(db, 'tasks'), where('status', '==', 'pending')), (snapshot) => {
      setTasksCount(snapshot.size);
    });

    return () => {
      unsubscribeAdmissions();
      unsubscribePartnerships();
      unsubscribeTasks();
    };
  }, [isAdmin]);

  // Alert/Toast helper
  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => {
      setSuccessToast(null);
    }, 4500);
  };



  const simulateLogout = async () => {
    try {
      await signOut(auth);
      sessionStorage.removeItem('lepaeh_admin_gate');
      setIsGateUnlocked(false);
      triggerToast('Déconnexion effectuée avec succès.');
      navigate('/login');
    } catch (error) {
      console.error(error);
      triggerToast('Erreur lors de la déconnexion.');
    }
  };

  // User Actions
  const handleUserStatusChange = async (id: string, currentStatus: string, action: 'accept' | 'activate' | 'suspend') => {
    let nextStatus: 'active' | 'suspended' | 'pending' = 'pending';
    
    if (action === 'accept' || action === 'activate') nextStatus = 'active';
    if (action === 'suspend') nextStatus = 'suspended';

    try {
      await updateDoc(doc(db, 'users', id), { status: nextStatus });
      triggerToast(`Le statut du compte a été mis à jour avec succès.`);
    } catch (error) {
      console.error("Error updating user status:", error);
      triggerToast('Erreur lors de la mise à jour du statut.');
    }
  };

  const handlePasswordReset = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      triggerToast(`Un e-mail de réinitialisation a été envoyé à ${email}.`);
    } catch (error) {
      console.error("Error sending password reset email:", error);
      triggerToast('Erreur lors de l\'envoi de l\'e-mail de réinitialisation.');
    }
  };

  // Agenda Action
  const handleAddMasterEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventTitle || !eventDate || !eventTimeRange) {
      triggerToast('Champs obligatoires manquants.');
      return;
    }

    try {
      const docRef = await addDoc(collection(db, 'events'), {
        title: eventTitle,
        category: eventCategory,
        date: new Date(eventDate + 'T12:00:00'),
        timeRange: eventTimeRange,
        department: eventDepartment,
        location: eventLocation,
        description: eventDescription || 'Aucune description spécifiée.'
      });

      // Create notification
      await createNotification({
        title: `Nouvel événement : ${eventTitle}`,
        description: eventDescription || 'Un nouvel événement a été ajouté à l\'agenda.',
        category: 'activités',
        targetId: docRef.id
      });

      triggerToast(`L'événement "${eventTitle}" a été publié !`);

      // Reset Form
      setEventTitle('');
      setEventCategory('');
      setEventDate('');
      setEventTimeRange('');
      setEventDescription('');
    } catch (e) {
      console.error(e);
      triggerToast('Erreur lors de la publication.');
    }
  };

  const handleDeleteEvent = async (id: string) => {
    console.log("DEBUG: handleDeleteEvent called with ID:", id);
    if (!id) {
      console.error("DEBUG: No ID provided for deletion");
      return;
    }

    try {
      console.log("DEBUG: Proceeding to delete doc in Firestore...");
      await deleteDoc(doc(db, 'events', id));
      console.log("DEBUG: Firestore deleteDoc success for ID:", id);
      triggerToast('Événement supprimé avec succès.');
    } catch (error) {
      console.error("DEBUG: Error deleting event:", error);
      handleFirestoreError(error, OperationType.DELETE, `events/${id}`);
      triggerToast('Erreur lors de la suppression de l\'événement.');
    }
  };

  // CMS Action
  const handleSaveCMSContent = () => {
    const updatedCms = cmsItems.map(item => {
      if (item.key === activeCMSKey) {
        return {
          ...item,
          content: editorText,
          updatedAt: 'Modifié à l\'instant par l\'Admin'
        };
      }
      return item;
    });
    setCmsItems(updatedCms);
    localStorage.setItem('lepaeh_cms_content', JSON.stringify(updatedCms));
    triggerToast(`Mise à jour de la section "${activeCMSItem.title}" enregistrée.`);
  };

  const ADMIN_TABS = [
    { id: 'stats', label: 'Tableau de Bord', icon: TrendingUp, badge: 0 },
    { id: 'accounts', label: 'Comptes', icon: UserCheck, badge: 0 },
    { id: 'agenda', label: 'Agenda Master', icon: Calendar, badge: 0 },
    { id: 'content', label: 'Contenu (CMS)', icon: FileEdit, badge: 0 },
    { id: 'inscriptions', label: 'Inscriptions', icon: CheckCircle, badge: inscriptionsCount },
    { id: 'applications', label: 'Applications', icon: Inbox, badge: admissionsCount + partnershipsCount },
    { id: 'tasks', label: 'Tâches', icon: ClipboardList, badge: tasksCount },
    { id: 'organisation', label: 'Hiérarchie & Org.', icon: Users, badge: 0 },
  ];

  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-[#f8fafc] dark:bg-[#030712] pt-24 pb-24 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#E31837] animate-spin" />
      </div>
    );
  }

  // Gateway check for secondary numeric security - now the primary check for the Admin Dashboard
  if (!isGateUnlocked) {
    return <AdminGateway onSuccess={() => setIsGateUnlocked(true)} />;
  }

  // Authenticated View Matching Dashboard.tsx structure
  return (
    <div className="min-h-screen md:h-screen md:overflow-hidden bg-[#f8fafc] dark:bg-[#030712] text-slate-900 dark:text-slate-100 pt-20 sm:pt-24 pb-6 md:pt-24 md:pb-0 transition-colors duration-500 relative overflow-hidden font-lato selection:bg-[#E31837] selection:text-white">
      <HaloGradient color="navy" className="top-[-10%] left-[-10%] w-[50vw] h-[50vw] fixed" />
      <HaloGradient color="red" className="bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] fixed" />

      {/* TOAST SYSTEM ALERTS */}
      <AnimatePresence>
        {successToast && (
          <motion.div
            initial={{ opacity: 0, y: -45, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4"
          >
            <div role="alert" className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900/95 border border-amber-500/30 text-amber-600 dark:text-amber-300 shadow-[0_10px_30px_rgba(235,142,26,0.15)] backdrop-blur-md">
              <Sparkles className="w-5 h-5 text-amber-450 shrink-0 animate-pulse" />
              <div className="flex-1 text-xs font-semibold leading-relaxed text-left">
                {successToast}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row gap-8 relative z-10 min-h-[calc(100vh-6rem)] lg:h-[calc(100vh-7rem)] lg:overflow-hidden pb-4 lg:pb-0">
        
        {/* Desktop Sidebar (left 20-25%) */}
        <aside className="hidden lg:flex flex-col w-64 lg:w-72 shrink-0 h-full lg:max-h-[calc(100vh-8.5rem)] sticky top-24 mt-4 pb-4">
          <div className="w-full h-full rounded-[2.5rem] bg-white/70 dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_0_50px_rgba(0,32,159,0.1)] p-5 lg:p-6 flex flex-col justify-between overflow-y-auto custom-scrollbar">
            <div>
              <div className="mb-6 px-4">
                <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#E31837] block mb-2 font-bold">CONSOLE DE CONTRÔLE</span>
                <h1 className="text-xl font-bold font-serif text-[#00209F] dark:text-white uppercase tracking-tight">Espace Admin</h1>
              </div>

              <div className="space-y-1.5">
                <Link
                  to="/"
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group text-slate-600 dark:text-slate-400 hover:bg-[#E31837]/10 hover:text-[#E31837] dark:hover:text-[#E31837]"
                >
                  <Home className="w-5 h-5 text-[#E31837] group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold uppercase tracking-widest bg-transparent border-none outline-none">
                    Retour Accueil
                  </span>
                </Link>

                <div className="h-[1px] bg-gray-200/60 dark:bg-white/10 my-2" />

                {ADMIN_TABS.map((tab) => {
                  const isActive = tab.id === 'content' 
                    ? ['content', 'media', 'programmes', 'testimonials', 'achievements', 'partners', 'gallery'].includes(activeTab)
                    : tab.id === 'applications'
                    ? ['app-rejoindre', 'app-partenariat'].includes(activeTab)
                    : activeTab === tab.id;
                  
                  if (tab.id === 'content') {
                    let subLabel = 'Sélectionner...';
                    if (activeTab === 'content') subLabel = 'Textes du site';
                    if (activeTab === 'partners') subLabel = 'Partenaires';
                    if (activeTab === 'gallery') subLabel = 'Galerie';
                    if (activeTab === 'media') subLabel = 'Médias';
                    if (activeTab === 'programmes') subLabel = 'Programmes';
                    if (activeTab === 'testimonials') subLabel = 'Témoignages';
                    if (activeTab === 'achievements') subLabel = 'Réalisations';

                    return (
                      <div key={tab.id} className="relative w-full">
                        {/* Beautifully styled button container that mirrors tab look but acts as a dynamic dropdown */}
                        <div
                          className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl transition-all duration-300 group cursor-pointer ${
                            isActive 
                            ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-md' 
                            : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-white/5 hover:text-[#00209F] dark:hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <tab.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#E31837]'}`} />
                            <div className="text-left min-w-0">
                              <span className="text-xs font-bold uppercase tracking-widest block truncate">
                                {tab.label}
                              </span>
                              <span className={`text-[10px] block truncate transition-colors ${isActive ? 'text-amber-250 font-bold' : 'text-slate-400'}`}>
                                {subLabel}
                              </span>
                            </div>
                          </div>
                          <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#00209F]'}`} />
                        </div>

                        {/* Dropdown HTML native overlay select inside/on the button itself */}
                        <select
                          value={['content', 'media', 'programmes', 'testimonials', 'achievements', 'partners', 'gallery'].includes(activeTab) ? activeTab : 'content'}
                          onChange={(e) => {
                            setActiveTab(e.target.value as any);
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                          title="Sélectionner le segment de contenu"
                        >
                          <option value="content">Textes du site</option>
                          <option value="partners">Partenaires</option>
                          <option value="gallery">Galerie d'Impact</option>
                          <option value="media">Médias</option>
                          <option value="programmes">Programmes</option>
                          <option value="testimonials">Témoignages</option>
                          <option value="achievements">Réalisations</option>
                        </select>
                      </div>
                    );
                  }

                  if (tab.id === 'applications') {
                    let subLabel = 'Sélectionner...';
                    if (activeTab === 'app-rejoindre') subLabel = 'Rejoindre';
                    if (activeTab === 'app-partenariat') subLabel = 'Partenariats';

                    return (
                      <div key={tab.id} className="relative w-full">
                        {/* Beautifully styled button container that mirrors tab look but acts as a dynamic dropdown */}
                        <div
                          className={`w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl transition-all duration-300 group cursor-pointer ${
                            isActive 
                            ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-md' 
                            : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-white/5 hover:text-[#00209F] dark:hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <tab.icon className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#E31837]'}`} />
                            <div className="text-left min-w-0">
                              <span className="text-xs font-bold uppercase tracking-widest block truncate">
                                {tab.label}
                              </span>
                              <span className={`text-[10px] block truncate transition-colors ${isActive ? 'text-amber-250 font-bold' : 'text-slate-400'}`}>
                                {subLabel}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {tab.badge && tab.badge > 0 ? (
                              <span className="bg-[#E31837] text-white text-[9px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center ml-1">
                                {tab.badge}
                              </span>
                            ) : null}
                            <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#00209F]'}`} />
                          </div>
                        </div>

                        {/* Dropdown HTML native overlay select inside/on the button itself */}
                        <select
                          value={['app-rejoindre', 'app-partenariat'].includes(activeTab) ? activeTab : 'app-rejoindre'}
                          onChange={(e) => {
                            setActiveTab(e.target.value as any);
                          }}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                          title="Sélectionner le type de candidatures"
                        >
                          <option value="app-rejoindre">Candidatures LEPAEH</option>
                          <option value="app-partenariat">Partenariats</option>
                        </select>
                      </div>
                    );
                  }

                  return (
                    <div key={tab.id} className="space-y-1 relative">
                      <button
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-2xl transition-all duration-300 group ${
                          isActive 
                          ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-md' 
                          : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-white/5 hover:text-[#00209F] dark:hover:text-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <tab.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#E31837]'}`} />
                          <span className="text-xs font-bold uppercase tracking-widest bg-transparent border-none outline-none">
                            {tab.label}
                          </span>
                        </div>
                        {tab.badge && tab.badge > 0 ? (
                          <span className="bg-[#E31837] text-white text-[9px] font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center ml-2">
                            {tab.badge}
                          </span>
                        ) : null}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <Link
              to="/"
              className="mt-4 flex items-center gap-3 px-4 py-3 rounded-2xl text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-white/5 hover:text-[#00209F] dark:hover:text-white transition-all duration-300 group border border-dashed border-slate-200 dark:border-slate-800"
            >
              <Home size={18} className="text-slate-400 group-hover:text-[#00209F]" />
              <span className="text-xs font-black uppercase tracking-widest">Retour au Site</span>
            </Link>

            <button
              onClick={simulateLogout}
              className="mt-6 p-4 rounded-2xl border border-gray-100 dark:border-white/10 bg-white/50 dark:bg-black/20 flex flex-col items-center justify-center gap-2 w-full hover:bg-white/75 dark:hover:bg-white/10 transition-all group cursor-pointer"
            >
              <div className="h-11 w-11 rounded-full bg-gradient-to-tr from-[#00209F] to-[#E31837] p-[2px] shrink-0">
                <div className="h-full w-full rounded-full bg-white dark:bg-[#030712] flex items-center justify-center text-[#00209F] dark:text-white border-2 border-transparent overflow-hidden">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User size={20} />
                  )}
                </div>
              </div>
              <div className="text-center w-full min-w-0">
                <p className="text-xs font-bold text-slate-900 dark:text-white mb-0.5 group-hover:text-[#E31837] transition-colors truncate max-w-full px-2">ADMINISTRATEUR</p>
                <p className="text-[10px] font-semibold text-[#E31837]">Se déconnecter</p>
              </div>
            </button>
          </div>
        </aside>

        {/* Mobile/Tablet Top Navigation Bar */}
        <nav className="lg:hidden fixed top-4 left-4 right-4 z-50 rounded-[2rem] bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-gray-200/50 dark:border-white/10 shadow-2xl p-2 flex justify-between items-center">
          <Link
            to="/"
            className="p-3 sm:p-4 rounded-xl flex items-center justify-center transition-all duration-300 flex-1 text-slate-500 hover:text-[#E31837] hover:bg-white/10"
            title="Retour Accueil"
          >
            <Home className="w-5 h-5" />
          </Link>
          {ADMIN_TABS.map((tab) => {
            const isContentTab = tab.id === 'content';
            const isApplicationsTab = tab.id === 'applications';
            const isActive = isApplicationsTab
              ? ['app-rejoindre', 'app-partenariat'].includes(activeTab)
              : isContentTab 
              ? ['content', 'media', 'programmes', 'testimonials', 'achievements', 'partners', 'gallery'].includes(activeTab) 
              : activeTab === tab.id;
            
            if (isContentTab) {
              return (
                <div key={tab.id} className="relative flex-1">
                  <button
                    type="button"
                    className={`w-full p-3 sm:p-4 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white' : 'text-slate-500 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                  </button>
                  {/* Invisible overlay select element on mobile Content button */}
                  <select
                    value={['content', 'media', 'programmes', 'testimonials', 'achievements', 'partners', 'gallery'].includes(activeTab) ? activeTab : 'content'}
                    onChange={(e) => setActiveTab(e.target.value as any)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    title="Sélectionner le segment de contenu"
                  >
                    <option value="content">Textes du site</option>
                    <option value="partners">Partenaires</option>
                    <option value="gallery">Galerie d'Impact</option>
                    <option value="media">Médias</option>
                    <option value="programmes">Programmes</option>
                    <option value="testimonials">Témoignages</option>
                    <option value="achievements">Réalisations</option>
                  </select>
                </div>
              );
            }

            if (isApplicationsTab) {
              return (
                <div key={tab.id} className="relative flex-1">
                  <button
                    type="button"
                    className={`w-full p-3 sm:p-4 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white' : 'text-slate-500 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                  </button>
                  {/* Invisible overlay select element on mobile Applications button */}
                  <select
                    value={['app-rejoindre', 'app-partenariat'].includes(activeTab) ? activeTab : 'app-rejoindre'}
                    onChange={(e) => setActiveTab(e.target.value as any)}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    title="Sélectionner le type de candidatures"
                  >
                    <option value="app-rejoindre">Candidatures LEPAEH</option>
                    <option value="app-partenariat">Partenariats</option>
                  </select>
                </div>
              );
            }

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`p-3 sm:p-4 rounded-xl flex items-center justify-center transition-all duration-300 flex-1 ${
                  isActive ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white' : 'text-slate-500 hover:text-white hover:bg-white/10'
                }`}
              >
                <tab.icon className="w-5 h-5" />
              </button>
            );
          })}
          <button 
            onClick={simulateLogout}
            className="p-3 sm:p-4 rounded-xl flex items-center justify-center transition-all duration-300 flex-1 text-slate-500 hover:text-white hover:bg-white/10"
            title="Se déconnecter"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 w-full mt-4 lg:mt-4 h-full lg:max-h-[calc(100vh-8.5rem)] lg:overflow-y-auto custom-scrollbar pb-32 lg:pb-6">
          <div className="w-full min-h-full rounded-[2.5rem] bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-[#00209F]/5 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 sm:p-10 lg:p-12 relative overflow-hidden">
            
            {/* Subtle inner glow */}
            <div className="absolute top-0 right-0 w-[30vw] h-[30vw] bg-[#00209F]/5 dark:bg-[#00209F]/10 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="relative z-10"
              >
                {activeTab === 'stats' && (
                  <AdminStatsTab />
                )}
                {activeTab === 'accounts' && (
                  <AdminAccountsTab 
                    users={users} 
                    handleUserStatusChange={handleUserStatusChange} 
                    handlePasswordReset={handlePasswordReset}
                  />
                )}
                  {activeTab === 'agenda' && (
                  <AdminAgendaTab 
                    events={events}
                    eventTitle={eventTitle}
                    setEventTitle={setEventTitle}
                    eventCategory={eventCategory}
                    setEventCategory={setEventCategory}
                    eventDate={eventDate}
                    setEventDate={setEventDate}
                    eventTimeRange={eventTimeRange}
                    setEventTimeRange={setEventTimeRange}
                    eventDepartment={eventDepartment}
                    setEventDepartment={setEventDepartment}
                    eventLocation={eventLocation}
                    setEventLocation={setEventLocation}
                    eventDescription={eventDescription}
                    setEventDescription={setEventDescription}
                    handleAddMasterEvent={handleAddMasterEvent}
                    handleDeleteEvent={handleDeleteEvent}
                  />
                )}
                {activeTab === 'content' && (
                  <AdminContentTab 
                    expandedSection={expandedSection}
                    setExpandedSection={setExpandedSection}
                    activeCMSKey={activeCMSKey}
                    setActiveCMSKey={setActiveCMSKey}
                    activeCMSItem={activeCMSItem}
                    editorText={editorText}
                    setEditorText={setEditorText}
                    handleSaveCMSContent={handleSaveCMSContent}
                  />
                )}
                {activeTab === 'organisation' && (
                  <AdminOrganisationTab />
                )}
                {activeTab === 'partners' && (
                  <AdminPartnersTab />
                )}
                {activeTab === 'gallery' && (
                  <AdminGalleryTab />
                )}
                {activeTab === 'media' && (
                  <AdminMediaTab />
                )}
                {activeTab === 'tasks' && (
                  <AdminTasksTab />
                )}
                {activeTab === 'programmes' && (
                  <AdminProgrammesTab />
                )}
                {activeTab === 'testimonials' && (
                  <AdminTestimonialsTab />
                )}
                {activeTab === 'achievements' && (
                  <AdminAchievementsTab />
                )}
                {activeTab === 'inscriptions' && (
                  <AdminInscriptionsTab 
                    triggerToast={triggerToast}
                  />
                )}
                {['app-rejoindre', 'app-partenariat'].includes(activeTab) && (
                  <AdminApplicationsTab 
                    activeSubTab={activeTab === 'app-rejoindre' ? 'rejoindre' : 'partenariat'}
                    triggerToast={triggerToast}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

      </div>
    </div>
  );
}
