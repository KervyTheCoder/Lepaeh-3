import React, { useState } from 'react';
import { Menu, X, Calendar, ChevronDown, ArrowRight, Sun, Moon, User, LogOut, Bell } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useTheme } from '../hooks/ThemeContext';
import useLocalStorage from '../hooks/useLocalStorage';
import { useAuth } from '../hooks/AuthContext';
import { useUnreadNotifications } from '../hooks/useUnreadNotifications';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const isDarkMode = theme === 'dark';
  const { isAuthenticated, logout, username, avatarUrl, setActiveDashboardTab, role } = useAuth();
  const { unreadCount } = useUnreadNotifications();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useLocalStorage<string | null>('nav_mobile_submenu', null);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleToggle = (menuName: string) => {
    setOpenSubmenu(openSubmenu === menuName ? null : menuName);
  };

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 dark:bg-[#030712]/90 backdrop-blur-xl shadow-sm border-b border-gray-100 dark:border-white/10' : 'bg-transparent border-transparent'}`}>
      <div className="w-full mx-auto px-3 sm:px-6 lg:px-12 xl:px-16">
        <div className="flex justify-between h-20 items-center xl:h-24 relative">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="no-outline-hover">
              <img
                className="h-14 w-auto object-contain xl:h-16"
                src="https://i.postimg.cc/9fhn58tK/447983.png"
                alt="LEPAEH Logo"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex xl:absolute xl:left-1/2 xl:-translate-x-1/2 xl:items-center xl:space-x-4">
            {/* Home link */}
            <Link
              to="/"
              className="text-gray-800 dark:text-gray-200 hover:text-[#E31837] dark:hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors no-outline-hover relative"
            >
              Accueil
            </Link>

            {/* Organisation Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:group-hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Organisation</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/about"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  À propos
                </Link>
                <Link
                  to="/organisation/galerie"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Gallerie
                </Link>
                <Link
                  to="/partners"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Nos partenaires
                </Link>
                <Link
                  to="/charte"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Charte et règlement
                </Link>
              </div>
            </div>

            {/* Team Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:group-hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Team</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/team/equipe"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Équipe
                </Link>
                <Link
                  to="/team/departements"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Départements
                </Link>
                <Link
                  to="/team/postuler"
                  className="block px-4 py-3 rounded-xl text-sm font-bold text-[#00209F] dark:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 transition-all duration-200 no-outline-hover text-left flex items-center justify-between group/item"
                >
                  <span>Postuler</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/item:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Media Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Média</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/media/articles"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Nos articles
                </Link>
                <Link
                  to="/media/presse"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Lepaeh in the media
                </Link>
                <Link
                  to="/media/annonces"
                  className="block px-4 py-3 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Annonce officielle
                </Link>
              </div>
            </div>

            {/* Programs Dropdown */}
            <div className="relative group py-8 flex items-center h-full">
              <button className="text-gray-800 dark:text-gray-200 group-hover:text-[#E31837] dark:hover:text-[#E31837] px-2 lg:px-3 py-2 text-sm lg:text-base font-bold uppercase tracking-widest transition-colors flex items-center gap-1.5 no-outline-hover focus:outline-none">
                <span>Programmes</span>
                <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
              </button>
              
              {/* Red signature line */}
              <div className="absolute bottom-[24px] left-2 lg:left-3 right-2 lg:right-3 h-[2px] bg-[#E31837] origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

              {/* Sub-menu Dropdown content */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-56 rounded-2xl bg-white/95 dark:bg-[#030712]/95 backdrop-blur-md border border-gray-100 dark:border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-none p-3 space-y-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-50">
                <Link
                  to="/programme/formations"
                  className="block px-4 py-3 rounded-xl text-sm font-medium font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Nos formations
                </Link>
                <Link
                  to="/programme/activites"
                  className="block px-4 py-3 rounded-xl text-sm font-medium font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Activités Culturelles & Éducatives
                </Link>
                <Link
                  to="/programme/evenements"
                  className="block px-4 py-3 rounded-xl text-sm font-medium font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Événements
                </Link>
                <Link
                  to="/programme/archives"
                  className="block px-4 py-3 rounded-xl text-sm font-medium font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 transition-all duration-200 no-outline-hover text-left"
                >
                  Archives
                </Link>
              </div>
            </div>
          </div>

          {/* Contact Button & Calendar */}
          <div className="hidden xl:flex xl:items-center xl:justify-end gap-3 2xl:gap-4">
            <button
              onClick={toggleTheme}
              className="p-3 text-gray-800 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-[#E31837] hover:ring-2 hover:ring-[#E31837] group no-outline-hover"
              aria-label="Toggle Dark Mode"
            >
              {isDarkMode ? (
                <Moon className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              ) : (
                <Sun className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
              )}
            </button>
            <Link
              to="/agenda"
              className="p-3 text-gray-800 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-[#E31837] hover:ring-2 hover:ring-[#E31837] group no-outline-hover"
              aria-label="View Calendar"
            >
              <Calendar className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </Link>

            {isAuthenticated && (
              <Link
                to="/dashboard"
                onClick={() => setActiveDashboardTab('notifications')}
                className="p-3 text-gray-800 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-[#E31837] hover:ring-2 hover:ring-[#E31837] group no-outline-hover relative"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className={`absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#E31837] text-[10px] font-bold text-white ring-2 ring-white dark:ring-[#030712] transition-all duration-300 ${unreadCount > 0 ? 'scale-100 opacity-100 animate-bounce' : 'scale-0 opacity-0'}`}>
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              </Link>
            )}

            {isAuthenticated ? (
              <div className="relative group">
                <button
                  onClick={() => {
                    setActiveDashboardTab('profile');
                    navigate('/dashboard');
                  }}
                  className="flex items-center justify-center p-1 rounded-full border-2 border-[#00209F] dark:border-white/20 transition-all hover:ring-2 hover:ring-[#E31837] focus:outline-none"
                  aria-label="User profile"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00209F] to-[#E31837] overflow-hidden flex items-center justify-center text-white">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <User className="w-5 h-5" />
                    )}
                  </div>
                </button>
                <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-[#030712] border border-gray-100 dark:border-white/10 rounded-2xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <div className="px-4 py-2 border-b border-gray-100 dark:border-white/10">
                    <p className="text-sm font-bold text-slate-800 dark:text-white truncate">{username}</p>
                  </div>
                  <button
                    onClick={() => {
                      setActiveDashboardTab('profile');
                      navigate('/dashboard');
                    }}
                    className="w-full text-left block px-4 py-3 text-sm font-medium text-[#00209F] dark:text-blue-400 hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
                  >
                    Mon Profil
                  </button>
                  <Link
                    to="/dashboard"
                    onClick={() => setActiveDashboardTab('tasks')}
                    className="w-full text-left block px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 transition-all"
                  >
                    Mon Espace
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      navigate('/');
                    }}
                    className="w-full text-left px-4 py-3 text-sm font-medium text-slate-705 dark:text-slate-300 hover:text-[#E31837] hover:bg-gray-50 flex items-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Déconnexion
                  </button>
                </div>
              </div>
            ) : (
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent rounded-full shadow-sm text-sm font-bold uppercase tracking-wider text-white bg-gradient-to-r from-[#00209F] to-[#E31837] transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00209F] hover:scale-105 hover:opacity-95 hover:ring-2 hover:ring-offset-2 hover:ring-[#E31837]"
              >
                CONTACT
              </a>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center xl:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-900 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-900 hover:ring-2 hover:ring-[#E31837]"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-8 w-8" aria-hidden="true" />
              ) : (
                <Menu className="block h-8 w-8" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="xl:hidden bg-white dark:bg-[#030712] border-t border-gray-100 dark:border-white/10 fixed left-0 right-0 top-20 h-[50vh] shadow-[0_20px_50px_rgba(0,0,0,0.15)] z-[60] overflow-hidden flex flex-col">
          <div className="px-5 pt-3 pb-8 space-y-1 flex-1 overflow-hidden flex flex-col justify-between">
            <Link
              to="/"
              className="block px-3 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 border-b border-gray-50 dark:border-white/5 no-outline-hover transition-all"
              onClick={() => setIsOpen(false)}
            >
              Accueil
            </Link>

            {/* Organisation Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('organisation')}
                className="w-full flex justify-between items-center px-3 py-3 text-left text-xs font-black uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Organisation</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openSubmenu === 'organisation' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'organisation' ? 'max-h-[200px] opacity-100 pb-2 pt-1 px-4 space-y-0.5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/about" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  À Propos
                </Link>
                <Link 
                  to="/organisation/galerie" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Gallerie
                </Link>
                <Link 
                  to="/partners" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Nos Partenaires
                </Link>
                <Link 
                  to="/charte" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Chartes et règlements
                </Link>
              </div>
            </div>

            {/* Team Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('team')}
                className="w-full flex justify-between items-center px-3 py-3 text-left text-xs font-black uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Team</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openSubmenu === 'team' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'team' ? 'max-h-40 opacity-100 pb-2 pt-1 px-4 space-y-0.5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/team/equipe" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  Équipe
                </Link>
                <Link 
                  to="/team/departements" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  Départements
                </Link>
                <Link 
                  to="/team/postuler" 
                  className="block px-4 py-2 text-[10px] font-black text-[#00209F] dark:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 rounded-xl no-outline-hover flex items-center justify-between"
                  onClick={() => setIsOpen(false)}
                >
                  <span>Postuler</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E31837]" />
                </Link>
              </div>
            </div>

            {/* Media Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('media')}
                className="w-full flex justify-between items-center px-3 py-3 text-left text-xs font-black uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Média</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openSubmenu === 'media' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'media' ? 'max-h-40 opacity-100 pb-2 pt-1 px-4 space-y-0.5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/media/articles" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Nos articles
                </Link>
                <Link 
                  to="/media/presse" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Lepaeh in the media
                </Link>
                <Link 
                  to="/media/annonces" 
                  className="block px-4 py-2 text-[10px] font-bold text-gray-700 dark:text-gray-300 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Annonce officielle
                </Link>
              </div>
            </div>
            
            {/* Programs Accordion */}
            <div className="border-b border-gray-50 dark:border-white/5">
              <button 
                onClick={() => handleToggle('programs')}
                className="w-full flex justify-between items-center px-3 py-3 text-left text-xs font-black uppercase tracking-wider text-gray-900 dark:text-gray-100 hover:text-[#E31837] dark:hover:text-[#E31837] hover:bg-gray-50 dark:hover:bg-white/5 no-outline-hover transition-colors"
              >
                <span>Programmes</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${openSubmenu === 'programs' ? 'rotate-180 text-[#E31837]' : 'text-gray-500'}`} />
              </button>
              
              <div className={`overflow-hidden transition-all duration-300 ${openSubmenu === 'programs' ? 'max-h-40 opacity-100 pb-2 pt-1 px-4 space-y-0.5' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <Link 
                  to="/programme/formations" 
                  className="block px-4 py-2 text-[10px] font-bold font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] hover:bg-gray-50 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Nos formations
                </Link>
                <Link 
                  to="/programme/activites" 
                  className="block px-4 py-2 text-[10px] font-bold font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] hover:bg-gray-50 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Activités Culturelles & Éducatives
                </Link>
                <Link 
                  to="/programme/evenements" 
                  className="block px-4 py-2 text-[10px] font-bold font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] hover:bg-gray-50 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Événements
                </Link>
                <Link 
                  to="/programme/archives" 
                  className="block px-4 py-2 text-[10px] font-bold font-lato text-gray-700 dark:text-gray-300 hover:text-[#E31837] hover:bg-gray-50 rounded-xl no-outline-hover text-left"
                  onClick={() => setIsOpen(false)}
                >
                  Archives
                </Link>
              </div>
            </div>

            <div className={`pt-2 mt-auto grid ${isAuthenticated ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
              <Link
                to="/agenda"
                className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-white/5 text-[9px] font-black uppercase tracking-widest text-gray-700 dark:text-gray-300 hover:ring-2 hover:ring-[#E31837] transition-all no-outline-hover"
                onClick={() => setIsOpen(false)}
              >
                <Calendar className="w-3 h-3 text-[#E31837]" />
                Agenda
              </Link>

              {isAuthenticated && (
                <Link
                  to="/dashboard"
                  onClick={() => {
                    setActiveDashboardTab('notifications');
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-white/5 text-[9px] font-black uppercase tracking-widest text-gray-700 dark:text-gray-300 hover:ring-2 hover:ring-[#E31837] transition-all no-outline-hover relative"
                >
                  <Bell className="w-3 h-3 text-[#00209F]" />
                  Notifications
                  <span className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#E31837] text-[8px] font-bold text-white shadow-sm transition-all duration-300 ${unreadCount > 0 ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}`}>
                    {unreadCount}
                  </span>
                </Link>
              )}

              <button
                onClick={() => {
                  toggleTheme();
                  setIsOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-white/5 text-[9px] font-black uppercase tracking-widest text-gray-700 dark:text-gray-300 hover:ring-2 hover:ring-[#E31837] transition-all no-outline-hover"
              >
                {isDarkMode ? <Moon className="w-3 h-3" /> : <Sun className="w-3 h-3 text-amber-500" />}
                Thème
              </button>

              {isAuthenticated ? (
                <Link
                  to="/dashboard"
                  className={`${isAuthenticated ? 'col-span-3' : 'col-span-2'} flex items-center justify-between p-2.5 rounded-xl bg-gradient-to-r from-[#00209F] to-[#E31837] text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/10 no-outline-hover`}
                  onClick={() => {
                    setActiveDashboardTab('tasks');
                    setIsOpen(false);
                  }}
                >
                  <div className="flex items-center gap-1.5">
                    <User className="w-3 h-3" />
                    <span className="truncate max-w-[150px]">Mon Espace ({username})</span>
                  </div>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ) : (
                <a
                  href="#contact"
                  className="col-span-2 block w-full text-center p-3 rounded-xl bg-gradient-to-r from-[#00209F] to-[#E31837] text-white text-[9px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/10 hover:opacity-90 transition-all no-outline-hover"
                  onClick={() => setIsOpen(false)}
                >
                  NOUS CONTACTER
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
