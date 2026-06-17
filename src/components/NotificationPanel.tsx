import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, updateDoc, doc, deleteDoc, limit } from 'firebase/firestore';
import { 
  Bell, 
  Check, 
  CheckSquare, 
  BookOpen, 
  Megaphone, 
  GraduationCap, 
  Sparkles,
  Search,
  CheckCircle2,
  Trash2,
  Clock,
  ChevronDown,
  Eye
} from 'lucide-react';

interface Notification {
  id: string;
  title: string;
  description: string;
  category: 'articles' | 'annonces officielles' | 'formations' | 'activités';
  createdAt: any;
  isRead: boolean;
  targetId?: string;
}

const CATEGORIES = [
  { id: 'all', label: 'Tout' },
  { id: 'articles', label: 'Articles' },
  { id: 'annonces officielles', label: 'Annonces officielles' },
  { id: 'formations', label: 'Formations' },
  { id: 'activités', label: 'Activités' }
];

export default function NotificationPanel() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch real notifications from Firestore
  useEffect(() => {
    const q = query(
      collection(db, 'notifications'), 
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Notification[];
      setNotifications(data);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching notifications:", error);
      setIsLoading(false);
    });
    
    return () => unsubscribe();
  }, []);

  // Handle Mark as Read / Toggle Active details
  const handleToggleRead = async (id: string, notif: Notification) => {
    // Expand or collapse
    setExpandedId(prev => (prev === id ? null : id));
    
    // Set notification as read in Firestore
    if (!notif.isRead) {
      try {
        await updateDoc(doc(db, 'notifications', id), { isRead: true });
      } catch (error) {
        console.error("Error marking notification as read:", error);
      }
    }
  };

  // Mark all notifications as read in Firestore
  const handleMarkAllAsRead = async () => {
    const unread = notifications.filter(n => !n.isRead);
    for (const notif of unread) {
      try {
        await updateDoc(doc(db, 'notifications', notif.id), { isRead: true });
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Remove individual notification from Firestore
  const handleDeleteNotification = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering expand behavior
    if (expandedId === id) setExpandedId(null);
    try {
      await deleteDoc(doc(db, 'notifications', id));
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };

  // Helper for human-readable time ago
  const formatTimeAgo = (timestamp: any) => {
    if (!timestamp) return 'À l\'instant';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return `Il y a ${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `Il y a ${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `Il y a ${hours}h`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `Il y a ${days}j`;
    
    return date.toLocaleDateString('fr-FR');
  };

  // Navigation helper based on category
  const handleGoToTarget = (category: string, targetId?: string) => {
    switch (category) {
      case 'articles':
        navigate('/media/articles', { state: { highlightId: targetId } });
        break;
      case 'annonces officielles':
        navigate('/media/annonces', { state: { highlightId: targetId } });
        break;
      case 'formations':
        navigate('/programme/formations', { state: { highlightId: targetId } });
        break;
      case 'activités':
        navigate('/programme/activites', { state: { highlightId: targetId } });
        break;
    }
  };

  // Filter notifications according to search inquiry and Active Category Tab
  const filteredNotifications = useMemo(() => {
    return notifications.filter(notif => {
      // Tab Filtering
      const matchTab = activeTab === 'all' || notif.category === activeTab;
      if (!matchTab) return false;

      // Search query filtering (Title & Description)
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase();
      return (
        notif.title.toLowerCase().includes(q) ||
        notif.description.toLowerCase().includes(q)
      );
    });
  }, [notifications, activeTab, searchQuery]);

  // Compute Unread Count for badge indications
  const unreadCount = useMemo(() => {
    return notifications.filter(n => !n.isRead).length;
  }, [notifications]);

  // Compute counts for each category to show on individual tabs
  const getCategoryCount = (catId: string) => {
    if (catId === 'all') return notifications.length;
    return notifications.filter(n => n.category === catId).length;
  };

  const getUnreadCategoryCount = (catId: string) => {
    if (catId === 'all') return notifications.filter(n => !n.isRead).length;
    return notifications.filter(n => n.category === catId && !n.isRead).length;
  };

  // Icon Helper for Categories
  const renderCategoryIcon = (category: string) => {
    switch (category) {
      case 'annonces officielles':
        return <Megaphone className="w-4 h-4 text-[#E31837]" />;
      case 'formations':
        return <GraduationCap className="w-4 h-4 text-[#00209F]" />;
      case 'articles':
        return <BookOpen className="w-4 h-4 text-slate-500" />;
      case 'activités':
        return <Sparkles className="w-4 h-4 text-amber-500" />;
      default:
        return <Bell className="w-4 h-4 text-slate-400" />;
    }
  };

  // Stylized Badge Helper with exact LEPAEH Hex codes
  const renderCategoryBadge = (category: string) => {
    switch (category) {
      case 'annonces officielles':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-[#E31837]/10 text-[#E31837] border border-[#E31837]/20">
            Annonces
          </span>
        );
      case 'formations':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-[#00209F]/10 text-[#00209F] dark:text-blue-300 border border-[#00209F]/20">
            Formations
          </span>
        );
      case 'articles':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300 border border-slate-200 dark:border-white/10">
            Articles
          </span>
        );
      case 'activités':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-widest bg-amber-50 text-amber-750 dark:bg-amber-500/10 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20">
            Activités
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div id="lepaeh-notification-container" className="space-y-8 select-none w-full relative">
      {/* Decorative localized subtle gradient glows */}
      <div className="absolute -inset-[100%] max-w-[300%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#00209F]/5 via-[#E31837]/5 to-transparent opacity-60 dark:opacity-30 blur-[120px] pointer-events-none mix-blend-screen z-0" />

      {/* Page Header Section */}
      <div id="notif-header" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100 dark:border-white/15 relative z-10">
        <div>
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#E31837] mb-1 block">
            Centre de Communication
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif text-[#00209F] dark:text-white tracking-tight flex items-center gap-3">
            Flux de <span className="text-[#E31837]">Notifications</span>
            {unreadCount > 0 && (
              <span className="text-xs font-black bg-[#E31837] text-white px-2.5 py-1 rounded-full animate-pulse">
                {unreadCount} Nouvelle{unreadCount > 1 ? 's' : ''}
              </span>
            )}
          </h2>
        </div>

        {/* Global Marks Action Button inside the header */}
        {unreadCount > 0 && (
          <button
            id="mark-all-read-btn"
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-dashed border-[#00209F]/30 hover:border-[#E31837] text-[#00209F] dark:text-[#E31837] hover:text-[#E31837] dark:hover:text-amber-300 font-bold text-xs uppercase tracking-widest bg-white/30 dark:bg-white/5 cursor-pointer hover:bg-[#E31837]/5 transition-all"
          >
            <Check className="w-4 h-4" /> Tout marquer comme lu
          </button>
        )}
      </div>

      {/* Filtering Search input section */}
      <div id="search-section" className="relative z-10">
        <div className="relative max-w-md">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            id="search-notif-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher une annonce, un mot clé..."
            className="block w-full pl-11 pr-4 py-3 rounded-2xl bg-white/50 dark:bg-black/30 border border-gray-200/80 dark:border-white/10 text-slate-900 dark:text-white text-xs font-bold leading-normal placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-[#00209F] transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors text-xs font-bold"
            >
              Effacer
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs: Nav horizontal dynamic menu widget */}
      <div id="category-tabs-container" className="relative z-10">
        {/* Desktop & Tablet Categories Tabs */}
        <div className="hidden sm:flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((tab) => {
            const isActive = activeTab === tab.id;
            const tabCount = getCategoryCount(tab.id);
            const tabUnread = getUnreadCategoryCount(tab.id);

            return (
              <button
                key={tab.id}
                id={`tab-btn-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setExpandedId(null);
                }}
                className={`px-4.5 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest whitespace-nowrap border cursor-pointer transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white border-transparent shadow-[0_5px_15px_rgba(0,32,159,0.15)] ring-1 ring-white/10'
                    : 'bg-white/40 border-gray-200/60 dark:bg-white/5 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-white/10 hover:text-slate-900'
                }`}
              >
                {tab.id !== 'all' && (
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    tab.id === 'annonces officielles' ? 'bg-[#E31837]' :
                    tab.id === 'formations' ? 'bg-[#00209F]' :
                    tab.id === 'articles' ? 'bg-slate-400' : 'bg-amber-400'
                  }`} />
                )}
                <span>{tab.label}</span>
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-black ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                }`}>
                  {tabCount}
                </span>

                {tabUnread > 0 && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E31837]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Mobile Dropdown Categories list selector */}
        <div className="sm:hidden w-full relative">
          <label htmlFor="category-select" className="sr-only">Sélectionner une catégorie</label>
          <select
            id="category-select"
            value={activeTab}
            onChange={(e) => {
              setActiveTab(e.target.value);
              setExpandedId(null);
            }}
            className="w-full px-4 py-3 rounded-xl bg-white dark:bg-black/40 border border-gray-200/80 dark:border-white/10 text-slate-900 dark:text-white text-xs font-bold font-serif focus:outline-none focus:ring-1 focus:ring-[#00209F]"
          >
            {CATEGORIES.map((tab) => (
              <option key={tab.id} value={tab.id}>
                {tab.label} ({getCategoryCount(tab.id)})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Core Feed Grid Area */}
      <div id="notifications-feed-list" className="relative z-10 space-y-4">
        <AnimatePresence mode="popLayout">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notif, index) => {
              const isExpanded = expandedId === notif.id;
              
              // Determine borders color schema according to read & customized LEPAEH preferences
              const unreadBorder = !notif.isRead 
                ? 'border-l-4 border-l-[#E31837]' 
                : 'border-l-4 border-l-[#00209F]/20 dark:border-l-white/20';

              return (
                <motion.div
                  key={notif.id}
                  id={`notif-card-${notif.id}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  onClick={() => handleToggleRead(notif.id, notif)}
                  className={`relative overflow-hidden rounded-[1.8rem] bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-gray-200/80 dark:border-white/10 p-5 sm:p-6 cursor-pointer select-none transition-all duration-300 card-glow group ${unreadBorder} ${
                    isExpanded 
                      ? 'shadow-[0_8px_30px_rgba(0,32,159,0.06)] dark:shadow-[0_0_40px_rgba(227,24,55,0.05)] bg-white/60 dark:bg-white/10 ring-1 ring-[#00209F]/10 dark:ring-white/10 border-gray-300/60 dark:border-white/20' 
                      : 'hover:border-gray-300 dark:hover:border-white/20 hover:bg-white/60 dark:hover:bg-white/10'
                  }`}
                >
                  
                  {/* Outer decorative soft color mesh glow for premium vibe */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-[#00209F]/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="flex items-start gap-4 justify-between">
                    
                    {/* Visual Badge Category representation */}
                    <div className="flex items-start gap-3 flex-1 min-w-0">
                      <div className={`p-2.5 rounded-2xl hidden sm:flex items-center justify-center shrink-0 ${
                        notif.category === 'annonces officielles' ? 'bg-[#E31837]/10' :
                        notif.category === 'formations' ? 'bg-[#00209F]/10' :
                        notif.category === 'articles' ? 'bg-slate-100 dark:bg-white/5' : 'bg-amber-50 dark:bg-amber-500/10'
                      }`}>
                        {renderCategoryIcon(notif.category)}
                      </div>

                      <div className="space-y-1.5 flex-1 min-w-0">
                        {/* Tags and Timestamps row */}
                        <div className="flex flex-wrap items-center gap-2 text-[10px] font-black uppercase text-slate-450 tracking-wider">
                          {renderCategoryBadge(notif.category)}
                          
                          <span className="flex items-center gap-1 font-bold text-slate-400 dark:text-slate-450">
                            <Clock className="w-3.5 h-3.5" />
                            {formatTimeAgo(notif.createdAt)}
                          </span>

                          {!notif.isRead && (
                            <span className="px-2 py-0.5 rounded text-[8px] font-black tracking-widest text-[#E31837] bg-[#E31837]/10 uppercase">
                              Nouveau
                            </span>
                          )}
                        </div>

                        {/* Heading */}
                        <h3 className={`text-sm sm:text-base font-bold text-slate-800 dark:text-white leading-snug group-hover:text-[#00209F] dark:group-hover:text-amber-300 transition-colors ${
                          !notif.isRead ? 'font-black' : 'font-semibold'
                        }`}>
                          {notif.title}
                        </h3>

                        {/* Excerpt descriptor paragraph shown when collapsed */}
                        {!isExpanded && (
                          <p className="text-xs sm:text-sm font-light text-slate-500 dark:text-gray-400 leading-relaxed truncate max-w-full">
                            {notif.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Quick action buttons row (Delete / Trigger Chevron) */}
                    <div className="flex items-center gap-2 shrink-0 self-center">
                      <button
                        onClick={(e) => handleDeleteNotification(notif.id, e)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-[#E31837] hover:bg-slate-50 dark:hover:bg-white/10 transition-all md:opacity-0 md:group-hover:opacity-100 cursor-pointer"
                        title="Archiver"
                        aria-label="Supprimer la notification"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      
                      <div className={`text-slate-400 transition-transform duration-300 ${isExpanded ? 'rotate-180 text-[#E31837]' : ''}`}>
                        <ChevronDown className="w-4 h-4" />
                      </div>
                    </div>

                  </div>

                  {/* Complete details slide down panel block */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginTop: 16 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden border-t border-dashed border-gray-100 dark:border-white/10 pt-4 cursor-default"
                        onClick={(e) => e.stopPropagation()} // Stop propagation inside full content
                      >
                        <div className="space-y-4 pl-1 sm:pl-10">
                          
                          {/* Inner premium textual summary paragraphs */}
                          <div className="text-xs sm:text-sm font-light leading-relaxed text-slate-600 dark:text-gray-300 space-y-3 prose dark:prose-invert">
                            <p>{notif.description}</p>
                            
                            <button
                              onClick={() => handleGoToTarget(notif.category, notif.targetId)}
                              className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00209F] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#E31837] transition-all cursor-pointer shadow-lg shadow-blue-500/20"
                            >
                              <Search className="w-3 h-3" />
                              Voir le contenu détaillé
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 text-[11px] font-bold text-slate-450">
                            
                            {/* Author info removed or replaced by generic info if needed */}
                            <div className="flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full overflow-hidden border border-[#00209F]/10 bg-slate-100 dark:bg-white/5 flex items-center justify-center">
                                <Sparkles className="w-3 h-3 text-[#00209F]" />
                              </div>
                              <span className="text-slate-650 dark:text-slate-300">
                                Notification <span className="text-[#00209F] dark:text-white font-extrabold">Système LEPAEH</span>
                              </span>
                            </div>

                            {/* Precise calendar date */}
                            <span className="flex items-center gap-1 font-semibold">
                              Publié le : {notif.createdAt?.toDate ? notif.createdAt.toDate().toLocaleDateString('fr-FR') : 'Date récente'}
                            </span>
                          </div>

                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 px-6 text-center text-slate-400 dark:text-slate-500 flex flex-col items-center justify-center gap-3 bg-white/10 dark:bg-white/5 backdrop-blur-md rounded-[2.5rem] border border-dashed border-gray-200 dark:border-white/10"
            >
              <div className="w-14 h-14 rounded-full border border-dashed border-gray-300 dark:border-white/15 flex items-center justify-center text-slate-400 dark:text-slate-500">
                <Bell className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-700 dark:text-slate-350">Aucune notification disponible</p>
                <p className="text-xs font-light text-slate-400 dark:text-slate-500 max-w-xs mx-auto">
                  Il n’y a aucun item correspondant à votre recherche ou au filtre de catégorie sélectionné.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

    </div>
  );
}
