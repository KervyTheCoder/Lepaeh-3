import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckSquare, Calendar, Bell, FileText, Settings, User, Home, LogOut, LayoutDashboard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/AuthContext';
import HaloGradient from './HaloGradient';
import UserProfile from './UserProfile';
import AgendaView from './AgendaView';
import NotificationPanel from './NotificationPanel';
import UserTasksTab from './UserTasksTab';
import { useUnreadNotifications } from '../hooks/useUnreadNotifications';

import DashboardRouter from './dashboards/DashboardRouter';

const TABS = [
  { id: 'tasks', label: 'Tâches', icon: CheckSquare },
  { id: 'department', label: 'Mon Pôle', icon: LayoutDashboard },
  { id: 'schedule', label: 'Agenda', icon: Calendar },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'documents', label: 'Documents', icon: FileText },
];

export default function Dashboard() {
  const { logout, username, avatarUrl, department, activeDashboardTab, setActiveDashboardTab } = useAuth();
  const { unreadCount } = useUnreadNotifications();

  // To simulate rendering content based on activeDashboardTab
  const renderContent = () => {
    switch(activeDashboardTab) {
      case 'tasks':
        return <UserTasksTab />;
      case 'department':
        return <DashboardRouter />;
      case 'schedule':
        return <AgendaView />;
      case 'notifications':
        return <NotificationPanel />;
      case 'documents':
        return <h2 className="text-2xl font-serif text-[#00209F] dark:text-white">Documents</h2>;
      case 'profile':
        return <UserProfile />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden bg-[#f8fafc] dark:bg-[#030712] pt-20 lg:pt-24 pb-24 lg:pb-0 transition-colors duration-500 relative font-lato">
      <HaloGradient color="navy" className="top-[-10%] left-[-10%] w-[50vw] h-[50vw] fixed" />
      <HaloGradient color="red" className="bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] fixed" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row gap-8 relative z-10 min-h-[calc(100vh-6rem)] lg:h-[calc(100vh-7rem)] pb-4 lg:pb-0">
        
        {/* Desktop/Tablet Sidebar (left 20-25%) */}
        <aside className="hidden lg:flex flex-col w-64 lg:w-72 shrink-0 h-full lg:max-h-[calc(100vh-8.5rem)] sticky top-24 mt-4 pb-4">
          <div className="w-full h-full rounded-[2.5rem] bg-white/70 dark:bg-white/5 backdrop-blur-3xl border border-[#00209F]/10 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.06)] dark:shadow-[0_0_50px_rgba(0,32,159,0.1)] p-6 flex flex-col justify-between">
            <div>
              <div className="mb-10 px-4">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#E31837] block mb-2">MON ESPACE</span>
                <h1 className="text-xl font-bold font-serif text-[#00209F] dark:text-white">Dashboard personnel</h1>
              </div>

              <div className="space-y-2">
                <Link
                  to="/"
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group text-slate-600 dark:text-slate-400 hover:bg-[#E31837]/10 hover:text-[#E31837] dark:hover:text-[#E31837]"
                >
                  <Home className="w-5 h-5 text-[#E31837] group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold uppercase tracking-widest bg-transparent border-none outline-none">
                    Retour Accueil
                  </span>
                </Link>

                <div className="h-[1px] bg-gray-200/60 dark:bg-white/10 my-2" />

                {TABS.map((tab) => {
                  const isActive = activeDashboardTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveDashboardTab(tab.id)}
                      className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                        isActive 
                        ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white shadow-md' 
                        : 'text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-white/5 hover:text-[#00209F] dark:hover:text-white'
                      }`}
                    >
                      <div className="relative">
                        <tab.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-[#E31837]'}`} />
                        {tab.id === 'notifications' && (
                          <span className={`absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#E31837] text-[9px] font-bold text-white ring-2 ring-white dark:ring-[#030712] transition-all duration-300 ${unreadCount > 0 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                            {unreadCount}
                          </span>
                        )}
                      </div>
                      <span className="text-sm font-bold uppercase tracking-widest bg-transparent border-none outline-none">
                        {tab.label}
                      </span>
                    </button>
                  );
                })}

                <div className="h-[1px] bg-gray-200/60 dark:bg-white/10 my-2" />
                
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group text-slate-600 dark:text-slate-400 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                >
                  <LogOut className="w-5 h-5 text-rose-500 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-bold uppercase tracking-widest">
                    Déconnexion
                  </span>
                </button>
              </div>
            </div>

            <button
              onClick={() => setActiveDashboardTab('profile')}
              className="mt-8 p-6 rounded-2xl border border-gray-100 dark:border-white/10 bg-white/50 dark:bg-black/20 flex flex-col items-center justify-center gap-3 w-full hover:bg-white/75 dark:hover:bg-white/10 transition-all group cursor-pointer"
            >
              <div className="h-14 w-14 rounded-full bg-gradient-to-tr from-[#00209F] to-[#E31837] p-[2px]">
                <div className="h-full w-full rounded-full bg-white dark:bg-[#030712] flex items-center justify-center text-[#00209F] dark:text-white border-2 border-transparent overflow-hidden">
                  {avatarUrl ? (
                    <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User size={24} />
                  )}
                </div>
              </div>
              <div className="text-center w-full">
                <p className="text-sm font-bold text-slate-900 dark:text-white mb-0.5 group-hover:text-[#E31837] transition-colors truncate max-w-full px-2">{username}</p>
                <p className="text-[10px] font-bold text-[#00209F] dark:text-blue-400 uppercase tracking-wider truncate max-w-full px-2 mt-0.5">{department}</p>
                <p className="text-xs font-semibold text-[#E31837] mt-1.5">Actif • Profil</p>
              </div>
            </button>
          </div>
        </aside>

        {/* Mobile/Tablet Bottom Navigation Bar */}
        <nav className="lg:hidden fixed bottom-4 left-4 right-4 z-50 rounded-[2rem] bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-gray-200/50 dark:border-white/10 shadow-2xl p-2 flex justify-between items-center">
          <Link
            to="/"
            className="p-3 sm:p-4 rounded-xl flex items-center justify-center transition-all duration-300 flex-1 text-slate-500 hover:text-[#E31837] hover:bg-white/10"
            title="Retour Accueil"
          >
            <Home className="w-5 h-5" />
          </Link>
          {TABS.map((tab) => {
            const isActive = activeDashboardTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveDashboardTab(tab.id)}
                className={`p-3 sm:p-4 rounded-xl flex items-center justify-center transition-all duration-300 flex-1 relative ${
                  isActive ? 'bg-gradient-to-r from-[#00209F] to-[#E31837] text-white' : 'text-slate-500 hover:text-white hover:bg-white/10'
                }`}
              >
                <tab.icon className="w-5 h-5" />
                {tab.id === 'notifications' && (
                  <span className={`absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#E31837] text-[8px] font-bold text-white ring-2 ring-white dark:ring-[#030712] shadow-sm transition-all duration-300 ${unreadCount > 0 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 w-full mt-2 lg:mt-4 h-full lg:max-h-[calc(100vh-8.5rem)] lg:overflow-y-auto custom-scrollbar pb-32 lg:pb-6">
          <div className="w-full h-full min-h-[500px] rounded-[2.5rem] bg-white/40 dark:bg-white/5 backdrop-blur-xl border border-[#00209F]/5 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 sm:p-10 lg:p-12 relative overflow-hidden">
            {/* Subtle inner glow */}
            <div className="absolute top-0 right-0 w-[30vw] h-[30vw] bg-[#00209F]/5 dark:bg-[#00209F]/20 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 translate-x-1/3" />
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDashboardTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                {renderContent()}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
        
      </div>
    </div>
  );
}
